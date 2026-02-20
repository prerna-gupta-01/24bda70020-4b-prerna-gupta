# Notes Management API

This is a simple Notes Management REST API developed using Node.js and Express.js.
This project allows users to create and view notes using API requests.

## 📌 Features

- Create Notes using POST request
- View Notes using GET request
- JSON based data handling
- RESTful API architecture

## 🛠️ Technologies Used

- Node.js
- Express.js
- VS Code
- Postman

## 🚀 How to Run the Project

1. Install Node.js
2. Open project in VS Code
3. Open terminal
4. Run the command:

   npm install

5. Start the server:

   node index.js

6. Open Postman and test APIs

## 📬 API Endpoints

### GET Request

- http://localhost:3000/cards  
  → To fetch all notes

### POST Request

- http://localhost:3000/cards  
  → To create a new note

Example JSON:

{
  "title": "Nursing Notes",
  "content": "Fall risk assessment done"
}

## 📈 Output

API returns notes data in JSON format.

---

Project Developed for Experiment Purpose
