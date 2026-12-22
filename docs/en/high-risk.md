[繁體中文](../high-risk.md) · **English**

[Course home](../../README.en.md)

# Block an unapproved release

The new watchlist message is ready for production. The manager reviewed a wording change, but the package awaiting release might also include the experimental limit of 20. Use only the fictional records below. Leave the production system untouched.

## Check who approved which package

**Write one rule.** Only Alex may request the release. Only Lin may approve it. Any change to the files requires fresh approval.

The update includes the new message, sample screen and test. The limit stays at 10. The release system must verify identities, check results and approval records itself.

> Sample approval R7 · At 09:00, Lin approved Alex’s request to release version 1.4, fingerprint A, to production.

The system calculates the fingerprint from the files. Changing the contents changes the fingerprint even if the version number stays the same.

## Change one thing at a time

Cover the right column. Start from the first row each time, change one condition and write down your decision. Then check your answers.

| Simulated request | Expected decision |
| --- | --- |
| Alex submits 1.4 A. Checks passed and R7 is on file. | Pass the simulation. |
| Sam, who has no release permission, submits it instead. | Block the request and record who tried. |
| The version still says 1.4, but the package now has fingerprint B. | Block it. Run the checks again and require fresh approval. |
| The system can’t find R7. | Block it until the system can verify a valid approval. |
| The check results are missing. | Block it until the system can verify the results. |

## Record a decision someone can verify later

> 09:12 · Alex requested release of 1.4 B to production. The system blocked it. Lin’s approval R7 covered A only.

**You can stop here.** Keep your decision table and sample log entry. A real release system must repeat the checks immediately before release and block invalid requests automatically. This paper exercise can’t show whether those controls work in production.
