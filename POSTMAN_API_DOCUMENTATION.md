# Community Platform API - Postman Collection Documentation

## Base URL
```
http://localhost:5000
```
(Update with your actual server URL)

## Authentication
Most endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_access_token>
```

---

## Account Module (formerly Auth)

### 1. Sign Up
- **Method:** `POST`
- **Endpoint:** `/account/signup`
- **Body:**
```json
{
  "username": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "confirmPassword": "Password123"
}
```

### 2. Sign Up with Gmail
- **Method:** `POST`
- **Endpoint:** `/account/signup-gmail`
- **Body:**
```json
{
  "idToken": "<google_id_token>"
}
```

### 3. Login
- **Method:** `POST`
- **Endpoint:** `/account/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

### 4. Login with Gmail
- **Method:** `POST`
- **Endpoint:** `/account/login-gmail`
- **Body:**
```json
{
  "idToken": "<google_id_token>"
}
```

### 5. Confirm Email
- **Method:** `PATCH`
- **Endpoint:** `/account/confirm-email`
- **Body:**
```json
{
  "email": "john@example.com",
  "otp": "123456"
}
```

### 6. Verify 2FA Login
- **Method:** `POST`
- **Endpoint:** `/account/verify-2fa-login`
- **Body:**
```json
{
  "email": "john@example.com",
  "otp": 123456
}
```

### 7. Send Reset Password Code
- **Method:** `PATCH`
- **Endpoint:** `/account/send-reset-password`
- **Body:**
```json
{
  "email": "john@example.com"
}
```

### 8. Verify Forgot Password Code
- **Method:** `PATCH`
- **Endpoint:** `/account/verify-forget-password`
- **Body:**
```json
{
  "email": "john@example.com",
  "otp": "123456"
}
```

### 9. Reset Forgot Password
- **Method:** `PATCH`
- **Endpoint:** `/account/reset-forget-password`
- **Body:**
```json
{
  "email": "john@example.com",
  "otp": "123456",
  "password": "NewPassword123",
  "confirmPassword": "NewPassword123"
}
```

---

## Profile Module (formerly User)

### 1. Get Profile
- **Method:** `GET`
- **Endpoint:** `/profile/`
- **Auth:** Required

### 2. Refresh Token
- **Method:** `POST`
- **Endpoint:** `/profile/refresh-token`
- **Auth:** Required (Refresh Token)

### 3. Logout
- **Method:** `POST`
- **Endpoint:** `/profile/logout`
- **Auth:** Required
- **Body:**
```json
{
  "flag": "only"
}
```
(Options: "only" or "all")

