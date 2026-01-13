# Todo List App (MERN)

## Project Structure
```
todo-list-app
├── backend
│   ├── controllers
│   │   └── todoController.js
│   ├── models
│   │   └── todoModel.js
│   ├── routes
│   │   └── todoRoutes.js
│   ├── server.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
├── frontend
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── components
│   │   │   ├── AddTodo.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   └── TodoList.jsx
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── styles
│   │       └── App.css
│   └── package.json
└── README.md
```

## Setup

- Copy backend/.env.example to backend/.env and set values
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/todo_list_app
```

### Install
```
# backend
cd backend && npm install

# frontend
cd frontend && npm install
```

### Run
```
# start backend (http://localhost:5000)
cd backend && npm run dev

# start frontend (http://localhost:3000)
cd frontend && npm start
```

Set `REACT_APP_API_URL` in a frontend `.env` if your backend URL differs.

## API
- GET /api/todos
- POST /api/todos { title }
- PATCH /api/todos/:id { title?, completed? }
- PATCH /api/todos/:id/toggle
- DELETE /api/todos/:id
