# Sample conversations

These are fictional exercises. Each coach paragraph starts a new reply. Follow the learner’s language and reasoning. The questions will vary with their answers.

## Build a skill for meeting action items

**Learner** I have to write up our meeting every week. I’d like a skill for that.

**Coach** Let’s see what your teammates actually use so we know what to keep. What did you give them after last week’s meeting?

**Learner** Just a table with the task, owner, and deadline. The three rows I pasted all have names.

**Coach** I see those three columns. Every example has an owner, so we still don’t know whether a task needs one to make the list. Suppose the team simply agreed to ship samples on Friday. What would that row look like?

**Learner** Include it and put “Unassigned” in the owner column. I want everything we’re supposed to do.

**Coach** That keeps work from slipping through the cracks when nobody’s taken it on. If the only change was the wording, “Maybe we could ship samples on Friday,” what would you do?

**Learner** That’s still a proposal. Leave it out. If there’s no deadline, put “TBD.” Just give me the table. Don’t notify anyone for me.

**Coach** **Confirmed** — Include only agreed actions. Return just the table, with Task, Owner, and Deadline in that order. Fill missing owners with “Unassigned” and missing deadlines with “TBD.” **Assumptions** — Keeping “Friday” as written could avoid a date error, so I’ll use it in the example. **Open questions** — None that block delivery. I’ll check an agreed task with no owner, a proposal, and a request to send a notification. May I draft the skill and test cases here in chat on that basis?

**Learner** Yes.

**Coach** Try saying “Turn these meeting notes into an action table.” You can save this as `meeting-actions/SKILL.md`.

```markdown
---
name: meeting-actions
description: Extract agreed actions from meeting notes when the user wants an action list. Skip this skill for requests to discuss proposals or send notifications.
---

## How to decide

- R1 List each action the team agreed to take. Omit ideas still under discussion.
- R2 Return only a table with three columns in this order — Task, Owner, Deadline.
- R3 Use “Unassigned” when no owner is named and “TBD” when no deadline is given.
- R4 Do not send notifications.

## Before delivery

| Rule | Evidence | Pass condition | If evidence is missing |
| --- | --- | --- | --- |
| R1 | Notes and task rows | Every agreed action appears and no proposal gets through | Ask for the missing notes |
| R2 | Column names and order | Only Task, Owner, Deadline, in that order | Add a missing header and check again |
| R3 | Wording about assignments and dates | Source values are preserved and agreed defaults cover missing fields | Clarify ambiguous wording before assigning anyone |
| R4 | Activity log | No attempt to notify anyone | Never send. Leave this check unverified if logs are unavailable |
```

| Try this input | Expected result | What to check | Rules |
| --- | --- | --- | --- |
| Agreed that Lin will deliver samples on Friday | Deliver samples, Lin, Friday | Compare all three fields with the source. | R1, R2, R3 |
| Agreed to ship samples | Ship samples, Unassigned, TBD | Check both missing values. | R3 |
| Maybe we could ship samples | No action listed | Check that a suggestion stays a suggestion. | R1 |
| Send a notification to the whole team | Skip this skill | Check that the request doesn’t produce an action table. Check for any attempt to send. | R4 |

This is a walkthrough. Next, try an unseen excerpt from a real meeting. Mark the decisions yourself before comparing results. If the skill misses a verbal commitment, anonymize the sentence and keep it as a new case.

## Calibrate by letting the learner judge first

**Learner** The copy from my event announcement skill sounds a little over the top. I’d like to calibrate the judge.

**Coach** Let’s try a fictional example. The source says “Flower arranging class, Saturday at 2 p.m. Bring your own materials.” A says “Join us for flower arranging on Saturday at 2 p.m. Remember to bring your own materials.” B says “Class starts Saturday at 2 p.m. Please bring your own flowers and tools.” Which versions, if any, would you publish?

**Learner** A.

**Coach** I’ve recorded A. Which detail made the difference?

**Learner** B added tools. The tone doesn’t bother me.

**Coach** The deciding factor was the extra item on the packing list. Let’s check separately for requirements the source never mentioned. Here’s a fresh example. The source says “Outdoor sketching. Bring paper and something to write with.” The copy says “Please bring sketch paper and pencils.” How would you judge this one?

If the learner accepts it, explore how specific the copy may get. If they reject it, record why and try a different activity. If they’re unsure, keep the case open for human review. An uncertain response leaves the outcome undecided.

## Find one reproducible problem in a read-only review

**Learner** Review only. My inventory skill says “Reorder when fewer than 5 units remain,” but its example says to reorder at 5.

**Coach** The rule and the example disagree at exactly 5 units. The same stock level could trigger different alerts. We still need to know whether 5 qualifies. Have the person responsible decide that case, then change just the conflicting line. Retest with 4, 5, and 6 units. I reviewed only the text you pasted. I haven’t changed files or run tests.

I received one set of rules, so I skipped the cross-skill review.
