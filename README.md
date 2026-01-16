# URL Shortener API

A simple and efficient URL Shortener service built with **Express.js** and **MongoDB**. This application allows users to convert long URLs into short, shareable links with a clean web interface and REST API endpoints.

## Features

- 🔗 **URL Shortening**: Convert long URLs into short, unique links (5-character IDs)
- 🎯 **URL Redirection**: Automatically redirect short URLs to their original destinations
- 📊 **URL Management**: View details of shortened URLs
- 🛡️ **Security**: Built with Helmet.js for HTTP header security
- 📝 **Input Validation**: Validates URLs to ensure they start with `http://` or `https://`
- 🌐 **CORS Support**: Cross-Origin Resource Sharing enabled
- 📦 **Persistent Storage**: URLs stored in MongoDB with timestamps

## Tech Stack

- **Runtime**: Node.js with ES Modules
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Template Engine**: EJS
- **Security**: Helmet.js, CORS
- **Logging**: Morgan, Pino
- **ID Generation**: nanoid (5-character unique IDs)
- **Environment Management**: dotenv

## Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local instance or cloud service like MongoDB Atlas)

## Installation

1. **Clone the repository** (if applicable):
```bash
git clone <repository-url>
cd Proj4_URL_Shortener_API
```

2. **Install dependencies**:
```bash
npm install
```

3. **Create a `.env` file** in the project root:
```env
MONGO_URI=mongodb://localhost:27017/url-shortener
PORT=3000
NODE_ENV=development
```

Replace `mongodb://localhost:27017/url-shortener` with your actual MongoDB connection string.

## Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The application will start on the configured port (default: 3000).

## API Endpoints

### 1. **Home Page**
- **Endpoint**: `GET /`
- **Description**: Displays the URL Shortener web interface
- **Response**: HTML page with form to submit URLs

### 2. **Create Short URL**
- **Endpoint**: `POST /`
- **Description**: Submits a long URL to be shortened
- **Request Body**:
  ```json
  {
    "originalUrl": "https://example.com/very/long/url/path"
  }
  ```
- **Response**: HTML page displaying the shortened URL
- **Error Handling**: Returns error message if URL is invalid

### 3. **Redirect to Original URL**
- **Endpoint**: `GET /:shortId`
- **Description**: Redirects to the original URL using the short ID
- **Parameters**: `shortId` (5-character unique identifier)
- **Response**: HTTP redirect (302) to original URL
- **Error**: 404 JSON response if short URL not found

### 4. **View URL Details**
- **Endpoint**: `GET /:shortId/view`
- **Description**: Displays details of a shortened URL
- **Parameters**: `shortId` (5-character unique identifier)
- **Response**: HTML page showing original URL and short URL link
- **Error**: 404 JSON response if short URL not found

## Project Structure

```
Proj4_URL_Shortener_API/
├── bin/
│   └── www                    # Application entry point
├── config/
│   └── database.config.js     # MongoDB connection configuration
├── models/
│   └── URL.js                 # Mongoose URL schema and model
├── routes/
│   └── index.js               # Application routes
├── views/
│   ├── error.ejs              # Error view template
│   ├── index.ejs              # Home page with URL form
│   └── view.ejs               # URL details view
├── app.js                     # Express app setup
├── package.json               # Project dependencies
└── README.md                  # This file
```

## Database Schema

### URL Collection

```javascript
{
  _id: ObjectId,
  originalUrl: String (required, must be valid URL),
  shortId: String (required, unique, 5 characters),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

**Validations**:
- `originalUrl`: Must match regex pattern for valid HTTP/HTTPS URLs
- `shortId`: Guaranteed unique, generated using nanoid

## Usage Example

### Via Web Interface

1. Open `http://localhost:3000` in your browser
2. Enter a long URL (e.g., `https://www.example.com/some/very/long/url`)
3. The application generates a short URL (e.g., `http://localhost:3000/abc12`)
4. Share the short URL
5. Click the short URL to be redirected to the original URL

### Via API

**Create a short URL**:
```bash
curl -X POST http://localhost:3000 \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "originalUrl=https://www.example.com/some/very/long/url"
```

**Redirect using short URL**:
```bash
curl -L http://localhost:3000/abc12
```

**View URL details**:
```bash
curl http://localhost:3000/abc12/view
```

## Middleware

The application uses the following middleware:

- **Helmet**: Secures HTTP headers
- **CORS**: Enables cross-origin requests
- **Morgan**: HTTP request logging
- **Cookie Parser**: Parses incoming cookies
- **Body Parser**: Parses JSON and URL-encoded request bodies

## Error Handling

- **Invalid URL Format**: Returns error message if URL doesn't start with `http://` or `https://`
- **Short URL Not Found**: Returns 404 JSON response
- **Database Connection**: Automatic retry with 5-second delay on failure
- **Server Errors**: Returns 500 JSON response with error message

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/url-shortener` |
| `PORT` | Server port (optional) | `3000` |
| `NODE_ENV` | Environment mode | `development` or `production` |

## Security Features

- ✅ HTTP headers secured with Helmet.js
- ✅ URL validation to prevent invalid input
- ✅ Unique short IDs prevent collision
- ✅ CORS configured for safe cross-origin requests
- ✅ Environment variables for sensitive data

## Scripts

- `npm start`: Run the application in production mode
- `npm run dev`: Run the application in development mode with nodemon

## Future Enhancements

- User authentication and authorization
- URL analytics (view counts, click tracking)
- Custom short URLs
- Bulk URL shortening
- URL expiration dates
- QR code generation for short URLs
- Admin dashboard

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running and accessible
- Check `MONGO_URI` in `.env` file
- Verify network connectivity

### Port Already in Use
- Change the PORT in `.env` file
- Or kill the process using the port

### Module Not Found Errors
- Run `npm install` to install all dependencies
- Ensure you're in the project root directory

## License

This project is open source and available under the MIT License.

## Author

Created as part of the Web Backend Tutorial series - Project 4

---

**Happy URL Shortening! 🚀**
