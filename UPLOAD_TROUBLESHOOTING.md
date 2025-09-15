# File Upload Troubleshooting Guide

## Issues Fixed

### 1. ✅ CORS Configuration Fixed
- **Problem**: Upload route was overriding global CORS headers causing conflicts
- **Fix**: Removed duplicate CORS headers from upload route
- **Result**: Now using consistent CORS configuration

### 2. ✅ Enhanced Debugging
- **Added**: Comprehensive logging in both frontend and backend
- **Added**: Console logs for upload progress and errors
- **Added**: Authentication status checks

## Testing Steps

### Step 1: Start Backend Server
```bash
cd /home/dhiraj-mohata/Desktop/marketplace-for-course/backend/my-medusa-store
npm run dev
```
Backend should start on `http://localhost:9000`

### Step 2: Start Seller Portal
```bash
cd /home/dhiraj-mohata/Desktop/marketplace-for-course/seller-portal
npm run dev
```
Seller portal should start on `http://localhost:3001`

### Step 3: Test Upload with Debug Tool
1. Open `file:///home/dhiraj-mohata/Desktop/marketplace-for-course/test-upload.html` in your browser
2. Click "Login" to authenticate
3. Select an image file
4. Click "Upload File"
5. Check the debug console for detailed logs

### Step 4: Test in Seller Portal
1. Go to `http://localhost:3001`
2. Login as an instructor
3. Navigate to course creation
4. Try uploading a thumbnail in Step 2

## Debug Information to Check

### Frontend Console Logs
Open browser developer tools (F12) and check console for:
- Authentication status
- File validation results
- Upload progress
- XHR request details
- Response data

### Backend Console Logs
Check your terminal running the backend for:
- Upload POST request received
- Authentication middleware status
- File upload progress
- Success/error responses

## Common Issues & Solutions

### 1. Authentication Issues
**Symptoms**: "Authentication required" error
**Solutions**:
- Check if you're logged in properly
- Verify auth token is present in localStorage
- Check browser console for token details

### 2. CORS Issues
**Symptoms**: Network errors, blocked requests
**Solutions**:
- Ensure seller portal is running on port 3001
- Check if backend is accessible at localhost:9000
- Verify CORS headers in network tab

### 3. File Type Issues
**Symptoms**: "Invalid file type" error
**Solutions**:
- Only use supported file types:
  - Images: JPEG, JPG, PNG, WebP
  - Videos: MP4, WebM, QuickTime, AVI, MOV
- Check file extension and MIME type

### 4. File Size Issues
**Symptoms**: "File too large" error
**Solutions**:
- Images: Max 10MB
- Videos: Max 100MB
- Compress files if needed

### 5. Network Issues
**Symptoms**: Upload timeout, network errors
**Solutions**:
- Check if backend server is running
- Verify network connectivity
- Try with smaller files first

## Environment Variables

Make sure these are set in your backend `.env` file:
```
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

## File Upload Flow

1. **Frontend Validation**: File type and size checked
2. **Authentication Check**: Verify user is logged in
3. **FormData Creation**: File wrapped in FormData
4. **XHR Request**: POST to `/seller/upload` with auth headers
5. **Backend Auth**: Instructor authentication verified
6. **File Processing**: Multer handles file upload
7. **File Storage**: File saved to `uploads/` directory
8. **Response**: File URL returned to frontend
9. **UI Update**: Course form updated with file URL

## Manual API Test

You can also test the upload API directly with curl:

```bash
# First login to get token
curl -X POST http://localhost:9000/seller/auth/login \
  -H "Content-Type: application/json" \
  -H "x-publishable-api-key: pk_197cd2096068837a9ce9efb5f610b337d330d5c16e0a965942603e528955c12a" \
  -d '{"email":"testinstructor@example.com","password":"testpassword123"}'

# Then upload file (replace TOKEN with actual token)
curl -X POST http://localhost:9000/seller/upload \
  -H "Authorization: Bearer TOKEN" \
  -H "x-publishable-api-key: pk_197cd2096068837a9ce9efb5f610b337d330d5c16e0a965942603e528955c12a" \
  -F "file=@/path/to/your/image.jpg"
```

## Expected Behavior

### Successful Upload
- Console shows upload progress (0% to 100%)
- File appears in backend `uploads/` directory
- Response contains file URL
- Course form shows uploaded image/video
- No error messages

### Failed Upload
- Clear error message displayed
- Console shows specific error details
- Upload indicators reset
- User can retry upload

## Next Steps if Still Failing

1. **Check Browser Network Tab**: Look for failed requests and response details
2. **Verify Backend Logs**: Check for any uncaught errors
3. **Test with Minimal File**: Try uploading a very small image (< 1MB)
4. **Check File Permissions**: Ensure backend can write to uploads directory
5. **Restart Servers**: Stop and restart both frontend and backend

## Success Indicators

✅ Authentication works (login successful)  
✅ File validation passes (no type/size errors)  
✅ Upload progress shows (0-100%)  
✅ Backend receives request (logs show POST)  
✅ File saved to uploads directory  
✅ Response contains valid file URL  
✅ Frontend updates with uploaded file  
