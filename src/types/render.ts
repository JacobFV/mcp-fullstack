/**
 * Render namespace types
 */

export type ServiceType = 'web_service' | 'private_service' | 'background_worker' | 'cron_job';
export type ServiceStatus = 'deploying' | 'live' | 'degraded' | 'failed' | 'suspended';
export type DeploymentResult = 'DEPLOYED' | 'FAILED' | 'CANCELLED';
export type DeploymentStatus = 'queued' | 'building' | 'deploying' | 'live' | 'failed' | 'cancelled';
export type LogLevel = 'info' | 'warn' | 'error';
export type HealthStatus = 'ok' | 'degraded' | 'down';

export interface RenderService {
  id: string;
  name: string;
  type: ServiceType;
  region: string;
}

export interface RenderDeployment {
  id: string;
  created_at: string;
  commit?: string;
  image?: string;
  result?: DeploymentResult;
  url?: string;
}

export interface RenderServiceDetail extends RenderService {
  status: ServiceStatus;
  last_deploy?: RenderDeployment;
}

export interface DeploymentProgress {
  pct: number;
  stage: string;
}

export interface DeploymentDetail {
  id: string;
  service_id: string;
  status: DeploymentStatus;
  progress?: DeploymentProgress;
  url?: string;
}

export interface ServiceMetrics {
  cpu?: number;
  mem?: number;
  restarts?: number;
}

export interface LogEvent {
  ts: string;
  level: LogLevel;
  msg: string;
}

export interface ScalePlan {
  instances?: number;
  cpu?: string;
  mem?: string;
}

// Response types
export interface ListServicesResponse {
  services: RenderService[];
}

export interface GetServiceResponse extends RenderServiceDetail {}

export interface DeployResponse {
  result: 'DRY' | 'DEPLOYED';
  revision?: string;
  deployment_id?: string;
  url?: string;
}

export interface RedeployResponse {
  deployment_id: string;
  status: 'queued' | 'in_progress';
  url?: string;
}

export interface ListDeploymentsResponse {
  deployments: RenderDeployment[];
  next_cursor?: string;
}

export interface ServiceStatusResponse {
  status: HealthStatus;
  metrics?: ServiceMetrics;
}

export interface EnvListResponse {
  vars: Record<string, string>;
}

export interface LogsResponse {
  events: LogEvent[];
}

export interface ScaleResponse {
  ok: true;
  current: Record<string, any>;
}
