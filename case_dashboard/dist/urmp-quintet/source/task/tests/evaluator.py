"""Stable host entry: preflight, unchanged task implementation, normalized result."""
import argparse
import json
import math
import os
import signal
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]


def normalize(result):
    if not isinstance(result, dict):
        raise ValueError("Evaluator report must be an object")
    errors = result.get("evaluation_errors")
    status = result.get("status")
    if errors or status in ("evaluation_error", "infrastructure_error"):
        result.update(status="infrastructure_error", score=None, passed=None)
        if "score_100" in result:
            result["score_100"] = None
    elif isinstance(status, str) and (status.startswith("pending") or status in
             ("held", "provisional_diagnostic_only", "not_run")):
        result.update(score=None, passed=None)
        if "score_100" in result:
            result["score_100"] = None
    value = result.get("score")
    if value is not None and (type(value) not in (int, float) or
                             not math.isfinite(value) or not 0 <= value <= 100):
        raise ValueError("Invalid final score")
    return result


def terminate_evaluator_tree(process):
    """Terminate only descendants of this evaluator, including detached sessions."""
    descendants = []
    if os.name == "posix" and Path("/proc").is_dir():
        seen = {process.pid}
        queue = [process.pid]
        while queue:
            parent = queue.pop()
            for children_file in Path("/proc", str(parent), "task").glob("*/children"):
                try:
                    child_ids = [int(value) for value in children_file.read_text().split()]
                except (OSError, ValueError):
                    continue
                for pid in child_ids:
                    if pid in seen:
                        continue
                    seen.add(pid)
                    try:
                        data = Path("/proc", str(pid), "stat").read_text()
                        start = data.rsplit(")", 1)[1].split()[19]
                    except (OSError, IndexError):
                        continue
                    descendants.append((pid, start))
                    queue.append(pid)
        for pid, expected_start in reversed(descendants):
            try:
                data = Path("/proc", str(pid), "stat").read_text()
                if data.rsplit(")", 1)[1].split()[19] == expected_start:
                    os.kill(pid, signal.SIGKILL)
            except (OSError, IndexError):
                pass
    if os.name == "posix":
        try:
            os.killpg(process.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
    else:
        subprocess.run(["taskkill", "/PID", str(process.pid), "/T", "/F"],
                       capture_output=True, timeout=15)
    process.kill()
    try:
        process.communicate(timeout=2)
    except subprocess.TimeoutExpired:
        # A process outside the captured tree may retain a pipe; never wait forever.
        if process.stdout:
            process.stdout.close()
        if process.stderr:
            process.stderr.close()
        process.wait(timeout=2)


def main():
    if any(arg in ("-h", "--help") for arg in sys.argv[1:]):
        return subprocess.call([sys.executable, str(ROOT/"tests/evaluator_impl.py"), *sys.argv[1:]])
    parser = argparse.ArgumentParser(add_help=False, allow_abbrev=False)
    parser.add_argument("--output", "--report", dest="report", type=Path,
                        default=Path("eval_result.json"))
    parser.add_argument("--timeout", type=int, default=900)
    parser.add_argument("--submission", type=Path)
    parser.add_argument("positional_submission", nargs="?", type=Path)
    parser.add_argument('--offline',action='store_true')
    parser.add_argument('--artifacts',type=Path)
    parser.add_argument("--historical-regrade", action="store_true")
    opts = parser.parse_args()
    report = opts.report.resolve()
    if opts.submission is not None and opts.positional_submission is not None:
        parser.error("Supply a positional submission or --submission, not both")
    candidate = opts.submission or opts.positional_submission
    if candidate is None:
        parser.error("A submission directory is required")
    if candidate is not None and report.is_relative_to(candidate.resolve()):
        parser.error("Evaluation report must be outside the submitted files")
    if not 1 <= opts.timeout <= 900:
        parser.error("Timeout must be between 1 and 900 seconds")
    report.parent.mkdir(parents=True, exist_ok=True)
    result = dict(task_id='visual-grounded-ensemble-score-reconstruction', status="infrastructure_error", score=None,
                  passed=None, pass_policy="not_defined_per_specification")
    try:
        from host_preflight import check_environment
        check_environment(ROOT, require_docker=ROOT.name=="low-light-restoration"
                          and "--historical-regrade" not in sys.argv)
        with tempfile.TemporaryDirectory(prefix="host-eval-", dir=report.parent) as folder:
            raw = Path(folder)/"raw.json"
            flag = '--output'
            if not opts.artifacts:opts.artifacts=report.parent/('artifacts-'+next(tempfile._get_candidate_names()))
            opts.artifacts=opts.artifacts.resolve()
            forwarded = (["--submission"] if flag == "--report" else []) + [str(candidate.resolve())]
            for name, value in vars(opts).items():
                if name in ("report", "timeout", "positional_submission", "submission") or not value:
                    continue
                forwarded.append("--" + name.replace("_", "-"))
                if value is not True:
                    forwarded.append(str(value))
            process = subprocess.Popen([sys.executable, str(ROOT/"tests/evaluator_impl.py"),
                                        flag, str(raw), *forwarded], stdout=subprocess.PIPE,
                                       stderr=subprocess.PIPE, text=True,
                                       start_new_session=os.name=="posix",
                                       env={**os.environ, "PYTHONDONTWRITEBYTECODE":"1", "TMPDIR":folder})
            try:
                stdout, stderr = process.communicate(timeout=opts.timeout)
            except subprocess.TimeoutExpired:
                terminate_evaluator_tree(process)
                raise
            if process.returncode or not raw.is_file():
                raise RuntimeError((stderr or stdout or "Missing evaluator report")[-3500:])
            candidate_result = normalize(json.loads(raw.read_text(encoding="utf-8-sig")))
            json.dumps(candidate_result, allow_nan=False)
            result = candidate_result
            result["artifacts"]=opts.artifacts.name
    except (OSError, ValueError, KeyError, TypeError, RuntimeError, subprocess.SubprocessError) as exc:
        result.update(status="infrastructure_error", score=None, passed=None,
                      error=type(exc).__name__+": "+str(exc)[:4000])
        if "score_100" in result:
            result["score_100"] = None
    report.write_text(json.dumps(result, ensure_ascii=False, indent=2, allow_nan=False)+"\n")
    print(json.dumps({key:result.get(key) for key in ("task_id","status","score","passed")}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())