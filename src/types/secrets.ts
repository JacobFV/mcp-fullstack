/**
 * Secrets namespace types
 */

export interface SecretMeta {
  description?: string;
  tags?: string[];
}

export interface Secret {
  key: string;
  value: string;
  version: number;
  meta?: SecretMeta;
  updated_at: string;
}

export interface SecretListItem {
  key: string;
  version: number;
  updated_at: string;
}

export interface PutSecretResponse {
  ok: true;
  version: number;
}

export interface GetSecretResponse {
  key: string;
  value: string;
  version: number;
  meta?: SecretMeta;
}

export interface ListSecretsResponse {
  keys: SecretListItem[];
  next_cursor?: string;
}