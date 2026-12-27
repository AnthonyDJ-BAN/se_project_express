# WTWR (What to Wear?) Back-End

The back-end server for the **WTWR** application, built with **[Node.js](https://nodejs.org)** and **[Express.js](https://expressjs.com)**, connected to a **[MongoDB](https://www.mongodb.com)** database via **[Mongoose](https://mongoosejs.com)**.

## Links & Deployment

- **Deployed Frontend:** https://wtwrpj.twilightparadox.com
- **Deployed Backend API:** https://api.wtwrpj.twilightparadox.com
- **Frontend Repository (Public):** https://github.com/AnthonyDJ-BAN/se_project_react
- **Project Pitch Video:** [https://www.loom.com/share/b395b08f60e4436887728c34db903e9b]

## Running the Project

- `npm run start` — launches the server
- `npm run dev` — launches the server with hot reload

## Technologies and Techniques

- **Node.js & Express.js**: Routing, `celebrate`/`joi` validation, and centralized error handling.
- **MongoDB & Mongoose**: `User` and `ClothingItem` schemas with validation and references.
- **Authentication & Security**: `bcryptjs` password hashing, `jsonwebtoken` (7-day expiry), and `middlewares/auth.js`.
- **Logging & CORS**: `winston` request/error loggers (`request.log`, `error.log` ignored by Git) and `cors`.

## API Endpoints

- **Authentication & Users**: `POST /signup`, `POST /signin`, `GET /users/me`, `PATCH /users/me`
- **Clothing Items**: `GET /items`, `POST /items`, `DELETE /items/:id`, `PUT /items/:id/likes`, `DELETE /items/:id/likes`
