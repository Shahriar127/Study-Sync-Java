# Assignment Submission System - Testing Guide

## Overview

This guide explains how to test the complete assignment submission flow from student submission to teacher viewing.

## System Flow

### 1. Student Submission Process

#### Frontend (AllAssignments.jsx)

1. **Check Submission Status**

   - On component load, checks if student has already submitted
   - API call: `GET /api/submissions/check/{assignmentId}/{studentId}`
   - Returns: `{ hasSubmitted: boolean }`

2. **Display Submission Button**

   - Shows "Submit" button if:
     - Assignment is open (before due date)
     - Student hasn't submitted yet
     - User is a student (not teacher)
   - Shows "Submitted" badge if already submitted
   - Shows X icon if overdue and not submitted

3. **File/Link Submission**

   - Student clicks "Submit" button
   - Modal opens with two options:
     - **File Upload**: PDF, ZIP, DOC, DOCX, PNG, JPG, JPEG
     - **Link Submission**: Any URL
   - File validation happens on the frontend
   - FormData is created with:
     ```javascript
     assignmentId: Long
     studentId: String
     studentName: String
     submissionType: "file" or "link"
     file: MultipartFile (if file submission)
     link: String (if link submission)
     ```

4. **Submit to Backend**
   - API call: `POST /api/submissions/upload`
   - Headers: `Content-Type: multipart/form-data`
   - Console logs:
     - File details (name, type)
     - Submission metadata
     - Success/error response

### 2. Backend Processing (SubmissionController.java)

#### Validation Steps:

1. **Assignment Exists**: Checks if assignment ID is valid
2. **Due Date Check**: Verifies submission is before deadline
3. **Duplicate Check**: Ensures student hasn't already submitted

#### File Upload (if type = "file"):

```java
// Upload to S3 via S3Service
Document document = s3Service.uploadFile(
    file,           // MultipartFile
    null,           // ID (auto-generated)
    null,           // uniqueId (auto-generated)
    studentId,      // uploaderId
    courseCode,     // courseCode
    false,          // isBook
    false,          // isNote
    false,          // isQuestion
    false,          // addedByTeacher
    false           // isProfile
);

// Store S3 URL in submission
submission.setFilePath(document.getUrl());
submission.setFileName(file.getOriginalFilename());
submission.setFileType(file.getContentType());
```

#### Link Submission (if type = "link"):

```java
submission.setSubmissionLink(link);
```

#### Save to Database:

```java
Submission savedSubmission = submissionService.createSubmission(submission);
return ResponseEntity.ok(savedSubmission);
```

### 3. Teacher Viewing Submissions

#### View Component (View.jsx)

- When teacher opens an assignment detail view
- "View Submissions" button appears in header (top-right)
- Button only shows for:
  - Teachers
  - Assignments (not announcements)

#### Submission Drawer (SubmissionDrawer.jsx)

1. **Fetch Submissions**

   - Opens as right-side drawer
   - API call: `GET /api/submissions/assignment/{assignmentId}`
   - Returns array of submissions:
     ```json
     [
       {
         "id": 1,
         "studentId": "CE22018",
         "studentName": "John Doe",
         "submissionType": "file",
         "fileName": "assignment.pdf",
         "filePath": "https://s3.amazonaws.com/...",
         "fileType": "application/pdf",
         "submissionDate": "2025-11-08T10:30:00",
         "status": "submitted"
       }
     ]
     ```

2. **Display Submissions**

   - List of all student submissions
   - Expandable cards showing:
     - Student name and ID
     - Submission date/time
     - File icon (based on type)
     - File name and type
     - Download/View button
     - Status badge

3. **View/Download Files**
   - Click "View" button
   - Opens file URL in new tab
   - File is served from S3

## Testing Checklist

### Student Submission Tests

- [ ] **Test 1: Submit PDF File**

  1. Open assignment (before due date)
  2. Click "Submit" button
  3. Select "File" type
  4. Upload a PDF file
  5. Check console logs for file details
  6. Verify success message
  7. Check "Submitted" badge appears

- [ ] **Test 2: Submit Image File**

  1. Upload PNG/JPG/JPEG file
  2. Verify file is accepted
  3. Check submission success

- [ ] **Test 3: Submit ZIP File**

  1. Upload ZIP file
  2. Verify successful upload

- [ ] **Test 4: Submit Document (DOC/DOCX)**

  1. Upload Word document
  2. Verify successful upload

- [ ] **Test 5: Submit Link**

  1. Select "Link" type
  2. Enter valid URL
  3. Verify submission

- [ ] **Test 6: Duplicate Submission Prevention**

  1. Submit an assignment
  2. Try to submit again
  3. Should see error: "You have already submitted this assignment"
  4. "Submitted" badge should remain

- [ ] **Test 7: Due Date Validation**

  1. Try to submit after due date
  2. Should see error: "Assignment submission deadline has passed"

