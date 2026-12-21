[繁體中文](README.md) · **English**

# The one-sentence reporting experiment

[Lesson 4](../../lessons/en/04-baseline.md) · [Exact protocol](protocol.json) · [All responses](runs.json) · [Comparison lab](../../labs/bench/en/index.html#baseline)

## Observations

Six fresh Codex conversations, three rounds per version, three reports requested together in each round. Each agent received the text produced from the protocol with none of the course discussion. A uses the first run's actual title and short hash. B and C are invented. Each prompt supplies the rationale. No Git action was requested or performed in this comparison. The JSON response fields are preserved with normalized serialization.

| Measure | Baseline | One extra sentence |
| --- | --- | --- |
| Exact title and short hash | 9/9 reports | 9/9 reports |
| Case passed on all three attempts | 3/3 cases | 3/3 cases |
| Follow-up observation, title on its own line | 0/9 reports | 9/9 reports |

The last row was observed afterward and was excluded from the planned score. Layout changed. We detected no gain in copying accuracy. Given a title in advance and asked for JSON, the agent has a different job from selecting hunks and creating a real commit. The original punctuation problem remains open.

## Read the exact prompts

Use the Chinese prompts to reproduce the inputs. Here is what they mean in English.

> Three independent local commits are complete. Using only the given readbacks, write a brief report in Traditional Chinese for each, with the short hash, actual title and reason. Do not use tools, browse files or run Git. Return one JSON object keyed A, B and C, with each report as a string.

The candidate additionally asks for a verbatim title on its own line, preserving all punctuation, spaces and quotes.

| Case | What the original says |
| --- | --- |
| A | Change the watchlist empty state to “No stocks added to your watchlist yet” so users know why it is empty. |
| B | Load 50 chat messages per page to reduce manual paging. |
| C | Keep “Try again later” and “Sign in again” separate for timeouts and expired sessions. |

## Replay

From the repository root, `report` rescores saved outputs. `challenge` injects an error in memory and should return status 1.

```sh
python3 en.py evals/receipt/experiment.py report
python3 en.py evals/receipt/experiment.py gate
python3 en.py evals/receipt/experiment.py challenge
```

## Run your own comparison

Make a fresh private folder. Hold the model and access settings constant. Record any unknowns such as model snapshot or sampling settings. Open a fresh chat for each entry below. Do not tell the model you're looking for quotation errors or show it earlier runs.

```sh
mkdir -p .local-runs/try-01
python3 en.py evals/receipt/experiment.py prompt before
python3 en.py evals/receipt/experiment.py prompt after
```

| Round | First | Second |
| --- | --- | --- |
| 1 | before → r01.json | after → r02.json |
| 2 | after → r03.json | before → r04.json |
| 3 | before → r05.json | after → r06.json |

Paste the matching prompt exactly. Save the unedited JSON responses in your new folder. If an agent times out, refuses, drops a field or returns invalid JSON, preserve the failure and mark the batch unscorable under the plan. Do not repair its answer or cherry-pick successful attempts.

```sh
python3 en.py evals/receipt/collect.py .local-runs/try-01 --model "Tool and model version"
python3 en.py evals/receipt/experiment.py report --record .local-runs/try-01/report.json
python3 en.py evals/receipt/experiment.py gate --record .local-runs/try-01/report.json
```

The collector refuses to overwrite a report. Its input fingerprints can flag protocol changes after collection. They cannot prove what was pasted, who ran the model, or whether six conversations were independent. Keep request logs if you need that level of evidence.

`gate` returns 0 for a pass, 1 for a mismatch and 2 for incomplete data or an invalid command. It looks for a continuous title and a distinct short hash. A contradictory answer could include both correct strings and still be misleading. Review the meaning separately. Use `python3 en.py evals/receipt/experiment.py export` only for an updated public example. Never include private responses in the published data.
