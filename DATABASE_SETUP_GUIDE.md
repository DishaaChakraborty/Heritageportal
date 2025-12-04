# 🗄️ DATABASE SETUP GUIDE - Heritage Club Portal

## Problem: Why Data Doesn't Persist

Your current system uses **JavaScript mock data** which is stored only in browser memory. This means:

❌ **Data disappears when you:**
- Refresh the page
- Close the browser
- Navigate to another page

✅ **Solution: Use MySQL Database with PHP Backend**

---

## Step-by-Step Setup

### Step 1: Open phpMyAdmin
1. Make sure **XAMPP** is running
2. Go to: `http://localhost/phpmyadmin`
3. Login with credentials (default: no password)

### Step 2: Create Database from SQL File

**Option A: Using SQL File (RECOMMENDED)**
1. In phpMyAdmin, click **Import** tab
2. Click **Choose File** and select `database_setup.sql` from your project folder
3. Click **Go** to execute

**Option B: Manual SQL Entry**
1. Click **SQL** tab
2. Copy all content from `database_setup.sql`
3. Paste it into the SQL editor
4. Click **Go**

### Step 3: Verify Database Created

Run this in phpMyAdmin SQL editor:
```sql
USE heritage_club_portal;
SHOW TABLES;
```

You should see these tables:
- users
- clubs
- user_clubs
- join_requests
- events
- contact_messages

---

## Test Data Included

The SQL file automatically creates:

### Admin Account
```
Email: admin@heritage.edu.in
Password: admin123
```

### Student Accounts
```
1. Rajesh Kumar
   Email: rajesh.kumar@heritage.edu.in
   Password: test123
   Status: Approved ✅

2. Priya Singh
   Email: priya.singh@heritage.edu.in
   Password: test123
   Status: Approved ✅

3. Arjun Das
   Email: arjun.das@heritage.edu.in
   Password: test123
   Status: Pending ⏳
```

### Sample Data
- 3 Clubs (Coding, Robotics, AI/ML)
- 2 Pending Join Requests
- Some existing club memberships

---

## How Data Now Works

### Before (Memory Only - LOST ON REFRESH)
```
JavaScript Variables:
  MOCK_USERS → Browser Memory → Gone on refresh!
  JOIN_REQUESTS → Browser Memory → Gone on refresh!
```

### After (Database - PERSISTENT)
```
Browser → PHP API (api.php) → MySQL Database → Stays forever!
```

---

## Updated API Endpoints

The JavaScript will now call these PHP endpoints:

**User Authentication**
- `POST api.php/auth/login` - Login user
- `POST api.php/auth/register` - Register user

**Admin Actions**
- `POST api.php/admin/approve_request` - Approve join request
- `POST api.php/admin/reject_request` - Reject join request

**Club Management**
- `GET api.php/clubs` - Get all clubs
- `GET api.php/clubs?search=term` - Search clubs

**Join Requests**
- `GET api.php/join_requests` - Get user's requests
- `POST api.php/join_club` - Submit join request

---

## Expected Workflow After Setup

### Student Flow:
1. Register → Data saved in `users` table ✅
2. Apply to club → Entry added to `join_requests` table ✅
3. Check dashboard → Reads from database ✅
4. Refresh page → Data still there! ✅

### Admin Flow:
1. Login → Reads from `users` table ✅
2. See pending requests → From `join_requests` table ✅
3. Approve request → Updates `join_requests` status + adds to `user_clubs` ✅
4. Admin logs out & back in → Requests still there! ✅

---

## File Locations

```
c:\xampp\htdocs\Heritage_portal\
├── database_setup.sql        ← Run this in phpMyAdmin
├── api.php                   ← Already configured for DB
├── script.js                 ← JavaScript calls API
├── index.html
├── studentdashboard.html
├── admindashboard.html
└── ...
```

---

## Troubleshooting

### "Connection error" message
**Solution:** 
1. Check if XAMPP is running
2. Verify database name is `heritage_club_portal`
3. Check api.php database config (lines 11-14)

### Data still disappearing after refresh
**Solution:**
1. Make sure database was created successfully
2. Check browser console for JavaScript errors (F12)
3. Check if api.php is being called (Network tab in F12)

### 404 error on api.php calls
**Solution:**
1. Verify api.php file exists in Heritage_portal folder
2. Check .htaccess rewrite rules if using routing
3. Try direct URL: `http://localhost/Heritage_portal/api.php`

---

## Next Steps After Database Setup

1. ✅ Run database_setup.sql
2. ✅ Verify tables in phpMyAdmin
3. ✅ Test login with admin@heritage.edu.in
4. ✅ Test student registration and club join requests
5. ✅ Admin dashboard should show pending requests
6. ✅ Refresh page - data should persist!

---

## Important Notes

⚠️ **Production Considerations:**
- Change default passwords before going live
- Enable HTTPS for security
- Set proper file permissions on upload directories
- Implement proper email sending (currently uses error_log)
- Add input validation and sanitization

🔒 **Security:**
- Passwords are hashed with bcrypt
- SQL uses prepared statements (no SQL injection)
- CORS headers configured for API access

📧 **Email Notifications:**
Currently disabled (logs to error_log). To enable:
1. Install PHPMailer via Composer
2. Configure SMTP settings in api.php
3. Uncomment email sending code

---

**Once database is set up, your system will work perfectly with persistent data!** 🎉