- [ ] **Test 8: Invalid File Type**
  1. Try to upload unsupported file (e.g., .exe)
  2. Should see alert: "Please select a PDF, ZIP, DOC, DOCX, PNG, JPG, or JPEG file"

### Teacher Viewing Tests

- [ ] **Test 9: Open Submission Drawer**

  1. Login as teacher
  2. Navigate to assignment detail view
  3. Click "View Submissions" button
  4. Drawer opens from right side

- [ ] **Test 10: View Submitted Files**

  1. See list of all submissions
  2. Expand a submission card
  3. Verify student details displayed
  4. Check file icon is correct

- [ ] **Test 11: Download/View File**

  1. Click "View" button on a file submission
  2. File should open in new tab
  3. Verify file is correct

- [ ] **Test 12: View Link Submission**

  1. Find link submission
  2. Click on the link
  3. Should open in new tab

- [ ] **Test 13: Empty State**

  1. View assignment with no submissions
  2. Should see "No submissions yet" message

- [ ] **Test 14: Multiple Submissions**
  1. Have multiple students submit
  2. All submissions should appear
  3. Verify correct student names/IDs

## Database Verification

### Check Submissions Table

```sql
SELECT
  id,
  student_id,
  student_name,
  submission_type,
  file_path,
  file_name,
  file_type,
  submission_link,
  submission_date,
  status
FROM submissions
WHERE assignment_id = ?;
```

### Check File Storage (S3)

- Verify file exists at `file_path` URL
- Check file is accessible
- Confirm correct MIME type

## Console Logging

### Frontend Logs (Browser Console)

**On Submission:**

```
Submitting file: assignment.pdf application/pdf
Submitting assignment: {assignmentId: 1, studentId: "CE22018", submissionType: "file"}
Submission successful: {id: 1, studentId: "CE22018", ...}
```

**On Fetching Submissions:**

```
Fetching submissions for assignment: 1
Submissions fetched successfully: [{id: 1, ...}, {id: 2, ...}]
```

### Backend Logs (Server Console)

**On File Upload:**

```
Uploading file to S3: assignment.pdf
S3 Upload successful: https://s3.amazonaws.com/.../assignment.pdf
Submission saved: ID=1
```

## API Endpoints Reference

### Student APIs

- `POST /api/submissions/upload` - Submit assignment
- `GET /api/submissions/check/{assignmentId}/{studentId}` - Check if submitted
- `GET /api/submissions/student/{studentId}` - Get student's all submissions

### Teacher APIs

- `GET /api/submissions/assignment/{assignmentId}` - Get all submissions for assignment
- `GET /api/submissions/{id}` - Get specific submission
- `DELETE /api/submissions/{id}` - Delete submission

## Common Issues & Solutions

### Issue 1: File Not Uploading

**Symptoms:** Submission fails, no file in S3
**Check:**

- Backend S3 credentials configured
- File size under limit
- CORS settings for S3
- Content-Type header set correctly

### Issue 2: "Already Submitted" Error When Not Submitted

**Symptoms:** Shows submitted badge when student hasn't submitted
**Check:**

- Database query in `hasStudentSubmitted()`
- Cache invalidation after submission
- Query key in React Query

### Issue 3: Teacher Can't See Submissions

**Symptoms:** Empty list or error in drawer
**Check:**

- Assignment ID passed correctly
- Backend endpoint `/submissions/assignment/{id}` working
- Teacher has proper permissions
- Console logs for API errors

### Issue 4: File Link Not Working

**Symptoms:** Click "View" but file doesn't open
**Check:**

- S3 URL is public/accessible
- File wasn't deleted from S3
- CORS settings allow access
- URL format is correct

## Environment Variables

### Backend (application.properties)

```properties
# S3 Configuration
aws.s3.bucket=your-bucket-name
aws.s3.region=us-east-1
aws.access.key=YOUR_ACCESS_KEY
aws.secret.key=YOUR_SECRET_KEY
```

### Frontend (.env)

```env
VITE_API_BASE_URL=http://localhost:8082/api
```

## Success Criteria

✅ Student can submit file before due date
✅ Student can submit link before due date
✅ Duplicate submissions are prevented
✅ Late submissions are blocked
✅ File is uploaded to S3
✅ Submission is saved in database
✅ Teacher can view all submissions
✅ Teacher can download/view files
✅ Submission status shows correctly
✅ Console logs are informative

## Next Steps for Enhancement

1. **Add Submission Grades**

   - Teacher can grade submissions
   - Add `grade` field to Submission model
   - UI for entering grades

2. **Add Comments/Feedback**

   - Teacher can leave comments
   - Student can see feedback

3. **Email Notifications**

   - Email student on submission
   - Email teacher on new submission

4. **Resubmission Support**

   - Allow students to resubmit
   - Track submission history

5. **Bulk Download**
   - Download all submissions as ZIP
   - Export submission list as CSV
