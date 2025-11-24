# Complete Testing Guide - Q-Clinic

## Pre-Testing Setup

### 1. Database Setup
Make sure you've run the SQL from `supabase-schema.sql` in your Supabase SQL Editor.

### 2. Environment Variables
Verify your `.env` file has:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
JWT_SECRET=your_jwt_secret
```

### 3. Start Development Server
```bash
npm run dev
```
Server should start at: http://localhost:3000

---

## Test Scenarios

### 🏠 Scenario 1: Landing Page

**Steps**:
1. Visit http://localhost:3000
2. Verify the landing page loads with:
   - Q-Clinic branding
   - Feature cards (Patient, Staff, Admin)
   - "How It Works" section
   - CTA buttons

**Expected Results**:
✅ Professional, modern design
✅ Navigation bar with "Home" and "Login"
✅ Responsive layout
✅ Smooth scrolling to sections

---

### 👤 Scenario 2: User Registration

**Steps**:
1. Click "Get Started" or navigate to http://localhost:3000/register
2. Fill in the form:
   - Name: "Test Patient"
   - Email: "testpatient@example.com"
   - Phone: "555-1234" (optional)
   - Password: "password123"
   - Role: Select "Patient"
3. Click "Create Account"

**Expected Results**:
✅ Success message appears
✅ Auto-login after 1 second
✅ Redirected to `/patient` dashboard
✅ Navbar shows user name and role badge

---

### 🔐 Scenario 3: Login Flow

**Steps**:
1. Logout if logged in
2. Navigate to http://localhost:3000/login
3. Enter credentials:
   - Email: "testpatient@example.com"
   - Password: "password123"
4. Click "Sign In"

**Expected Results**:
✅ Login successful message
✅ Redirected to appropriate dashboard based on role
✅ Navbar updates with user info
✅ Token stored in localStorage

**Test Different Roles**:
- Patient → redirects to `/patient`
- Staff → redirects to `/staff`
- Admin → redirects to `/admin`

---

### 📝 Scenario 4: Patient Creates Appointment

**Prerequisite**: Logged in as Patient

**Steps**:
1. Go to http://localhost:3000/patient
2. Fill in the appointment form:
   - Patient Name: "John Doe"
   - Phone: "555-9876"
   - Reason: "Fever and cough"
3. Click "Book Appointment"

**Expected Results**:
✅ Success alert appears
✅ Form reason field clears
✅ New appointment appears in "My Appointments" list
✅ Queue statistics update
✅ Appointment shows "Pending" status

**Test Multiple Appointments**:
- Create 2-3 appointments
- Verify all appear in the list
- Verify queue numbers are sequential

---

### 👁️ Scenario 5: Patient Views Appointments

**Prerequisite**: Patient with existing appointments

**Steps**:
1. Stay on `/patient` dashboard
2. Scroll to "My Appointments" section
3. Observe appointment cards

**Expected Results**:
✅ All patient's appointments displayed
✅ Each shows: queue number, time, patient name, phone, reason, status
✅ Status badges are color-coded
✅ Most recent appointments appear first
✅ Empty state shown if no appointments

---

### 🏥 Scenario 6: Staff Views Queue

**Prerequisite**: Logged in as Staff (create staff account or login)

**Steps**:
1. Navigate to http://localhost:3000/staff
2. View the appointments table

**Expected Results**:
✅ All appointments from all patients visible
✅ Statistics cards show correct counts
✅ Table has columns: Queue #, Patient, Phone, Reason, Time, Status, Actions
✅ Action buttons appear based on status

---

### ⚡ Scenario 7: Staff Manages Appointments

**Prerequisite**: Staff with appointments in queue

**Test Status Changes**:

1. **Start an Appointment**:
   - Find a "Pending" appointment
   - Click "Start" button
   - **Expected**: Status changes to "In Progress", button changes to "Complete"

2. **Complete an Appointment**:
   - Find an "In Progress" appointment
   - Click "Complete" button
   - **Expected**: Status changes to "Completed", button disappears

3. **Delete an Appointment**:
   - Click "Delete" on any appointment
   - Confirm in dialog
   - **Expected**: Appointment removed from list, statistics update

**Expected Results**:
✅ Success messages appear after each action
✅ Table refreshes automatically
✅ Statistics update in real-time
✅ Buttons disable during processing
✅ Confirmation required for delete

---

### 🔄 Scenario 8: Staff Refresh

**Steps**:
1. On staff dashboard
2. Click the "🔄 Refresh" button

**Expected Results**:
✅ Appointments reload from database
✅ Statistics recalculate
✅ Any changes from other users appear

---

### 👨‍💼 Scenario 9: Admin Overview

**Prerequisite**: Logged in as Admin

**Steps**:
1. Navigate to http://localhost:3000/admin
2. View "Overview" tab

**Expected Results**:
✅ User statistics cards show:
   - Total users
   - Patient count
   - Staff count
   - Admin count
✅ Appointment statistics show:
   - Total appointments
   - Pending count
   - In Progress count
   - Completed count
✅ All numbers are accurate

---

### 👥 Scenario 10: Admin Views Users

**Steps**:
1. On admin dashboard
2. Click "Users" tab

**Expected Results**:
✅ Table shows all registered users
✅ Columns: Name, Email, Phone, Role, Joined date
✅ Role badges are color-coded
✅ Table is sortable
✅ Shows all user types (patient, staff, admin)

---

### 📅 Scenario 11: Admin Views Appointments

**Steps**:
1. On admin dashboard
2. Click "Appointments" tab

**Expected Results**:
✅ Table shows all appointments from all patients
✅ Status badges displayed
✅ Appointments sorted by time
✅ Can see complete appointment details

---

### 🚪 Scenario 12: Logout

**Steps**:
1. While logged in
2. Click "Logout" button in navbar

**Expected Results**:
✅ User logged out
✅ Redirected to home page
✅ Navbar shows "Login" button instead of user info
✅ localStorage cleared
✅ Cannot access protected routes

---

### 🔒 Scenario 13: Protected Routes

**Steps**:
1. Logout completely
2. Try to access:
   - http://localhost:3000/patient
   - http://localhost:3000/staff
   - http://localhost:3000/admin

**Expected Results**:
✅ All redirect to `/login`
✅ No flash of protected content

**Test Wrong Role Access**:
1. Login as Patient
2. Try to access http://localhost:3000/staff
3. **Expected**: Redirected to `/login`

---

### 📱 Scenario 14: Responsive Design

**Steps**:
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test on different screen sizes:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1920px)

**Expected Results**:
✅ Layouts adapt to screen size
✅ Navigation remains accessible
✅ Tables scroll horizontally on mobile
✅ Forms remain usable
✅ No horizontal scrolling (except tables)

---

### ⚠️ Scenario 15: Error Handling

**Test Form Validation**:
1. Try to submit forms with empty fields
2. **Expected**: Validation errors, form doesn't submit

**Test API Errors**:
1. Try to login with wrong password
2. **Expected**: "Invalid email or password" error
3. Try to register with existing email
4. **Expected**: "User already exists" error

**Test Network Errors**:
1. Stop the dev server
2. Try to create appointment
3. **Expected**: Error message about connection failure

---

### 🔄 Scenario 16: Real-time Updates

**Setup**: Have two browser windows open

**Steps**:
1. Window 1: Login as Staff at `/staff`
2. Window 2: Login as Patient at `/patient`
3. In Window 2 (Patient): Create new appointment
4. In Window 1 (Staff): Click refresh

**Expected Results**:
✅ New appointment appears in staff view
✅ Statistics update correctly

**Test Status Changes**:
1. Window 1 (Staff): Change appointment to "In Progress"
2. Window 2 (Patient): Refresh page
3. **Expected**: Status updated in patient view

---

### ⏱️ Scenario 17: Loading States

**Steps**:
1. Throttle network in DevTools (Fast 3G)
2. Perform actions:
   - Login
   - Create appointment
   - Load dashboard

**Expected Results**:
✅ Loading spinners appear during API calls
✅ Buttons show loading state with spinner
✅ Buttons are disabled during loading
✅ No duplicate submissions possible

---

### 🎨 Scenario 18: UI/UX Quality

**Visual Checks**:
- [ ] Consistent spacing and alignment
- [ ] Proper color scheme (blue primary, green success, red danger)
- [ ] Readable font sizes
- [ ] Smooth transitions and hover effects
- [ ] Professional appearance
- [ ] Proper contrast ratios

**Interaction Checks**:
- [ ] Buttons have hover states
- [ ] Focus states visible (blue outline)
- [ ] Click feedback (state changes)
- [ ] Error messages are clear
- [ ] Success messages are encouraging

---

### 🔍 Scenario 19: Browser Console

**Steps**:
1. Open browser console (F12)
2. Navigate through the app

**Expected Results**:
✅ No console errors (red)
✅ No console warnings (yellow)
✅ Clean console output

---

### 📊 Scenario 20: Statistics Accuracy

**Test Appointment Counts**:
1. Login as Staff/Admin
2. Note statistics numbers
3. Create new appointment (as patient)
4. Refresh staff/admin view
5. **Expected**: All counts increase by 1

**Test Status Changes**:
1. Note pending/in-progress/completed counts
2. Change appointment status
3. **Expected**: Counts update correctly

---

## Common Issues Checklist

### Issue: "Cannot connect to API"
- [ ] Dev server is running
- [ ] Using correct port (3000)
- [ ] No firewall blocking

### Issue: "Login fails"
- [ ] Database tables created
- [ ] User exists in database
- [ ] Correct password
- [ ] JWT_SECRET is set

### Issue: "Appointments not loading"
- [ ] User is authenticated
- [ ] Token is valid
- [ ] API endpoint is correct
- [ ] Database connection working

### Issue: "UI looks broken"
- [ ] Tailwind CSS is loaded
- [ ] globals.css imported
- [ ] No CSS conflicts

---

## Performance Checklist

- [ ] Pages load in < 2 seconds
- [ ] Smooth scrolling
- [ ] No layout shifts
- [ ] Images load properly
- [ ] Animations are smooth (60fps)

---

## Browser Compatibility

Test in:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

---

## Accessibility Checklist

- [ ] Can navigate with keyboard only
- [ ] Tab order makes sense
- [ ] Focus visible on all interactive elements
- [ ] Alt text on images (if any added)
- [ ] Color contrast meets WCAG AA
- [ ] Screen reader friendly

---

## Sign-Off Checklist

Before considering the app complete:

**Backend**:
- [x] All API routes working
- [x] Authentication functional
- [x] Database schema created
- [x] Error handling in place

**Frontend**:
- [x] All pages created
- [x] Authentication flow working
- [x] Protected routes enforced
- [x] Role-based access working
- [x] Forms validated
- [x] Error states handled
- [x] Loading states shown
- [x] Success feedback provided
- [x] Responsive design
- [x] Professional UI

**Documentation**:
- [x] README.md complete
- [x] API documentation
- [x] Frontend documentation
- [x] Testing guide
- [x] Quick start guide

---

## Test Results Template

```
Date: __________
Tester: __________

✅ Passed | ⚠️ Issues Found | ❌ Failed

Scenario 1 (Landing):        ___
Scenario 2 (Register):        ___
Scenario 3 (Login):           ___
Scenario 4 (Patient Create):  ___
Scenario 5 (Patient View):    ___
Scenario 6 (Staff View):      ___
Scenario 7 (Staff Manage):    ___
Scenario 8 (Refresh):         ___
Scenario 9 (Admin Overview):  ___
Scenario 10 (Admin Users):    ___
Scenario 11 (Admin Appts):    ___
Scenario 12 (Logout):         ___
Scenario 13 (Protection):     ___
Scenario 14 (Responsive):     ___
Scenario 15 (Errors):         ___
Scenario 16 (Real-time):      ___
Scenario 17 (Loading):        ___
Scenario 18 (UI/UX):          ___
Scenario 19 (Console):        ___
Scenario 20 (Statistics):     ___

Notes:
_________________________________
_________________________________
_________________________________
```

---

**Happy Testing! 🎉**
