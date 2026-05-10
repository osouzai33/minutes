/**
 * ダミーデータ
 * UIの実装中はこのデータを使って、DB接続前に画面を完成させます
 * 後で Supabase に接続する際は、このデータを削除・置き換えます
 */

import {
  User,
  MeetingDetail,
  MinutesDetail,
  Todo,
  Participant,
  Decision,
  QAItem,
  SearchResult,
} from "./types";

// ============================================
// ユーザーデータ
// ============================================

export const mockCurrentUser: User = {
  id: "user-001",
  email: "tanaka@example.com",
  name: "田中太郎",
  company_name: "A社",
  role: "member",
  is_active: true,
  created_at: "2026-04-01T09:00:00Z",
  updated_at: "2026-05-06T10:00:00Z",
};

export const mockUsers: User[] = [
  mockCurrentUser,
  {
    id: "user-002",
    email: "suzuki@example.com",
    name: "鈴木花子",
    company_name: "A社",
    role: "member",
    is_active: true,
    created_at: "2026-04-01T09:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "user-003",
    email: "yamada@example.com",
    name: "山田次郎",
    company_name: "B社",
    role: "member",
    is_active: true,
    created_at: "2026-04-02T09:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "user-004",
    email: "admin@example.com",
    name: "管理者ユーザー",
    company_name: "Admin",
    role: "admin",
    is_active: true,
    created_at: "2026-04-01T09:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
  },
];

// ============================================
// 会議データ
// ============================================

export const mockMeetings: MeetingDetail[] = [
  {
    id: "meeting-001",
    name: "2026年5月定例会",
    held_at: "2026-05-06",
    location: "A会議室",
    created_by: "user-001",
    created_at: "2026-05-01T10:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
    companies: ["A社", "B社"],
    participants: [
      { id: "p-001", participant_name: "田中太郎", company_name: "A社" },
      { id: "p-002", participant_name: "鈴木花子", company_name: "A社" },
      { id: "p-003", participant_name: "山田次郎", company_name: "B社" },
    ],
  },
  {
    id: "meeting-002",
    name: "プロジェクトキックオフ",
    held_at: "2026-05-05",
    location: "オンライン（Teams）",
    created_by: "user-001",
    created_at: "2026-05-01T10:00:00Z",
    updated_at: "2026-05-05T14:00:00Z",
    companies: ["A社", "C社"],
    participants: [
      { id: "p-004", participant_name: "田中太郎", company_name: "A社" },
      { id: "p-005", participant_name: "佐藤太郎", company_name: "C社" },
    ],
  },
  {
    id: "meeting-003",
    name: "設計レビュー",
    held_at: "2026-05-10",
    location: "会議室B",
    created_by: "user-002",
    created_at: "2026-05-06T11:00:00Z",
    updated_at: "2026-05-06T11:00:00Z",
    companies: ["A社"],
    participants: [
      { id: "p-006", participant_name: "鈴木花子", company_name: "A社" },
      { id: "p-007", participant_name: "田中太郎", company_name: "A社" },
    ],
  },
];

// ============================================
// 議事録データ
// ============================================

const mockDecisions: Decision[] = [
  {
    id: "dec-001",
    minutes_id: "minutes-001",
    content: "プロジェクトAの開発スケジュールを5月中旬に設定する",
    sort_order: 1,
    created_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "dec-002",
    minutes_id: "minutes-001",
    content: "デザイン案はB案で確定、来週金曜に最終確認",
    sort_order: 2,
    created_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "dec-003",
    minutes_id: "minutes-001",
    content: "A社とB社で月次レビュー会を毎月第1金曜に設定",
    sort_order: 3,
    created_at: "2026-05-06T10:00:00Z",
  },
];

const mockQAItems: QAItem[] = [
  {
    id: "qa-001",
    minutes_id: "minutes-001",
    question: "プロジェクトAのバジェットはどのくらい確保されるのか？",
    answer: "300万円で承認済み。詳細は別途ドキュメント参照。",
    sort_order: 1,
    created_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "qa-002",
    minutes_id: "minutes-001",
    question: "データ連携のAPI仕様は誰が作成するのか？",
    answer: "B社の田中が対応。来週中に案を提出予定。",
    sort_order: 2,
    created_at: "2026-05-06T10:00:00Z",
  },
];

const mockTodosForMinutes1: Todo[] = [
  {
    id: "todo-001",
    minutes_id: "minutes-001",
    content: "プロジェクト計画書の作成と共有",
    assignee_name: "田中太郎",
    due_date: "2026-05-10",
    status: "着手中",
    created_by: "user-001",
    created_at: "2026-05-06T10:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "todo-002",
    minutes_id: "minutes-001",
    content: "API仕様書の事前レビュー",
    assignee_name: "鈴木花子",
    due_date: "2026-05-09",
    status: "未着手",
    created_by: "user-001",
    created_at: "2026-05-06T10:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "todo-003",
    minutes_id: "minutes-001",
    content: "ロゴデザインの最終版作成",
    assignee_name: "山田次郎",
    due_date: "2026-05-15",
    status: "未着手",
    created_by: "user-001",
    created_at: "2026-05-06T10:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "todo-004",
    minutes_id: "minutes-001",
    content: "予算申請フォームの記入",
    assignee_name: "鈴木花子",
    due_date: "2026-05-07",
    status: "完了",
    created_by: "user-001",
    created_at: "2026-05-06T10:00:00Z",
    updated_at: "2026-05-06T11:00:00Z",
  },
];

