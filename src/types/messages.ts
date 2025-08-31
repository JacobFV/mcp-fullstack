/**
 * Messages namespace types
 */

export type MessageTarget = 'self' | 'user';
export type MessageSender = 'system' | 'self' | 'user';

export interface Thread {
  thread_id: string;
  subject: string;
  target: MessageTarget;
  tags?: string[];
  created_at: string;
  last_message_at: string;
  unread_count: number;
}

export interface Message {
  id: string;
  thread_id: string;
  from: MessageSender;
  body: string;
  created_at: string;
  edited_at?: string;
  meta?: {
    in_reply_to?: string;
    [key: string]: any;
  };
}

export interface CreateThreadResponse {
  thread_id: string;
}

export interface PostMessageResponse {
  message_id: string;
  created_at: string;
}

export interface ThreadFilter {
  target?: MessageTarget;
  tags?: string[];
  q?: string;
  limit?: number;
  cursor?: string;
}

export interface ListThreadsResponse {
  threads: Thread[];
  next_cursor?: string;
}

export interface GetThreadResponse {
  thread: Thread & {
    messages?: Message[];
  };
}

export interface UpdateMessageResponse {
  ok: true;
  edited_at: string;
}

export interface InboxResponse {
  messages: Message[];
  next_cursor?: string;
}
