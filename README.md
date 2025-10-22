# CipherStudio - Online React IDE

A full-stack browser-based React IDE built with React frontend and Django backend, featuring real-time code editing, live preview, and project management.

## 🎯 Features

- **File Management**: Create, edit, delete, and organize files and folders
- **Code Editor**: Monaco Editor with syntax highlighting and IntelliSense
- **Live Preview**: Real-time React app preview using Sandpack
- **Project Management**: Save and load projects with SQL database persistence
- **User Authentication**: JWT-based authentication system
- **Responsive Design**: Modern UI with Tailwind CSS

## 🏗️ Architecture

### Frontend (React)
- **File Explorer**: Tree view for project files and folders
- **Code Editor**: Monaco Editor integration for code editing
- **Live Preview**: Sandpack integration for real-time React preview
- **Authentication**: Login/register forms with JWT tokens

### Backend (Django)
- **REST API**: Django REST Framework with JWT authentication
- **Database**: SQLite (development) / PostgreSQL (production)
- **Models**: User, Project, File with hierarchical file structure

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- Python (v3.8 or higher)
- pip and npm

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd cipherstudio-backend
   ```

2. **Activate virtual environment**:
   ```bash
   # Windows
   .\venv\Scripts\Activate.ps1
   
   # macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies** (if not already installed):
   ```bash
   pip install django djangorestframework djangorestframework-simplejwt psycopg2-binary django-cors-headers
   ```

4. **Run migrations**:
   ```bash
   python manage.py migrate
   ```

5. **Start the Django server**:
   ```bash
   python manage.py runserver
   ```
   The backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd cipherstudio-frontend
   ```

2. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

3. **Start the React development server**:
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

## 📁 Project Structure

```
CS-IDE/
├── cipherstudio-backend/          # Django backend
│   ├── api/                       # API app
│   │   ├── models.py             # Database models
│   │   ├── serializers.py        # API serializers
│   │   ├── views.py              # API views
│   │   └── urls.py               # API URLs
│   ├── cipherstudio_backend/     # Django project settings
│   │   ├── settings.py           # Django configuration
│   │   └── urls.py               # Main URL configuration
│   └── manage.py                 # Django management script
├── cipherstudio-frontend/         # React frontend
│   ├── src/
│   │   ├── components/           # React components
│   │   │   ├── IDE.jsx          # Main IDE component
│   │   │   ├── FileExplorer.jsx # File tree component
│   │   │   ├── CodeEditor.jsx   # Monaco editor component
│   │   │   ├── Preview.jsx      # Sandpack preview component
│   │   │   └── Auth.jsx          # Authentication component
│   │   ├── pages/               # Page components
│   │   │   ├── Home.jsx         # Project dashboard
│   │   │   └── ProjectCreate.jsx # Project creation form
│   │   ├── services/              # API services
│   │   │   └── api.js           # Axios API configuration
│   │   └── App.js              # Main App component
│   └── package.json            # Frontend dependencies
└── README.md                   # This file
```

## 🔧 API Endpoints

### Authentication
- `POST /api/users/register/` - User registration
- `POST /api/users/login/` - User login

### Projects
- `GET /api/projects/` - List user projects
- `POST /api/projects/` - Create new project
- `GET /api/projects/<id>/` - Get specific project
- `PUT /api/projects/<id>/` - Update project
- `DELETE /api/projects/<id>/` - Delete project

### Files
- `GET /api/projects/<project_id>/files/` - List project files
- `POST /api/projects/<project_id>/files/` - Create new file
- `GET /api/files/<id>/` - Get specific file
- `PUT /api/files/<id>/` - Update file
- `DELETE /api/files/<id>/` - Delete file

## 🎨 Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Create Project**: Click "Create New Project" to start a new React project
3. **File Management**: Use the file explorer to create, edit, and organize files
4. **Code Editing**: Write React code in the Monaco editor with syntax highlighting
5. **Live Preview**: See your React app running in real-time in the preview panel
6. **Save Project**: Save your work to the database for later access

## 🛠️ Development

### Backend Development
- Django REST Framework for API development
- JWT authentication for secure access
- SQLite database for development
- CORS enabled for frontend communication

### Frontend Development
- React with functional components and hooks
- Tailwind CSS for styling
- Monaco Editor for code editing
- Sandpack for live React preview
- Axios for API communication

## 🚀 Deployment

### Backend Deployment
1. Set up PostgreSQL database
2. Update Django settings for production
3. Configure environment variables
4. Deploy to your preferred platform (Heroku, AWS, etc.)

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Update API base URL for production

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with Django's built-in system
- CORS configuration for secure cross-origin requests
- Input validation and sanitization

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support and questions, please open an issue in the repository.

---

**CipherStudio** - Build React apps in your browser! 🚀
