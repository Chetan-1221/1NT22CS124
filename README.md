# 1NT22CS124
# URL Shortener Application

This is a simple URL shortener application built with Node.js, Express, and MongoDB. The application allows users to create short URLs that redirect to original URLs.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd url-shortener
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your MongoDB connection string:
   ```
   MONGODB_URI=<your_mongodb_connection_string>
   ```

## Usage

To start the application in development mode, run:
```
npm run dev
```

The application will be running on `http://localhost:3000`.

## API Endpoints

- **POST /shorten**: Create a short URL.
  - Request body: `{ "originalUrl": "http://example.com" }`
  - Response: `{ "shortUrl": "http://localhost:3000/abc123" }`

- **GET /:shortUrl**: Redirect to the original URL.
  - Response: Redirects to the original URL.

![Screenshot](outputs/image1.png)