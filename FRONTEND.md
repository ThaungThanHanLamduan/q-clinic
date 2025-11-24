# Q-Clinic Frontend Documentation

## Overview

The Q-Clinic frontend is built with Next.js 16 (App Router), TypeScript, and Tailwind CSS. It provides role-based interfaces for Patients, Staff, and Admins.

## Architecture

### Technology Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **State Management**: React Context API

### Project Structure

```
app/
├── page.tsx                    # Landing page
├── layout.tsx                  # Root layout with AuthProvider & Navbar
├── globals.css                 # Global styles
├── login/page.tsx             # Login page
├── register/page.tsx          # Registration page
├── patient/page.tsx           # Patient dashboard
├── staff/page.tsx             # Staff dashboard
└── admin/page.tsx             # Admin dashboard

components/
└── UI.tsx                     # Reusable UI components

contexts/
└── AuthContext.tsx            # Authentication context

lib/
├── api.ts                     # API service layer
├── auth.ts                    # Auth utilities (backend)
├── middleware.ts              # Auth middleware (backend)
└── supabase.ts                # Supabase client (backend)
```

## Features by Role

### 🔵 Patient Dashboard (`/patient`)
**Access**: Authenticated patients only

**Features**:
- 📝 Book new appointments with form validation
- 📊 View personal appointment history
- 🔄 Real-time status updates (pending/in-progress/completed)
- 📈 Queue statistics (waiting count, in-progress count)
- 🎨 Visual status badges

**Components Used**:
- Appointment form (name, phone, reason)
- Appointment list with status indicators
- Statistics cards
- Loading states
- Success/error alerts

### 🟢 Staff Dashboard (`/staff`)
**Access**: Staff and Admin only

**Features**:
- 📋 View all appointments in the system
- ⚡ Quick action buttons (Start, Complete, Delete)
- 📊 Real-time statistics dashboard
- 🔄 Refresh functionality
- 🎯 Status management

**Actions**:
- **Start**: Change status from "pending" to "in-progress"
- **Complete**: Change status from "in-progress" to "completed"
- **Delete**: Remove appointment from queue

**UI Elements**:
- Data table with sortable columns
- Action buttons with loading states
- Statistics overview cards
- Confirmation dialogs for deletions

### 🔴 Admin Dashboard (`/admin`)
**Access**: Admin only

**Features**:
- 👥 View all user profiles (patients, staff, admins)
- 📊 System-wide statistics
- 📅 Complete appointment overview
- 🔍 Filter users by role
- 📈 Analytics dashboard

**Tabs**:
1. **Overview**: System statistics and summaries
2. **Users**: Complete user directory with role badges
3. **Appointments**: Full appointment list with details

## Components Reference

### Reusable Components (`components/UI.tsx`)

#### Navbar
```tsx
<Navbar />
```
- Displays app logo and navigation links
- Shows user info and logout button when authenticated
- Highlights active page
- Responsive design

#### LoadingSpinner
```tsx
<LoadingSpinner text="Loading..." />
```
- Animated spinner for loading states
- Customizable loading text

#### Alert
```tsx
<Alert 
  type="success|error|warning|info" 
  message="Your message" 
  onClose={() => {}}
/>
```
- Color-coded alerts with icons
- Dismissible with close button
- Auto-styling based on type

#### Card
```tsx
<Card className="custom-classes">
  {children}
</Card>
```
- White container with shadow and rounded corners
- Base styling for content sections

#### Button
```tsx
<Button 
  variant="primary|success|danger|secondary"
  isLoading={false}
  disabled={false}
>
  Click Me
</Button>
```
- Multiple style variants
- Built-in loading state with spinner
- Disabled state handling

#### StatusBadge
```tsx
<StatusBadge status="pending|in-progress|completed" />
```
- Color-coded status indicators
- Automatic text formatting

#### InputField
```tsx
<InputField 
  label="Field Label"
  type="text"
  value={value}
  onChange={handler}
  required
  error="Error message"
/>
```
- Label with required indicator
- Error state styling
- Focus ring styling

#### TextAreaField
```tsx
<TextAreaField 
  label="Field Label"
  value={value}
  onChange={handler}
  rows={4}
/>
```
- Multi-line text input
- Similar API to InputField

## Authentication Flow

### Login Process
1. User enters email and password
2. API call to `/api/login`
3. Token and user data stored in localStorage
4. AuthContext updates state
5. User redirected to role-specific dashboard

### Registration Process
1. User fills registration form
2. API call to `/api/register`
3. Account created in database
4. Auto-login after successful registration
5. Redirect to dashboard

### Logout Process
1. User clicks logout button
2. localStorage cleared
3. AuthContext state reset
4. Redirect to home page

