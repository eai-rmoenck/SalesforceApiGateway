# SalesforceApiGateway

An Express.js API Gateway service that exposes endpoints for external applications to call, proxying requests through to Salesforce. Deployed to AWS App Runner via Amazon ECR.

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/)
- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html) configured with valid credentials (`aws configure`)
- [Terraform](https://developer.hashicorp.com/terraform/install) (optional, for infrastructure management)
- Node.js 20+

## Local Development

```bash
npm install
npm start
# Health check: http://localhost:8080/health
```

## Local Docker

```bash
docker build -t salesforce-api-gateway .
docker run -p 8080:8080 salesforce-api-gateway

# Health check:
curl http://localhost:8080/health
```

## Infrastructure with Terraform

```bash
cd terraform
terraform init
terraform plan
terraform apply
terraform destroy
```

After `terraform apply`:

```bash
terraform output
```

## Deploy

```bash
cd terraform && terraform output ecr_repository_url
# Use the URL from above as <ECR_REPO_URL>

aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <ECR_REPO_URL>
docker build --platform linux/amd64 -t salesforce-api-gateway .
docker tag salesforce-api-gateway:latest <ECR_REPO_URL>:latest
docker push <ECR_REPO_URL>:latest
```

## AWS Resources

| Resource | Name |
|----------|------|
| ECR Repository | `salesforce-api-gateway` |
| App Runner Service | `salesforce-api-gateway` |
| IAM Role | `salesforce-api-gateway-apprunner-ecr-role` |
