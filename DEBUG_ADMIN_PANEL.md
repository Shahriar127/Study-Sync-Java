# Debug Guide: Assign Course & Bulk Insert Issues

## 🔍 What I Fixed

### 1. **Enhanced Error Handling**

- ✅ Added console logging for debugging
- ✅ Better error messages showing response data
- ✅ Success messages now show count of records created

### 2. **Bulk Insert Improvements**

- ✅ Added validation for empty data
- ✅ Added picturePath and profilePath fields
- ✅ Better error logging with console.error

### 3. **Assign Course Improvements**

- ✅ Added console logging for assignment data
- ✅ Better error messages from server response

---

## 🧪 Testing: Assign Course

### Step 1: Open Browser Console

1. Press **F12** to open Developer Tools
2. Go to **Console** tab
3. Clear any existing logs

### Step 2: Test Assign Course

1. Navigate to **Admin Panel** → **Assign Course** tab
2. In **Select Teacher** field:
   - Type a teacher name (e.g., "Smith")
   - Click on a teacher from dropdown
3. In **Select Course** field:
   - Type a course code (e.g., "CSE")
   - Click on a course from dropdown
4. Click **"Assign Course"** button

### Step 3: Check Console Output

You should see:

```javascript
Assigning course: {
  uniqueId: "ABC12345",
  teacherId: "T001",
  courseId: "CSE301"
}
```

### Expected Outcomes:

✅ **Success**: Alert "Course assigned successfully!"
❌ **Failure**: Check console for error details

### Common Issues:

#### Issue: "Please select both teacher and course"

**Solution**:

- Make sure you clicked on items from dropdown
- Don't just type - you must select from the dropdown

#### Issue: "Error assigning course: [error]"

**Check Console for**:

- Network error (backend not running)
- 400 Bad Request (missing fields)
- 500 Internal Server Error (backend issue)

**Verify**:

```bash
# Check backend is running
curl http://localhost:8082/api/admins/test

# Check teachers exist
curl http://localhost:8082/api/admins/teachers

# Check courses exist
curl http://localhost:8082/api/admins/courses
```

---

## 🧪 Testing: Bulk Insert

### Step 1: Prepare Test Data

#### Students (CSV Format)

```csv
John Smith, john.smith@mbstu.ac.bd, 01711111111, CSE, 2021, Dhaka, 3.75, 90, 120, 6, /path/to/pic.jpg
Jane Doe, jane.doe@mbstu.ac.bd, 01722222222, EEE, 2020, Tangail, 3.85, 100, 130, 7, /path/to/pic2.jpg
Bob Wilson, bob.wilson@mbstu.ac.bd, 01733333333, CSE, 2022, Dhaka, 3.60, 60, 120, 4, /path/to/pic3.jpg
```

**Format**: Name, Email, Phone, Department, Year, Address, CGPA, Credits Completed, Total Credits, Current Semester, Picture Path

#### Teachers (CSV Format)

```csv
Dr. John Smith, john.smith@mbstu.ac.bd, 01744444444, CSE, Tangail, /path/to/profile.jpg
Dr. Sarah Lee, sarah.lee@mbstu.ac.bd, 01755555555, EEE, Dhaka, /path/to/profile2.jpg
Dr. Mike Johnson, mike.johnson@mbstu.ac.bd, 01766666666, CSE, Tangail, /path/to/profile3.jpg
```

**Format**: Name, Email, Phone, Department, Address, Profile Path

#### Courses (CSV Format)

```csv
CSE401, Database Management Systems, 3.0
CSE402, Software Engineering, 3.5
CSE403, Computer Networks, 3.0
```

**Format**: Course Code, Course Title, Credit

#### Syllabus (CSV Format)

```csv
CSE401, Week 1: Introduction to DBMS; Week 2: ER Diagrams; Week 3: SQL Basics
CSE402, Week 1: SDLC; Week 2: Requirements; Week 3: Design Patterns
```

**Format**: Course Code, Content

### Step 2: Test Bulk Insert

1. Click **Students** tab
2. Click **"Bulk Insert"** button
3. Paste the CSV data (copy from above)
4. Click **"Insert Data"**

### Step 3: Check Console Output

You should see:

```javascript
Bulk insert data: [
  {
    studentsId: "ABC12345",
    studentName: "John Smith",
    studentMail: "john.smith@mbstu.ac.bd",
    ...
  },
  ...
]
```

### Expected Outcomes:

✅ **Success**: Alert "3 students created successfully!" (or however many you inserted)
❌ **Failure**: Check console for error details

### Common Issues:

#### Issue: "Please enter data to insert"

**Solution**: Make sure the textarea is not empty

#### Issue: "No valid data to insert"

**Possible Causes**:

1. Incorrect CSV format
2. Missing commas
3. Empty lines

**Solution**: Check your CSV format matches exactly

