# 📝 Todo API - Express & MongoDB

A simple RESTful API built with Express and MongoDB to manage a Todo list.
This project was created to practice CRUD operations and backend development using Node.js.

---

## 🚀 Features

* Create a new todo
* Get all todos
* Update a todo
* Delete a todo
* MongoDB database integration using Mongoose
* Environment variables for secure configuration

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* dotenv

---

## 📁 Project Structure

```
express/
├── controller/
│   └── ListController.js
├── model/
│   └── List.js
├── router/
│   └── listRouter.js
├── config/
│   └── db.js
├── .env
├── .gitignore
├── app.js
├── package.json
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/Mdbe897/Todo_list_app_with_mongoDB.git
cd todo-api
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

4. Run the server:

```bash
npm run dev
```

Server will start on:

```
http://localhost:3000
```

---

## 📌 API Endpoints

### 🔹 Get all todos

```
GET /api/list
```

### 🔹 Create a todo

```
POST /api/list
```

Body:

```json
{
  "title": "Learn MongoDB"
}
```

---

### 🔹 Update a todo

```
PUT /api/list/:id
```

---

### 🔹 Delete a todo

```
DELETE /api/list/:id
```

---

## 🧪 Testing

You can test the API using:

* Postman
* Thunder Client (VS Code)

---

## ⚠️ Notes

* The `.env` file is not included for security reasons
* Make sure to add your own MongoDB connection string

---

## 🎯 Learning Goals

This project helped me understand:

* REST APIs
* CRUD operations
* Connecting Node.js to MongoDB
* Using Mongoose models and validation
* Project structure for backend apps

---

## 📬 Future Improvements

* Add authentication (JWT)
* Add user-specific todos
* Connect with a React frontend (MERN stack)
* Add validation middleware
* Deploy the API

---

## 👨‍💻 Author

Med Be

---

## ⭐ If you like this project

Feel free to star the repository and share it!
