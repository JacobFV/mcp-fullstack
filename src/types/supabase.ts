/**
 * Supabase namespace types
 */

export interface SupabaseInstance {
  instance: string;
  url: string;
  service_role_key?: string;
  anon_key?: string;
}

export interface SupabaseSqlResponse {
  rows: any[];
  cols?: string[];
}

export interface SupabaseRestResponse {
  status: number;
  headers: Record<string, string>;
  json?: any;
  text?: string;
}

export interface SupabaseRpcResponse {
  status: 'ok';
  result?: any;
}

export interface SupabaseStoragePutResponse {
  url: string;
  etag?: string;
}

export interface SupabaseStorageSignedUrlResponse {
  url: string;
}

export interface SupabaseStorageDeleteResponse {
  ok: true;
}

export type AuthAdminCommand = 
  | 'invite' 
  | 'create_user' 
  | 'delete_user' 
  | 'get_user' 
  | 'list_users' 
  | 'set_role';

export interface SupabaseAuthAdminResponse {
  result: any;
}

export interface SupabaseFunctionResponse {
  status: number;
  json?: any;
  text?: string;
}

export interface SupabaseProjectInfo {
  project_id: string;
  url: string;
  region: string;
  db: {
    host: string;
    port: number;
    dbname: string;
    user: string;
  };
  anon_key_present: boolean;
  service_role_present: boolean;
}

export type ComponentHealth = 'ok' | 'down';
export type OverallHealth = 'ok' | 'degraded' | 'down';

export interface SupabaseHealthResponse {
  status: OverallHealth;
  components: {
    db: ComponentHealth;
    storage: ComponentHealth;
    functions: ComponentHealth;
  };
}
