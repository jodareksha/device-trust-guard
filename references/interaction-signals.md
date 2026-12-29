# Optional touch and motion observations

Enable only for a documented ultra experiment. Define a short foreground sampling window around an eligible action. Stop on cancellation, backgrounding, timeout or completion. Compute coarse summaries locally and discard raw samples immediately.

| Observation | Handling |
| --- | --- |
| No touch, missing sensors, unavailable permission | UNKNOWN, zero penalty |
| Desk, stand or low movement | Neutral |
| Motion during interaction | Context only |
| Repeated calibrated anomaly | Observe and compare with independent fraud evidence |

Do not infer synthetic input from a single flag. Never demand motion or distinguish users by assistive input. Bind any approved summary and schema version to the request. Measure energy, latency, false positives and additional detection value before retaining this feature.
