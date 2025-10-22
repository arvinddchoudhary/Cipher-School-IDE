import React, { useState, useEffect } from 'react';
import FileExplorer from './FileExplorer';
import CodeEditor from './CodeEditor';
import Preview from './Preview';
import { projectAPI, fileAPI } from '../services/api';

const IDE = ({ projectId, onProjectChange }) => {
  const [project, setProject] = useState(null);
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (projectId) {
      loadProject();
    }
  }, [projectId]);

  const loadProject = async () => {
    try {
      setLoading(true);
      const response = await projectAPI.getProject(projectId);
      setProject(response.data);
      setFiles(response.data.files || []);
      
      // Select the first file if available
      if (response.data.files && response.data.files.length > 0) {
        const firstFile = response.data.files.find(f => f.file_type === 'file');
        if (firstFile) {
          setSelectedFile(firstFile);
        }
      }
    } catch (err) {
      setError('Failed to load project');
      console.error('Error loading project:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (file) => {
    if (file.file_type === 'file') {
      setSelectedFile(file);
    }
  };

  const handleFileCreate = async (fileData) => {
    try {
      const response = await fileAPI.createFile(projectId, fileData);
      const newFile = response.data;
      setFiles(prev => [...prev, newFile]);
      return newFile;
    } catch (err) {
      console.error('Error creating file:', err);
      throw err;
    }
  };

  const handleFileUpdate = async (fileId, fileData) => {
    try {
      const response = await fileAPI.updateFile(fileId, fileData);
      const updatedFile = response.data;
      setFiles(prev => prev.map(f => f.id === fileId ? updatedFile : f));
      
      if (selectedFile && selectedFile.id === fileId) {
        setSelectedFile(updatedFile);
      }
      return updatedFile;
    } catch (err) {
      console.error('Error updating file:', err);
      throw err;
    }
  };

  const handleFileDelete = async (fileId) => {
    try {
      await fileAPI.deleteFile(fileId);
      setFiles(prev => prev.filter(f => f.id !== fileId));
      
      if (selectedFile && selectedFile.id === fileId) {
        setSelectedFile(null);
      }
    } catch (err) {
      console.error('Error deleting file:', err);
      throw err;
    }
  };

  const handleSaveProject = async () => {
    try {
      const projectData = {
        title: project.title,
        description: project.description,
        files: files
      };
      await projectAPI.updateProject(projectId, projectData);
      if (onProjectChange) {
        onProjectChange();
      }
    } catch (err) {
      console.error('Error saving project:', err);
      throw err;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading project...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-red-500 text-lg">{error}</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* File Explorer */}
      <div className="w-1/4 bg-white border-r border-gray-300">
        <FileExplorer
          files={files}
          selectedFile={selectedFile}
          onFileSelect={handleFileSelect}
          onFileCreate={handleFileCreate}
          onFileUpdate={handleFileUpdate}
          onFileDelete={handleFileDelete}
          projectId={projectId}
        />
      </div>

      {/* Code Editor */}
      <div className="w-1/2 bg-white border-r border-gray-300">
        <CodeEditor
          file={selectedFile}
          onFileUpdate={handleFileUpdate}
          onSaveProject={handleSaveProject}
        />
      </div>

      {/* Preview */}
      <div className="w-1/4 bg-white">
        <Preview files={files} />
      </div>
    </div>
  );
};

export default IDE;
