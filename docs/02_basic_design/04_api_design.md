# API設計書

**プロジェクト名：** 議事録管理アプリ  
**作成日：** 2026-05-06  
**方式：** Next.js Server Actions + Supabase Client

---

## 1. 設計方針

- Next.js **App Router** の **Server Actions** を主なデータ操作手段とする
- Supabase Client SDK を Server Actions 内で呼び出し、RLS が自動的に適用される
- 認証が必要な操作はすべてサーバーサイドで `auth.getUser()` を検証してから実行する

---

## 2. 認証

### POST /auth/login（Supabase Auth が処理）

| 項目 | 内容 |
|------|------|
| 処理 | メール・パスワードでログイン |
| ライブラリ | `supabase.auth.signInWithPassword()` |
| 成功 | JWT（アクセストークン）を発行・Cookie保存 |
| 失敗 | エラーメッセージ返却 |

### POST /auth/logout

| 項目 | 内容 |
|------|------|
| 処理 | ログアウト（セッション破棄） |
| ライブラリ | `supabase.auth.signOut()` |

### POST /auth/invite（管理者のみ）

| 項目 | 内容 |
|------|------|
| 処理 | ユーザーを招待メール送信 |
| ライブラリ | `supabase.auth.admin.inviteUserByEmail()` |
| リクエスト | `{ email, name, company_name, role }` |

---

## 3. 会議 API

### Server Action: getMeetings

```typescript
// 会議一覧取得（アクセス可能なものだけ RLS で自動フィルタ）
async function getMeetings(): Promise<Meeting[]>
```

| 項目 | 内容 |
|------|------|
| 返却 | 会議一覧（開催日降順）|
| RLS | 自社が参加企業の会議のみ返却 |
| 含む情報 | 会議情報 + 参加企業名一覧 + 参加者名一覧 |

---

### Server Action: getMeeting

```typescript
// 会議詳細取得
async function getMeeting(meetingId: string): Promise<Meeting>
```

---

### Server Action: createMeeting

```typescript
// 会議新規作成
async function createMeeting(input: {
  name: string
  held_at: string          // ISO date: "2026-05-06"
  location?: string
  companies: string[]      // 参加企業名の配列
  participants: { name: string; company_name?: string }[]
}): Promise<Meeting>
```

| 処理の流れ |
|-----------|
| 1. auth.getUser() でログイン確認 |
| 2. meetings テーブルに INSERT |
| 3. meeting_companies に企業を一括 INSERT |
| 4. meeting_participants に参加者を一括 INSERT |
| 5. 作成した会議を返却 |

---

### Server Action: updateMeeting

```typescript
async function updateMeeting(meetingId: string, input: {
  name?: string
  held_at?: string
  location?: string
  companies?: string[]
  participants?: { name: string; company_name?: string }[]
}): Promise<Meeting>
```

---

### Server Action: deleteMeeting

```typescript
async function deleteMeeting(meetingId: string): Promise<void>
// CASCADE DELETE で紐づく minutes / todos なども自動削除
```

---

## 4. 議事録 API

### Server Action: getMinutes

```typescript
// 議事録取得（会議IDで取得）
async function getMinutes(meetingId: string): Promise<MinutesDetail>
// MinutesDetail = { minutes, decisions[], qa_items[], todos[] }
```

---

### Server Action: upsertMinutes

```typescript
// 議事録の作成・更新（INSERT OR UPDATE）
async function upsertMinutes(input: {
  meeting_id: string
  body?: string
  decisions?: { content: string; sort_order: number }[]
  qa_items?: { question: string; answer?: string; sort_order: number }[]
}): Promise<Minutes>
```

| 処理の流れ |
|-----------|
| 1. minutes テーブルに UPSERT（meeting_id が UNIQUE なので重複不可） |
| 2. decisions を全件削除 → 再 INSERT（並び順を保証するため） |
| 3. qa_items を全件削除 → 再 INSERT |

---

## 5. ToDo API

### Server Action: getTodos

```typescript
// ToDo一覧取得（全会議横断）
async function getTodos(filter?: {
  status?: string[]
  assignee_name?: string
  due_date_from?: string
  due_date_to?: string
}): Promise<Todo[]>
```

---

### Server Action: createTodo

```typescript
async function createTodo(input: {
  minutes_id: string
  content: string
  assignee_name: string
  due_date?: string
  status?: string    // デフォルト: '未着手'
}): Promise<Todo>
```

---

### Server Action: updateTodo

```typescript
async function updateTodo(todoId: string, input: {
  content?: string
  assignee_name?: string
  due_date?: string
  status?: string
}): Promise<Todo>
```

---

### Server Action: deleteTodo

```typescript
async function deleteTodo(todoId: string): Promise<void>
```

---

## 6. 検索 API

### Server Action: search

```typescript
async function search(keyword: string): Promise<SearchResult[]>

type SearchResult = {
  meeting_id: string
  meeting_name: string
  held_at: string
  match_type: 'meeting' | 'minutes' | 'decision' | 'qa' | 'todo'
  preview: string    // マッチ箇所の前後テキスト（100文字程度）
}
```

| 検索対象 | テーブル.カラム |
|---------|--------------|
| 会議名 | meetings.name |
| 議事録本文 | minutes.body |
| 決定事項 | decisions.content |
| QA（質問） | qa_items.question |
| QA（回答） | qa_items.answer |
| ToDo | todos.content |

**実装方針：** `ILIKE '%keyword%'` での簡易検索から開始し、パフォーマンス要件に応じて `pg_trgm` 拡張に移行する。

---

## 7. ユーザー管理 API（管理者のみ）

### Server Action: getUsers

```typescript
async function getUsers(): Promise<User[]>
```

### Server Action: updateUser

```typescript
async function updateUser(userId: string, input: {
  name?: string
  company_name?: string
  role?: 'admin' | 'member'
  is_active?: boolean
}): Promise<User>
```

---

## 8. 入力履歴 API

### Server Action: getSuggestCompanies

```typescript
// 過去に入力された企業名を返す（サジェスト用）
async function getSuggestCompanies(query: string): Promise<string[]>
// meeting_companies から DISTINCT で取得し、ILIKE で絞り込み
```

### Server Action: getSuggestParticipants

```typescript
// 過去に入力された参加者名を返す（サジェスト用）
async function getSuggestParticipants(query: string): Promise<string[]>
// meeting_participants から DISTINCT で取得し、ILIKE で絞り込み
```

---

## 9. エラーハンドリング方針

| エラー種別 | HTTPステータス相当 | 対応 |
|-----------|-----------------|------|
| 未認証 | 401 | ログイン画面へリダイレクト |
| 権限なし | 403 | エラートースト表示 |
| バリデーションエラー | 400 | フォームにインラインエラー表示 |
| サーバーエラー | 500 | エラートースト表示・ログ記録 |
