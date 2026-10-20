## Technologies and Techniques

- **Node.js & Express.js**: Built the backend server and routing architecture.
- **MongoDB & Mongoose**: Designed database schemas (User and ClothingItem) with strict validation rules, ObjectId references, and enum constraints.
- **Postman**: Used for automated API testing and validation of all CRUD endpoints, error codes, and like/unlike features.
- **ESLint & Prettier**: Enforced code style consistency following the Airbnb style guide.

## API Endpoints

- **Users**:
  - `GET /users` — Returns all users
  - `GET /users/:userId` — Returns a user by ID
  - `POST /users` — Creates a new user
- **Clothing Items**:
  - `GET /items` — Returns all clothing items
  - `POST /items` — Creates a new clothing item
  - `DELETE /items/:id` — Deletes an item by ID
  - `PUT /items/:id/likes` — Like an item
  - `DELETE /items/:id/likes` — Unlike an item
