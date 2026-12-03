# Run Robot Commons with Docker

A Dockerfile is a build recipe. Docker reads it to create an image containing the website and its web server. A container is a running instance of that image. Compose describes how to build and start it with one command.

Install Docker Desktop from https://www.docker.com/products/docker-desktop/ and start it. Then open a terminal in this repository:

```sh
docker compose up --build -d
```

Open http://localhost:8080. To stop:

```sh
docker compose down
```

After editing public files, rebuild with `docker compose up --build -d`. Check startup with `docker compose logs --tail=100`.

The container serves the website. Firebase Authentication and Firestore still provide sign-in and shared data over the internet. Existing public Firebase client configuration is included; it is not an administrative key. The container does not start Firebase emulators or deploy the site.

Localhost is an authorized sign-in domain. For another host, configure that exact domain in the Firebase Authentication console before sign-in can work. Do not place service account keys or private credentials in the image.

The web server runs without root, listens on port 8080, and Compose exposes it only on the local computer. This does not control or connect to Stretch.

## Project files

- Dockerfile: web-server image and website files.
- compose.yaml: port mapping and container settings.
- nginx.conf: web serving, cache and response headers.
- public/: editable HTML, CSS and JavaScript.
- firestore.rules: database permissions, deployed separately.

## Validation

GitHub Actions successfully built the Docker image, started the container, and checked HTTP responses for the website and its JavaScript modules. The authoring machine did not have Docker installed. Application logic checks passed; Firebase sign-in and shared-data interactions are separate from the container smoke test. Firestore rules have separate regression tests.

