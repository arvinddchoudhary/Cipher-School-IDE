import React, { useState } from 'react';
import { fileAPI } from '../services/api';

const FileExplorer = ({ 
  files, 
  selectedFile, 
  onFileSelect, 
  onFileCreate, 
  onFileUpdate, 
  onFileDelete,
  projectId 
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createType, setCreateType] = useState('file');
  const [newName, setNewName] = useState('');
  const [parentId, setParentId] = useState(null);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;

    try {
      const fileData = {
        name: newName,
        file_type: createType,
        parent: parentId,
        content: createType === 'file' ? '' : null
      };
      
      await onFileCreate(fileData);
      setNewName('');
      setShowCreateModal(false);
    } catch (err) {
      console.error('Error creating file:', err);
    }
  };

  const handleRename = async (file, newName) => {
    if (!newName.trim() || newName === file.name) return;

    try {
      await onFileUpdate(file.id, { name: newName });
    } catch (err) {
      console.error('Error renaming file:', err);
    }
  };

  const handleDelete = async (file) => {
    if (window.confirm(`Are you sure you want to delete ${file.name}?`)) {
      try {
        await onFileDelete(file.id);
      } catch (err) {
        console.error('Error deleting file:', err);
      }
    }
  };

  const renderFile = (file, level = 0) => {
    const isSelected = selectedFile && selectedFile.id === file.id;
    
    return (
      <div key={file.id} style={{ marginLeft: `${level * 20}px` }}>
        <div
          className={`flex items-center p-2 cursor-pointer hover:bg-gray-100 ${
            isSelected ? 'bg-blue-100' : ''
          }`}
          onClick={() => onFileSelect(file)}
        >
          <span className="mr-2">
            {file.file_type === 'folder' ? '📁' : '📄'}
          </span>
          <span className="flex-1">{file.name}</span>
          <div className="flex space-x-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCreateType('file');
                setParentId(file.file_type === 'folder' ? file.id : null);
                setShowCreateModal(true);
              }}
              className="text-xs px-1 py-0.5 bg-green-500 text-white rounded"
            >
              +
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                const newName = prompt('Enter new name:', file.name);
                if (newName) handleRename(file, newName);
              }}
              className="text-xs px-1 py-0.5 bg-yellow-500 text-white rounded"
            >
              ✏️
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(file);
              }}
              className="text-xs px-1 py-0.5 bg-red-500 text-white rounded"
            >
              🗑️
            </button>
          </div>
        </div>
        
        {/* Render children if it's a folder */}
        {file.file_type === 'folder' && (
          <div>
            {files
              .filter(f => f.parent === file.id)
              .map(child => renderFile(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const rootFiles = files.filter(f => !f.parent);

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-300">
        <h3 className="text-lg font-semibold mb-2">Files</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => {
              setCreateType('file');
              setParentId(null);
              setShowCreateModal(true);
            }}
            className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
          >
            New File
          </button>
          <button
            onClick={() => {
              setCreateType('folder');
              setParentId(null);
              setShowCreateModal(true);
            }}
            className="px-3 py-1 bg-green-500 text-white rounded text-sm"
          >
            New Folder
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {rootFiles.map(file => renderFile(file))}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">
              Create New {createType === 'file' ? 'File' : 'Folder'}
            </h3>
            <form onSubmit={handleCreate}>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder={`Enter ${createType} name`}
                className="w-full p-2 border border-gray-300 rounded mb-4"
                autoFocus
              />
              <div className="flex space-x-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-gray-500 text-white rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileExplorer;
