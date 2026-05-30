# AWS Deployment Readiness Report

This report outlines containerization details and cloud architecture instructions to deploy our application to AWS Amplify and AWS backend container services (ECS Fargate, App Runner, EC2).

---

## ⚛️ Frontend: AWS Amplify Deployment

AWS Amplify provides automated CI/CD for our static React SPA.

### 1. Build Manifest (`amplify.yml`)
We have defined a secure, highly optimized continuous delivery build spec inside the `frontend/` directory:
- **Build Phases**: Configures package caching to optimize build runs, executes clean dependencies installation (`npm ci`), and compiles static production bundles (`npm run build`).
- **Target Distribution**: Distributes files under `dist/` across worldwide CloudFront edge locations.

### 2. Required Environment Configurations
Configure these custom variables within the **AWS Amplify Console**:
- `VITE_API_BASE_URL`: The active secure URL pointing to your deployed backend (e.g. `https://api.yourdomain.com`).
- `VITE_USE_MOCK`: Set to `false` in production (or `true` to showcase instant mock generation offline).

---

## 🐍 Backend: AWS Container Deployments

We utilize a secure, multi-stage `Dockerfile` utilizing a `python:3.11-slim` builder to compile and host the FastAPI service.

### 1. AWS ECS Fargate (Recommended)
Fargate allows serverless container execution with automated CPU scaling:
- **Container Registry**: Push the compiled Docker image to **AWS ECR**:
  ```bash
  aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <ecr_repo_url>
  docker build -t ai-agent-backend ./backend
  docker tag ai-agent-backend:latest <ecr_repo_url>/ai-agent-backend:latest
  docker push <ecr_repo_url>/ai-agent-backend:latest
  ```
- **Task Definition**: Setup standard ECS Task configurations:
  - Fargate launch type with `0.5 vCPU` and `1 GB RAM`.
  - Expose port `8000`.
  - Securely fetch `OPENAI_API_KEY` from **AWS Systems Manager Parameter Store** or **Secrets Manager** instead of hardcoding.
- **Service & Load Balancer**: Deploy inside private subnets behind an **Application Load Balancer (ALB)**, routing TLS/HTTPS traffic on port 443 down to port 8000.

### 2. AWS App Runner
App Runner offers instant container serving with automatic provisioning and SSL configuration:
- Point App Runner directly to the backend **AWS ECR** image tag.
- Specify port `8000` for application routing.
- Set environment variables (`OPENAI_API_KEY`) within the App Runner console configuration panel.
- AWS automatically handles routing, deployments, and provides a secure HTTPS endpoint.

### 3. AWS EC2 (Virtual Machines)
For standard deployments using EC2 instances:
1. Provision a standard `t3.medium` Ubuntu instance in a public subnet, configured with an Elastic IP.
2. Install Docker and Docker Compose on the instance:
   ```bash
   sudo apt-get update && sudo apt-get install -y docker.io docker-compose
   ```
3. Clone this repository, navigate to the root directory, and launch using our production compose profile:
   ```bash
   docker-compose up -d --build
   ```
4. Configure the EC2 Security Group to allow inbound traffic on ports `80` (React Frontend Nginx container) and `8000` (FastAPI backend container).
