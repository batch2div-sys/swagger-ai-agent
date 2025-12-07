/**
 * Operation
 * Represents a single API operation (endpoint) extracted from an OpenAPI specification.
 * This is domain-level, containing only what's necessary for test generation.
 */

export interface Operation {
  id: string; // Unique identifier within the spec (e.g., "get-users-list")
  specId: string; // Reference to parent NormalizedSpec
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';
  path: string; // Path template (e.g., "/users/{id}")
  summary?: string;
  description?: string;
  tags: string[]; // Tag names for categorization
  operationId?: string; // From OpenAPI spec
  
  // Request details
  parameters: Parameter[];
  requestBody?: RequestBody;
  
  // Response details
  responses: Response[];
  defaultResponse?: Response;
  
  // Security
  security?: SecurityRequirement[];
  
  // Metadata
  deprecated?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Parameter {
  name: string;
  in: 'query' | 'header' | 'path' | 'cookie';
  description?: string;
  required: boolean;
  schema: Schema;
  example?: unknown;
}

export interface RequestBody {
  description?: string;
  required: boolean;
  content: Record<string, MediaType>;
}

export interface MediaType {
  schema: Schema;
  example?: unknown;
  examples?: Record<string, Example>;
}

export interface Example {
  summary?: string;
  description?: string;
  value: unknown;
}

export interface Response {
  statusCode: number | 'default'; // 200, 404, "default", etc.
  description: string;
  headers?: Record<string, Header>;
  content?: Record<string, MediaType>;
}

export interface Header {
  description?: string;
  schema: Schema;
  required?: boolean;
}

export interface Schema {
  type?: string; // string, number, integer, boolean, array, object
  format?: string; // date-time, email, uuid, etc.
  properties?: Record<string, Schema>;
  items?: Schema;
  required?: string[];
  enum?: unknown[];
  default?: unknown;
  example?: unknown;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  $ref?: string; // Reference to another schema
  allOf?: Schema[];
  oneOf?: Schema[];
  anyOf?: Schema[];
  not?: Schema;
  additionalProperties?: Schema | boolean;
  nullable?: boolean;
}

export interface SecurityRequirement {
  schemeName: string;
  scopes?: string[];
}
