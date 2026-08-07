# CI/CD Pipeline Documentation

## Overview

This project implements a complete CI/CD pipeline using GitHub Actions, Docker, Docker Hub, and an AWS EC2 instance.

The pipeline automatically builds, tests, packages, and deploys the Student Result Portal whenever changes are pushed to the `main` branch.

## CI/CD Architecture

The deployment flow is:

GitHub Repository
        |
        v
GitHub Actions
        |
        v
Build & Test
        |
        v
Build Docker Image
        |
        v
Push Image to Docker Hub
        |
        v
Deploy to AWS EC2
        |
        v
Running Student Result Portal


## Pipeline Stages

### 1. Build and Test

The `build-and-test` job:

- Checks out the source code
- Installs project dependencies
- Runs automated tests
- Builds the application
- Verifies that the application is ready for deployment

### 2. Push Docker Image

The `push-images` job:

- Builds the Docker image
- Tags the image
- Authenticates with Docker Hub using GitHub Secrets
- Pushes the image to Docker Hub

### 3. Deploy to EC2

The `deploy-ec2` job:

- Connects to the AWS EC2 instance using SSH
- Retrieves the latest project version
- Pulls the latest Docker image
- Updates the running containers
- Deploys the latest version of the application

## Deployment Environment

### Application

Student Result Portal

### Containerization

Docker

### CI/CD

GitHub Actions

### Cloud Infrastructure

AWS EC2

### Infrastructure as Code

Terraform

### Container Registry

Docker Hub

### Source Control

GitHub

## GitHub Secrets

Sensitive credentials are stored using GitHub Actions Secrets rather than being written directly into the workflow.

Examples include:

- EC2 host
- EC2 username
- EC2 SSH private key
- Docker Hub credentials

This prevents sensitive credentials from being exposed in the source code.

## Deployment History

### CI/CD Deployment #1

Commit:

`4607b58`

Message:

`Update CI/CD workflow for automatic EC2 deployment`

This deployment introduced the automated EC2 deployment workflow.

Pipeline:

Build and Test → Push Docker Image → Deploy to EC2

### CI/CD Deployment #2

Commit:

`19c514c`

Message:

`Fix docker deployment and API configuration`

This deployment fixed the Docker deployment and API configuration.

The complete pipeline successfully executed:

Build and Test → Push Images → Deploy EC2

All three stages completed successfully.

## Verification

After deployment, the application was verified through the EC2 public IP address.

The Student Result Portal successfully loaded and student results could be retrieved through the application.

The backend API was also tested directly to verify that the API was returning student information correctly.

## What This Project Demonstrates

This project demonstrates practical experience with:

- Git and GitHub
- GitHub Actions
- CI/CD automation
- Docker
- Docker image management
- Docker Hub
- AWS EC2
- SSH deployment
- Terraform
- Environment configuration
- GitHub Secrets
- Automated testing
- Deployment troubleshooting
- API configuration
- Linux server administration

## Lessons Learned

During development, the deployment initially encountered configuration and connectivity issues.

The deployment was then corrected and successfully automated.

The second successful deployment demonstrated that changes committed to GitHub could pass through the complete CI/CD pipeline and be deployed automatically to the EC2 server.

## Deployment Workflow

A simplified representation of the deployment process is:

Developer
   |
   | git push
   v
GitHub
   |
   v
GitHub Actions
   |
   +---- Build & Test
   |
   +---- Build Docker Image
   |
   +---- Push Image to Docker Hub
   |
   +---- SSH into EC2
   |
   +---- Pull latest image
   |
   +---- Restart containers
   |
   v
Production Application

## Conclusion

The project demonstrates an end-to-end containerized application deployment using modern DevOps practices.

The application source code is maintained in GitHub, the application is containerized using Docker, Docker images are stored in Docker Hub, infrastructure is provisioned using Terraform, and GitHub Actions automates testing and deployment to AWS EC2.