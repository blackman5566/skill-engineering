[繁體中文](CONTRIBUTING.md) · **English**

# How to contribute a case

Start with a familiar task and one detail that changes the right decision. Use synthetic data. Remove credentials, private conversations, identifying company or customer data and local paths.

## A minimal example

```text
What the user wanted
Starting state and exact request
The one extra condition
What must change
What must remain untouched
When the skill should stop
Evidence a program can check
Questions a person must judge
One bad result that could fool the current grader
```

Start with a bad output to make sure the grader can catch it. Add a good answer to guard against false rejection. Keep original input and decisions intact when a rubric changes. Check what may be shared before using a real person's material.

## Local checks

```sh
python3 -m unittest discover -s tests -v
python3 en.py evals/git-commit/lab.py demo
python3 en.py evals/git-commit/lab.py replay
python3 en.py evals/receipt/experiment.py check-web
```

Use Python 3.9+ and Git 2.29+. No API key is needed. For website changes, try narrow and desktop widths, wrong answers, back navigation and changing your decision. For coach edits, sample the [test scenarios](evals/skill-coach/README.en.md) in fresh chats. Record what you did not test.

No distribution license has been chosen. Check the rights for each piece of material before publishing or accepting external content.