#### Issue: "Error bulk creating students: [error]"

**Check Console for**:

- Parsing errors
- Network errors
- Backend validation errors

**Debug**:

1. Open Console (F12)
2. Look for "Error bulk creating students:" log
3. Check the error details
4. Verify CSV format is correct

#### Issue: Duplicate email error

**Backend Response**: `"Error creating student: could not execute statement; SQL [n/a]; constraint [uk_student_email]"`

**Solution**: Use unique email addresses for each student/teacher

---

## 🔧 Manual Testing with curl

### Test Assign Course Endpoint

```bash
# Test assign course
curl -X POST http://localhost:8082/api/admins/assign-course \
  -H "Content-Type: application/json" \
  -d '{
    "uniqueId": "TEST1234",
    "teacherId": "T001",
    "courseId": "CSE301"
  }'
```

**Expected Response**: 200 OK with created TeacherEnroll object

### Test Bulk Insert Endpoint

```bash
# Test bulk create students
curl -X POST http://localhost:8082/api/admins/students/bulk \
  -H "Content-Type: application/json" \
  -d '[
    {
      "studentsId": "S001",
      "studentName": "Test Student",
      "studentMail": "test@example.com",
      "phone": "0171111111",
      "department": "CSE",
      "year": "2021",
      "address": "Dhaka",
      "cgpa": 3.5,
      "creditsCompleted": 90,
      "totalCredits": 120,
      "currentSemester": 6
    }
  ]'
```

**Expected Response**: 200 OK with array of created students

---

## 📊 Database Verification

### Check if assignment was created

```sql
SELECT * FROM teacher_enroll
WHERE teacher_id = 'T001' AND course_id = 'CSE301';
```

### Check bulk inserted students

```sql
SELECT * FROM students
ORDER BY students_id DESC
LIMIT 10;
```

### Check for duplicate emails

```sql
SELECT student_mail, COUNT(*)
FROM students
GROUP BY student_mail
HAVING COUNT(*) > 1;
```

---

## 🐛 Debugging Checklist

### Before Testing:

- [ ] Backend is running (`mvn spring-boot:run`)
- [ ] Frontend is running (`npm run dev`)
- [ ] PostgreSQL is running
- [ ] Browser console is open (F12)
- [ ] Network tab is visible

### During Testing:

- [ ] Check console for logs starting with "Assigning course:" or "Bulk insert data:"
- [ ] Check Network tab for HTTP requests (should be 200 OK)
- [ ] Check for any red errors in console
- [ ] Check backend terminal for errors

### After Testing:

- [ ] Verify data appears in the table
- [ ] Check database to confirm records were created
- [ ] Test editing and deleting the newly created records

---

## 🎯 Quick Troubleshooting

### Problem: Assign Course button doesn't respond

1. **Check Console**: Any JavaScript errors?
2. **Check Teacher/Course Selection**: Are they selected (not just typed)?
3. **Check Backend**: Is it running and accessible?
4. **Check Network Tab**: Is the POST request being sent?

### Problem: Bulk Insert button doesn't respond

1. **Check Console**: Look for parsing errors
2. **Check CSV Format**: Does it match the expected format exactly?
3. **Check for Empty Lines**: Remove any blank lines
4. **Check Commas**: Each line should have the correct number of commas

### Problem: Success but no data appears

1. **Check React Query**: Data should auto-refresh after success
2. **Manually Refresh**: Reload the page
3. **Check Database**: Verify records were actually created
4. **Check Filters**: Make sure no search/filter is hiding the data

---

## 📞 Error Code Reference

| HTTP Status | Meaning      | Common Cause                            |
| ----------- | ------------ | --------------------------------------- |
| 200         | Success      | Everything worked!                      |
| 400         | Bad Request  | Missing required fields or invalid data |
| 404         | Not Found    | Teacher/Course doesn't exist            |
| 409         | Conflict     | Duplicate email or ID                   |
| 500         | Server Error | Backend database or logic error         |

---

## ✅ Success Indicators

### Assign Course Success:

1. Console shows: `Assigning course: {...}`
2. Alert: "Course assigned successfully!"
3. Selected teacher and course are cleared
4. Database has new record in `teacher_enroll` table

### Bulk Insert Success:

1. Console shows: `Bulk insert data: [{...}, {...}]`
2. Alert: "X students created successfully!"
3. Modal closes automatically
4. New records appear in the table immediately
5. Database confirms X new records

---

## 🚀 Ready to Test!

1. **Open browser**: http://localhost:5174 (or 5173)
2. **Open Console**: Press F12
3. **Navigate to Admin Panel**
4. **Try Assign Course first** (easier to debug)
5. **Then try Bulk Insert**
6. **Check Console logs at every step**

If you see errors, copy the entire console output and share it - the new error messages will help identify the exact issue!

---

**Status**: Enhanced with better error handling and debugging! 🐛🔍
