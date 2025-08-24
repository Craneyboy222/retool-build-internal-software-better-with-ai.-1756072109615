/* Database types */

/**
 * Project data type definition.
 */
export interface Project {
    id: string;
    name: string;
    description: string;
    ownerId: string;
}

/**
 * Component data type definition.
 */
export interface Component {
    id: string;
    projectId: string;
    type: string;
    properties: Record<string, any>;
}

/**
 * Integration data type definition.
 */
export interface Integration {
    id: string;
    projectId: string;
    type: string;
    configuration: Record<string, any>;
}

/**
 * Analytics data type definition.
 */
export interface Analytics {
    id: string;
    projectId: string;
    data: any;
    generatedAt: Date;
}
