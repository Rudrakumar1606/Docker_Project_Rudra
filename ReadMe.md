🧩 Node + MongoDB + Mongo Express (Dockerized Full Stack App) - Sample_Project

A simple, containerized Node.js application that connects to MongoDB and allows you to view and edit user profile details directly from a web interface.
The project is fully integrated with Mongo Express, so you can also manage your database visually through a browser.

🧠 Project Overview

This project demonstrates how to build and deploy a small full-stack application using Node.js, Express, MongoDB, and Docker.
It’s designed as a beginner-friendly setup to understand how backend services, databases, and containers interact together.

The app has three major components:

Node.js + Express Server — Handles HTTP requests, renders a web page, and connects to MongoDB.

MongoDB Database — Stores user data (like name, email, and interests).

Mongo Express — Provides a browser-based dashboard to view and manage the database.

When you open the app on your browser (http://localhost:3000), it shows a user profile page with editable fields (name, email, interests).
When you edit and click “Save Changes,” the updated data is written directly into the MongoDB database.
You can instantly verify these changes using Mongo Express at http://localhost:8081.

The main purpose of this project is to help developers learn:

How to connect Node.js applications to MongoDB using Mongoose

How to structure a full-stack project with Docker Compose

How to use EJS templates for dynamic web pages

How to containerize backend services and run them together with a database

🚀 Features

🧱 Node.js + Express backend

🗄️ MongoDB database integration

🧭 Mongo Express web-based DB UI

🐳 Docker Compose orchestration

✏️ EJS templating for frontend rendering

🔁 Real-time user profile updates stored in MongoDB

✅ Success message after profile edit

💾 Auto-inserts a default user if DB is empty

| Component          | Description                                                  |
| ------------------ | ------------------------------------------------------------ |
| **Node.js**        | JavaScript runtime for backend logic                         |
| **Express.js**     | Lightweight framework for routing and HTTP handling          |
| **MongoDB**        | NoSQL database used to store user information                |
| **Mongo Express**  | Web-based MongoDB administration tool                        |
| **Mongoose**       | ODM library for MongoDB (object modeling)                    |
| **EJS**            | Template engine to generate dynamic HTML                     |
| **Docker**         | Containerization for easy deployment                         |
| **Docker Compose** | To manage multiple containers (Node + Mongo + Mongo Express) |


🗂️ Project Structure
node-mongo-app/
├── Dockerfile
├── docker-compose.yml
├── package.json
├── server.js
├── .env
├── views/
│   └── index.ejs
└── README.md

⚙️ Setup Instructions
1️⃣ Clone the repository
git clone https://github.com/your-username/node-mongo-app.git
cd node-mongo-app

2️⃣ Create a .env file
MONGO_URL=mongodb://mongo:27017/my-db

3️⃣ Build and start containers
docker-compose up --build

🌐 Access the Application
Service	URL	Description
Node App	http://localhost:3000
	View & edit user profile
Mongo Express	http://localhost:8081
	Manage MongoDB visually
MongoDB	localhost:27017	Database endpoint
👩‍💻 Usage

Open http://localhost:3000

Edit user details and click Save Changes

The updated profile is stored in MongoDB (my-db → users)

You can view/edit documents using Mongo Express

🧪 Example User Document
{
  "name": "Anna Smith",
  "email": "anna.smith@example.com",
  "interests": "coding",
  "image": "https://images.unsplash.com/photo-1517841905240-472988babdf9"
}

🧼 To Stop and Clean Up
docker-compose down -v


This stops containers and removes volumes to start fresh.

🧠 Notes

The app auto-creates a default user if the collection is empty.

All environment variables (DB URLs, credentials) are stored in .env.

Mongo Express credentials are set as:

Username: admin

Password: admin
