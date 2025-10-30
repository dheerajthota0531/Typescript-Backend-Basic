# Backend Practice - Codebase Documentation

## Project Overview
A Node.js backend application built with TypeScript using the MVC (Model-View-Controller) architectural pattern. The application provides a RESTful API for user management with Redis caching, MongoDB storage, and comprehensive middleware for security and error handling.

## Tech Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Caching**: Redis
- **Development**: Nodemon, ts-node
- **Security**: Helmet, CORS, Rate limiting

## Project Structure

```
/
├── app.ts                    # Main application entry point
├── package.json              # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── nodemon.json             # Nodemon configuration
├── api-tests.rest           # API testing file
└── src/
    ├── config/
    │   ├── database.ts      # MongoDB connection configuration
    │   └── redis.ts         # Redis connection configuration
    ├── controllers/
    │   └── user.controller.ts # User API endpoints logic
    ├── middleware/
    │   ├── asynchandler.ts  # Async error handling wrapper
    │   ├── errorhandler.ts  # Global error handling middleware
    │   └── validation.ts    # Input validation middleware
    ├── models/
    │   └── user.model.ts    # User Mongoose schema and model
    ├── routes/
    │   ├── index.ts         # Main router configuration
    │   └── user.routes.ts   # User-specific routes
    ├── services/
    │   └── user.services.ts # Business logic for user operations
    └── types/
        ├── express.ts       # Extended Express types
        └── user.ts          # User-related TypeScript interfaces
```

## Detailed File Analysis

### Core Application (`app.ts`)
- **Purpose**: Main application setup and server initialization
- **Key Features**:
  - Express app configuration
  - Middleware setup (helmet, cors, rate limiting)
  - Route mounting at `/api/v1`
  - Health check endpoint at `/health`
  - Database and Redis connections
  - Error handling middleware
  - Server startup on configurable port (default: 3000)

### Configuration Files

#### `src/config/database.ts`
- **Purpose**: MongoDB connection management
- **Exports**: `connectDB()` function
- **Features**: Connection error handling and logging

#### `src/config/redis.ts`
- **Purpose**: Redis client setup and connection
- **Exports**: Default Redis client instance
- **Features**: Connection management for caching

### Models (`src/models/user.model.ts`)
- **Purpose**: User data model definition
- **Schema Fields**:
  - `name`: String (required, trimmed)
  - `email`: String (required, unique, lowercase, trimmed)
  - `password`: String (required, minimum 6 characters)
  - `createdAt`/`updatedAt`: Automatic timestamps
- **Exports**: `User` Mongoose model

### Types (`src/types/`)

#### `user.ts`
- **Interfaces**:
  - `IUser`: Base user interface
  - `UserDocument`: Extended user interface with Mongoose Document

#### `express.ts`
- **Purpose**: Extended Express types for custom request objects
- **Interfaces**: `AuthRequest` (extends Express Request)

### Controllers (`src/controllers/user.controller.ts`)
- **Purpose**: HTTP request/response handling for user endpoints
- **Methods**:
  - `createUser`: POST - Create new user
  - `getUsers`: GET - Retrieve all users
  - `getUser`: GET - Retrieve specific user by ID
  - `updateUser`: PUT - Update user data
  - `deleteUser`: DELETE - Remove user
- **Features**: 
  - Async error handling
  - Consistent response formatting
  - HTTP status codes
  - Input validation integration

### Services (`src/services/user.services.ts`)
- **Purpose**: Business logic layer for user operations
- **Class**: `UserService`
- **Methods**:
  - `createUser()`: Create user with cache invalidation
  - `getAllUsers()`: Get users with Redis caching (5 min TTL)
  - `getUserById()`: Get single user with caching (10 min TTL)
  - `updateUser()`: Update with cache invalidation
  - `deleteUser()`: Delete with cache cleanup
- **Features**:
  - Redis caching integration
  - Cache invalidation strategies
  - Password exclusion in responses

