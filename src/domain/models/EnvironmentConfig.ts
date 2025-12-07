/**
 * EnvironmentConfig
 * Represents an API environment configuration (dev, staging, production, etc.)
 * Contains all details needed to execute requests against a specific environment.
 */

export interface EnvironmentConfig {
  id: string;
  name: string; // e.g., "development", "staging", "production"
  description?: string;
  
  // Base URL and request configuration
  baseUrl: string;
  headers: Record<string, string>;
  queryParameters?: Record<string, string>;
  
  // Authentication
  auth?: AuthConfig;
  
  // Timeouts and retries
  requestTimeout?: number; // milliseconds
  retryCount?: number;
  retryDelay?: number; // milliseconds
  
  // TLS/SSL
  tlsVerify?: boolean;
  caCertPath?: string;
  
  // Proxy configuration
  proxy?: ProxyConfig;
  
  // Rate limiting
  rateLimit?: RateLimitConfig;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthConfig {
  type: 'none' | 'basic' | 'bearer' | 'apikey' | 'oauth2' | 'custom';
  
  // Basic auth
  username?: string;
  password?: string;
  
  // Bearer / API Key
  token?: string;
  scheme?: string; // e.g., "Bearer"
  headerName?: string; // for custom header-based auth
  
  // OAuth2
  clientId?: string;
  clientSecret?: string;
  tokenUrl?: string;
  scopes?: string[];
  
  // Custom
  customHeaders?: Record<string, string>;
  customQueries?: Record<string, string>;
}

export interface ProxyConfig {
  url: string;
  username?: string;
  password?: string;
}

export interface RateLimitConfig {
  requestsPerSecond?: number;
  requestsPerMinute?: number;
  concurrent?: number;
}
