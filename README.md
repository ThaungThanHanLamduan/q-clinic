# Clinic Queue Management API

A REST API for managing clinic appointment queues with role-based access control.

## Features

- **Three Roles**: Patient, Staff, and Admin
- **JWT Authentication**: Secure token-based authentication
- **Appointment Management**: Create, view, update, and delete appointments
- **Role-Based Permissions**: Different access levels for different user types
- **Supabase Backend**: PostgreSQL database with Supabase

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Supabase (PostgreSQL)
- JWT (jsonwebtoken)
- bcryptjs (Password hashing)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase Database

Run the SQL in `supabase-schema.sql` file in your Supabase SQL Editor to create the required tables.

### 3. Configure Environment Variables

Your `.env` file should contain:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
JWT_SECRET=your_secure_jwt_secret
```

### 4. Start Development Server

```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Authentication

#### Register User
```http
POST /api/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe",
  "phone": "1234567890",
  "role": "patient" // or "staff" or "admin"
}
```

#### Login
```http
POST /api/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}
```

### Appointments

#### Create Appointment
```http
POST /api/appointments
Authorization: Bearer <token>
Content-Type: application/json

{
  "patient_name": "Jane Smith",
  "phone": "9876543210",
  "reason": "Regular checkup"
}
```

**Access:** Patient, Staff, Admin

#### Get Appointments
```http
GET /api/appointments
Authorization: Bearer <token>
```

**Access:** 
- Patient: See only their own appointments
- Staff & Admin: See all appointments

#### Update Appointment Status
```http
PATCH /api/appointments/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "in-progress" // or "pending" or "completed"
}
```

**Access:** Staff, Admin only

#### Delete Appointment
```http
DELETE /api/appointments/:id
Authorization: Bearer <token>
```

**Access:** Staff, Admin only

### Admin

#### Get All User Profiles
```http
GET /api/admin/profiles
Authorization: Bearer <token>
```

**Query Parameters:**
- `role` (optional): Filter by role (`patient`, `staff`, or `admin`)

**Access:** Admin only

## Role Permissions

| Action | Patient | Staff | Admin |
|--------|---------|-------|-------|
| Register | ✅ | ✅ | ✅ |
| Login | ✅ | ✅ | ✅ |
| Create Appointment | ✅ | ✅ | ✅ |
| View Own Appointments | ✅ | - | - |
| View All Appointments | - | ✅ | ✅ |
| Update Appointment Status | - | ✅ | ✅ |
| Delete Appointment | - | ✅ | ✅ |
| View User Profiles | - | - | ✅ |

## Error Handling

All errors return a consistent format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing or invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `409`: Conflict (e.g., email already exists)
- `500`: Internal Server Error

## Testing the API

### Example cURL Commands

```bash
# Register a patient
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "patient@test.com",
    "password": "password123",
    "name": "Test Patient",
    "role": "patient"
  }'

# Login
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "patient@test.com",
    "password": "password123"
  }'

# Create appointment (use token from login)
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "patient_name": "John Doe",
    "phone": "1234567890",
    "reason": "Fever and cough"
  }'

# Get appointments
curl -X GET http://localhost:3000/api/appointments \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Project Structure

```
q-clinic/
├── app/
│   ├── api/
│   │   ├── register/route.ts          # User registration
│   │   ├── login/route.ts             # User authentication
│   │   ├── appointments/
│   │   │   ├── route.ts               # GET/POST appointments
│   │   │   └── [id]/
│   │   │       ├── route.ts           # DELETE appointment
│   │   │       └── status/route.ts    # PATCH appointment status
│   │   └── admin/
│   │       └── profiles/route.ts      # GET user profiles
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── supabase.ts                    # Supabase client
│   ├── auth.ts                        # JWT & password utilities
│   └── middleware.ts                  # Auth middleware
├── types/
│   └── index.ts                       # TypeScript types
├── .env                               # Environment variables
├── supabase-schema.sql                # Database schema
├── package.json
└── README.md
```

## Security Considerations

1. **Change JWT_SECRET**: Use a strong, random secret in production
2. **HTTPS**: Always use HTTPS in production
3. **Rate Limiting**: Consider adding rate limiting for authentication endpoints
4. **Input Validation**: All inputs are validated before processing
5. **Password Hashing**: Passwords are hashed using bcrypt with salt
6. **Token Expiration**: JWT tokens expire after 7 days
