## Materials API - Supply Chain Management System

This is a RESTful API for managing scientific research materials in a supply chain management system.
The API allows users to Create, Read, Update, and Delete (CRUD) materials stored in a PostgreSQL database.

### Prerequisites
    Ensure you have the following installed:
        Node.js >20
        PostgreSQL any latest version
        npm > 10 

### Features
    Create new materials
    Fetch all materials with pagination
    Retrieve a specific material by ID
    Update material details
    Delete materials
    Input validation & error handling
    Winston logging for debugging

### Folder Structure
![alt text](image.png)


### Tech Stack
	Backend: Node.js, Express.js
	Database: PostgreSQL with Sequelize ORM
	Testing: Jest, Supertest
	Logging: Winston
	Environment Management: Dotenv

## Setup & Installation

### Clone the Repository
    git clone https://github.com/darshansr/SupplyChainMaterial.git

    cd SupplyChainMaterial/server

### Install Dependencies
    npm install

### Environment Variables
    Create a .env file in the root directory and add environment-specific variables:
    DB_HOST=localhost
    DB_NAME=materials_db
    DB_USER=your_postgres_user
    DB_PASSWORD=your_postgres_password
    DB_PORT=5432
    PORT=8088

## Start the Server
    node server.js

Note: make sure local postgres is running

## API Endpoints
    please read the routes folder for more details.

##  Running Tests
    The API is tested using Jest and Supertest.
        Run all tests:
            npm test
Test output:
![alt text](image-1.png)