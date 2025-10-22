# CipherStudio Demo

## 🚀 Quick Demo Guide

### 1. Start the Application

**Option A: Use the startup script**
```bash
# Windows
start-dev.bat

# macOS/Linux
chmod +x start-dev.sh
./start-dev.sh
```

**Option B: Manual startup**
```bash
# Terminal 1 - Backend
cd cipherstudio-backend
.\venv\Scripts\Activate.ps1  # Windows
# source venv/bin/activate    # macOS/Linux
python manage.py runserver

# Terminal 2 - Frontend
cd cipherstudio-frontend
npm start
```

### 2. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api/

### 3. Demo Workflow

1. **Register/Login**
   - Create a new account or login
   - JWT tokens are automatically managed

2. **Create a Project**
   - Click "Create New Project"
   - Enter project name and description
   - Click "Create Project"

3. **Build a React App**
   - Create files in the file explorer:
     - `App.js` - Main React component
     - `index.js` - Entry point
     - `package.json` - Dependencies
   - Write React code in the Monaco editor
   - See live preview in the right panel

4. **Example React App**

   **App.js**:
   ```jsx
   import React, { useState } from 'react';
   
   function App() {
     const [count, setCount] = useState(0);
     
     return (
       <div style={{ padding: '20px', textAlign: 'center' }}>
         <h1>Hello CipherStudio!</h1>
         <p>Count: {count}</p>
         <button onClick={() => setCount(count + 1)}>
           Increment
         </button>
       </div>
     );
   }
   
   export default App;
   ```

   **index.js**:
   ```jsx
   import React from 'react';
   import ReactDOM from 'react-dom';
   import App from './App';
   
   ReactDOM.render(<App />, document.getElementById('root'));
   ```

5. **Save and Load**
   - Click "Save Project" to persist changes
   - Return to project list to see saved projects
   - Click "Open" to load a project

### 4. Features to Try

- **File Management**: Create folders, rename files, delete items
- **Code Editing**: Syntax highlighting, IntelliSense, auto-completion
- **Live Preview**: Real-time React app updates
- **Project Persistence**: Save/load projects from database
- **User Authentication**: Secure login/logout

### 5. API Testing

You can test the backend API directly:

```bash
# Register a user
curl -X POST http://localhost:8000/api/users/register/ \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "email": "test@example.com", "password": "testpass123", "password_confirm": "testpass123"}'

# Login
curl -X POST http://localhost:8000/api/users/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "testpass123"}'
```

## 🎯 Key Features Demonstrated

- **Full-Stack Architecture**: React frontend + Django backend
- **Real-time Code Editing**: Monaco Editor integration
- **Live Preview**: Sandpack for React app preview
- **Database Persistence**: SQLite/PostgreSQL storage
- **Authentication**: JWT-based security
- **File Management**: Hierarchical file structure
- **Project Management**: Save/load functionality

## 🔧 Troubleshooting

### Common Issues

1. **Port conflicts**: Make sure ports 3000 and 8000 are available
2. **Database errors**: Run `python manage.py migrate` in backend
3. **Dependencies**: Run `npm install` in frontend
4. **CORS errors**: Check Django CORS settings

### Development Tips

- Use browser dev tools to inspect API calls
- Check Django admin at http://localhost:8000/admin/
- Monitor console for errors
- Use React dev tools for component debugging

---

**Happy Coding with CipherStudio!** 🚀
