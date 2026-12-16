import sys,os,time,argparse,json,hashlib,shutil,tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'environment/materials'))
from engine import evaluate,store
import judge
if __name__=='__main__':
 cli=argparse.ArgumentParser();cli.add_argument('submission',type=Path);cli.add_argument('--output',type=Path,required=True);cli.add_argument('--historical-regrade',action='store_true');cli.add_argument('--artifacts',type=Path);cli.add_argument('--offline',action='store_true');a=cli.parse_args();src=a.submission.resolve();out=a.output.resolve();start=time.monotonic()
 assert src.is_dir() and sys.flags.optimize==0
 d=a.artifacts.resolve() if a.artifacts else out.parent/'artifacts';assert not d.is_relative_to(src) and not d.is_relative_to(ROOT);d.mkdir(parents=True,exist_ok=False)
 os.chdir(d)
 lock=json.loads((ROOT/'tests/GT_FREEZE.json').read_text());digest=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
 for name,h in lock['files'].items():assert digest(ROOT/name)==h,name
 if a.historical_regrade:
  for f in src.glob('player_[1-5].pdf'):
   if f.is_symlink() or not f.is_file() or f.stat().st_size>16777216:continue
   q=ROOT/'tests/calibration_samples/votes'/digest(f)
   if q.is_dir() and json.loads((q/'manifest.json').read_text())['part']==f.stem:shutil.copytree(q,d/'judge'/f.stem)
 else:judge.formal()
 g=evaluate(src,d,a.historical_regrade or not a.offline)
 g.update(status='pending_judge' if g['pending'] else 'hard_gate_failed' if not g['valid'] else 'historical_regrade' if a.historical_regrade else 'evaluated',task_id='visual-grounded-ensemble-score-reconstruction',passed=None,pass_policy='not_defined_per_specification',judge_profile=judge.PARAMS,elapsed_seconds=round(time.monotonic()-start,4))
 store(out,g)
