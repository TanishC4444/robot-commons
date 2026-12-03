# Robot Commons

Community portal for the HRC Vibe Coding Study P1: novice coders use coding agents in an IDE or CLI, hand edit robot programs, and share useful results.

**Hosting status:** Firebase Hosting was disabled on December 3, 2026. Run the website locally with Docker or Node.js using the instructions below.

## Run with Docker

Install and start Docker Desktop, then:

```sh
git clone https://github.com/hrc-stc/robot-commons.git
cd robot-commons
docker compose up --build -d
```

Open http://localhost:8080. Stop with `docker compose down`. See [DOCKER.md](DOCKER.md) for explanations and troubleshooting.

## Run without Docker

Use Node.js 20 or newer:

```sh
npm start
```

Open http://127.0.0.1:8080. No npm dependencies are needed to serve the site. Firebase sign-in and shared data require internet access.

## Features

- Bounties with success criteria, difficulty and demand estimates.
- One editable interest / difficulty signal per signed-in account.
- Runtime and task programs, Python attachments, GitHub and release links.
- Handoff ZIPs containing PROJECT.md, requirements, metadata and attached source.
- GitHub revision + YouTube behavior proof, human acceptance and completion points.
- Private attempts/workspaces and public contributions with Firestore rules.

The bounty author accepts another member’s proof. Each accepted member/bounty pair earns points once. Points have no cash value. Starter projects and briefs are illustrative. The website does not execute robot code or grant physical robot access.

## Firebase

The included public client configuration connects to `hrc-robot-commons`. Firebase Authentication and Firestore remain hosted services outside the Docker container. Localhost is authorized for sign-in. Service-account keys and private credentials must never enter the repository or image.

To use your own Firebase project, register a web app, enable Google sign-in, create Firestore, update `public/firebase-config.js` and `.firebaserc`, and deploy the rules. Keep Hosting disabled unless publication is intended. The following command publishes the website again and deploys database rules to an authorized project:

```sh
firebase deploy --only hosting,firestore:rules
```

## Checks

```sh
npm run check
npm test
```

The Firestore regression suite uses the emulator and isolated test accounts. See [STUDY_REQUIREMENTS.md](STUDY_REQUIREMENTS.md) for study scope.

## Source map

`public/p1.js` implements bounties/proofs/points, `programs.js` implements code handoffs, `store.js` connects Firebase, and `firestore.rules` controls database permissions. Edit the files under `public/` to change the website.
