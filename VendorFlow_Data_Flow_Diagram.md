# VendorFlow Platform - Data Flow Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (Next.js)
    participant A as API Gateway (NestJS)
    participant M as ML Service (FastAPI)
    participant D as MongoDB
    participant R as Redis
    participant E as External Services

    Note over U,E: User Authentication Flow
    U->>F: Login Request
    F->>A: POST /auth/login
    A->>D: Validate Credentials
    D-->>A: User Data
    A->>R: Store Session
    A-->>F: JWT Token + User Info
    F-->>U: Redirect to Dashboard

    Note over U,E: Order Creation Flow
    U->>F: Create Order
    F->>A: POST /orders
    A->>A: Validate & Authorize
    A->>D: Save Order
    A->>E: Send Notifications
    A-->>F: Order Created
    F-->>U: Success Message

    Note over U,E: Forecasting Flow
    U->>F: Request Forecast
    F->>A: GET /forecasting/generate
    A->>M: POST /forecast
    M->>D: Fetch Historical Data
    D-->>M: Time Series Data
    M->>E: AWS Forecast API
    E-->>M: ML Predictions
    M->>D: Save Forecast Results
    M-->>A: Forecast Data
    A-->>F: Forecast Response
    F-->>U: Display Forecast

    Note over U,E: Payment Processing Flow
    U->>F: Process Payment
    F->>A: POST /payments/process
    A->>E: Stripe API Call
    E-->>A: Payment Result
    A->>D: Update Payment Status
    A->>E: Send Receipt Email
    A-->>F: Payment Confirmation
    F-->>U: Success Notification
```
