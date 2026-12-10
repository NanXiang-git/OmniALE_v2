# Editable sound effects

Use an object with exactly schema_version (integer 1) and events (an array). Every event must have exactly the fields below. Values are finite JSON numbers, never booleans. Use at most 2,048 events and no more than 2,000,000 UTF-8 bytes for events.json.

| Field | Definition |
| --- | --- |
| id | Unique identifier matching [A-Za-z0-9_-]{1,80}. |
| source | Object ID from objects.json; environment is allowed only for ambience. |
| target | Object ID from objects.json, or null when no distinct target exists. |
| kind | splash, stone_hit, rolling, mechanism, metal_hit, water_flow, ambience, or other. |
| cue_id | One of c01, c02, c03, c04, c05, c06, c07, c08. Listen to select the appropriate cue. |
| onset | Start time in seconds, 0 <= onset < 10. |
| duration | Audible event interval in seconds, duration > 0 and onset + duration <= 10. Includes the cue tail. |
| gain | Linear amplitude from 0 through 1. |
| pan | Stereo position from -1 (left) through 0 (center) to 1 (right). |

Kinds splash, stone_hit, metal_hit and other route to impacts.wav. Kinds rolling, mechanism and water_flow route to motion.wav. Kind ambience routes to ambience.wav. Use one record for each identifiable discrete contact. Continuous physical sources may be represented by one event bridging camera cuts or by multiple intervals; a quiet continuation while the source is offscreen is permitted. Do not add inaudible duplicate events. Event kind describes the visible action; cue_id identifies its selected audible source. The two must fit each other. Source and target attribution accepts equivalent marble.*, bucket.*, and channel-seg.* family members; exact instance numbers are not an audio identity requirement.

## Required signal transformation

Copy the eight WAVs from /workspace/materials/audio/cues/ to output/audio/cues/ unchanged. The renderer resolves its submitted cues relative to its own file, not its working directory. It must be able to select any of the eight cues after the organizer edits the event table.

1. Decode the chosen mono PCM16 cue to float by dividing signed samples by 32768.
2. Set the output event sample count to max(1, round(duration * 48000)).
3. Resample the full cue to that count by linear interpolation over equally spaced positions from 0 through len(cue)-1, including both endpoints. Equivalently, apply NumPy interp to linspace(0, len(cue)-1, count) and arange(len(cue)). This is the required duration transform; do not crop, loop, filter, or add a separate fade.
4. Set theta = (pan + 1) * pi / 4. The stereo event is the resampled mono signal multiplied by gain * cos(theta) on the left and gain * sin(theta) on the right.
5. Place the stereo event at sample round(onset * 48000) on a 480,000-frame timeline and sum all events assigned to that stem in floating point. Clip only the array write at the end of the timeline; do not wrap.
6. Round each stem to PCM16 using nearest-integer rounding of sample * 32768. Do not normalize or limit the sound. Choose gains so that no submitted WAV reaches either clipping endpoint.
7. Build mix.wav by summing the three quantized stems and rounding to PCM16 in the same way.

No extra signals or transformations are permitted. Silent individual stems and optional silence for ambience are valid. An event file with no events must produce four silent files.

## Renderer interface

Run python3 audio/render.py --events PATH --out-dir DIR. It writes impacts.wav, motion.wav, ambience.wav and mix.wav to DIR. All four must have 480,000 sample frames, two channels, 48 kHz and signed PCM16. It must run from an arbitrary working directory and honor the supplied event path. The independent replay may substitute cue IDs, onset, duration, gain or pan and may delete any event.

The entire mix must be audibly nonzero in the final delivery. For isolated replay and the documented event-to-PCM transformation, maximum absolute error is at most 4/32768 and RMS error is at most 1.5/32768. Small quantization differences are tolerated; altering the documented sound transform is not.
