# Nigeria Marketplace

A complete e-commerce marketplace for Nigeria built with Spring Boot (backend) and React.js (frontend).

## Features

- Complete e-commerce functionality
- Admin panel for product and user management
- Multiple payment options (Paystack, Monify, Remitta, Wallet)
- User authentication and authorization
- Product search and filtering
- Shopping cart and checkout
- Responsive design with animations

## Prerequisites

- Java 17+
- Node.js and npm
- Maven

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies and run the application:
```bash
./mvnw spring-boot:run  # On Linux/Mac
.\mvnw.cmd spring-boot:run  # On Windows
```

The backend will be available at `http://localhost:8080`.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`.

## Sample Data

The application comes with 20 sample products across 8 categories, including:

- Electronics
- Fashion
- Home & Garden
- Beauty
- Books
- Sports
- Phones & Tablets
- Computers

The sample data includes placeholder images and realistic product descriptions and prices.

## Default Users

- Admin: username `admin`, password `admin123`
- Regular User: username `johndoe`, password `password123`

## Payment Integration

The application is set up for integration with multiple Nigerian payment gateways:
- Paystack
- Monify
- Remitta
- Wallet system

## Database

The application uses H2 database in memory mode for development.

## Running Both Applications

Run the backend first, then start the frontend. The frontend proxy is configured to forward API requests to the backend.