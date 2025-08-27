# 🔐 Authentication System Setup Guide

## Overview

This guide explains how to set up and use the merged authentication system between the frontend and backend. The system provides:

- **User Registration & Login** with JWT tokens
- **Role-based Access Control** (Admin, Vendor, Supplier)
- **Protected Routes** with authentication guards
- **Secure Token Management** with automatic refresh
- **Form Validation** and error handling

## 🚀 Quick Start

### 1. Environment Setup

Copy the environment file and configure your backend URL:

```bash
cp env.example .env.local
```

Edit `.env.local` and set your backend API URL:
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 2. Start the Backend

Make sure your NestJS backend is running:

```bash
cd ../backend
npm run start:dev
```

The backend should be running on `http://localhost:3001`

### 3. Start the Frontend

In a new terminal, start the frontend:

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🏗️ Architecture

### Frontend Components

```
src/
├── services/
│   ├── api.ts              # HTTP API service
│   └── auth.service.ts     # Authentication service
├── hooks/
│   └── useAuth.ts         # Authentication hook
├── components/auth/
│   └── AuthGuard.tsx      # Route protection
├── store/
│   └── index.ts           # Zustand state management
└── app/
    ├── auth/page.tsx      # Login/Register page
    └── dashboard/page.tsx # Protected dashboard
```

### Backend Endpoints

```
POST /auth/register         # User registration
POST /auth/login           # User login
POST /auth/refresh         # Token refresh
POST /auth/forgot-password # Password reset request
POST /auth/reset-password  # Password reset
GET  /auth/profile         # Get user profile
PUT  /auth/profile         # Update user profile
POST /auth/change-password # Change password
```

## 🔧 Usage Examples

### 1. Basic Authentication

```tsx
import { useAuth } from '@/hooks/useAuth'

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth()

  if (!isAuthenticated) {
    return <div>Please log in</div>
  }

  return (
    <div>
      <h1>Welcome, {user?.firstName}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

### 2. Protected Routes

```tsx
import AuthGuard from '@/components/auth/AuthGuard'

function AdminPage() {
  return (
    <AuthGuard requiredRole="admin">
      <div>Admin-only content</div>
    </AuthGuard>
  )
}
```

### 3. Role-based Access

```tsx
import { useAuth } from '@/hooks/useAuth'

function Dashboard() {
  const { isAdmin, isVendor, isSupplier } = useAuth()

  if (isAdmin) {
    return <AdminDashboard />
  }

  if (isVendor) {
    return <VendorDashboard />
  }

  if (isSupplier) {
    return <SupplierDashboard />
  }

  return <DefaultDashboard />
}
```

### 4. Form Handling

```tsx
import { useAuth } from '@/hooks/useAuth'

function LoginForm() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const result = await login(email, password)
    if (result.success) {
      // Redirect to dashboard
      router.push('/dashboard')
    } else {
      // Show error message
      setError(result.message)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit">Login</button>
    </form>
  )
}
```

## 🛡️ Security Features

### 1. JWT Token Management

- **Automatic Storage**: Tokens are stored in localStorage
- **Automatic Refresh**: Tokens are refreshed before expiration
- **Secure Headers**: All API requests include the auth token
- **Automatic Logout**: Invalid tokens trigger automatic logout

### 2. Route Protection

- **Authentication Required**: Unauthenticated users are redirected to login
- **Role-based Access**: Routes can require specific user roles
- **Automatic Redirects**: Users are redirected to appropriate dashboards

### 3. Form Validation

- **Client-side Validation**: Real-time form validation
- **Server-side Validation**: Backend validation with error messages
- **Error Handling**: User-friendly error messages and feedback

## 🔄 State Management

### Zustand Store

The authentication state is managed using Zustand:

```tsx
interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (user: User, token: string) => void
  logout: () => void
  setLoading: (loading: boolean) => void
}
```

### Persistent Storage

User data and tokens are persisted across browser sessions:

```tsx
// Automatically restored on page load
const { user, token } = useAuthStore()
```

## 🚨 Error Handling

### API Errors

The system automatically handles various error scenarios:

- **Network Errors**: Connection issues and timeouts
- **Authentication Errors**: Invalid credentials and expired tokens
- **Validation Errors**: Form validation failures
- **Server Errors**: Backend service issues

### User Feedback

Users receive clear feedback for all actions:

- **Success Messages**: Confirmation of successful operations
- **Error Messages**: Clear explanation of what went wrong
- **Loading States**: Visual feedback during operations
- **Form Validation**: Real-time validation feedback

## 🔧 Configuration Options

### Environment Variables

```bash
# Required
NEXT_PUBLIC_API_URL=http://localhost:3001

# Optional
NEXT_PUBLIC_AUTH_ENABLED=true
NEXT_PUBLIC_ENABLE_ML_FEATURES=true
NEXT_PUBLIC_ENABLE_REAL_TIME=true
```

### Customization

You can customize various aspects of the authentication system:

- **Token Expiry**: Configure in backend JWT settings
- **Password Requirements**: Set in backend validation
- **Role Permissions**: Define in backend user schema
- **UI Styling**: Modify component styles and themes

## 🧪 Testing

### Manual Testing

1. **Registration Flow**:
   - Navigate to `/auth`
   - Click "Sign up"
   - Fill out the registration form
   - Verify successful registration

2. **Login Flow**:
   - Navigate to `/auth`
   - Enter credentials
   - Verify successful login and redirect

3. **Protected Routes**:
   - Try accessing `/dashboard` without authentication
   - Verify redirect to login page
   - Login and verify access granted

4. **Role-based Access**:
   - Test different user roles
   - Verify appropriate access levels
   - Test unauthorized access attempts

### Automated Testing

```bash
# Run frontend tests
npm run test

# Run specific auth tests
npm run test -- --testNamePattern="auth"
```

## 🚀 Deployment

### Production Configuration

1. **Update Environment Variables**:
   ```bash
   NEXT_PUBLIC_API_URL=https://your-api-domain.com
   ```

2. **Build the Application**:
   ```bash
   npm run build
   npm run start
   ```

3. **Verify Security**:
   - HTTPS enabled
   - Secure cookie settings
   - CORS properly configured
   - Rate limiting enabled

## 🔍 Troubleshooting

### Common Issues

1. **CORS Errors**:
   - Ensure backend CORS is configured for frontend domain
   - Check environment variables

2. **Authentication Failures**:
   - Verify backend is running
   - Check API URL configuration
   - Verify user credentials

3. **Token Issues**:
   - Clear localStorage and re-login
   - Check backend JWT configuration
   - Verify token expiry settings

4. **Route Protection Issues**:
   - Check AuthGuard component usage
   - Verify role requirements
   - Check authentication state

### Debug Mode

Enable debug logging:

```tsx
// In your component
const { user, isAuthenticated, isLoading } = useAuth()
console.log('Auth State:', { user, isAuthenticated, isLoading })
```

## 📚 Additional Resources

- [Next.js Authentication](https://nextjs.org/docs/authentication)
- [NestJS Authentication](https://docs.nestjs.com/security/authentication)
- [JWT Best Practices](https://jwt.io/introduction)
- [Zustand Documentation](https://github.com/pmndrs/zustand)

## 🤝 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the console for error messages
3. Verify backend and frontend configurations
4. Check network requests in browser dev tools
5. Review authentication state in Redux dev tools

---

**Happy coding! 🚀**
