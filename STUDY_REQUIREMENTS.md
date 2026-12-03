# Robot Commons: study requirements and implementation

## Primary sources reviewed

- Weekly slides: https://docs.google.com/presentation/d/1YLiOsnGoVdKtLwfkM59Xk_VUVJTDyoZoYiHP0xxbrsM/edit — October 29 success metrics; November 4 All-Hands content preserved in the weekly deck; November 5 planning; November 11/18 interface and research questions.
- Human-Robot Co-Adaptation via Coding Agents: https://docs.google.com/document/d/1dudlhqiLrOtQ7-XP3nnkeJd0tGEfVP4OBrRm0JYVY1A/edit — early rationale, independent exploration, sharing/refinement, failed attempts, evolving goals, minimum scaffolding.
- November 10 master brief: https://docs.google.com/document/d/1HqMl1P9DWpRiSKV2jB9cMnwCuasq5T03n4ZJTpqWxCs/edit — Phase 0 and source guide.

The separate original All-Hands URL and implementation agenda returned 404 through the connected Drive account. All-Hands content was read from the current weekly deck, which preserves it and its speaker notes. No new access to unavailable originals is claimed.

## Product implications

| Source requirement or question | Prototype behavior |
| --- | --- |
| What tasks do users want, and why? | Ideas & needs, practical context, missing-capability requests |
| Several ways of doing one task | Separate needs and implementations, with links from contributions back to a need |
| Software that remains useful | Shared tools for perception, navigation, planning, testing, documentation and APIs |
| Reproduce completed tasks | Repository, revision, environment versions, workspace-script and demonstration links |
| Participant onboarding | Five-step proposed starting path and progress checklist |
| Independent exploration | User-defined needs and implementations; no fixed-only task catalog |
| Peer exchange and usefulness | Dependencies, reverse dependency links, feedback, usefulness/reproducibility assessments |
| Learn from failure | Attempts journal with partial/failed/blocked/changed-goal outcomes |
| Goals change with experience | Initial goal, observation, support, next goal/reflection |
| Effort and efficiency | Manually entered time, input/output tokens, interactions, agent/model |
| Different settings and conditions | Lab, mock apartment, personal workspace, hackathon; simulation, physical robot, agent with simulator access |
| Challenges, bounties and points | Four illustrative challenge briefs and example points; no real prizes or finalized scoring |
| Interface and incentive comparisons | Data model leaves room for future condition assignment; no experimental conditions silently assigned |

## Important distinctions

- A need is not an implementation, and an implementation is not necessarily a reusable tool.
- A build-on action records intent, not a verified reproduction.
- Seed counts and contributor identities are illustrative; local records do not retroactively validate them.
- A linked setup script is inspected/downloaded from its source; this website never executes robot code.
- Public sharing and private development attempts use distinct Firestore permissions.
- This demo is not participant recruitment, consent collection, an approved study protocol, or an automatic telemetry pipeline.

## Firebase readiness

The modular Firebase integration and access rules are prepared. Projects, ideas, reviews and assessments are public-readable; authenticated users can create attributed records. Attempts and personal workspaces are owner-only. Existing records are immutable through the client prototype. Firebase project creation, Google provider setup, deployed rules and live cross-browser verification remain required.


## December 2 workflow revision
- Direct Python artifacts replace chat-only interaction as the primary sharing object.
- Separate runtime infrastructure and task programs; link dependencies and exact runtime/revision requirements.
- PROJECT.md handoff, source inspection, GitHub/release sharing, setup/run/stop instructions, and downloadable bundles.
- Keep feedback, attempts, needs and attribution. No robot execution from the website.

## P1 Python-project alignment

The local needs form now collects contributor difficulty and demand estimates,
and displays them as estimates. Source visibility, hand edits in the robot console,
user-run execution, repository/video proof and sharing manifests are documented in
`../publish-stretch-notebook/programs/docs/STUDY_P1.md`. The perception shortcut
is an optional model call, with no automatic code revision or physical clearance
claim. Verified completion points remain a coordinator/backend requirement.
These portal changes have not been deployed; Firestore rules need emulator and
authenticated cross-user verification before participant use.


## Concrete P1 goals provided December 2

| Goal | Portal support |
|---|---|
| Novice coders, agent IDE / CLI, hand editing, GitHub | Club overview and revised onboarding; direct Python/runtime/task sharing |
| Challenge difficulty and demand | Author estimates plus per-account community signals |
| Proof via repository and YouTube robot behavior | Required repository, exact revision, YouTube URL, environment, success summary |
| Club access to Stretch 4 / mock apartment / partner sites | Local enrollment/access explanation and bounty site field |
| Create bounties and implement them | Public bounty form, explicit success criteria, linked shared program |
| Share solutions and code | Proof gallery and existing code handoff bundles |
| Accumulate points for successful completion | Author-reviewed acceptance, immutable reward, one award per member/bounty, live standings |

Implementation choice for this prototype: bounty author reviews another member’s evidence. Acceptance reports a human review and does not independently verify physical performance. Example briefs never award points.
