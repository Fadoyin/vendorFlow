# VendorFlow Platform - Simplified Architecture Diagram

```mermaid
graph TB
    %% Users
    subgraph "👥 Users"
        ADMIN[Admin Users]
        VENDOR[Vendor Users]
        SUPPLIER[Supplier Users]
    end

    %% Frontend
    subgraph "🎨 Frontend (Next.js)"
        UI[React UI Components]
        AUTH[Authentication]
        DASH[Dashboards]
    end

    %% API Gateway
    subgraph "🔧 Backend API (NestJS)"
        API[API Gateway]
        
        subgraph "Business Modules"
            USER_MGMT[User Management]
            VENDOR_MGMT[Vendor Management]
            SUPPLIER_MGMT[Supplier Management]
            INVENTORY[Inventory Management]
            ORDERS[Order Management]
            PAYMENTS[Payment Processing]
            FORECASTING[Forecasting]
        end
        
        subgraph "Security & Services"
            JWT[JWT Authentication]
            RBAC[Role-Based Access]
            EMAIL[Email Service]
            STRIPE[Stripe Integration]
        end
    end

    %% ML Service
    subgraph "🤖 ML Service (FastAPI)"
        ML[Machine Learning API]
        FORECAST[Demand Forecasting]
        ANALYTICS[Analytics Engine]
    end

    %% Databases
    subgraph "💾 Data Layer"
        MONGO[(MongoDB<br/>Primary Database)]
        REDIS[(Redis<br/>Cache & Sessions)]
    end

    %% External Services
    subgraph "🌐 External Services"
        AWS[AWS Services]
        STRIPE_EXT[Stripe Gateway]
        EMAIL_SVC[Email Service]
    end

    %% Infrastructure
    subgraph "☁️ AWS Infrastructure"
        ECS[ECS Containers]
        ALB[Load Balancer]
        CDN[CloudFront CDN]
        VPC[VPC Network]
    end

    %% User connections
    ADMIN --> CDN
    VENDOR --> CDN
    SUPPLIER --> CDN
    
    %% Frontend flow
    CDN --> ALB
    ALB --> UI
    UI --> API
    
    %% Backend connections
    API --> USER_MGMT
    API --> VENDOR_MGMT
    API --> SUPPLIER_MGMT
    API --> INVENTORY
    API --> ORDERS
    API --> PAYMENTS
    API --> FORECASTING
    
    %% Security
    API --> JWT
    API --> RBAC
    
    %% Services
    API --> EMAIL
    API --> STRIPE
    FORECASTING --> ML
    
    %% ML Service
    ML --> FORECAST
    ML --> ANALYTICS
    
    %% Database connections
    USER_MGMT --> MONGO
    VENDOR_MGMT --> MONGO
    SUPPLIER_MGMT --> MONGO
    INVENTORY --> MONGO
    ORDERS --> MONGO
    PAYMENTS --> MONGO
    FORECASTING --> MONGO
    
    %% Cache
    JWT --> REDIS
    RBAC --> REDIS
    
    %% External services
    STRIPE --> STRIPE_EXT
    EMAIL --> EMAIL_SVC
    ML --> AWS
    
    %% Infrastructure
    API --> ECS
    UI --> ECS
    ML --> ECS
    ECS --> VPC

    %% Styling
    classDef userClass fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    classDef frontendClass fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    classDef backendClass fill:#e8f5e8,stroke:#388e3c,stroke-width:2px
    classDef mlClass fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    classDef dataClass fill:#fce4ec,stroke:#c2185b,stroke-width:2px
    classDef externalClass fill:#e0f2f1,stroke:#00796b,stroke-width:2px
    classDef infraClass fill:#f1f8e9,stroke:#689f38,stroke-width:2px

    class ADMIN,VENDOR,SUPPLIER userClass
    class UI,AUTH,DASH frontendClass
    class API,USER_MGMT,VENDOR_MGMT,SUPPLIER_MGMT,INVENTORY,ORDERS,PAYMENTS,FORECASTING,JWT,RBAC,EMAIL,STRIPE backendClass
    class ML,FORECAST,ANALYTICS mlClass
    class MONGO,REDIS dataClass
    class AWS,STRIPE_EXT,EMAIL_SVC externalClass
    class ECS,ALB,CDN,VPC infraClass
```
