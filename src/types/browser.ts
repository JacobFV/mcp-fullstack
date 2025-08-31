/**
 * Browser namespace types
 */

export interface BrowserSessionOptions {
  driver?: 'local' | 'remote';
  remote_url?: string;
  headless?: boolean;
  viewport?: { w: number; h: number };
  user_agent?: string;
  proxy?: string;
  downloads?: { dir?: string; accept?: boolean };
  incognito?: boolean;
  locale?: string;
  timezone?: string;
}

export interface BrowserSession {
  session_id: string;
  driver: any; // WebDriver instance
  options: BrowserSessionOptions;
  created_at: string;
  last_used?: string;
  last_activity: string;
  windows: Map<string, WindowInfo>;
  recordings?: Map<string, Recording>;
  networkLogs: any[];
  activeRecording: Recording | null;
  screenshotInterval?: NodeJS.Timeout;
}

export interface WindowInfo {
  window_id: string;
  url: string;
  title: string;
  focused: boolean;
  dimensions?: { w: number; h: number };
  scroll?: { x: number; y: number };
}

export interface ClickTarget {
  selector?: string;
  x?: number;
  y?: number;
}

export type WaitCondition = 'none' | 'load' | 'idle';

export interface ScrollParams {
  by?: { dx: number; dy: number };
  to?: { x: number; y: number };
}

export interface ActResult {
  status: 'ok' | 'stuck' | 'failed';
  steps: RecordingStep[];
  notes?: string;
  questions?: string[];
  image_name?: string;
}

export interface Recording {
  id: string;
  recording_id?: string; // deprecated, use id
  sessionId: string;
  window_id?: string;
  windowId: string;
  startTime: string;
  started_at?: string; // deprecated
  endTime?: string;
  stopped_at?: string; // deprecated
  options?: {
    har?: boolean;
    screenshots?: boolean;
    fps?: number;
  };
  steps: RecordingStep[];
  har?: any;
  har_data?: any; // deprecated
  screenshots?: string[];
}

export interface RecordingStep {
  timestamp: string;
  action: string;
  selector?: string | { x: number; y: number };
  text?: string;
  url?: string;
  notes?: string;
  screenshot?: Buffer;
  image_name?: string;
}

export interface ReplayResult {
  run_id: string;
  status: 'ok' | 'error';
  steps_completed?: number;
  error?: string;
}

// Browser tool responses
export interface StartSessionResponse {
  session_id: string;
}

export interface OpenResponse {
  window_id: string;
  url: string;
  title: string;
  image_name: string;
}

export interface ScreenshotResponse {
  image_name: string;
  width: number;
  height: number;
}

export interface ActionResponse {
  ok: true;
  image_name: string;
  width: number;
  height: number;
}

export interface EvalResponse {
  value?: any;
  error?: string;
  image_name?: string;
}

export interface RecordResponse {
  recording_id?: string;
  stopped?: boolean;
}

export interface ListWindowsResponse {
  windows: Array<{
    window_id: string;
    url: string;
    title: string;
    focused: boolean;
  }>;
}

export interface WindowStateResponse {
  url: string;
  title: string;
  dimensions: { w: number; h: number };
  scroll: { x: number; y: number };
  focused: boolean;
}

export interface ListRecordingsResponse {
  recordings: Array<{
    id: string;
    name?: string;
    created: string;
    step_count: number;
  }>;
}

export interface ViewRecordingResponse {
  steps: Array<{
    action: string;
    selector?: string | { x: number; y: number };
    text?: string;
    image_name?: string;
  }>;
}

export interface GotoResponse {
  window_id: string;
  url: string;
  title: string;
  image_name?: string;
}
