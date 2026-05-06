# Stage 1

# Campus Notification System API Design

## Base URL

https://api.campusnotify.com/v1

---

## 1. Create Notification

### Endpoint

POST /notifications

### Headers

Content-Type: application/json  
Authorization: Bearer <token>

### Request

```json
{
  "studentId": 1042,
  "notificationType": "Placement",
  "title": "Placement Opportunity",
  "message": "Amazon is hiring for SDE roles"
}
```

### Response

```json
{
  "success": true,
  "notificationId": "notif_001",
  "message": "Notification created successfully"
}
```

---

## 2. Get Notifications

### Endpoint

GET /notifications/:studentId

### Response

```json
[
  {
    "notificationId": "notif_001",
    "title": "Placement Opportunity",
    "message": "Amazon is hiring",
    "isRead": false,
    "createdAt": "2026-05-06T10:00:00Z"
  }
]
```

---

## 3. Mark as Read

### Endpoint

PUT /notifications/:notificationId/read

### Response

```json
{
  "success": true,
  "message": "Marked as read"
}
```

---

## 4. Delete Notification

### Endpoint

DELETE /notifications/:notificationId

### Response

```json
{
  "success": true,
  "message": "Deleted successfully"
}
```

---

## Real-Time Notifications

Technology: WebSocket

### Flow

1. User logs in  
2. WebSocket connection created  
3. Server pushes notifications instantly  
4. UI updates without refresh