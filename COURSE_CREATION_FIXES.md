# Course Creation with File Upload - Fixes and Improvements

## Overview
This document outlines the fixes and improvements made to the course creation functionality, specifically addressing file upload issues and ensuring proper alignment between frontend and backend APIs.

## Issues Fixed

### 1. File Upload Backend Issues ✅
- **Problem**: Upload route was not using proper authentication middleware
- **Fix**: Updated `/backend/my-medusa-store/src/api/seller/upload/route.ts` to use consistent authentication middleware
- **Improvements**:
  - Better error handling
  - More secure file path handling
  - Expanded file type support
  - Added proper CORS headers

### 2. Frontend Upload Validation ✅
- **Problem**: No client-side validation for file types and sizes
- **Fix**: Enhanced `CourseCreationForm.tsx` with proper validation
- **Improvements**:
  - File size validation (10MB for images, 100MB for videos)
  - File type validation with specific MIME types
  - Better error messaging
  - Progress tracking for uploads

### 3. API Service Improvements ✅
- **Problem**: Upload service lacked proper error handling and timeout
- **Fix**: Updated `seller-portal/src/services/api.ts`
- **Improvements**:
  - Better error parsing from server responses
  - Timeout handling (5 minutes for large files)
  - Progress tracking support
  - Network error handling

### 4. Backend API Consistency ✅
- **Problem**: Inconsistent authentication middleware usage across endpoints
- **Fix**: Standardized authentication in sections and lessons routes
- **Improvements**:
  - Added `retrieveSection` method to course service
  - Better authorization checks for nested resources
  - Consistent error handling

## File Upload Specifications

### Supported File Types

#### Images (Thumbnails)
- **Types**: `image/jpeg`, `image/jpg`, `image/png`, `image/webp`, `image/gif`
- **Max Size**: 10MB
- **Recommended Resolution**: 1280x720

#### Videos (Promo & Lessons)
- **Types**: `video/mp4`, `video/webm`, `video/quicktime`, `video/avi`, `video/mov`
- **Max Size**: 100MB
- **Upload Timeout**: 5 minutes

### File Storage
- Files are stored in `/backend/my-medusa-store/uploads/` directory
- Files are served via `/uploads/[filename]` endpoint
- Proper security checks prevent directory traversal

## API Endpoints

### File Upload
```
POST /seller/upload
Headers:
  - Authorization: Bearer <token>
  - x-publishable-api-key: <key>
Body: FormData with 'file' field
Response: { url, filename, originalname, mimetype, size }
```

### Course Creation
```
POST /seller/courses
Headers:
  - Content-Type: application/json
  - Authorization: Bearer <token>
  - x-publishable-api-key: <key>
Body: {
  title, subtitle, slug, description, language, level, 
  category, price, thumbnail_url, promo_video_url
}
```

### Section Creation
```
POST /seller/sections
Body: { course_id, title, description, order_index }
```

### Lesson Creation
```
POST /seller/lessons
Body: {
  section_id, title, type, description, video_url, 
  content_url, is_previewable, duration_minutes, order_index
}
```

## Frontend Course Creation Flow

### Step 1: Basic Information
- Course title, subtitle, description
- Category, level, language selection

### Step 2: Course Media
- Thumbnail upload (required)
- Promotional video upload (optional)
- Real-time upload progress
- File validation before upload

### Step 3: Curriculum
- Add sections with titles
- Add lessons to sections
- Set lesson types (video, article, quiz)
- Upload lesson videos
- Mark lessons as previewable

### Step 4: Pricing & Settings
- Set course price
- Additional course settings

### Step 5: Review & Publish
- Review all course information
- Submit complete course with sections/lessons

## Testing

### Manual Testing
1. Start the backend: `cd backend/my-medusa-store && npm run dev`
2. Start the seller portal: `cd seller-portal && npm run dev`
3. Navigate to course creation
4. Test file uploads with various file types and sizes

### Automated Testing
Run the integration test script:
```bash
cd /home/dhiraj-mohata/Desktop/marketplace-for-course
node test-course-creation.js
```

This script tests:
- Authentication
- File upload
- Course creation with media
- Section creation
- Lesson creation

## Error Handling

### Frontend
- File validation before upload
- Clear error messages for users
- Upload progress indication
- Retry capabilities

### Backend
- Proper HTTP status codes
- Descriptive error messages
- Authentication/authorization checks
- File type and size validation

## Security Considerations

1. **Authentication**: All upload endpoints require valid instructor authentication
2. **File Type Validation**: Both frontend and backend validate file types
3. **File Size Limits**: Enforced on both client and server
4. **Path Security**: Server prevents directory traversal attacks
5. **CORS**: Properly configured for cross-origin requests

## Notes for Development

1. **File Storage**: In production, consider using cloud storage (AWS S3, Google Cloud Storage)
2. **CDN**: Implement CDN for better file serving performance
3. **Thumbnails**: Consider automatic thumbnail generation for videos
4. **Compression**: Implement image/video compression for optimization
5. **Cleanup**: Implement file cleanup for abandoned uploads

## Troubleshooting

### Upload Fails
1. Check file size (within limits)
2. Verify file type is supported
3. Ensure authentication token is valid
4. Check network connectivity
5. Verify backend server is running

### Course Creation Issues
1. Ensure all required fields are filled
2. Check if thumbnail is uploaded (required)
3. Verify sections have lessons
4. Check authentication status

### Permission Errors
1. Verify instructor authentication
2. Check if trying to modify another instructor's content
3. Ensure proper API keys are configured
