# Products MongoDB CRUD API - Homework 12

Express.js REST API for managing products using MongoDB Driver.

## Description

This project was created as Homework 12.

The API connects to a MongoDB database and provides full CRUD operations for the `products` collection.

The server starts only after a successful connection to MongoDB.

## Features

- Connect to MongoDB using MongoDB Driver
- Use environment variables with `dotenv`
- Create products
- Get all products
- Get product by ID
- Update product by ID
- Delete product by ID
- Validate request data
- Validate MongoDB ObjectId
- Handle errors with `try-catch`
- Test API routes with Postman
- Use Postman environment variables

## Technologies

- Node.js
- Express.js
- MongoDB Driver
- Dotenv
- Nodemon
- Postman

## Project Structure

```bash
products-mongodb-crud-api-hw12/
│
├── db/
│   └── index.js
│
├── app.js
├── mongodb-products-crud-api.postman_collection.json
├── homework-12-local.postman_environment.json
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

```

| Method | Endpoint        | Description          |
| ------ | --------------- | -------------------- |
| GET    | `/`             | Check API status     |
| POST   | `/products`     | Create a new product |
| GET    | `/products`     | Get all products     |
| GET    | `/products/:id` | Get product by ID    |
| PUT    | `/products/:id` | Update product by ID |
| DELETE | `/products/:id` | Delete product by ID |
