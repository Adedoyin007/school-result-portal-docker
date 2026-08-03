# 🎓 School Result Portal (Docker Edition)
A Dockerized web application that simulates a **Student Result Checking Portal** for **Bright Future College**. The application is containerized using **Docker** and served with **Nginx**, demonstrating modern containerization practices for deploying static web applications.
---
# 📖 Project Overview
This project demonstrates how to package and deploy a static website using Docker. Instead of installing and configuring a web server manually, the entire application is bundled into a Docker image, making it portable, lightweight, and easy to run on any system with Docker installed.
The application allows students to search for and view their examination results through an intuitive web interface.
---
# ✨ Features
- Student Result Checking Portal
- Responsive user interface
- Dynamic student result lookup using JavaScript
- Docker containerization
- Nginx web server
- Lightweight Alpine Linux base image
- Cross-platform deployment
- Fast startup and lightweight image
---
# 🛠 Technologies Used
- HTML5
- CSS3
- JavaScript
- JSON
- Docker
- Nginx
- Alpine Linux
- Git
- GitHub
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
      Bright Future College Portal
```
---
# 🚀 Getting Started
## Prerequisites
Ensure you have the following installed:
- Docker Desktop
- Docker Engine
- Git
---
# 📦 Clone the Repository
```bash
git clone https://github.com/Adedoyin007/school-result-portal-docker.git
```
```bash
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
# ▶️ Run the Docker Container
```bash
docker run -d -p 8080:80 --name school-result-portal-container school-result-portal
```
Verify the container:
```bash
docker ps
```
---
# 🌐 Access the Application
Open your browser and visit:
```text
http://localhost:8080
```
The Bright Future College Student Result Portal should now be running inside a Docker container.
---
# ☁️ Run Directly from Docker Hub
Instead of building the image yourself, you can pull it directly from Docker Hub.
Pull the image:
```bash
docker pull asiwaju007/school-result-portal:latest
```
Run the container:
```bash
docker run -d -p 8080:80 --name school-result-portal-container asiwaju007/school-result-portal:latest
```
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
_Add a screenshot of the application's home page._
---
## Student Result
_Add a screenshot showing a student's result._
---
## Docker Container Running
_Add a screenshot of the output from `docker ps`._
---
# 📚 Learning Outcomes
This project strengthened my understanding of:
- Docker fundamentals
- Docker images
- Docker containers
- Docker Hub
- Container networking
- Port mapping
- Nginx web server
- Static website hosting
- Git version control
- GitHub project management
- Working with Docker on WSL2
---
# 🔮 Future Improvements
- Add Docker Compose support
- Deploy the container to AWS EC2
- Deploy using Amazon ECS
- Deploy using Kubernetes
- Configure GitHub Actions CI/CD
- Add HTTPS using Nginx
- Add health checks
- Integrate Prometheus and Grafana monitoring
---
# 👨‍💻 Author
**Adedoyin Emmanuel**
Aspiring Cloud & DevOps Engineer
GitHub: https://github.com/Adedoyin007
Docker Hub: https://hub.docker.com/u/asiwaju007
---
# 📄 License
This project is licensed under the MIT License.