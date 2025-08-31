/**
 * Vercel namespace types
 */

export type DeploymentTarget = 'production' | 'preview';
export type ReadyState = 'queued' | 'building' | 'ready' | 'error' | 'canceled';
export type FrameworkType = 'nextjs' | 'nuxtjs' | 'gatsby' | 'create-react-app' | 'vue' | 'angular' | 'svelte' | 'static';

export interface VercelProject {
  id: string;
  name: string;
  slug: string;
}

export interface VercelProjectDetail extends VercelProject {
  framework?: FrameworkType;
  targets?: DeploymentTarget[];
  env?: string[];
}

export interface VercelDeployment {
  id: string;
  created_at: string;
  ready_state: ReadyState;
  url: string;
  git_sha?: string;
}

export interface VercelDeploymentDetail extends VercelDeployment {
  project_id: string;
  inspector_url?: string;
}

export interface VercelLogLine {
  ts: string;
  message: string;
}

export interface VercelDomain {
  name: string;
  verified: boolean;
  apex?: boolean;
}

// Response types
export interface ListProjectsResponse {
  projects: VercelProject[];
}

export interface GetProjectResponse extends VercelProjectDetail {}

export interface DeployResponse {
  deployment_id: string;
  url: string;
  status: ReadyState;
}

export interface RedeployResponse extends DeployResponse {}

export interface ListDeploymentsResponse {
  deployments: VercelDeployment[];
  next_cursor?: string;
}

export interface GetDeploymentResponse extends VercelDeploymentDetail {}

export interface PromoteResponse {
  ok: true;
  url: string;
}

export interface LogsResponse {
  lines: VercelLogLine[];
}

export interface EnvListResponse {
  vars: Record<string, string>;
}

export interface EnvSetResponse {
  ok: true;
}

export interface ListDomainsResponse {
  domains: VercelDomain[];
}

export interface AddDomainResponse extends VercelDomain {}

export interface RemoveDomainResponse {
  ok: true;
}