export const mockMinutes: MinutesDetail[] = [
  {
    id: "minutes-001",
    meeting_id: "meeting-001",
    body: "定例会での議論内容\n\n【概要】\nプロジェクトAの進捗状況と今後のスケジュールについて確認した。\n\n【主な議論】\n- 現在のプロジェクト進捗は予定より1週間遅れている\n- デザイン案3つについて検討し、B案が最適と判断\n- API連携の仕様について、B社側で詳細を詰める必要がある\n\n【次回会議】\nプロジェクトA進捗確認会：5月13日（火）10:00～\n\n以上。",
    created_by: "user-001",
    created_at: "2026-05-06T10:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
    decisions: mockDecisions,
    qa_items: mockQAItems,
    todos: mockTodosForMinutes1,
  },
  {
    id: "minutes-002",
    meeting_id: "meeting-002",
    body: "プロジェクトキックオフ会議\n\n本プロジェクトの概要、スケジュール、体制について確認。",
    created_by: "user-001",
    created_at: "2026-05-05T14:30:00Z",
    updated_at: "2026-05-05T14:30:00Z",
    decisions: [
      {
        id: "dec-004",
        minutes_id: "minutes-002",
        content: "プロジェクト期間を2026年5月～8月と設定",
        sort_order: 1,
        created_at: "2026-05-05T14:30:00Z",
      },
    ],
    qa_items: [],
    todos: [
      {
        id: "todo-005",
        minutes_id: "minutes-002",
        content: "チーム編成表の提出",
        assignee_name: "田中太郎",
        due_date: "2026-05-09",
        status: "未着手",
        created_by: "user-001",
        created_at: "2026-05-05T14:30:00Z",
        updated_at: "2026-05-05T14:30:00Z",
      },
    ],
  },
];

// ============================================
// ToDo一覧（全会議横断）
// ============================================

export const mockAllTodos: Todo[] = [
  ...mockTodosForMinutes1,
  {
    id: "todo-005",
    minutes_id: "minutes-002",
    content: "チーム編成表の提出",
    assignee_name: "田中太郎",
    due_date: "2026-05-09",
    status: "未着手",
    created_by: "user-001",
    created_at: "2026-05-05T14:30:00Z",
    updated_at: "2026-05-05T14:30:00Z",
  },
  {
    id: "todo-006",
    minutes_id: "minutes-001",
    content: "テスト環境の構築",
    assignee_name: "田中太郎",
    due_date: "2026-05-20",
    status: "未着手",
    created_by: "user-001",
    created_at: "2026-05-06T10:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "todo-007",
    minutes_id: "minutes-001",
    content: "ユーザーマニュアルの作成",
    assignee_name: "山田次郎",
    due_date: "2026-05-25",
    status: "保留",
    created_by: "user-001",
    created_at: "2026-05-06T10:00:00Z",
    updated_at: "2026-05-06T10:00:00Z",
  },
  {
    id: "todo-008",
    minutes_id: "minutes-001",
    content: "顧客ヒアリング実施",
    assignee_name: "鈴木花子",
    due_date: "2026-05-12",
    status: "完了",
    created_by: "user-001",
    created_at: "2026-05-06T10:00:00Z",
    updated_at: "2026-05-06T11:00:00Z",
  },
];

// ============================================
// 検索結果
// ============================================

export const mockSearchResults: SearchResult[] = [
  {
    meeting_id: "meeting-001",
    meeting_name: "2026年5月定例会",
    held_at: "2026-05-06",
    match_type: "minutes",
    preview: "...プロジェクト進捗は予定より1週間遅れている。デザイン案3つについて検討し、B案が最適と判断...",
  },
  {
    meeting_id: "meeting-001",
    meeting_name: "2026年5月定例会",
    held_at: "2026-05-06",
    match_type: "decision",
    preview: "...デザイン案はB案で確定、来週金曜に最終確認...",
  },
  {
    meeting_id: "meeting-001",
    meeting_name: "2026年5月定例会",
    held_at: "2026-05-06",
    match_type: "todo",
    preview: "...プロジェクト計画書の作成と共有（田中太郎、5月10日まで）...",
  },
  {
    meeting_id: "meeting-002",
    meeting_name: "プロジェクトキックオフ",
    held_at: "2026-05-05",
    match_type: "decision",
    preview: "...プロジェクト期間を2026年5月～8月と設定...",
  },
];
