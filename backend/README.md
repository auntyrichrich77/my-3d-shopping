# NEXUS Backend API

Backend API for the NEXUS 3D Shop e-commerce platform.

## Features

- 🔐 User Authentication (JWT-based)
- 📦 Product Management
- 🛒 Shopping Cart
- 📝 Order Processing
- ⭐ Customer Reviews
- 🔒 Protected Routes & Admin Access

## Tech Stack

- **Node.js** with **Express**
- **TypeScript** for type safety
- **MongoDB** with **Mongoose**
- **JWT** for authentication
- **bcryptjs** for password hashing

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/nexus-shop
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

### 3. MongoDB Setup

Make sure MongoDB is running on your system:

**Option A: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service
- Update `MONGODB_URI` in `.env`

**Option B: MongoDB Atlas (Cloud)**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a cluster and get your connection string
- Update `MONGODB_URI` in `.env`

### 4. Run the Server

**Development mode (with hot reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm run build
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart

- `GET /api/cart` - Get user's cart (Protected)
- `POST /api/cart` - Add item to cart (Protected)
- `PUT /api/cart/:itemId` - Update cart item quantity (Protected)
- `DELETE /api/cart/:itemId` - Remove item from cart (Protected)
- `DELETE /api/cart` - Clear cart (Protected)

### Orders

- `POST /api/orders` - Create new order (Protected)
- `GET /api/orders` - Get user's orders (Protected)
- `GET /api/orders/:id` - Get single order (Protected)

### Reviews

- `GET /api/reviews` - Get all verified reviews
- `POST /api/reviews` - Create review (Protected)
- `GET /api/reviews/my-review` - Get current user's review (Protected)

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your-token>
```

## Example Requests

### Register User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "+260 XXX XXX XXX"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Products

```bash
curl http://localhost:5000/api/products
```

### Add to Cart (Protected)

```bash
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{
    "productId": "product-id-here",
    "quantity": 2
  }'
```

## Database Models

- **User**: User accounts with authentication
- **Product**: Product catalog
- **Cart**: User shopping carts
- **Order**: Customer orders
- **Review**: Customer reviews

## Error Handling

All errors return JSON responses with appropriate HTTP status codes:

```json
{
  "message": "Error description"
}
```

Validation errors return:

```json
{
  "errors": [
    {
      "msg": "Error message",
      "param": "field-name"
    }
  ]
}
```

## Development

- TypeScript for type safety
- Express for routing
- Mongoose for MongoDB ODM
- JWT for authentication
- Express Validator for input validation

## Production Considerations

1. Change `JWT_SECRET` to a strong, random string
2. Set `NODE_ENV=production`
3. Use environment variables for all sensitive data
4. Enable HTTPS
5. Set up proper CORS origins
6. Add rate limiting
7. Implement logging
8. Set up database backups

