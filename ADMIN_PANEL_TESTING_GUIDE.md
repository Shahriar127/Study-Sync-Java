# Admin Panel Testing Guide

## 🔧 Issues Fixed

### 1. **Course Edit/Delete Bug**

- **Problem**: Used `selectedItem.courseCode` instead of `selectedItem.id`
- **Fix**: Changed to use `selectedItem.id` (the auto-generated Long ID)

### 2. **Missing Form Validation**

- **Problem**: No frontend validation before submitting
- **Fix**: Added validation for required fields:
  - Students: `studentName` (required)
  - Teachers: `teachersName` (required)
  - Courses: `courseCode` and `courseTitle` (required)
  - Syllabus: `courseCode` and `content` (required)

### 3. **Incomplete Student Data**

- **Problem**: Missing fields in student create payload
- **Fix**: Added all 11 fields with default values:
  ```javascript
  {
    studentsId: UniqueId(8),
    studentName: formData.studentName || "",
    studentMail: formData.studentMail || "",
    phone: formData.phone || "",
    department: formData.department || "",
    year: formData.year || "",
    address: formData.address || "",
    picturePath: formData.picturePath || "",
    cgpa: formData.cgpa || 0.0,
    creditsCompleted: formData.creditsCompleted || 0,
    totalCredits: formData.totalCredits || 0,
    currentSemester: formData.currentSemester || 1,
  }
  ```

### 4. **Enhanced Student Form**

- **Added**: CGPA, Credits Completed, Total Credits, Current Semester fields
- **Benefit**: Can now enter complete student information

---

## 🧪 Testing Steps

### Prerequisites

1. **Backend Running**: `cd Backend && mvn spring-boot:run`
2. **Frontend Running**: `cd Frontend && npm run dev`
3. **Database**: PostgreSQL running on `localhost:5432`

---

## 1️⃣ Test Student Management

### **Add New Student**

1. Click **"Students"** tab
2. Click **"Add New"** button
3. Fill in the form:
   ```
   Name: John Doe (REQUIRED)
   Email: john.doe@mbstu.ac.bd
   Phone: 01712345678
   Department: CSE
   Year: 2021
   Address: Tangail
   CGPA: 3.75
   Credits Completed: 90
   Total Credits: 120
   Current Semester: 6
   ```
4. Click **"Create"**
5. ✅ **Expected**: Success alert, modal closes, new student appears in table

### **Test Validation**

1. Click **"Add New"**
2. Leave **Name** field empty
3. Click **"Create"**
4. ✅ **Expected**: Alert saying "Student name is required"

### **Edit Student**

1. Click the **edit icon (💾)** on any student row
2. Modify any fields (e.g., change CGPA to 3.80)
3. Click **"Update"**
4. ✅ **Expected**: Success alert, changes reflected in table

### **Delete Student**

1. Click the **delete icon (🗑️)** on any student row
2. Confirm deletion
3. Click **"Delete"**
4. ✅ **Expected**: Success alert, student removed from table

---

## 2️⃣ Test Teacher Management

### **Add New Teacher**

1. Click **"Teachers"** tab
2. Click **"Add New"** button
3. Fill in the form:
   ```
   Name: Dr. Jane Smith (REQUIRED)
   Email: jane.smith@mbstu.ac.bd
   Phone: 01798765432
   Department: CSE
   Address: Tangail
   ```
4. Click **"Create"**
5. ✅ **Expected**: Success alert, new teacher appears in table

### **Test Validation**

1. Click **"Add New"**
2. Leave **Name** field empty
3. Click **"Create"**
4. ✅ **Expected**: Alert saying "Teacher name is required"

### **Edit Teacher**

1. Click the **edit icon** on any teacher
2. Modify department to "EEE"
3. Click **"Update"**
4. ✅ **Expected**: Success alert, changes saved

### **Delete Teacher**

1. Click the **delete icon** on any teacher
2. Confirm deletion
3. ✅ **Expected**: Teacher removed

---

## 3️⃣ Test Course Management

### **Add New Course**

1. Click **"Courses"** tab
2. Click **"Add New"** button
3. Fill in the form:
   ```
   Course Code: CSE301 (REQUIRED)
   Course Title: Data Structures & Algorithms (REQUIRED)
   Credit: 3.0
   ```
4. Click **"Create"**
5. ✅ **Expected**: Success alert, new course in table

### **Test Validation**

1. Click **"Add New"**
2. Leave **Course Code** empty
3. Click **"Create"**
4. ✅ **Expected**: Alert saying "Course code is required"

### **Edit Course**

1. Click **edit icon** on a course
2. Change credit to 4.0
3. Click **"Update"**
4. ✅ **Expected**: Success alert, changes saved

### **Delete Course**

1. Click **delete icon** on a course
2. Confirm deletion
3. ✅ **Expected**: Course removed

---

## 4️⃣ Test Syllabus Management

### **Add New Syllabus**

1. Click **"Syllabus"** tab
2. Click **"Add New"** button
3. Fill in the form:
   ```
   Course Code: CSE301 (REQUIRED)
   Content: (REQUIRED)
   Week 1: Introduction to Data Structures
   Week 2: Arrays and Linked Lists
   Week 3: Stacks and Queues
   ...
   ```
4. Click **"Create"**
5. ✅ **Expected**: Success alert, new syllabus entry

### **Test Validation**

