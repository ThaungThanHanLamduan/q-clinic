# Quick Start Guide - Clinic Queue Management API

## Step-by-Step Setup (5 minutes)

### 1. Database Setup (2 minutes)

1. Go to your Supabase project: https://app.supabase.com
2. Click on "SQL Editor" in the left sidebar
3. Click "New Query"
4. Copy and paste the entire content from `supabase-schema.sql`
5. Click "Run" to create the tables

### 2. Start the Server (1 minute)

```bash
npm run dev
```

Server will start at `http://localhost:3000`

### 3. Test the API (2 minutes)

#### A. Register a Staff User

```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "staff@clinic.com",
    "password": "staff123",
    "name": "Clinic Staff",
    "role": "staff"
  }'
```

**Copy the token from the response!**

#### B. Create an Appointment

```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "patient_name": "John Doe",
    "phone": "555-1234",
    "reason": "Regular checkup"
  }'
```

#### C. View All Appointments

```bash
curl -X GET http://localhost:3000/api/appointments \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Common Use Cases

### Patient Workflow

1. **Register** as patient
2. **Login** to get token
3. **Create appointment** with their details
4. **View status** of their appointments

### Staff Workflow

1. **Login** as staff
2. **View all appointments** in the queue
3. **Update appointment status** (pending → in-progress → completed)
4. **Delete appointments** if needed

### Admin Workflow

1. **Login** as admin
2. **View all user profiles** (patients, staff, admins)
3. **View all appointments**
4. **Manage appointment statuses**

## Testing with REST Client (VS Code)

1. Install "REST Client" extension in VS Code
2. Open `api-examples.http`
3. Click "Send Request" above any request
4. View responses inline

## Troubleshooting

### "Unauthorized" Error
- Check if token is included in Authorization header
- Format: `Authorization: Bearer <token>`
- Token might be expired (7 days)

### "Forbidden" Error
- User role doesn't have permission
- Check role requirements in README.md

### "Failed to fetch" Error
- Make sure server is running: `npm run dev`
- Check URL is correct: `http://localhost:3000`

### Database Errors
- Verify tables exist in Supabase
- Check .env variables are correct
- Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set

## Next Steps

- ✅ Set up database (done)
- ✅ Start server (done)
- ✅ Test basic endpoints (done)
- 📝 Create your first patient account
- 📝 Book an appointment
- 📝 Test role-based permissions
- 📝 Try the admin endpoints

## Important Notes

- **JWT_SECRET**: Change in production to a secure random string
- **Passwords**: Use strong passwords in production
- **HTTPS**: Always use HTTPS in production environments
- **Rate Limiting**: Consider adding rate limiting for production
- **Logging**: Monitor errors and suspicious activity

## Support

For issues or questions:
1. Check the main README.md for detailed documentation
2. Review api-examples.http for request examples
3. Verify database schema matches supabase-schema.sql
4. Check TypeScript types in types/index.ts

---

**Ready to go! 🚀**

Your API is now running and ready to handle clinic appointments!
