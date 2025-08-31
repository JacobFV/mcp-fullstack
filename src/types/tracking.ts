/**
 * Tracking namespace types - PostHog analytics and session recordings
 */

export interface PostHogConfig {
  api_host: string;
  project_key: string;
  personal_api_key?: string;
  redaction_rules?: any[];
}

export interface TrackingEvent {
  event: string;
  properties: Record<string, any>;
  timestamp: string;
}

export interface TrackingSession {
  id: string;
  distinct_id: string;
  start: string;
  end: string;
  duration_ms: number;
  events_count: number;
}

export interface TrackingRecording {
  id: string;
  session_id: string;
  start: string;
  duration_ms: number;
  url?: string;
  segments: Array<{
    start: number;
    end: number;
  }>;
}

export interface RecordingFrame {
  ts_ms: number;
  image_name: string;
  width: number;
  height: number;
}

export interface RecordingKeyframe {
  ts_ms: number;
  image_name: string;
}

export interface VideoFrame {
  timestamp: number;
  data: Buffer;
  width: number;
  height: number;
}

export interface FunnelDefinition {
  steps: Array<{
    event: string;
    match?: Record<string, any>;
  }>;
  window?: {
    minutes?: number;
    hours?: number;
    days?: number;
  };
}

export interface FunnelResult {
  summary: {
    conversion_rate: number;
  };
  steps: Array<{
    event: string;
    count: number;
    drop_off: number;
  }>;
}

export interface FeatureFlag {
  key: string;
  type: 'boolean' | 'multivariate';
  rollout?: any;
}

export interface SessionFilter {
  distinct_id?: string;
  since?: string;
  until?: string;
  limit?: number;
  cursor?: string;
}

export interface RecordingFilter extends SessionFilter {}

// Response types
export interface CaptureResponse {
  ok: true;
}

export interface IdentifyResponse {
  ok: true;
}

export interface PageviewResponse {
  ok: true;
}

export interface ListSessionsResponse {
  sessions: TrackingSession[];
  next_cursor?: string;
}

export interface ListRecordingsResponse {
  recordings: TrackingRecording[];
  next_cursor?: string;
}

export interface RecordingFramesResponse {
  frames: RecordingFrame[];
  // Image attachments will be added as binary data
}

export interface RecordingQuestionResponse {
  answer_text: string;
  keyframes: RecordingKeyframe[];
  // Keyframe images will be added as binary attachments
}

export interface RunFunnelResponse extends FunnelResult {}

export interface ListFeatureFlagsResponse {
  flags: FeatureFlag[];
}

export interface EvaluateFeatureFlagsResponse {
  decisions: Record<string, any>;
}