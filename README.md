# Blog API using Node.js and Express.js

## Project Overview

The Blog API is a RESTful backend application built using **Node.js** and **Express.js**. It provides secure user authentication using **JWT (JSON Web Token)** and supports CRUD (Create, Read, Update, Delete) operations for blog posts.

The project demonstrates backend development concepts including Express routing, middleware, authentication, request validation, error handling, logging, and API testing with Postman.

> **Note:** This project stores users and blog posts in memory for learning purposes. Data is reset whenever the server restarts.

---

## Features

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Create Blog Posts
- View All Blog Posts
- View a Single Blog Post
- Update Blog Posts
- Delete Blog Posts
- Request Validation
- Error Handling Middleware
- Request Logging Middleware
- Environment Variable Configuration
- API Testing using Postman

---

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- dotenv
- cors
- nodemon
- Postman

---

## Project Structure

```
blog-api-nodejs
│
├── src
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   ├── authController.js
│   │   └── postController.js
│   │
│   ├── middleware
│   │   ├── auth.js
│   │   ├── validate.js
│   │   ├── errorHandler.js
│   │   └── logger.js
│   │
│   ├── models
│   │   ├── userModel.js
│   │   └── postModel.js
│   │
│   └── routes
│       ├── authRoutes.js
│       └── postRoutes.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── postman-collection.json
├── README.md
└── server.js
```

> **Note:** The `config` and `models` folders are included to follow a scalable project structure. They are reserved for future database integration.

---

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Open the Project Folder

```bash
cd blog-api-nodejs
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

### 5. Start the Server

```bash
npm run dev
```

Server URL:

```
http://localhost:3000
```

---

## API Endpoints

### Authentication

### Register User

**POST**

```
/api/auth/register
```

Request Body

```json
{
  "username": "Likhitha",
  "email": "likhitha@gmail.com",
  "password": "123456"
}
```

---

### Login User

**POST**

```
/api/auth/login
```

Request Body

```json
{
  "email": "likhitha@gmail.com",
  "password": "123456"
}
```

Response

```json
{
  "success": true,
  "message": "Login Successful",
  "token": "JWT_TOKEN"
}
```

---

## Blog APIs

### Get All Posts

**GET**

```
/api/posts
```

---

### Get Single Post

**GET**

```
/api/posts/:id
```

---

### Create Post

**POST**

```
/api/posts
```

Authorization Required

```json
{
  "title": "My First Blog",
  "content": "Learning Express.js"
}
```

---

### Update Post

**PUT**

```
/api/posts/:id
```

Authorization Required

```json
{
  "title": "Updated Blog",
  "content": "Updated Content"
}
```

---

### Delete Post

**DELETE**

```
/api/posts/:id
```

Authorization Required

---

## Middleware

### Authentication Middleware

- Verifies JWT tokens.
- Restricts access to protected routes.

### Validation Middleware

- Checks required request fields.
- Returns validation errors if inputs are invalid.

### Error Handling Middleware

- Handles unexpected application errors.
- Returns standardized error responses.

### Logger Middleware

- Logs every incoming request with method and endpoint.

---

## Testing

The project was tested using **Postman**.

The following APIs were verified:

- Register User
- Login User
- Get All Posts
- Get Single Post
- Create Post
- Update Post
- Delete Post
- Validation Errors
- Authentication Errors

The exported Postman collection is included as:

```
postman-collection.json
```

---

## Sample Responses

### Successful Response

```json
{
  "success": true,
  "message": "Post Created Successfully"
}
```

### Validation Error

```json
{
  "success": false,
  "errors": [
    {
      "msg": "Title is required"
    },
    {
      "msg": "Content is required"
    }
  ]
}
```

### Authentication Error

```json
{
  "success": false,
  "message": "Access Denied. Token Missing."
}
```

---

## Security Features

- Password Hashing using bcrypt
- JWT Authentication
- Protected API Routes
- Request Validation
- Environment Variables
- Centralized Error Handling

---

## Current Limitations

- Data is stored in memory using JavaScript arrays.
- User accounts and blog posts are lost when the server restarts.
- No database integration in the current version.

---

## Future Enhancements

- MongoDB or MySQL Integration
- User Profile Management
- Blog Categories
- Comments System
- Image Upload
- Pagination
- Search Functionality
- Swagger API Documentation
- Unit Testing

---

## Learning Outcomes

This project helped in understanding:

- Node.js Fundamentals
- Express.js Framework
- REST API Development
- CRUD Operations
- Express Routing
- Middleware
- JWT Authentication
- Password Hashing
- Request Validation
- Error Handling
- Logging Middleware
- Environment Variables
- API Testing using Postman

---

## Author

**Likhitha Doddi**

GitHub: https://github.com/likhi-2403

LinkedIn: https://www.linkedin.com/in/likhitha-doddi

Email: likhithadoddi2004@gmail.com

---

## License

This project was developed for educational and internship learning purposes.