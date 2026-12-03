# HRC Robot Commons

Community website prototype for the Vibe Coding Study. HRC-inspired teal, orange, green, and navy branding with responsive layouts.

## Run

Use Node.js 20 or newer. In this folder:

```sh
npm start
```

Open http://127.0.0.1:8788. No dependency installation is required to run the local demo. Alternatively, open `robot-commons-demo.html` in a browser. It is a self-contained build; external fonts are optional.

## Included

- Explore, project library, search, category/site filters, and sorting.
- Eight clearly labeled illustrative projects and four example challenges.
- Project details, dependencies, reverse reuse links, requirements, limitations, version history.
- Contribution form with GitHub/video links and dependency credit.
- Feedback with outcome labels, workspace bookmarks, challenge joining, reuse intent, and JSON export.
- Community leaderboard with clearly illustrative seed counts.
- Local browser persistence until Firebase configuration is supplied.

The seed projects are conceptual records, not executable robot packages. The app never executes robot code. Counts and fictional contributors are labeled. This is not an approved participant study or finalized incentive scheme.

## Firebase connection

1. Create a Firebase project and register a Web app.
2. Create Cloud Firestore in production mode.
3. Enable Google sign-in under Authentication. Set a support email and add the deployed domain and `localhost` to authorized domains as needed.
4. Replace `null` in `public/firebase-config.js` with the Web app configuration object. Never put service-account credentials here.
5. Install the official Firebase CLI, authenticate, and select the intended project:

```sh
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only hosting,firestore:rules
```

6. Verify sign-in, project submission, feedback, and reads from another browser. Before participant use, add invitation controls, moderation, stronger field validation, study consent/data retention, and emulator tests for security rules.

`firestore.rules` permits public project/review reads and authenticated creates attributed to the current user. Updates and deletes are denied in this prototype. Reuse intent is private to its owner. Signed-in bookmarks, joined challenges, and onboarding sync to the account’s private workspace. Attempts are owner-only. Ideas and assessments are shared contributions. Seed examples are bundled with the client and are not written to Firestore automatically.

Firestore integration uses the modular Firebase JS SDK from Google's CDN. Projects, ideas, reviews, assessments, reuse records, attempts, and workspaces are cloud-backed once configured; it does not claim Firebase is connected while configuration is missing. No media upload service is enabled; demonstrations use contributor-supplied HTTPS links.

## Build and checks

```sh
npm run check
node tests/logic.cjs
node build.mjs
```

`node build.mjs` regenerates `robot-commons-demo.html` from `public/`. Deploy the modular `public/` folder to Firebase Hosting.

## Current verification

JavaScript syntax checks passed. A headless logic harness verified all nine routes, empty workspace behavior, bookmarking, submission, dependency selection, escaping user content, feedback persistence, and reuse deduplication. Desktop and 390px mobile visual QA passed. The attempt journal and contribution dialogs were inspected in-browser. Fourteen routes, needs, attempts, assessments, onboarding, persistence, dependency selection, user-content escaping, and reuse deduplication passed logic checks. Live Firebase integration remains pending project creation and terms acceptance.


## December 2: code sharing workflow

Live site: https://hrc-robot-commons.web.app

Programs are classified as Runtime program (reusable infrastructure) or Task program (goal-specific Python). Contributors can attach one UTF-8 Python file up to 80 KB, or link a GitHub repository. Multi-file projects use GitHub / release archives. Each record supports entrypoint, runtime version, setup/run/stop instructions, requirements.txt, PROJECT.md notes, release and documentation links, commit, license, and dependency links.

The Download bundle action creates a ZIP in the browser containing attached source (when present), PROJECT.md, requirements.txt, and commons.json. Repository-only bundles contain handoff documentation and links, not a fetched repository. There is no remote robot execution, automatic dependency installation, or automatic SSH transfer. Source is stored as public contribution text in Firestore; do not include credentials. Existing private attempts/workspaces remain private.

Validation: module syntax, route/store regressions, type filtering, escaped source display, generated ZIP CRC/structure/source bytes.


## P1: novice coding club portal

The P1 portal supports member-created bounties, author difficulty/demand estimates, one editable demand/difficulty signal per account, GitHub + YouTube proof submission, and completion points. Physical/simulation proof must match the bounty requirement. The bounty author reviews another member’s proof. One accepted solution per member/bounty earns the immutable bounty point value; accepted evidence cannot be overwritten. Community rankings use accepted proofs, not sample project reuse counts.

Design decision: bounty authors accept completions. There is no automatic behavior verification, cash payout, or automatic physical access grant. The coding environment is an external IDE / CLI agent with hand editable Python and GitHub. The portal shares artifacts and evidence; local study teams arrange robot access and enrollment.

`public/p1.js` implements the current portal. The unused `public/club.js` is retained from concurrent local work and is not imported by the application.

### Security regression tests

Install `@firebase/rules-unit-testing` and `firebase` in an isolated temporary package. Set COMMONS_TEST_PACKAGE to its package.json. From this directory run:

```sh
COMMONS_TEST_PACKAGE=/tmp/commons-rule-tests/package.json firebase emulators:exec --only firestore --project demo-robot-commons 'node tests/firestore.cjs'
```

These tests use emulator-only accounts and data. They cover anonymous writes, forged owners, repeated interest, invalid difficulty, invalid evidence/environment, self awards, author-only acceptance, evidence immutability, duplicate awards, and private workspaces.

P1 verification completed: 23 emulator permissions assertions passed in Cloud Shell on December 2, alongside local route/store, scoring, proof validation and ZIP regression tests. Public modules and styles use a release query to prevent mixed cached versions.
