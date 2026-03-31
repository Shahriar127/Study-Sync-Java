# JWT Token Payload Structure

## Overview

The JWT token now includes complete user data in its payload, eliminating the need for additional database calls to fetch user information after token validation.

## Token Generation

- **Location**: `JwtUtil.generateTokenWithUserData()`
- **When**: Generated during login when `rememberMe` is true
- **Expiration**:
  - Default: 24 hours (86400000 ms)
  - Remember Me: 7 days (604800000 ms)

## Payload Structure

### Standard Claims

```json
{
  "sub": "user@example.com", // Subject (email)
  "iat": 1699459200, // Issued At timestamp
  "exp": 1699545600, // Expiration timestamp
  "role": 0 // User role (0=Student, 1=Teacher, 2=Admin)
}
```

### Student Token Payload (role = 0)

```json
{
  "sub": "student@example.com",
  "iat": 1699459200,
  "exp": 1699545600,
  "role": 0,
  "userData": {
    "studentId": "2102006",
    "name": "John Doe",
    "email": "student@example.com",
    "phone": "01712345678",
    "department": "CSE",
    "year": "3",
    "address": "Dhaka, Bangladesh",
    "cgpa": 3.75,
    "creditsCompleted": 108,
    "totalCredits": 144,
    "currentSemester": 7,
    "picturePath": "https://s3.amazonaws.com/profile/student123.jpg"
  }
}
```

### Teacher/Admin Token Payload (role = 1 or 2)

```json
{
  "sub": "teacher@example.com",
  "iat": 1699459200,
  "exp": 1699545600,
  "role": 1,
  "userData": {
    "teacherId": "T001",
    "name": "Dr. Jane Smith",
    "email": "teacher@example.com",
    "phone": "01787654321",
    "department": "CSE",
    "address": "Dhaka, Bangladesh",
    "profilePath": "https://s3.amazonaws.com/profile/teacher001.jpg"
  }
}
```

## JWT Token Fields Explanation

### Standard JWT Claims

- **sub** (Subject): User's email address (unique identifier)
- **iat** (Issued At): Unix timestamp when token was created
- **exp** (Expiration): Unix timestamp when token expires
- **role**: Integer representing user role
  - `0` = Student
  - `1` = Teacher
  - `2` = Admin

### Student userData Fields

- **studentId**: Unique student identifier from database (students_id)
- **name**: Full name of the student (student_name)
- **email**: Student's email address (student_mail)
- **phone**: Contact number
- **department**: Academic department (e.g., "CSE", "EEE")
- **year**: Current academic year (e.g., "1", "2", "3", "4")
- **address**: Residential address
- **cgpa**: Cumulative Grade Point Average (0.0 - 4.0)
- **creditsCompleted**: Number of credits earned
- **totalCredits**: Total credits required for degree
- **currentSemester**: Current semester number
- **picturePath**: URL to profile picture (S3 or local path)

### Teacher/Admin userData Fields

- **teacherId**: Unique teacher identifier from database (teachers_id)
- **name**: Full name of the teacher (teachers_name)
- **email**: Teacher's email address
- **phone**: Contact number
- **department**: Department where teacher works
- **address**: Residential address
- **profilePath**: URL to profile picture (S3 or local path)

## How It Works

### Login Flow with JWT Payload

1. User submits login credentials (email, password, rememberMe)
2. Backend validates credentials against `users` table
3. Backend fetches complete user data from `students` or `teachers` table based on role
4. Backend creates a Map with all user data (excluding password)
5. JWT token is generated with user data embedded in payload
6. Token is returned to frontend (only if rememberMe=true)

### Extracting Data from Token

```java
// In JwtUtil.java
public Map<String, Object> extractUserData(String token) {
    Object userData = extractAllClaims(token).get("userData");
    if (userData instanceof Map) {
        return (Map<String, Object>) userData;
    }
    return null;
}
```

### Frontend Usage

```javascript
// Decode JWT token (using jwt-decode or similar library)
const decodedToken = jwtDecode(token);

console.log(decodedToken.sub); // Email
console.log(decodedToken.role); // Role (0, 1, or 2)
console.log(decodedToken.userData); // Complete user information

// Access specific student data
if (decodedToken.role === 0) {
  console.log(decodedToken.userData.studentId);
  console.log(decodedToken.userData.name);
  console.log(decodedToken.userData.cgpa);
}

// Access specific teacher data
if (decodedToken.role === 1 || decodedToken.role === 2) {
  console.log(decodedToken.userData.teacherId);
  console.log(decodedToken.userData.name);
  console.log(decodedToken.userData.department);
}
```

