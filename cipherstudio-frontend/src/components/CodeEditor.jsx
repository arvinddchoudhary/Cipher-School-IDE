import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ file, onFileUpdate, onSaveProject }) => {
  const [content, setContent] = useState('');
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (file) {
      setContent(file.content || '');
      setIsDirty(false);
    }
  }, [file]);

  const handleEditorChange = (value) => {
    setContent(value);
    setIsDirty(true);
  };

  const handleSave = async () => {
    if (!file || !isDirty) return;

    try {
      await onFileUpdate(file.id, { content });
      setIsDirty(false);
    } catch (err) {
      console.error('Error saving file:', err);
    }
  };

  const handleSaveProject = async () => {
    if (isDirty) {
      await handleSave();
    }
    await onSaveProject();
  };

  const getLanguage = (filename) => {
    const extension = filename.split('.').pop().toLowerCase();
    const languageMap = {
      'js': 'javascript',
      'jsx': 'javascript',
      'ts': 'typescript',
      'tsx': 'typescript',
      'py': 'python',
      'html': 'html',
      'css': 'css',
      'json': 'json',
      'md': 'markdown',
      'xml': 'xml',
      'yaml': 'yaml',
      'yml': 'yaml',
    };
    return languageMap[extension] || 'javascript';
  };

  if (!file) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50">
        <div className="text-gray-500 text-lg">
          Select a file to start editing
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-300 bg-gray-50">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">{file.name}</span>
          {isDirty && <span className="text-xs text-orange-500">●</span>}
        </div>
        <div className="flex space-x-2">
          <button
            onClick={handleSave}
            disabled={!isDirty}
            className={`px-3 py-1 rounded text-sm ${
              isDirty 
                ? 'bg-blue-500 text-white hover:bg-blue-600' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Save File
          </button>
          <button
            onClick={handleSaveProject}
            className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
          >
            Save Project
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          language={getLanguage(file.name)}
          value={content}
          onChange={handleEditorChange}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            wordWrap: 'on',
            tabSize: 2,
            insertSpaces: true,
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
