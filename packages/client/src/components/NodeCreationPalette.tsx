// src/components/NodeCreationPalette.tsx

import React from 'react';

// Define the shape of a node type for the palette
interface PaletteNodeType {
    type: 'LogicNode' | 'PreconditionNode';
    label: string;
    description: string;
    style: string;
}

// Data for the draggable nodes
const nodeTypes: PaletteNodeType[] = [
    {
        type: 'PreconditionNode',
        label: 'Precondition Node 🚦',
        description: 'Workflow entry point or trigger (e.g., Timer).',
        style: 'bg-indigo-600 hover:bg-indigo-700'
    },
    {
        type: 'LogicNode',
        label: 'Logic Node 🧠',
        description: 'User-defined task or logic unit (e.g., API call).',
        style: 'bg-emerald-600 hover:bg-emerald-700'
    },
];

const NodeCreationPalette: React.FC = () => {
    // Handler for the 'drag start' event
    const onDragStart = (event: React.DragEvent, nodeType: string) => {
        // Set the node type to be transferred in the dataTransfer object
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <aside className="w-80 p-4 border-r border-gray-200 bg-gray-50 flex-shrink-0 overflow-y-auto">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
                Node Library
            </h3>
            
            <p className="text-sm text-gray-500 mb-4">
                Drag a node onto the canvas to start building your workflow.
            </p>

            {nodeTypes.map(node => (
                <div 
                    key={node.type}
                    // The draggable element
                    draggable
                    className={`p-4 mb-3 rounded-lg shadow-md cursor-grab text-white transition duration-150 ease-in-out ${node.style}`}
                    // Call the drag start handler, passing the node type
                    onDragStart={(event) => onDragStart(event, node.type)}
                >
                    <div className="font-bold">{node.label}</div>
                    <p className="text-xs mt-1 opacity-90">{node.description}</p>
                </div>
            ))}
        </aside>
    );
};

export default NodeCreationPalette;