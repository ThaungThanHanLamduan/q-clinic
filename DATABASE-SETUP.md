# 🚀 Database Setup Instructions

## Quick Setup (5 minutes)

### Step 1: Open Supabase
1. Go to https://app.supabase.com
2. Log in to your account
3. Select your project: `bfdygauqijhbatddvgzg.supabase.co`

### Step 2: Open SQL Editor
1. Click on **"SQL Editor"** in the left sidebar (database icon)
2. Click **"New Query"** button

### Step 3: Run Setup SQL
1. Open the file `SETUP-DATABASE.sql` in this folder
2. **Copy the ENTIRE contents** of that file
3. **Paste** it into the Supabase SQL Editor
4. Click **"Run"** button (or press Ctrl/Cmd + Enter)

### Step 4: Verify Success
You should see:
- ✅ "Setup completed successfully!"
- ✅ "Total users created: 3"
- ✅ List of demo users

### Step 5: Check Tables
1. Click **"Table Editor"** in the left sidebar
2. You should see two tables:
   - `users` (with 3 demo users)
   - `appointments` (empty for now)

---

## 🎉 Done! Now you can test the app

### Demo Login Credentials

**Patient Account:**
- Email: `patient@clinic.com`
- Password: `patient123`

**Staff Account:**
- Email: `staff@clinic.com`
- Password: `staff123`

**Admin Account:**
- Email: `admin@clinic.com`
- Password: `admin123`

---

## Start the App

```bash
npm run dev
```

Then open: http://localhost:3000/login

---

## Troubleshooting

### "Cannot connect to database"
- Check that you're logged into the correct Supabase project
- Verify your `.env` file has the correct credentials

### "User not found" when logging in
- Make sure you ran the SETUP-DATABASE.sql script completely
- Check the users table in Supabase Table Editor

### "Invalid email or password"
- Make sure you're using the exact demo credentials above
- Password is case-sensitive

### Tables already exist
- The script includes `DROP TABLE IF EXISTS` - it's safe to run multiple times
- It will recreate the tables with fresh demo data

---

## Alternative: Manual Setup

If you prefer to create tables and users separately:

1. **Create Tables**: Run `supabase-schema.sql`
2. **Add Demo Users**: Run `setup-demo-users.js` to generate INSERT statements
3. Or just **register new users** through the app at `/register`

---

## Need Help?

1. Check the browser console (F12) for errors
2. Check the terminal where `npm run dev` is running
3. Verify Supabase dashboard shows the tables
4. Make sure JWT_SECRET is set in .env file

---

**Quick Links:**
- Supabase Dashboard: https://app.supabase.com
- Your Project: https://bfdygauqijhbatddvgzg.supabase.co
- App Login: http://localhost:3000/login
