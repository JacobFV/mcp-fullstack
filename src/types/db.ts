/**
 * Database namespace types
 */

export interface DatabaseConnectionOptions {
  driver: 'postgres' | 'mysql' | 'sqlite' | 'mssql';
  dsn: string;
}

export interface DatabaseConnection {
  connection_id: string;
  driver: string;
  connection: any; // Database connection instance
  created_at: string;
  last_used: string;
  tx_state: 'closed' | 'open';
}

export type TransactionCommand = 'none' | 'begin' | 'commit' | 'rollback';
export type RowMode = 'dict' | 'array';

export interface ExecResponse {
  status: 'ok';
  rows_affected?: number;
  tx_state?: 'open' | 'closed';
}

export interface QueryResponse {
  cols?: string[];
  rows: any[];
}

export interface SchemaColumn {
  name: string;
  type: string;
  nullable: boolean;
  default?: any;
}

export interface SchemaIndex {
  name: string;
  columns: string[];
  unique: boolean;
}

export interface SchemaForeignKey {
  name: string;
  column: string;
  references: {
    table: string;
    column: string;
  };
}

export interface SchemaTable {
  name: string;
  columns: SchemaColumn[];
  indexes?: SchemaIndex[];
  fks?: SchemaForeignKey[];
}

export interface SchemaDatabase {
  name: string;
  tables: SchemaTable[];
}

export interface SchemaIntrospectionResponse {
  schemas: SchemaDatabase[];
}

export interface StartConnectionResponse {
  connection_id: string;
}
