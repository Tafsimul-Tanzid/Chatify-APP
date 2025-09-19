# Chatify API Documentation

## Project Setup & Run

1. Install dependencies:
   ```sh
   cd backend
   npm install
   ```
2. Create a `.env` file in the `backend` directory with the following content:
   ```env
   PORT=3003
   MONGODB_URI=mongodb://localhost:27017/chatify?directConnection=true
   NODE_ENV=development
   JWT_SECRET=your_jwt_secret
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```
   Or for production:
   ```sh
   npm start
   ```

---

## API Endpoints

### Auth Routes

#### Signup

- **URL:** `/api/v1/auth/signup`
- **Method:** `POST`
- **Body Parameters:**
  - `fullName` (string, required)
  - `email` (string, required)
  - `password` (string, required, min 6 chars)
- **Success Response:**
  - **Code:** 201
  - **Content:**
    ```json
    {
      "message": "User registered successfully",
      "_id": "<user_id>",
      "fullName": "<full_name>",
      "email": "<email>",
      "profilePic": "<profile_pic_url>"
    }
    ```
- **Error Responses:**
  - 400: Missing fields, invalid email, password too short, or user exists
  - 500: Internal server error

#### Login

- **URL:** `/api/v1/auth/login`
- **Method:** `POST`
- **Body Parameters:**
  - `email` (string, required)
  - `password` (string, required)
- **Success Response:**
  - **Code:** 200
  - **Content:**
    ```json
    {
      "message": "Login successful",
      "token": "<jwt_token>"
    }
    ```
- **Error Responses:**
  - 400: Invalid credentials
  - 500: Internal server error

#### Logout

- **URL:** `/api/v1/auth/logout`
- **Method:** `POST`
- **Success Response:**
  - **Code:** 200
  - **Content:**
    ```json
    {
      "message": "Logout successful"
    }
    ```

---

## Notes

- All responses are in JSON format.
- JWT token is set as an HTTP-only cookie on successful signup/login.
- Make sure MongoDB is running locally or update the `MONGODB_URI` in `.env` accordingly.
