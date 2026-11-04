# WTWR (What to Wear?) Back-End

The back-end server for the **WTWR** application, built with **[Node.js](https://nodejs.org)** and **[Express.js](https://expressjs.com)**, connected to a **[MongoDB](https://www.mongodb.com)** database via **[Mongoose](https://mongoosejs.com)**. This project implements full back-end authentication, secure user authorization, and robust error management.

## Project Pitch Video

Check out [this video](https://www.loom.com/share/ec56638de1fe4159af0f268c57cb29ae), where I describe my project, walk through the back-end architecture, and discuss some challenges I faced while building it.

## Running the Project

`npm run start` — to launch the server

`npm run dev` — to launch the server with the hot reload feature

## Technologies and Techniques

- **Node.js & Express.js**: Built the backend server, routing architecture, and centralized error handling middleware.
- **MongoDB & Mongoose**: Designed User and ClothingItem schemas with strict validation, unique email constraints, and ObjectId references.
- **Authentication & Security**: Implemented password hashing using **[bcryptjs](https://www.npmjs.com/package/bcryptjs)**, user login with JSON Web Tokens (**[jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken)**), and protected route middleware (`middlewares/auth.js`).
- **Postman**: Used for automated API testing and validation of all secured endpoints and error status codes.
- **CORS**: Configured with **[cors](https://www.npmjs.com/package/cors)** to handle secure client-server communication.

## API Endpoints

- **Authentication & Users**:
  - `POST /signup` — Registers a new user with a hashed password
  - `POST /signin` — Authenticates user credentials and returns a JWT token
  - `GET /users/me` — Returns the current logged-in user's profile
  - `PATCH /users/me` — Updates the current user's name and avatar
- **Clothing Items**:
  - `GET /items` — Returns all clothing items (Public)
  - `POST /items` — Creates a new clothing item (Protected)
  - `DELETE /items/:id` — Deletes an item by ID (Protected, with ownership rights enforcement)
  - `PUT /items/:id/likes` — Like an item (Protected)
  - `DELETE /items/:id/likes` — Unlike an item (Protected)