### 4. Update Basic Info
- **Method:** `PATCH`
- **Endpoint:** `/profile/update-basic`
- **Auth:** Required
- **Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "bio": "My bio",
  "phone": "1234567890",
  "gender": "male"
}
```

### 5. Update Password
- **Method:** `PATCH`
- **Endpoint:** `/profile/update-password`
- **Auth:** Required
- **Body:**
```json
{
  "currentPassword": "OldPassword123",
  "newPassword": "NewPassword123"
}
```

### 6. Request Email Update
- **Method:** `PATCH`
- **Endpoint:** `/profile/request-email-update`
- **Auth:** Required
- **Body:**
```json
{
  "newEmail": "newemail@example.com"
}
```

### 7. Confirm Email Update
- **Method:** `PATCH`
- **Endpoint:** `/profile/confirm-email-update`
- **Auth:** Required
- **Body:**
```json
{
  "newEmail": "newemail@example.com",
  "otp": 123456
}
```

### 8. Send Email with Tags
- **Method:** `POST`
- **Endpoint:** `/profile/send-email`
- **Auth:** Required
- **Body:**
```json
{
  "to": "recipient@example.com",
  "subject": "Subject",
  "html": "<p>Email content</p>",
  "tags": ["tag1", "tag2"]
}
```

### 9. Enable 2FA
- **Method:** `PATCH`
- **Endpoint:** `/profile/2fa/enable`
- **Auth:** Required

### 10. Verify 2FA
- **Method:** `PATCH`
- **Endpoint:** `/profile/2fa/verify`
- **Auth:** Required
- **Body:**
```json
{
  "otp": 123456
}
```

### 11. Disable 2FA
- **Method:** `PATCH`
- **Endpoint:** `/profile/2fa/disable`
- **Auth:** Required

---

## Media Module (formerly Assets)

### 1. Upload Small File
- **Method:** `POST`
- **Endpoint:** `/media/upload/small`
- **Auth:** Required
- **Content-Type:** `multipart/form-data`
- **Body:** Form data with `file` field

### 2. Upload Large File
- **Method:** `POST`
- **Endpoint:** `/media/upload/large`
- **Auth:** Required
- **Content-Type:** `multipart/form-data`
- **Body:** Form data with `file` field

### 3. Create Pre-signed Upload URL
- **Method:** `POST`
- **Endpoint:** `/media/upload/presign`
- **Auth:** Required
- **Body:**
```json
{
  "key": "path/to/file.jpg",
  "mime": "image/jpeg",
  "expiresIn": 900,
  "visibility": "private",
  "type": "generic"
}
```

### 4. Get Asset Stream
- **Method:** `GET`
- **Endpoint:** `/media/asset/stream/:key`
- **Auth:** Required

### 5. Get Asset Presigned URL
- **Method:** `GET`
- **Endpoint:** `/media/asset/url/:key?expiresIn=900`
- **Auth:** Required

### 6. Download Asset
- **Method:** `GET`
- **Endpoint:** `/media/asset/download/:key`
- **Auth:** Required

### 7. Delete Asset
- **Method:** `DELETE`
- **Endpoint:** `/media/asset/:key`
- **Auth:** Required

### 8. Delete Multiple Assets
- **Method:** `DELETE`
- **Endpoint:** `/media/assets`
- **Auth:** Required
- **Body:**
```json
{
  "keys": ["key1", "key2", "key3"]
}
```

### 9. Delete Assets by Prefix
- **Method:** `DELETE`
- **Endpoint:** `/media/assets/prefix/:prefix`
- **Auth:** Required

### 10. Restore Asset
- **Method:** `PATCH`
- **Endpoint:** `/media/assets/restore/:id`
- **Auth:** Required

### 11. Hard Delete Asset
- **Method:** `DELETE`
- **Endpoint:** `/media/assets/hard-delete/:id`
- **Auth:** Required

### 12. Set Profile Image
- **Method:** `POST`
- **Endpoint:** `/media/profile`
- **Auth:** Required
- **Content-Type:** `multipart/form-data`
- **Body:** Form data with `file` field

### 13. Set Cover Images
- **Method:** `POST`
- **Endpoint:** `/media/cover`
- **Auth:** Required
- **Content-Type:** `multipart/form-data`
- **Body:** Form data with `files` field (max 5 files)

---

## Post Module

### 1. Create Post
- **Method:** `POST`
- **Endpoint:** `/post/`
- **Auth:** Required
- **Body:**
```json
{
  "body": "Post content",
  "media": ["asset_id_1", "asset_id_2"]
}
```

### 2. Like Post
- **Method:** `POST`
- **Endpoint:** `/post/:id/like`
- **Auth:** Required
- **Body:**
```json
{
  "postId": "post_id_here"
}
```

### 3. Unlike Post
- **Method:** `POST`
- **Endpoint:** `/post/:id/unlike`
- **Auth:** Required
- **Body:**
```json
{
  "postId": "post_id_here"
}
```

---

## Comment Module

### 1. Create Comment
- **Method:** `POST`
- **Endpoint:** `/comment/post/:postId/comment`
- **Body:**
```json
{
  "body": "Comment text"
}
```

### 2. Reply to Comment
- **Method:** `POST`
- **Endpoint:** `/comment/comment/:parentId/reply`
- **Body:**
```json
{
  "body": "Reply text"
}
```

### 3. List Comments
- **Method:** `GET`
- **Endpoint:** `/comment/post/:postId/comments`

---

## GraphQL Endpoint

### GraphQL
- **Method:** `POST` or `GET`
- **Endpoint:** `/graphql`
- **Body:** GraphQL query/mutation

Example Query:
```graphql
query {
  users(pagination: { page: 1, limit: 10 }) {
    total
    items {
      id
      name
      email
    }
  }
}
```

---

## Response Format

### Success Response
```json
{
  "message": "Done",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "message": "Error message",
  "errorCode": "ERROR_CODE",
  "validationError": [
    {
      "key": "body",
      "issues": [
        {
          "message": "Validation error message",
          "path": "fieldName"
        }
      ]
    }
  ]
}
```

---

## Notes

- All timestamps are in ISO 8601 format
- File uploads use multipart/form-data
- JWT tokens expire after a set time (check your environment variables)
- Rate limiting: 2000 requests per 60 minutes
- All endpoints support CORS

---

## Environment Variables Required

- `PORT`: Server port (default: 5000)
- `APPLICATION_NAME`: Application name
- `WEP_CLIENT_IDS`: Google OAuth client IDs (comma-separated)
- `S3_BUCKET`: AWS S3 bucket name
- `MAX_FILE_SIZE`: Maximum file size in bytes
- `UPLOAD_MIME_ALLOW`: Allowed MIME types (comma-separated)

