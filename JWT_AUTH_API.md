# JWT Authentication API Documentation

## Overview

Complete JWT-based authentication system with signup, login, token verification, and password reset functionality.

## Endpoints

### 1. POST `/api/auth/signup`

Register a new user with email, password, and role.

**Request Body:**

```json
{
  "email": "student@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "role": 0
}
```

**Role Values:**

- `0` = Student
- `1` = Teacher
- `2` = Admin

**Response:**

```json
{
  "message": "User registered successfully. Please login."
}
```

**Error Responses:**

- Passwords don't match: `"Passwords do not match"`
- Email already exists: `"Email already registered"`
- Invalid role: `"Invalid role. Role must be 0 (Student), 1 (Teacher), or 2 (Admin)"`

---

### 2. POST `/api/auth/login`

Login with email and password. If `rememberMe` is true, returns JWT token and user data.

**Request Body:**

```json
{
  "email": "student@example.com",
  "password": "password123",
  "rememberMe": true
}
```

**Response (rememberMe = true):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "email": "student@example.com",
  "role": 0,
  "userData": {
    "studentsId": "CE22018",
    "studentName": "John Doe",
    "department": "CSE",
    ...
  },
  "message": "Login successful"
}
```

**Response (rememberMe = false):**

```json
{
  "token": null,
  "email": "student@example.com",
  "role": 0,
  "userData": {
    "studentsId": "CE22018",
    "studentName": "John Doe",
    ...
  },
  "message": "Login successful"
}
```

**Behavior:**

- If `role = 0` (Student): Fetches data from `students` table using `userId`
- If `role = 1 or 2` (Teacher/Admin): Fetches data from `teachers` table using `userId`
- `userData` will be `null` if user hasn't linked their student/teacher ID

**Error Responses:**

- Email not found: `"Email not found"`
- Wrong password: `"Invalid password"`

---

### 3. GET `/api/auth/verify`

Verify if a JWT token is valid and not expired.

**Request Headers:**

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (Valid Token):**

```json
{
  "email": "student@example.com",
  "role": 0,
  "message": "Token is valid"
}
```

**Error Responses:**

- No token: `"Token is required"`
- Invalid/expired: `"Invalid or expired token"`
- Verification failed: `"Token verification failed"`

---

### 4. PUT `/api/auth/forgot`

Update user password (forgot password functionality).

**Request Body:**

```json
{
  "email": "student@example.com",
  "newPassword": "newPassword123",
  "confirmPassword": "newPassword123"
}
```

**Response:**

```json
{
  "message": "Password updated successfully"
}
```

**Error Responses:**

- Passwords don't match: `"Passwords do not match"`
- Email not found: `"Email not found"`

---

## JWT Token Details

**Token Expiration:**

- Default: 24 hours (86400000 ms)
- Remember Me: 7 days (604800000 ms)

**Token Claims:**

- `sub` (subject): User email
- `role`: User role (0, 1, or 2)
- `iat` (issued at): Token creation timestamp
- `exp` (expiration): Token expiration timestamp

**Token Format:**

```
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjowLCJzdWIiOiJzdHVkZW50QGV4YW1wbGUuY29tIiwiaWF0IjoxNjk5NDU2Nzg5LCJleHAiOjE2OTk1NDMxODl9.signature
```

---

## Database Schema

### `users` table

```sql
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role INTEGER NOT NULL,
  user_id VARCHAR(10)  -- References students_id or teachers_id
);
```

---

## Security Notes

1. **Password Hashing**: All passwords are hashed using BCrypt
2. **JWT Secret**: Configured in `application.properties` as `jwt.secret`
3. **HTTPS**: Should be used in production to prevent token interception
4. **Token Storage**: Frontend should store token securely (httpOnly cookies or secure storage)

---

## Configuration (application.properties)

```properties
jwt.secret=bXlTZWNyZXRLZXlGb3JKV1RUb2tlbkdlbmVyYXRpb25BbmRWYWxpZGF0aW9uMTIzNDU=
jwt.expiration=86400000
jwt.remember-me-expiration=604800000
```

---

## Frontend Integration Example

### Signup

```javascript
const signup = async (email, password, confirmPassword, role) => {
  const response = await fetch("http://localhost:8082/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, confirmPassword, role }),
  });
  return response.json();
};
```

### Login

```javascript
const login = async (email, password, rememberMe) => {
  const response = await fetch("http://localhost:8082/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, rememberMe }),
  });
  const data = await response.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
};
```

### Verify Token

```javascript
const verifyToken = async () => {
  const token = localStorage.getItem("token");
  const response = await fetch("http://localhost:8082/api/auth/verify", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.json();
};
```

### Forgot Password

```javascript
const forgotPassword = async (email, newPassword, confirmPassword) => {
  const response = await fetch("http://localhost:8082/api/auth/forgot", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, newPassword, confirmPassword }),
  });
  return response.json();
};
```

---

## Testing the API

### 1. Signup

```bash
curl -X POST http://localhost:8082/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "test123",
    "confirmPassword": "test123",
    "role": 0
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "test123",
    "rememberMe": true
  }'
```

### 3. Verify Token

```bash
curl -X GET http://localhost:8082/api/auth/verify \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 4. Forgot Password

```bash
curl -X PUT http://localhost:8082/api/auth/forgot \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "newPassword": "newpass123",
    "confirmPassword": "newpass123"
  }'
```
