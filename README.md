# Chat Service

Microservice for handling real-time messaging using Socket.io.

## Features

- Real-time messaging with Socket.io
- JWT authentication (Bearer tokens)
- Message persistence with MongoDB
- Cloudinary image upload
- Online users tracking

## Ports

- **Development:** 5002
- **Production:** See environment variables

## Environment Variables

```
CHAT_SERVICE_PORT=5002
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=development
```

## API Endpoints

### Get Users for Sidebar
```
GET /api/messages/users
Authorization: Bearer <token>
```

### Get Messages
```
GET /api/messages/:userId
Authorization: Bearer <token>
```

### Send Message
```
POST /api/messages/send/:userId
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "Hello",
  "image": "base64_string_optional"
}
```

## Socket.io Events

### getOnlineUsers
Emitted when user connects/disconnects

### newMessage
Emitted when a new message is sent to  a connected user

## Running

```bash
npm install
npm run dev    # Development with nodemon
npm start      # Production
```

## Docker

```bash
docker build -t chat-service .
docker run -p 5002:5002 --env-file .env chat-service
```
