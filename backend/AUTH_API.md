# Authentication API Documentation

## Overview

Complete JWT-based authentication system with MongoDB for user signup, login, and profile management.

## Features

- ✅ User Registration (Signup)
- ✅ User Login with JWT
- ✅ Password Hashing with bcryptjs
- ✅ Phone Number Validation
- ✅ User Profile Retrieval
- ✅ Logout Support

## API Endpoints

### 1. Signup

**POST** `/api/auth/signup`

Create a new user account.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 8130462335",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "67890abcdef123456",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 8130462335"
  }
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "User with this email or phone already exists"
}
```

---

### 2. Login

**POST** `/api/auth/login`

Login with email and password.

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "67890abcdef123456",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 8130462335"
  }
}
```

**Error Response (401):**

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 3. Get User Profile

**GET** `/api/auth/profile`

Retrieve current user profile (requires authentication).

**Headers:**

```
Authorization: Bearer <token>
```

**Success Response (200):**

```json
{
  "success": true,
  "user": {
    "id": "67890abcdef123456",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 8130462335"
  }
}
```

**Error Response (401):**

```json
{
  "success": false,
  "message": "Invalid token"
}
```

---

### 4. Logout

**POST** `/api/auth/logout`

Logout user (token invalidated on frontend).

**Success Response (200):**

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## Frontend Usage

### Signup Component

```tsx
import { Signup } from "./components/Signup";

<Signup
  onSignupSuccess={() => console.log("Signed up!")}
  onLoginClick={() => console.log("Switch to login")}
/>;
```

### Login Component

```tsx
import { Login } from "./components/Login";

<Login
  onLoginSuccess={() => console.log("Logged in!")}
  onSignupClick={() => console.log("Switch to signup")}
/>;
```

### Auth Modal

```tsx
import { AuthModal } from "./components/AuthModal";

const [authOpen, setAuthOpen] = useState(false);

<AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />;
```

---

## Token Management

### Storing Token

```typescript
// After successful login/signup
localStorage.setItem("authToken", response.token);
localStorage.setItem("user", JSON.stringify(response.user));
```

### Using Token in Requests

```typescript
const token = localStorage.getItem("authToken");
const headers = {
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
};

fetch("http://localhost:5000/api/auth/profile", { headers });
```

### Clearing Token

```typescript
// On logout
localStorage.removeItem("authToken");
localStorage.removeItem("user");
```

---

## Validation Rules

### Email

- Must be valid email format
- Must be unique in database

### Phone

- Must be valid phone format
- Must be unique in database
- Supports: +91 8130462335, (123) 456-7890, etc.

### Password

- Minimum 6 characters
- Must match confirmPassword on signup

### Name

- Required field
- Trimmed of whitespace

---

## Error Handling

### Common Errors

| Status | Message                             | Solution                       |
| ------ | ----------------------------------- | ------------------------------ |
| 400    | Please provide all required fields  | Fill all fields in form        |
| 400    | Passwords do not match              | Ensure passwords are identical |
| 400    | User with this email already exists | Use different email            |
| 401    | Invalid email or password           | Check credentials              |
| 401    | Invalid token                       | Login again                    |
| 500    | Internal server error               | Check backend logs             |

---

## Security Features

✅ Passwords hashed with bcryptjs (10 salt rounds)
✅ JWT tokens with 7-day expiration
✅ Email and phone uniqueness validation
✅ Secure token storage (localStorage)
✅ CORS protection enabled

---

## User Model

```typescript
interface IUser {
  id: ObjectId;
  name: string;
  email: string; // unique
  phone: string; // unique
  password: string; // hashed
  createdAt: Date;
  updatedAt: Date;
}
```

---

## Running the System

### Backend

```bash
# Start backend server
npm run server

# Backend runs on http://localhost:5000
```

### Frontend

```bash
# Start frontend (another terminal)
npm run dev

# Frontend runs on http://localhost:5173
```

---

## Testing with cURL

### Signup

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 8130462335",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Profile

```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer <YOUR_TOKEN_HERE>"
```

---

## Next Steps

1. ✅ Add role-based access control (admin, user)
2. ✅ Implement password reset functionality
3. ✅ Add email verification
4. ✅ Implement refresh tokens
5. ✅ Add forgot password flow
6. ✅ Two-factor authentication (2FA)
