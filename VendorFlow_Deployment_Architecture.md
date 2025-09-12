# VendorFlow Platform - Deployment Architecture

```mermaid
graph TB
    %% Internet
    subgraph "🌐 Internet"
        USERS[Users]
    end

    %% AWS Cloud
    subgraph "☁️ AWS Cloud"
        %% CDN
        subgraph "CDN Layer"
            CF[CloudFront CDN]
        end

        %% Load Balancer
        subgraph "Load Balancing"
            ALB[Application Load Balancer]
            WAF[AWS WAF]
        end

        %% ECS Cluster
        subgraph "ECS Cluster"
            subgraph "Frontend Service"
                FE1[Frontend Container 1]
                FE2[Frontend Container 2]
                FE3[Frontend Container N]
            end
            
            subgraph "Backend Service"
                BE1[Backend Container 1]
                BE2[Backend Container 2]
                BE3[Backend Container N]
            end
            
            subgraph "ML Service"
                ML1[ML Container 1]
                ML2[ML Container 2]
            end
        end

        %% Database Layer
        subgraph "Database Layer"
            MONGO_CLUSTER[(MongoDB Atlas<br/>Cluster)]
            REDIS_CLUSTER[(Redis Cluster)]
        end

        %% External Services
        subgraph "AWS Services"
            S3[AWS S3<br/>File Storage]
            SES[AWS SES<br/>Email Service]
            FORECAST[AWS Forecast<br/>ML Service]
            SECRETS[AWS Secrets Manager]
            IAM[AWS IAM]
        end

        %% Monitoring
        subgraph "Monitoring"
            CW[CloudWatch]
            LOGS[CloudWatch Logs]
            METRICS[CloudWatch Metrics]
        end

        %% VPC
        subgraph "VPC"
            subgraph "Public Subnets"
                ALB_SUBNET[Load Balancer Subnet]
            end
            
            subgraph "Private Subnets"
                ECS_SUBNET[ECS Service Subnet]
                DB_SUBNET[Database Subnet]
            end
            
            subgraph "Security Groups"
                ALB_SG[ALB Security Group]
                ECS_SG[ECS Security Group]
                DB_SG[Database Security Group]
            end
        end
    end

    %% External Services
    subgraph "🌍 External Services"
        STRIPE[Stripe Payment Gateway]
        EMAIL_PROVIDER[Email Provider]
    end

    %% User Flow
    USERS --> CF
    CF --> WAF
    WAF --> ALB
    ALB --> FE1
    ALB --> FE2
    ALB --> FE3

    %% Frontend to Backend
    FE1 --> BE1
    FE2 --> BE2
    FE3 --> BE3

    %% Backend to ML
    BE1 --> ML1
    BE2 --> ML2

    %% Database Connections
    BE1 --> MONGO_CLUSTER
    BE2 --> MONGO_CLUSTER
    BE3 --> MONGO_CLUSTER
    ML1 --> MONGO_CLUSTER
    ML2 --> MONGO_CLUSTER

    %% Cache Connections
    BE1 --> REDIS_CLUSTER
    BE2 --> REDIS_CLUSTER
    BE3 --> REDIS_CLUSTER

    %% AWS Services
    BE1 --> S3
    BE2 --> S3
    BE3 --> S3
    BE1 --> SES
    BE2 --> SES
    BE3 --> SES
    ML1 --> FORECAST
    ML2 --> FORECAST
    BE1 --> SECRETS
    BE2 --> SECRETS
    BE3 --> SECRETS

    %% External Services
    BE1 --> STRIPE
    BE2 --> STRIPE
    BE3 --> STRIPE
    SES --> EMAIL_PROVIDER

    %% Monitoring
    BE1 --> CW
    BE2 --> CW
    BE3 --> CW
    ML1 --> CW
    ML2 --> CW
    CW --> LOGS
    CW --> METRICS

    %% Security
    ALB --> ALB_SG
    FE1 --> ECS_SG
    FE2 --> ECS_SG
    FE3 --> ECS_SG
    BE1 --> ECS_SG
    BE2 --> ECS_SG
    BE3 --> ECS_SG
    ML1 --> ECS_SG
    ML2 --> ECS_SG
    MONGO_CLUSTER --> DB_SG
    REDIS_CLUSTER --> DB_SG

    %% Styling
    classDef userClass fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    classDef cdnClass fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    classDef lbClass fill:#e8f5e8,stroke:#388e3c,stroke-width:2px
    classDef containerClass fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    classDef dbClass fill:#fce4ec,stroke:#c2185b,stroke-width:2px
    classDef awsClass fill:#e0f2f1,stroke:#00796b,stroke-width:2px
    classDef externalClass fill:#f1f8e9,stroke:#689f38,stroke-width:2px
    classDef monitorClass fill:#fff8e1,stroke:#ffa000,stroke-width:2px
    classDef securityClass fill:#ffebee,stroke:#d32f2f,stroke-width:2px

    class USERS userClass
    class CF cdnClass
    class ALB,WAF lbClass
    class FE1,FE2,FE3,BE1,BE2,BE3,ML1,ML2 containerClass
    class MONGO_CLUSTER,REDIS_CLUSTER dbClass
    class S3,SES,FORECAST,SECRETS,IAM awsClass
    class STRIPE,EMAIL_PROVIDER externalClass
    class CW,LOGS,METRICS monitorClass
    class ALB_SG,ECS_SG,DB_SG securityClass
```
