/**
 * NormalizedSpec
 * Represents a normalized/parsed OpenAPI specification.
 * This is the canonical internal representation of an API specification.
 */

// Type-only import to avoid circular dependency issues
import type { Operation } from './Operation';

export interface NormalizedSpec {
  id: string;
  title: string;
  version: string;
  description?: string;
  servers: Server[];
  operations: Operation[];
  tags?: Tag[];
  securitySchemes?: Record<string, SecurityScheme>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Server {
  url: string;
  description?: string;
  variables?: Record<string, ServerVariable>;
}

export interface ServerVariable {
  enum?: string[];
  default: string;
  description?: string;
}

export interface Tag {
  name: string;
  description?: string;
  externalDocs?: ExternalDocumentation;
}

export interface ExternalDocumentation {
  description?: string;
  url: string;
}

export interface SecurityScheme {
  type: 'http' | 'apiKey' | 'oauth2' | 'openIdConnect';
  description?: string;
  name?: string;
  in?: 'query' | 'header' | 'cookie';
  scheme?: string;
  bearerFormat?: string;
  flows?: OAuth2Flows;
  openIdConnectUrl?: string;
}

export interface OAuth2Flows {
  implicit?: OAuth2Flow;
  password?: OAuth2Flow;
  clientCredentials?: OAuth2Flow;
  authorizationCode?: OAuth2Flow;
}

export interface OAuth2Flow {
  authorizationUrl: string;
  tokenUrl: string;
  refreshUrl?: string;
  scopes: Record<string, string>;
}
