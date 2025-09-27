// src/hooks/useUniqueId.ts

import { useRef } from 'react';

/**
 * A simple hook to generate sequential, unique IDs for new nodes.
 * @returns A function that generates the next unique ID string.
 */
export const useUniqueId = () => {
    const idRef = useRef(2); // Start at 2 since '1' is the initial 'Start Node'

    const getNextId = (): string => {
        const nextId = idRef.current++;
        return nextId.toString();
    };

    return getNextId;
};