### Routes (`src/routes/`)

#### `index.ts`
- **Purpose**: Main router setup
- **Mounts**: User routes at `/users` path

#### `user.routes.ts`
- **Purpose**: User-specific route definitions
- **Endpoints**:
  - `POST /` - Create user (with validation)
  - `GET /` - Get all users
  - `GET /:id` - Get user by ID
  - `PUT /:id` - Update user
  - `DELETE /:id` - Delete user

### Middleware (`src/middleware/`)

#### `asynchandler.ts`
- **Purpose**: Wrapper for async route handlers
- **Function**: Catches async errors and passes to error handler

#### `errorhandler.ts`
- **Purpose**: Global error handling middleware
- **Features**:
  - Custom error interface with status codes
  - Environment-based error details
  - Consistent error response format

#### `validation.ts`
- **Purpose**: Input validation for user data
- **Function**: `validateUserData`
- **Validates**:
  - Required fields (name, email, password)
  - Password minimum length (6 characters)

## API Endpoints

### Base URL: `http://localhost:3000/api/v1`

| Method | Endpoint | Description | Validation |
|--------|----------|-------------|------------|
| GET | `/health` | Health check | None |
| POST | `/users` | Create user | Required: name, email, password (min 6 chars) |
| GET | `/users` | Get all users | None |
| GET | `/users/:id` | Get user by ID | Valid MongoDB ObjectId |
| PUT | `/users/:id` | Update user | Valid fields: name, email |
| DELETE | `/users/:id` | Delete user | Valid MongoDB ObjectId |

## Response Formats

### Success Response
```json
{
  "success": true,
  "data": {...},
  "count": 10 // (for list endpoints)
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "stack": "..." // (development only)
}
```

## Features

### Security
- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Server-side validation
- **Password Security**: Excluded from API responses

### Performance
- **Redis Caching**: 
  - All users: 5-minute TTL
  - Individual users: 10-minute TTL
  - Automatic cache invalidation on updates
- **Database Indexing**: Unique email index

### Development
- **Hot Reload**: Nodemon with TypeScript support
- **Type Safety**: Full TypeScript implementation
- **Error Handling**: Comprehensive async error handling
- **Logging**: Environment-based error details

## Environment Variables

Required environment variables:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/your-database
REDIS_URL=redis://localhost:6379
NODE_ENV=development
```

## Scripts

```json
{
  "dev": "nodemon",           // Start development server
  "build": "tsc",            // Compile TypeScript
  "start": "node dist/app.js" // Start production server
}
```

## Dependencies

### Production Dependencies
- `express`: Web framework
- `mongoose`: MongoDB ODM
- `redis`: Redis client
- `express-async-handler`: Async error handling
- `dotenv`: Environment variables
- `cors`: CORS middleware
- `helmet`: Security headers
- `express-rate-limit`: Rate limiting

### Development Dependencies
- `typescript`: TypeScript compiler
- `ts-node`: TypeScript execution
- `nodemon`: Development server
- `@types/*`: TypeScript type definitions

## Testing

Use the `api-tests.rest` file with the REST Client extension in VS Code to test all endpoints. The file includes:
- Basic CRUD operations
- Error scenarios
- Security testing
- Performance testing
- Complete workflow examples

## Architecture Benefits

1. **Separation of Concerns**: Clear MVC pattern
2. **Type Safety**: Full TypeScript implementation
3. **Scalability**: Modular structure allows easy feature addition
4. **Performance**: Redis caching reduces database load
5. **Security**: Multiple security layers
6. **Maintainability**: Well-organized code structure
7. **Testability**: Service layer separation enables easy testing

## Future Enhancements

Potential areas for expansion:
- Authentication/Authorization (JWT)
- Input validation library (Joi/Yup)
- API documentation (Swagger)
- Unit/Integration tests
- Logging framework (Winston)
- Database migrations
- File upload handling
- Pagination for list endpoints
- Search and filtering capabilities