### Protected Routes
```tsx
// Automatic redirect if not authenticated or wrong role
useEffect(() => {
  if (!authLoading && (!isAuthenticated || user?.role !== 'patient')) {
    router.push('/login');
  }
}, [authLoading, isAuthenticated, user, router]);
```

## API Integration

### API Service (`lib/api.ts`)

All API calls are centralized in the `api.ts` file:

```typescript
// Authentication
authAPI.register(data)
authAPI.login(email, password)

// Appointments
appointmentsAPI.create(data)
appointmentsAPI.getAll()
appointmentsAPI.updateStatus(id, status)
appointmentsAPI.delete(id)

// Admin
adminAPI.getProfiles(role?)
```

### Error Handling
```typescript
try {
  const response = await appointmentsAPI.create(data);
  if (response.success) {
    // Handle success
  }
} catch (err: any) {
  setError(err.response?.data?.error || 'Default error message');
}
```

## State Management

### AuthContext

Provides global authentication state:

```typescript
const { 
  user,           // User object or null
  token,          // JWT token or null
  login,          // Login function
  logout,         // Logout function
  isAuthenticated,// Boolean auth status
  isLoading       // Loading state
} = useAuth();
```

### Local State

Each page manages its own state:
- Form inputs
- Loading states
- Success/error messages
- Data lists

## Styling Guide

### Tailwind CSS Classes

**Colors**:
- Primary: `bg-blue-600`, `text-blue-600`
- Success: `bg-green-600`, `text-green-600`
- Danger: `bg-red-600`, `text-red-600`
- Warning: `bg-yellow-600`, `text-yellow-600`

**Common Patterns**:
```css
/* Card container */
bg-white rounded-lg shadow-md p-6

/* Button */
px-4 py-2 rounded transition font-medium

/* Input field */
w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2

/* Gradient background */
bg-gradient-to-br from-blue-50 to-indigo-100
```

### Custom CSS

Global styles in `app/globals.css`:
- Custom scrollbar styling
- Focus visible states
- Animation keyframes (fadeIn, slideIn, pulse)
- Print media styles

## Best Practices

### 1. Error Handling
- Always show user-friendly error messages
- Clear errors when retrying actions
- Provide context-specific error messages

### 2. Loading States
- Show spinners during API calls
- Disable buttons during submission
- Prevent duplicate submissions

### 3. User Feedback
- Show success messages after actions
- Auto-dismiss alerts or provide close button
- Confirm destructive actions (delete)

### 4. Accessibility
- Use semantic HTML
- Include ARIA labels where needed
- Ensure keyboard navigation works
- Maintain color contrast ratios

### 5. Performance
- Use React Server Components where possible
- Minimize re-renders with proper state management
- Lazy load images and heavy components

## Development Workflow

### Running the App

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Testing Workflow

1. **Test Authentication**:
   - Login with different roles
   - Verify redirects work correctly
   - Test logout functionality

2. **Test Patient Dashboard**:
   - Create appointments
   - View appointment list
   - Check status updates appear

3. **Test Staff Dashboard**:
   - View all appointments
   - Change appointment status
   - Delete appointments
   - Verify statistics update

4. **Test Admin Dashboard**:
   - View user profiles
   - Check appointment overview
   - Verify statistics are accurate

### Common Issues & Solutions

**Issue**: API calls fail with 401 Unauthorized
- **Solution**: Check if token is stored in localStorage and included in headers

**Issue**: Page doesn't redirect after login
- **Solution**: Verify AuthContext login function and useEffect dependencies

**Issue**: Appointments don't refresh after creation
- **Solution**: Call `loadAppointments()` after successful creation

**Issue**: Styles not applying
- **Solution**: Ensure Tailwind classes are correct and globals.css is imported

## Security Considerations

1. **Token Storage**: JWT stored in localStorage (consider httpOnly cookies for production)
2. **Route Protection**: All dashboard routes check authentication and role
3. **API Validation**: Backend validates all requests
4. **XSS Prevention**: React escapes user input by default
5. **CSRF**: Consider adding CSRF tokens for production

## Future Enhancements

Potential features to add:
- [ ] Real-time updates with WebSockets
- [ ] Push notifications
- [ ] Appointment reminders
- [ ] Patient medical history
- [ ] Staff schedules
- [ ] Analytics charts
- [ ] Export to PDF
- [ ] Email notifications
- [ ] Mobile app with React Native
- [ ] Dark mode toggle

## Support & Troubleshooting

For issues:
1. Check browser console for errors
2. Verify API is running on localhost:3000
3. Check network tab for failed requests
4. Ensure database tables exist in Supabase
5. Verify environment variables are set

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