1. Click **"Add New"**
2. Leave **Content** empty
3. Click **"Create"**
4. ✅ **Expected**: Alert saying "Syllabus content is required"

### **Edit Syllabus**

1. Click **edit icon** on a syllabus entry
2. Modify the content
3. Click **"Update"**
4. ✅ **Expected**: Changes saved

---

## 5️⃣ Test Assign Course

### **Assign Course to Teacher**

1. Click **"Assign Course"** tab
2. In **"Select Teacher"** field:
   - Type part of teacher name (e.g., "Jane")
   - Select teacher from dropdown
3. In **"Select Course"** field:
   - Type course code (e.g., "CSE301")
   - Select course from dropdown
4. Click **"Assign Course"**
5. ✅ **Expected**: Success alert, assignment created

### **Test Validation**

1. Click **"Assign Course"** without selecting teacher/course
2. ✅ **Expected**: Alert saying "Please select both teacher and course"

---

## 6️⃣ Test Bulk Insert

### **Bulk Insert Students**

1. Click **"Students"** tab
2. Click **"Bulk Insert"** button
3. Paste CSV data (one per line):
   ```csv
   Alice Johnson, alice@mbstu.ac.bd, 01711111111, CSE, 2020, Dhaka, 3.85, 100, 120, 7
   Bob Williams, bob@mbstu.ac.bd, 01722222222, EEE, 2021, Tangail, 3.60, 80, 120, 5
   ```
4. Click **"Insert Data"**
5. ✅ **Expected**: Multiple students created

### **Bulk Insert Teachers**

1. Click **"Teachers"** tab
2. Click **"Bulk Insert"**
3. Paste:
   ```csv
   Dr. John Doe, john@mbstu.ac.bd, 01733333333, CSE, Tangail
   Dr. Sarah Lee, sarah@mbstu.ac.bd, 01744444444, EEE, Dhaka
   ```
4. Click **"Insert Data"**
5. ✅ **Expected**: Multiple teachers created

### **Bulk Insert Courses**

1. Click **"Courses"** tab
2. Click **"Bulk Insert"**
3. Paste:
   ```csv
   CSE401, Database Management Systems, 3.0
   CSE402, Software Engineering, 3.0
   ```
4. Click **"Insert Data"**
5. ✅ **Expected**: Multiple courses created

---

## 🐛 Common Issues & Troubleshooting

### Issue: "Add New" button doesn't open modal

**Check**:

1. Open browser console (F12)
2. Look for JavaScript errors
3. Verify `showModal` state is changing

### Issue: "Error creating student" message

**Possible Causes**:

1. **Student name empty** → Fill in name field
2. **Backend not running** → Start backend: `mvn spring-boot:run`
3. **Database connection** → Check PostgreSQL is running
4. **Duplicate email** → Use unique email address

### Issue: "Error updating course" message

**Possible Causes**:

1. **Course not found** → Verify course exists in database
2. **Invalid course ID** → Check course `id` field is correct

### Issue: Dropdown not showing in "Assign Course"

**Check**:

1. Teachers/Courses are loaded (check network tab)
2. Type at least 1 character in search field
3. Verify `filteredTeachers` and `filteredCourses` have data

---

## 📊 Database Verification

### Check Students

```sql
SELECT * FROM students ORDER BY students_id DESC LIMIT 5;
```

### Check Teachers

```sql
SELECT * FROM teachers ORDER BY teachers_id DESC LIMIT 5;
```

### Check Courses

```sql
SELECT * FROM courses ORDER BY id DESC LIMIT 5;
```

### Check Syllabus

```sql
SELECT * FROM syllabus ORDER BY id DESC LIMIT 5;
```

### Check Teacher Enrollments

```sql
SELECT te.*, t.teachers_name, c.course_title
FROM teacher_enroll te
JOIN teachers t ON te.teacher_id = t.teachers_id
JOIN courses c ON te.course_id = c.course_code
ORDER BY te.unique_id DESC LIMIT 5;
```

---

## ✅ Success Criteria

All tests pass when:

1. ✅ All "Add New" buttons open modals
2. ✅ All create operations succeed with valid data
3. ✅ All edit operations save changes
4. ✅ All delete operations remove records
5. ✅ All validation alerts appear for empty required fields
6. ✅ Bulk insert creates multiple records
7. ✅ Course assignment creates teacher_enroll record
8. ✅ No console errors in browser
9. ✅ No backend errors in terminal
10. ✅ Database reflects all changes

---

## 🎯 Expected Behavior Summary

| Action                        | Expected Result                              |
| ----------------------------- | -------------------------------------------- |
| Click "Add New"               | Modal opens with empty form                  |
| Fill form + Submit            | Success alert, modal closes, table refreshes |
| Empty required field + Submit | Validation alert appears                     |
| Click edit icon               | Modal opens with pre-filled data             |
| Edit + Submit                 | Success alert, changes in table              |
| Click delete icon             | Confirmation modal appears                   |
| Confirm delete                | Record removed from table                    |
| Bulk insert with CSV          | Multiple records created                     |
| Assign course                 | Teacher-course link created                  |

---

## 📞 Need Help?

If tests fail:

1. Check browser console for errors
2. Check backend terminal for exceptions
3. Verify all API endpoints return 200 status
4. Check database has correct schema
5. Ensure all environment variables are set

**Status**: Ready for testing! 🚀
