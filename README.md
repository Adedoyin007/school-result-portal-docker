# 🎓 School Result Portal (Docker Edition)

## CI/CD Pipeline

This project uses GitHub Actions to automate the application delivery process.

Every push to the `main` branch triggers the CI/CD pipeline:

```text
Build & Test
      ↓
Push Docker Image
      ↓
Deploy to AWS EC2


A Dockerized **Student Result Checking Portal** for **Bright Future College**, built with HTML, CSS, and JavaScript, and served using **Nginx** inside a Docker container.

This project demonstrates how to containerize a static web application, publish it to Docker Hub, and run it using either Docker or Docker Compose.

---

# 📖 Project Overview

The School Result Portal is a web application that enables students to search and view their examination results through a simple and responsive interface.

Unlike a traditional deployment that requires installing and configuring a web server manually, this version packages the application into a Docker image, making deployment consistent, portable, and easy across different environments.

---

# ✨ Features

- Student Result Checking Portal
- Responsive user interface
- Dynamic student result lookup
- Docker containerization
- Nginx web server
- Lightweight Alpine Linux image
- Docker Compose support
- Docker Hub deployment
- Cross-platform compatibility

---

# 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Docker
- Docker Compose
- Nginx
- Alpine Linux
- Git
- GitHub
- Docker Hub

---

# 📁 Project Structure

```text
school-result-portal-docker/
│
├── app/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── students.json
│   └── assets/
│
├── demo/
├── diagrams/
├── docs/
├── screenshots/
├── terraform/
│
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── README.md
└── LICENSE
```

---

# 🐳 Docker Architecture

```text
               Browser
                   │
                   ▼
        Docker Container
                   │
                   ▼
           Nginx Web Server
                   │
                   ▼
 Bright Future College Result Portal
```

---

# 🚀 Getting Started

## Prerequisites

Install the following:

- Docker Desktop
- Docker Engine
- Docker Compose
- Git

---

# 📥 Clone the Repository

```bash
git clone https://github.com/Adedoyin007/school-result-portal-docker.git

cd school-result-portal-docker
```

---

# 🔨 Build the Docker Image

```bash
docker build -t school-result-portal .
```

Verify the image:

```bash
docker images
```

---

# ▶️ Run Using Docker

```bash
docker run -d \
-p 8080:80 \
--name school-result-portal-container \
school-result-portal
```

Check running containers:

```bash
docker ps
```

---

# 🐳 Run Using Docker Compose

Start the application:

```bash
docker compose up -d
```

View running containers:

```bash
docker ps
```

Stop the application:

```bash
docker compose down
```

---

# 🔐 CI/CD & Deployment Secrets

To deploy automatically to AWS EC2 and push images to Docker Hub, set these GitHub Secrets:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `EC2_HOST`
- `EC2_USER`
- `EC2_SSH_KEY`

The GitHub Actions workflow builds and tests the backend, pushes two images to Docker Hub, and deploys the frontend and backend containers to your EC2 host.

---

# ☁️ Run Directly from Docker Hub

Instead of building the image locally, pull it directly from Docker Hub.

Pull the image:

```bash
docker pull asiwaju007/school-result-portal:latest
```

Run it:

```bash
docker run -d \
-p 8080:80 \
--name school-result-portal-container \
asiwaju007/school-result-portal:latest
```

---

# 🌐 Access the Application

Open your browser:

```text
http://localhost:8080
```

You should now see the Bright Future College Student Result Portal.

---

# 🛑 Stop the Container

```bash
docker stop school-result-portal-container
```

---

# 🗑 Remove the Container

```bash
docker rm school-result-portal-container
```

---

# 🧹 Remove the Docker Image

```bash
docker rmi school-result-portal
```

---

# 📷 Screenshots

## Home Page

_Add homepage screenshot here._

---

## Student Result

_Add result page screenshot here._

---

## Docker Container Running

_Add screenshot of `docker ps`._

---

# 📚 Learning Outcomes

This project helped me develop practical experience with:

- Docker
- Docker Images
- Docker Containers
- Docker Hub
- Docker Compose
- Container Networking
- Port Mapping
- Nginx
- Static Website Hosting
- Git & GitHub
- WSL2
- Linux Command Line

---

# 🔮 Future Improvements

- Deploy container to AWS EC2
- Deploy using Amazon ECS
- Kubernetes deployment
- GitHub Actions CI/CD
- HTTPS with Nginx
- Health Checks
- Multi-stage Docker builds
- Monitoring with Prometheus & Grafana

---

# 👨‍💻 Author

**Adedoyin Emmanuel**

Aspiring Cloud & DevOps Engineer

GitHub

https://github.com/Adedoyin007

Docker Hub

https://hub.docker.com/u/asiwaju007

---

# 📄 License

This project is licensed under the MIT License.