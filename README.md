# 🎓 School Result Portal (Dockerized)

A Dockerized web application that simulates a student result checking portal for **Bright Future College**. The application is packaged using Docker and served with **Nginx**, making it portable, lightweight, and easy to deploy across different environments.

---

## 📖 Project Overview

This project demonstrates how to containerize a static web application using Docker. The application allows users to check student examination results through an intuitive web interface.

Instead of installing a web server manually, the application is packaged into a Docker image, ensuring that it runs consistently on any machine with Docker installed.

---

## 🚀 Features

- Student Result Checking Portal
- Responsive user interface
- Docker containerization
- Nginx web server
- Lightweight Alpine Linux image
- Runs on any operating system with Docker
- Fast deployment using a single command

---

## 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript
- Docker
- Nginx
- Alpine Linux
- Git
- GitHub

---

## 📁 Project Structure

```
school-result-portal-docker/
│
├── app/
│   ├── index.html
│   ├── assets/
│   ├── css/
│   ├── js/
│   └── students.json
│
├── docs/
├── diagrams/
├── screenshots/
├── terraform/
├── Dockerfile
├── README.md
└── LICENSE
```

---

## 🐳 Docker Architecture

```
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

## 📦 Docker Image

Build the Docker image

```bash
docker build -t school-result-portal .
```

Verify the image

```bash
docker images
```

Run the container

```bash
docker run -d -p 8080:80 --name school-result-portal-container school-result-portal
```

View running containers

```bash
docker ps
```

Stop the container

```bash
docker stop school-result-portal-container
```

Remove the container

```bash
docker rm school-result-portal-container
```

---

## ▶️ Running the Application

Open your browser and visit

```
http://localhost:8080
```

The Bright Future College Student Result Portal should load successfully.

---

## 📷 Screenshots

### Home Page

_Add a screenshot of the homepage here._

### Student Result

_Add a screenshot showing a student's result._

### Docker Container

_Add a screenshot of `docker ps`._

---

## 📚 What I Learned

Through this project I learned how to:

- Build Docker images
- Write a Dockerfile
- Containerize a static web application
- Serve applications with Nginx
- Run Docker containers
- Map container ports to host ports
- Push projects to GitHub
- Work with Docker on WSL2

---

## 🔮 Future Improvements

- Deploy to AWS EC2 using Docker
- Push image to Docker Hub
- Add Docker Compose
- Deploy with Kubernetes
- Configure GitHub Actions CI/CD
- Add HTTPS with Nginx
- Monitor containers with Prometheus and Grafana

---

## 👨‍💻 Author

**Adedoyin Emmanuel**

Aspiring Cloud & DevOps Engineer

GitHub:
https://github.com/Adedoyin007

---

## 📄 License

This project is licensed under the MIT License.