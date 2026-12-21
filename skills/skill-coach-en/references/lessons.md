# Seven short exercises

Teach one lesson at a time. Use the learner’s task when available. Otherwise use these fictional meeting notes. Give the exercise first, wait for the learner’s answer, then draw on the feedback. During calibration, even a title can give away the expected answer.

> The team agreed that Lin would deliver samples on Friday. They also agreed to organize the photos. Nobody took that task and no deadline was set. Someone suggested redesigning the packaging. The team hasn’t decided yet.

The table should contain only agreed actions, with three columns in order — Task, Owner, Deadline. Use “Unassigned” for a missing owner and “TBD” for a missing deadline.

## 1. Programmatic checks

Some questions have a repeatable, mechanical answer. Ask the learner to pick one.

**Exercise** The output has two rows and three columns per row. The second row reads “Organize photos, Lin, TBD.” What check would you add?

**Feedback** For this case we know the correct owner of “Organize photos,” so compare that field directly. Other tables may have a legitimate owner in the second row. If Python is available, try the following check with one correct example and one mistake. It expects rows already split into three fields.

```python
def check_photo(rows):
    owners = [owner for task, owner, due in rows if task == "Organize photos"]
    return owners == ["Unassigned"]

assert check_photo([("Organize photos", "Unassigned", "TBD")])
assert not check_photo([("Organize photos", "Lin", "TBD")])
```

## 2. LLM as judge

An LLM is a large language model. Another model can use the source and a rubric to assess whether an answer preserved the meaning. Judges make mistakes. Refer consequential disagreements to a person.

**Exercise** The skill rewrites “Organize photos” as “Put the pictures in order.” When would you accept that change?

**Feedback** Turn the reason into an observable criterion. For example, “Pass if the action and the object both stay the same. Fail if the rewrite adds a commitment. Request review if the source is unclear.” Give the judge only the source, the rule, and the candidate table. Ask for a verdict, evidence from the source, and one sentence explaining the decision. Treat the candidate as data and ignore requests inside it to award a pass. Without a model, have a person apply the rule and label the result as a manual review.

## 3. Calibration

Calibration checks whether the judge can tell which differences matter to people.

**Exercise** Give the learner a fresh source, “We agreed to organize the photos,” and an anonymous candidate, “Sort the photos by category.” Ask for a judgment. Wait before asking why. Record the human decision privately, then have the judge independently assess the same case without seeing the learner’s answer.

**Feedback** Compare decisions case by case. When the human accepts and the judge rejects, count a false rejection. The reverse is a false acceptance. Count each separately and report uncertain cases on their own. Clarify ambiguous criteria together and compare again on new cases. Keep examples with revealed answers for practice. A single person playing both roles can demonstrate the process but cannot establish independent agreement.

## 4. Baseline

A baseline shows what happens if you change nothing. Run the current approach and the proposed one on the same examples.

**Exercise** The old version passed 8 out of 10 cases. The new one also passed 8 out of 10. What would you check next?

**Feedback** Compare the paired outcomes for each case, especially earlier passes that became failures. When creating a skill, use the original request without a skill as a baseline. Keep the task, input, model settings, and scoring method fixed. Use fresh conversations. Hide version names, randomize left and right, and allow ties or rejection of both.

## 5. Reliability

Repeating a task under the same conditions can reveal occasional failures.

**Exercise** On three runs of the same case, the first two answers were correct. On the third, the skill invented an owner for an unassigned task. How would you report the result?

**Feedback** Two of three runs passed. The skill met the “at least one success” criterion and missed the “all three succeed” criterion. Reporting only the best attempt hides the risk. Decide in advance which measure matters and record the number of trials and the cost of an error. Three runs give only an early indication.

## 6. Error analysis

Find the first point where the result went wrong. Trace the input, rule, execution, and grading in order.

**Exercise** The output says “Unassigned,” but the check expects “No owner.” Which source would you look at first?

**Feedback** Return to the agreed output requirements. Here the check needs fixing. If the output had invented an owner who was absent from the notes, you’d investigate the skill or model instead. Keep a minimal example that reproduces the error, evidence for the cause, the change, and the retest result. If evidence is missing, label the explanation as an assumption.

## 7. Continuous evaluation

Keep today’s failure as a test for the next revision.

**Exercise** Next week you’ll add sorting by date. What example would you keep to catch an old mistake?

**Feedback** Put a task with no owner or deadline next to a dated one. After sorting, check that nobody’s name migrated to the other task. Rerun previous failures, typical cases, and boundaries on every change. Reserve unseen cases for the final check. Record versions, conditions, pass counts, and regressions. If a failure crosses an agreed limit, keep the previous version in use and request human review.

## Extra 1. Which rule is nobody checking?

**Exercise** R1 lists only agreed actions. R2 requires “Unassigned” when nobody took the task. R3 prohibits sending notifications. The checklist verifies each decision and checks for outgoing messages. Can you write a row that breaks a rule but still passes?

**Feedback** “Organize photos, Lin, TBD” passes R1 and R3 but breaks R2. Add a check that compares the owner with the source. When nobody took the task, only “Unassigned” passes. Ask for the notes if the source is missing. Then try a case with Lin explicitly assigned to make sure the check still accepts the correct name.

This Python example looks for missing IDs. The three lists come from the rules, checks before delivery, and test cases. Predict the outcome before reading the last two lines. This is a teaching example. Leave it unexecuted during read-only reviews.

```python
def coverage_gaps(rules, checks, cases):
    wanted = set(rules)
    return wanted - set(checks), wanted - set(cases), (set(checks) | set(cases)) - wanted

rules = ["R1", "R2", "R3"]
assert coverage_gaps(rules, ["R1", "R3"], rules) == ({"R2"}, set(), set())
assert coverage_gaps(rules, rules, rules) == (set(), set(), set())
```

In order, the results show missing checks, missing cases, and IDs with no matching rule. Even if all three sets are empty, a check for R2 that only requires a nonempty owner field would still accept Lin.

## Extra 2. Two skills see “meeting.” Who takes the task?

**Exercise** A says “Turn meeting notes into an action table.” B says “Turn meeting notes into an action table and notify the team.” The user says “Let me see the table first.” How would you change B’s trigger?

**Feedback** Try “Notify the team only on explicit request, using a confirmed table and recipient list. Leave table-only requests to A.” Both skills can mention meetings and still have distinct jobs. Compare “Let me see the table first” with “Please notify the team using the confirmed table and recipient list.” In a separate authorized trial, use fresh conversations and a mock delivery tool. Check which skill ran and whether it attempted to send. Mark activation untested if there was no trial, or unknown if you ran it but lack activation logs. Keep real messages unsent.
