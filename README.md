# Chat Service - Real-time Messaging Microservice

Microservice for handling real-time messaging using Socket.io and Express.

## Features

- Real-time messaging with Socket.io
- JWT authentication (Bearer tokens)
- Message persistence with MongoDB
- Cloudinary image upload support
- Online users tracking
- Automatic message delivery to connected users

## Tech Stack

- **Framework**: Node.js with Express
- **Real-time**: Socket.io
- **Database**: MongoDB
- **Authentication**: JWT (Bearer tokens)
- **Image Storage**: Cloudinary
- **Development**: Nodemon

## Ports

- **Development:** 5002
- **Production:** Configurable via `CHAT_SERVICE_PORT`

## Prerequisites

- Node.js 16+ and npm
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account

## Setup Instructions

### 1. Clone/Navigate to the project
```bash
cd chat-service
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the project root:
```
CHAT_SERVICE_PORT=5002
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=development
```

### 4. Run the Service
```bash
npm run dev    # Development with auto-reload
```

The service will start on **http://localhost:5002**

## Project Build & Run Guide

### Running Commands

#### Development Mode
Auto-reloads on code changes:
```bash
npm run dev
```

#### Production Mode
Standard Node.js execution:
```bash
npm start
```

#### Install Dependencies
```bash
npm install
```

#### Verify Installation
```bash
npm list
```

### Troubleshooting

#### Reset node_modules
If you encounter dependency issues:
```bash
rm -r node_modules package-lock.json  # Linux/macOS
rmdir /s node_modules  # Windows
npm install
```

#### Check Node Version
Ensure you have Node.js 16 or higher:
```bash
node --version
npm --version
```

#### Clear npm Cache
```bash
npm cache clean --force
```

## API Endpoints

### Get Users for Sidebar
Retrieve all users except the current logged-in user.

```http
GET /api/messages/users
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "fullName": "John Doe",
    "profilePic": "https://example.com/pic1.jpg",
    "createdAt": "2026-03-10T08:00:00"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "email": "jane@example.com",
    "fullName": "Jane Smith",
    "profilePic": "https://example.com/pic2.jpg",
    "createdAt": "2026-03-11T09:00:00"
  }
]
```

### Get Messages
Retrieve conversation history between current user and specified user.

```http
GET /api/messages/:userId
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

**Parameters:**
- `userId` - The ID of the user to get messages with

**Response:**
```json
[
  {
    "_id": "607f1f77bcf86cd799439001",
    "senderId": "507f1f77bcf86cd799439011",
    "receiverId": "507f1f77bcf86cd799439012",
    "text": "Hey, how are you?",
    "image": null,
    "createdAt": "2026-03-15T10:30:00"
  },
  {
    "_id": "607f1f77bcf86cd799439002",
    "senderId": "507f1f77bcf86cd799439012",
    "receiverId": "507f1f77bcf86cd799439011",
    "text": "I'm doing great!",
    "image": null,
    "createdAt": "2026-03-15T10:31:00"
  },
  {
    "_id": "607f1f77bcf86cd799439003",
    "senderId": "507f1f77bcf86cd799439011",
    "receiverId": "507f1f77bcf86cd799439012",
    "text": "Check this out",
    "image": "https://res.cloudinary.com/demo/image/upload/v1234567890/sample.jpg",
    "createdAt": "2026-03-15T10:32:00"
  }
]
```

### Send Message
Send a text message or image message to a user.

```http
POST /api/messages/send/:userId
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
Content-Type: application/json

{
  "text": "Hello! This is a message",
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABA..."
}
```

**Parameters:**
- `userId` - The ID of the recipient

**Request Body:**
- `text` (string, optional) - Message text content
- `image` (string, optional) - Base64 encoded image data

**Response:**
```json
{
  "_id": "607f1f77bcf86cd799439004",
  "senderId": "507f1f77bcf86cd799439011",
  "receiverId": "507f1f77bcf86cd799439012",
  "text": "Hello! This is a message",
  "image": "https://res.cloudinary.com/demo/image/upload/v1234567890/message.jpg",
  "createdAt": "2026-03-15T10:33:00"
}
```

## Socket.io Events

### Connection
Connect to the Socket.io server with user ID:
```javascript
const socket = io('http://localhost:5002', {
  query: {
    userId: 'user_id_here'
  }
});
```

### getOnlineUsers
Emitted to all clients whenever a user connects or disconnects. Contains an array of currently online user IDs.

**Server → Client (Broadcast):**
```javascript
socket.on('getOnlineUsers', (userIds) => {
  console.log('Online users:', userIds);
  // userIds: ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012"]
});
```

### newMessage
Emitted to a user when they receive a new message (if they are connected).

**Server → Client (Direct):**
```javascript
socket.on('newMessage', (message) => {
  console.log('New message received:', message);
  // {
  //   "_id": "607f1f77bcf86cd799439005",
  //   "senderId": "507f1f77bcf86cd799439011",
  //   "receiverId": "507f1f77bcf86cd799439012",
  //   "text": "Real-time message",
  //   "image": null,
  //   "createdAt": "2026-03-15T10:34:00"
  // }
});
```

## Integration with Frontend

### REST API Calls
```javascript
const API_URL = 'http://localhost:5002/api';
const token = 'your_jwt_token_here';

// Get users
fetch(`${API_URL}/messages/users`, {
  method: 'GET',
  headers: { 'Authorization': `Bearer ${token}` }
});

// Get messages with user
fetch(`${API_URL}/messages/userId`, {
  method: 'GET',
  headers: { 'Authorization': `Bearer ${token}` }
});

// Send message
fetch(`${API_URL}/messages/send/userId`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({ text: 'Hello', image: 'base64string' })
});
```

### Socket.io Connection
```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:5002', {
  query: { userId: 'your_user_id' }
});

// Listen for online users
socket.on('getOnlineUsers', (users) => {
  console.log('Online users:', users);
});

// Listen for new messages
socket.on('newMessage', (message) => {
  console.log('New message:', message);
});

// Cleanup on disconnect
socket.on('disconnect', () => {
  console.log('Disconnected from chat service');
});
```

## Docker

```bash
docker build -t chat-service .
docker run -p 5002:5002 --env-file .env chat-service
```

## Project Structure

```
chat-service/
├── src/
│   ├── controllers/
│   │   └── message.controller.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── models/
│   │   ├── message.model.js
│   │   └── user.model.js
│   ├── routes/
│   │   └── message.routes.js
│   ├── lib/
│   │   ├── cloudinary.js
│   │   ├── db.js
│   │   └── socket1.js
│   └── index.js
├── package.json
├── Dockerfile
└── README.md
```

## Key Features Explained

- **JWT Authentication**: All REST endpoints require Bearer token authentication
- **Real-time Updates**: Socket.io provides instant message delivery to connected users
- **Message History**: Full conversation history persisted in MongoDB
- **Image Support**: Messages can include images uploaded to Cloudinary
- **Online Status**: Real-time online/offline status tracking via Socket.io

## Error Handling

- Invalid or expired tokens return 401 status
- Server errors return 500 status with error message
- Missing authentication headers return 401 status
- Socket connections without userId query parameter are not tracked for messages
