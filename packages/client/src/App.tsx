import React from 'react';
import WorkflowCanvas from './components/WorkflowCanvas';
// 👈 UPDATED STYLE IMPORT PATH
import '@xyflow/react/dist/style.css'; 

function App() {
  return (
    // Set the overall container to fill the screen and center the content
    <div className="min-h-screen p-4 bg-gray-900 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-extrabold text-white mb-4">
        Workflow Builder
      </h1>
      {/* Container for the canvas with defined height/width */}
      <div className="w-full max-w-6xl h-[80vh]">
        <WorkflowCanvas />
      </div>
      <p className="text-gray-400 text-sm mt-2">
        Canvas operational: Panning, Zooming, and Minimap enabled.
      </p>
    </div>
  );
}

export default App;