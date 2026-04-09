# File Upload API

A Node.js/Express application for uploading image files with built-in validation and security middleware.

## Overview

This is a simple yet robust file upload server that provides:
- Web-based file upload interface
- Multiple validation layers for uploaded files
- Local file storage with timestamp-based naming
- RESTful API for file uploads

## Features

- **Web Interface**: HTML form for easy file uploads via browser
- **File Validation**:
  - File extension validation (only `.png`, `.jpg`, `.jpeg` allowed)
  - File size limit (max 5 MB per file)
  - Presence validation (ensures files are provided)
- **Middleware Stack**: Custom middleware for security and validation
- **Timestamp Naming**: Uploaded files are renamed with timestamp to avoid conflicts
- **Error Handling**: Comprehensive error responses with validation messages

## Tech Stack

- **Express.js** - Web framework
- **express-fileupload** - File upload middleware
- **Axios** - HTTP client (for future integration)
- **form-data** - Form data handling
- **Node.js** - Runtime

## Project Structure

```
File Upload API/
├── app.js                 # Main application entry point
├── package.json           # Dependencies configuration
├── index.html             # Web UI for uploads
├── requests.rest          # API test requests
├── files/                 # Directory for uploaded files
└── middleware/
    ├── filesPayloadExists.js    # Validates files are provided
    ├── fileExtLimiter.js        # Validates file extensions
    └── fileSizeLimiter.js       # Validates file sizes
```

## Installation

1. Navigate to the project directory:
```bash
cd "File Upload API"
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Start the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `http://localhost:5000`

### Web Interface

1. Open `http://localhost:5000` in your browser
2. Click the file input to select image files
3. Click "Submit" to upload
4. See the response status and message displayed

### API Endpoint

**POST** `/upload`

Upload files to the server.

**Request:**
- Files must be sent as multipart form data
- Accepted formats: `.png`, `.jpg`, `.jpeg`
- Max file size: 5 MB each

**Response:**
```json
{
  "status": "logged",
  "message": "file1.jpg, file2.png"
}
```

**Error Responses:**
- `400` - No files provided
- `422` - Invalid file extensions
- `413` - File size exceeds limit
- `500` - Server error during file save

## Middleware Details

### filesPayloadExists.js
Checks if files are included in the request. Returns 400 if missing.

### fileExtLimiter.js
Validates that all uploaded files have allowed extensions. Currently accepts `.png`, `.jpg`, `.jpeg`. Returns 422 if invalid extensions detected.

### fileSizeLimiter.js
Enforces a 5 MB file size limit per file. Returns 413 if any file exceeds the limit.

## File Storage

Uploaded files are saved to the `files/` directory with names in format:
```
file[timestamp][original_extension]
```

Example: `file1712674800000.jpg`

This prevents filename conflicts when multiple files are uploaded.

## Example Usage

### Using cURL

```bash
curl -X POST http://localhost:5001/upload \
  -F "myFiles=@image1.jpg" \
  -F "myFiles=@image2.png"
```

### Using Fetch API

```javascript
const formData = new FormData();
formData.append('myFiles', fileInput1);
formData.append('myFiles', fileInput2);

fetch('http://localhost:5001/upload', {
  method: 'POST',
  body: formData
})
.then(res => res.json())
.then(data => console.log(data));
```

## Configuration

To modify upload restrictions, edit the middleware files:

- **File types**: Modify `fileExtLimiter([".png", ".jpg", ".jpeg"])` in `app.js`
- **File size limit**: Edit `MB = 5` in `middleware/fileSizeLimiter.js`

## Future Enhancements

The code includes commented-out sections for:
- Forwarding uploads to a remote API (Python Flask service on port 5001)
- Using axios for proxy functionality

This infrastructure is ready for integration with backend services.

# Note
This project is intended for educational purposes and may require additional security hardening for production use, such as:
- Sanitizing file names
- Implementing authentication and authorization
- Using a secure storage solution (e.g., cloud storage)


# Appreciation

Hopefully, this serves as a solid foundation for building a secure and efficient file upload API in Node.js! Feel free to customize and expand upon this base as needed. Hope you the best of luck with your project!

## License

License appache-2.0