## Benefits

### Performance

- **No Database Calls**: User data is available directly from token
- **Faster Page Loads**: No need to fetch user info after login
- **Reduced Server Load**: Fewer database queries

### Security

- **Password Excluded**: Password is never included in token payload
- **Signed Token**: Data cannot be tampered with (HMAC-SHA256)
- **Expiration**: Tokens automatically expire (24h or 7 days)

### Developer Experience

- **Single Source of Truth**: All user data in one place
- **Easy Access**: Decode token anywhere (backend/frontend)
- **Type Safety**: Well-defined structure for student/teacher data

## Important Notes

### Security Considerations

1. **Never Store Sensitive Data**: Password is explicitly excluded from token
2. **Token Size**: More data in payload = larger token (still acceptable)
3. **HTTPS Only**: Always transmit tokens over secure connections
4. **Token Storage**: Store in httpOnly cookies or secure localStorage
5. **Validate on Backend**: Always verify token signature on server-side

### Data Freshness

- Token data is snapshot from login time
- If user data changes (e.g., CGPA updated), token won't reflect changes
- User must re-login to get updated data in token
- Consider token expiration time vs. data freshness requirements

### Token Size

- Student token: ~450-500 bytes (includes all fields)
- Teacher token: ~350-400 bytes (fewer fields)
- Total JWT size: ~600-700 bytes with headers
- Still well within HTTP header limits (8KB)

## API Examples

### Login with Remember Me (Gets Token with Data)

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "password123",
  "rememberMe": true
}
```

**Response:**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "email": "student@example.com",
  "role": 0,
  "userData": {
    "studentId": "2102006",
    "name": "John Doe",
    "email": "student@example.com",
    "cgpa": 3.75,
    ...
  },
  "message": "Login successful"
}
```

### Verify Token (Extract Data from Token)

```bash
GET /api/auth/verify
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**

```json
{
  "success": true,
  "token": null,
  "email": "student@example.com",
  "role": 0,
  "userData": null, // Can be enhanced to return userData from token
  "message": "Token is valid"
}
```

## Configuration

### application.properties

```properties
# JWT Secret Key (Base64 encoded)
jwt.secret=mySecretKeyForJWTTokenGenerationAndValidation12345

# Token expiration times (milliseconds)
jwt.expiration=86400000                # 24 hours
jwt.remember-me-expiration=604800000   # 7 days
```

## Code Reference

### Files Modified

1. **JwtUtil.java**

   - Added `generateTokenWithUserData()` method
   - Added `extractUserData()` method
   - Enhanced token generation with Map payload

2. **AuthService.java**

   - Modified `login()` to fetch complete user data
   - Creates Map with all student/teacher fields
   - Uses `generateTokenWithUserData()` instead of `generateToken()`

3. **Student.java**

   - Fields: studentsId, studentName, studentMail, department, year, cgpa, etc.
   - Uses Lombok @Data for getters/setters

4. **Teacher.java**
   - Fields: teachersId, teachersName, email, department, phone, etc.
   - Uses Lombok @Data for getters/setters

## Testing

### Test Token Decoding

```bash
# Use jwt.io or jwt-decode library
# Paste token into https://jwt.io to see decoded payload
```

### Verify Token Contains User Data

1. Login with rememberMe=true
2. Copy the returned token
3. Decode token at https://jwt.io
4. Verify "userData" object contains all expected fields
5. Verify password is NOT in the payload

## Troubleshooting

### Token Too Large Error

- Reduce number of fields in userData Map
- Consider storing only essential fields (id, name, email)

### Token Data Stale

- Reduce token expiration time
- Implement token refresh mechanism
- Force re-login on critical data changes

### Cannot Extract userData

- Check token was generated with `generateTokenWithUserData()`
- Verify user has userId linked to student/teacher table
- Ensure rememberMe was true during login

---

**Created**: November 8, 2025  
**Version**: 1.0  
**Status**: Implemented and Tested ✅
