/**
 * 型定義ファイル
 * アプリ全体で使う共通の型をまとめます
 */

// ============================================
// ユーザー関連
// ============================================

export interface User {
  id: string;
  email: string;
  name: string;
  company_name: string;
  role: "admin" | "member";
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ============================================
// 会議関連
// ============================================

export interface Meeting {
  id: string;
  name: string;
  held_at: string; // YYYY-MM-DD
  location?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// 会議の詳細情報（参加企業・参加者を含む）
export interface MeetingDetail extends Meeting {
  companies: string[];
  participants: Participant[];
}

export interface Participant {
  id: string;
  participant_name: string;
  company_name?: string;
}

// ============================================
// 議事録関連
// ============================================

export interface Minutes {
  id: string;
  meeting_id: string;
  body?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Decision {
  id: string;
  minutes_id: string;
  content: string;
  sort_order: number;
  created_at: string;
}

export interface QAItem {
  id: string;
  minutes_id: string;
  question: string;
  answer?: string;
  sort_order: number;
  created_at: string;
}

// 議事録の詳細情報（決定事項、QA、ToDoを含む）
export interface MinutesDetail extends Minutes {
  decisions: Decision[];
  qa_items: QAItem[];
  todos: Todo[];
}

// ============================================
// ToDo関連
// ============================================

export type TodoStatus =
  | "未着手"
  | "着手中"
  | "完了"
  | "保留"
  | "キャンセル";

export interface Todo {
  id: string;
  minutes_id: string;
  content: string;
  assignee_name: string;
  due_date?: string; // YYYY-MM-DD
  status: TodoStatus;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// ============================================
// 検索関連
// ============================================

export type SearchMatchType =
  | "meeting"
  | "minutes"
  | "decision"
  | "qa"
  | "todo";

export interface SearchResult {
  meeting_id: string;
  meeting_name: string;
  held_at: string;
  match_type: SearchMatchType;
  preview: string; // マッチ箇所周辺のテキスト
}

// ============================================
// フィルタ条件
// ============================================

export interface TodoFilter {
  status?: TodoStatus[];
  assignee_name?: string[];
  due_date_from?: string;
  due_date_to?: string;
}

export interface SearchFilter {
  assignee_names?: string[];
  statuses?: TodoStatus[];
}
