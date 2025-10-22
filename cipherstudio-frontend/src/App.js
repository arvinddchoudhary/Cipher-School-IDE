import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './components/Auth';
import Home from './pages/Home';
import ProjectCreate from './pages/ProjectCreate';
import IDE from './components/IDE';
import { authAPI } from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home');
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('access_token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentView('home');
  };

  const handleLogout = () => {
    authAPI.logout();
    setUser(null);
    setCurrentView('auth');
    setCurrentProject(null);
  };

  const handleProjectSelect = (projectId) => {
    setCurrentProject(projectId);
    setCurrentView('ide');
  };

  const handleCreateProject = () => {
    setCurrentView('create');
  };

  const handleProjectCreated = (project) => {
    setCurrentProject(project.id);
    setCurrentView('ide');
  };

  const handleProjectChange = () => {
    // Refresh projects list or handle project updates
    setCurrentView('home');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="App">
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">CipherStudio</h1>
                {currentView === 'ide' && (
                  <span className="ml-4 text-sm text-gray-500">
                    Project ID: {currentProject}
                  </span>
                )}
              </div>
              
              <div className="flex items-center space-x-4">
                {currentView === 'ide' && (
                  <button
                    onClick={() => setCurrentView('home')}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    ← Back to Projects
                  </button>
                )}
                <span className="text-sm text-gray-600">Welcome, {user.username}</span>
                <button
                  onClick={handleLogout}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main>
          {currentView === 'home' && (
            <Home
              user={user}
              onProjectSelect={handleProjectSelect}
              onCreateProject={handleCreateProject}
            />
          )}
          
          {currentView === 'create' && (
            <ProjectCreate
              onProjectCreated={handleProjectCreated}
              onCancel={() => setCurrentView('home')}
            />
          )}
          
          {currentView === 'ide' && currentProject && (
            <IDE
              projectId={currentProject}
              onProjectChange={handleProjectChange}
            />
          )}
        </main>
      </div>
    </Router>
  );
}

export default App;
