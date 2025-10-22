import React, { useState, useEffect } from 'react';
import { Sandpack } from '@codesandbox/sandpack-react';

const Preview = ({ files }) => {
  const [sandpackFiles, setSandpackFiles] = useState({});
  const [mainFile, setMainFile] = useState('App.js');

  useEffect(() => {
    const fileMap = {};
    let mainFileFound = false;

    files.forEach(file => {
      if (file.file_type === 'file' && file.content !== null) {
        fileMap[file.name] = {
          code: file.content,
        };

        // Find the main entry point
        if (file.name === 'App.js' || file.name === 'index.js') {
          setMainFile(file.name);
          mainFileFound = true;
        }
      }
    });

    // If no main file found, use the first file
    if (!mainFileFound && Object.keys(fileMap).length > 0) {
      setMainFile(Object.keys(fileMap)[0]);
    }

    setSandpackFiles(fileMap);
  }, [files]);

  const getFileExtension = (filename) => {
    return filename.split('.').pop().toLowerCase();
  };

  const getSandpackTemplate = () => {
    const hasReact = Object.keys(sandpackFiles).some(file => 
      getFileExtension(file) === 'jsx' || 
      getFileExtension(file) === 'js' ||
      file.includes('react')
    );

    if (hasReact) {
      return 'react';
    }

    const hasVue = Object.keys(sandpackFiles).some(file => 
      getFileExtension(file) === 'vue'
    );

    if (hasVue) {
      return 'vue';
    }

    return 'vanilla';
  };

  if (Object.keys(sandpackFiles).length === 0) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50">
        <div className="text-gray-500 text-lg">
          No files to preview
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-300 bg-gray-50">
        <h3 className="text-lg font-semibold">Live Preview</h3>
      </div>
      
      <div className="flex-1">
        <Sandpack
          template={getSandpackTemplate()}
          files={sandpackFiles}
          options={{
            showNavigator: false,
            showRefreshButton: true,
            showTabs: true,
            showLineNumbers: true,
            editorHeight: '100%',
            editorWidthPercentage: 100,
          }}
          customSetup={{
            dependencies: {
              'react': '^18.0.0',
              'react-dom': '^18.0.0',
            }
          }}
        />
      </div>
    </div>
  );
};

export default Preview;
