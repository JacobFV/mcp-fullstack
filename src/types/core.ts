/**
 * Core types for MCP Fullstack server
 */

export interface MCPRequest {
  jsonrpc: '2.0';
  id: string | number;
  method: string;
  params?: any;
  x_request_id?: string;
}

export interface MCPResponse<T = any> {
  jsonrpc: '2.0';
  id: string | number;
  result?: T;
  error?: MCPError;
  x_request_id?: string;
}

export interface MCPError {
  code: ErrorCode;
  message: string;
  details?: any;
}

export type ErrorCode = 
  | 'CONFIG_MISSING'
  | 'AUTH_FAILED'
  | 'INVALID_ARG'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'UPSTREAM_ERROR'
  | 'RATE_LIMITED'
  | 'TIMEOUT'
  | 'UNAVAILABLE'
  | 'SESSION_NOT_FOUND'
  | 'CONNECTION_FAILED';

export interface MCPTool {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, any>;
    required?: string[];
  };
}

export interface MCPBinaryData {
  data: string; // base64 encoded
  mimeType: string;
}

export interface MCPResource {
  uri: string;
  name: string;
  description?: string;
  mimeType?: string;
}

export interface ImageAttachment {
  name: string;
  data: Buffer;
  mimeType: string;
  width?: number;
  height?: number;
}

export interface PaginationParams {
  limit?: number;
  cursor?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  next_cursor?: string;
}

export interface SessionInfo {
  id: string;
  type: 'browser' | 'db';
  created_at: string;
  last_used: string;
  metadata?: any;
}

export interface ToolCallLog {
  id: string;
  tool_name: string;
  params: any;
  result: any;
  error?: MCPError;
  timestamp: string;
  duration_ms: number;
  session_id?: string;
  images?: ImageAttachment[];
}

// Environment configuration
export interface EnvConfig {
  // Supabase
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE?: string;
  SUPABASE_ANON?: string;
  
  // Render
  RENDER_API_TOKEN?: string;
  RENDER_ACCOUNT_ID?: string;
  
  // Vercel
  VERCEL_TOKEN?: string;
  VERCEL_TEAM_ID?: string;
  
  // PostHog
  POSTHOG_API_HOST?: string;
  POSTHOG_PROJECT_KEY?: string;
  POSTHOG_PERSONAL_API_KEY?: string;
  
  // WebDriver
  WEB_DRIVER_REMOTE_URL?: string;
  
  // Gemini
  GEMINI_API_KEY?: string;
  
  // Tracking redaction
  TRACKING_REDACT_RULES_JSON?: string;
  
  // Server config
  PORT?: string;
  HOST?: string;
  LOG_LEVEL?: string;
}

export interface RedactionRule {
  type: 'regex' | 'domain' | 'box';
  pattern?: string;
  value?: string;
  rect?: { x: number; y: number; w: number; h: number };
}

export interface RequestContext {
  request_id: string;
  session_id?: string;
  timestamp: string;
}
