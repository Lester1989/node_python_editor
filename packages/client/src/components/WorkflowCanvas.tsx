// src/components/WorkflowCanvas.tsx (CORRECTED IMPORTS)

import React, { useCallback, type DragEvent } from 'react';
import { 
    ReactFlow, 
    Controls, 
    Background, 
    MiniMap, 
    useNodesState, 
    useEdgesState,
    ReactFlowProvider,
    useReactFlow,
    ConnectionLineType 
} from '@xyflow/react';

// The types are usually available under the main package import as types or directly imported in this way:
import type { 
    Node, 
    XYPosition, 
} from '@xyflow/react'; 

// Import the new components and utility
import NodeCreationPalette from './NodeCreationPalette';
import { useUniqueId } from '../hooks/useUniqueId';

// Define the single initial node for the canvas
const initialNodes: Node[] = [
    {
        id: '1',
        type: 'default', // Initial node can be a simple 'default' type
        data: { label: 'Start Node' },
        position: { x: 250, y: 50 },
    },
];
const initialEdges = [];

// Base component where React Flow instance is available
const Flow = () => {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    
    // Get the React Flow instance to access utility methods like 'project'
    const reactFlowInstance = useReactFlow();
    
    // Custom hook for ID generation
    const getNextId = useUniqueId();

    // 1. Allow dropping over the canvas
    const onDragOver = useCallback((event: DragEvent) => {
        event.preventDefault();
        // Set the drop effect to 'move' to show it's a valid drop target
        event.dataTransfer.dropEffect = 'move';
    }, []);

    // 2. Handle the node creation on drop
    const onDrop = useCallback(
        (event: DragEvent) => {
            event.preventDefault();

            // Retrieve the node type that was set in onDragStart
            const type = event.dataTransfer.getData('application/reactflow');

            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
                return;
            }

            // Calculate the correct position for the new node.
            // event.clientX/Y is screen coordinates. reactFlowInstance.project
            // converts screen coordinates to canvas (graph) coordinates.
            const position: XYPosition = reactFlowInstance.screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });

            // Determine the visual style and label based on the dropped type
            const isPrecondition = type === 'PreconditionNode';
            const newNode: Node = {
                id: getNextId(),
                type: 'default', // We're using default for now, can be custom later
                position,
                data: { 
                    label: isPrecondition ? `Precondition (${getNextId()})` : `Logic (${getNextId()})`,
                    nodeType: type // Store the PDD type for later use
                },
                // Add a simple style to distinguish them
                style: {
                    border: isPrecondition ? '2px solid #4f46e5' : '2px solid #10b981', // Indigo or Emerald
                    padding: 10,
                }
            };
            
            // Add the new node to the state
            setNodes((nds) => nds.concat(newNode));
        },
        [reactFlowInstance, setNodes, getNextId],
    );

    return (
        <div className="flex-grow w-full h-full border border-indigo-500 rounded-lg shadow-xl relative">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onDragOver={onDragOver} // 👈 Added handler
                onDrop={onDrop}         // 👈 Added handler
                fitView
                // Use a different connection line type for a cleaner look
                connectionLineType={ConnectionLineType.SmoothStep} 
            >
                <Controls showInteractive={false} className="shadow-lg" />
                
                <MiniMap 
                    nodeColor={(n) => {
                        // Color nodes based on the PDD type we stored in data
                        if (n.data.nodeType === 'PreconditionNode') return '#4f46e5';
                        if (n.data.nodeType === 'LogicNode') return '#10b981';
                        return '#4f46e5'; 
                    }}
                    nodeStrokeWidth={3}
                    zoomable
                    pannable
                />

                <Background variant="dots" gap={12} size={1} color="#6366f1" />
            </ReactFlow>
        </div>
    );
};


// The main component that wraps the Flow component in the ReactFlowProvider
const WorkflowCanvas: React.FC = () => {
    return (
        // The main container
        <div className="flex h-full w-full">
            {/* The Node Creation Palette Sidebar */}
            <NodeCreationPalette />
            
            {/* The React Flow canvas, wrapped in the provider */}
            <ReactFlowProvider>
                <Flow />
            </ReactFlowProvider>
        </div>
    );
};

export default WorkflowCanvas;