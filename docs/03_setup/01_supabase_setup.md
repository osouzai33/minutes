# Supabase セットアップガイド

**プロジェクト名：** 議事録管理アプリ  
**作成日：** 2026-05-06

---

## 1. Supabase プロジェクト作成

### 1.1 Supabase アカウント登録

1. [Supabase 公式サイト](https://supabase.com) にアクセス
2. 「Sign Up」をクリック
3. GitHub または Google アカウントで登録

### 1.2 プロジェクト作成

1. ダッシュボードから「New Project」をクリック
2. 以下の情報を入力：
   - **Project Name**: `minutes-app` または任意の名前
   - **Database Password**: 強力なパスワードを設定（メモを残しておくこと）
   - **Region**: `Tokyo` (asia-northeast-1) を推奨
3. 「Create new project」をクリック

> ⏳ プロジェクト立ち上げには 2～5 分かかります

---

## 2. 認証情報の取得

### 2.1 Project URL と Anon Key

1. Supabase ダッシュボードにログイン
2. 作成したプロジェクトを開く
3. **Settings** → **API** を選択
4. 以下を確認・コピー：
   - **Project URL** (例: `https://xxxxxxxxxxxx.supabase.co`)
   - **Anon Key** (public, anonKey)

### 2.2 環境変数をセット

`.env.local` ファイルを **プロジェクトルート** に作成：

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...（長い文字列）
```

> **重要**: ファイル名は `.env.local` です（`.env` ではなく）

---

## 3. PostgreSQL データベース初期化

### 3.1 SQL スクリプト実行

1. Supabase ダッシュボード → **SQL Editor** を開く
2. 以下のスクリプトをコピー・ペーストして実行：

```sql
-- ========================================
-- ユーザーテーブル
-- ========================================
CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  name text NOT NULL,
  company_name text NOT NULL,
  role text NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ========================================
-- 会議テーブル
-- ========================================
CREATE TABLE meetings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  held_at date NOT NULL,
  location text,
  created_by uuid NOT NULL REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_meetings_held_at ON meetings(held_at);

-- ========================================
-- 参加企業テーブル
-- ========================================
CREATE TABLE meeting_companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_id uuid NOT NULL REFERENCES meetings(id) ON DELETE CASCADE,
  company_name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(meeting_id, company_name)
);

CREATE INDEX idx_meeting_companies_company_name ON meeting_companies(company_name);

-- ========================================
-- 参加者テーブル
-- ========================================
CREATE TABLE meeting_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_id uuid NOT NULL REFERENCES meetings(id) ON DELETE CASCADE,
  participant_name text NOT NULL,
  company_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_meeting_participants_meeting_id ON meeting_participants(meeting_id);

-- ========================================
-- 議事録テーブル
-- ========================================
CREATE TABLE minutes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_id uuid NOT NULL UNIQUE REFERENCES meetings(id) ON DELETE CASCADE,
  body text,
  created_by uuid NOT NULL REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ========================================
-- 決定事項テーブル
-- ========================================
CREATE TABLE decisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  minutes_id uuid NOT NULL REFERENCES minutes(id) ON DELETE CASCADE,
  content text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ========================================
-- QA テーブル
-- ========================================
CREATE TABLE qa_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  minutes_id uuid NOT NULL REFERENCES minutes(id) ON DELETE CASCADE,
  question text NOT NULL,
  answer text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ========================================
-- ToDo テーブル
-- ========================================
CREATE TABLE todos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  minutes_id uuid NOT NULL REFERENCES minutes(id) ON DELETE CASCADE,
  content text NOT NULL,
  assignee_name text NOT NULL,
  due_date date,
  status text NOT NULL DEFAULT '未着手' CHECK (status IN ('未着手', '着手中', '完了', '保留', 'キャンセル')),
  created_by uuid NOT NULL REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_todos_minutes_id ON todos(minutes_id);
CREATE INDEX idx_todos_status ON todos(status);
CREATE INDEX idx_todos_due_date ON todos(due_date);

-- ========================================
-- Row Level Security (RLS) ポリシー
-- ========================================

-- 1. users テーブル
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_select" ON users FOR SELECT
  USING (auth.uid() = id OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin');

CREATE POLICY "users_update" ON users FOR UPDATE
  USING (auth.uid() = id OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin')
  WITH CHECK (auth.uid() = id OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin');

-- 2. meetings テーブル
ALTER TABLE meetings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "meetings_select" ON meetings FOR SELECT
  USING (
    (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
    OR
    EXISTS (
      SELECT 1 FROM meeting_companies mc
      JOIN users u ON u.id = auth.uid()
      WHERE mc.meeting_id = meetings.id
        AND mc.company_name = u.company_name
    )
  );

CREATE POLICY "meetings_insert_update_delete" ON meetings FOR ALL
  USING (created_by = auth.uid() OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin')
  WITH CHECK (created_by = auth.uid() OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin');

-- 3. meeting_companies テーブル
ALTER TABLE meeting_companies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "meeting_companies_select" ON meeting_companies FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM meetings m
      WHERE m.id = meeting_companies.meeting_id
        AND (
          (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
          OR EXISTS (
            SELECT 1 FROM meeting_companies mc2
            JOIN users u ON u.id = auth.uid()
            WHERE mc2.meeting_id = m.id
              AND mc2.company_name = u.company_name
          )
        )
    )
  );

-- 4. meeting_participants テーブル
ALTER TABLE meeting_participants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "meeting_participants_select" ON meeting_participants FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM meetings m
      WHERE m.id = meeting_participants.meeting_id
        AND (
          (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
          OR EXISTS (
            SELECT 1 FROM meeting_companies mc
            JOIN users u ON u.id = auth.uid()
            WHERE mc.meeting_id = m.id
              AND mc.company_name = u.company_name
          )
        )
    )
  );

-- 5. minutes テーブル
ALTER TABLE minutes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "minutes_select" ON minutes FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM meetings m
      WHERE m.id = minutes.meeting_id
        AND (
          (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
          OR EXISTS (
            SELECT 1 FROM meeting_companies mc
            JOIN users u ON u.id = auth.uid()
            WHERE mc.meeting_id = m.id
              AND mc.company_name = u.company_name
          )
        )
    )
  );

CREATE POLICY "minutes_insert_update_delete" ON minutes FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM meetings m
      WHERE m.id = minutes.meeting_id
        AND (created_by = auth.uid() OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM meetings m
      WHERE m.id = minutes.meeting_id
        AND (created_by = auth.uid() OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin')
    )
  );

-- 6. decisions, qa_items, todos テーブル（親の minutes へのアクセス権で判定）
ALTER TABLE decisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE qa_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "decisions_select" ON decisions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM minutes m
      WHERE m.id = decisions.minutes_id
        AND (
          (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
          OR EXISTS (
            SELECT 1 FROM meeting_companies mc
            JOIN users u ON u.id = auth.uid()
            WHERE mc.meeting_id = m.meeting_id
              AND mc.company_name = u.company_name
          )
        )
    )
  );

CREATE POLICY "decisions_insert_update_delete" ON decisions FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM minutes m
      WHERE m.id = decisions.minutes_id
        AND (m.created_by = auth.uid() OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM minutes m
      WHERE m.id = decisions.minutes_id
        AND (m.created_by = auth.uid() OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin')
    )
  );

CREATE POLICY "qa_items_select" ON qa_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM minutes m
      WHERE m.id = qa_items.minutes_id
        AND (
          (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
          OR EXISTS (
            SELECT 1 FROM meeting_companies mc
            JOIN users u ON u.id = auth.uid()
            WHERE mc.meeting_id = m.meeting_id
              AND mc.company_name = u.company_name
          )
        )
    )
  );

CREATE POLICY "qa_items_insert_update_delete" ON qa_items FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM minutes m
      WHERE m.id = qa_items.minutes_id
        AND (m.created_by = auth.uid() OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM minutes m
      WHERE m.id = qa_items.minutes_id
        AND (m.created_by = auth.uid() OR (SELECT role FROM users WHERE id = auth.uid()) = 'admin')
    )
  );

CREATE POLICY "todos_select" ON todos FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM minutes m
      WHERE m.id = todos.minutes_id
        AND (
          (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
          OR EXISTS (
            SELECT 1 FROM meeting_companies mc
            JOIN users u ON u.id = auth.uid()
            WHERE mc.meeting_id = m.meeting_id
              AND mc.company_name = u.company_name
          )
        )
    )
  );

CREATE POLICY "todos_insert_update_delete" ON todos FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM minutes m
      WHERE m.id = todos.minutes_id
        AND (
          (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
          OR EXISTS (
            SELECT 1 FROM meeting_companies mc
            JOIN users u ON u.id = auth.uid()
            WHERE mc.meeting_id = m.meeting_id
              AND mc.company_name = u.company_name
          )
        )
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM minutes m
      WHERE m.id = todos.minutes_id
        AND (
          (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
          OR EXISTS (
            SELECT 1 FROM meeting_companies mc
            JOIN users u ON u.id = auth.uid()
            WHERE mc.meeting_id = m.meeting_id
              AND mc.company_name = u.company_name
          )
        )
    )
  );
```

### 3.2 Supabase Auth の設定

1. Supabase ダッシュボード → **Authentication** → **Providers** を開く
2. **Email** が有効になっていることを確認（デフォルトで有効）
3. 必要に応じて **Confirm email** の設定を確認

---

## 4. 最初の管理者ユーザー作成

Supabase ダッシュボード → **SQL Editor** で以下を実行：

```sql
-- Supabase Auth に管理者ユーザーを作成
-- （Supabase UI から手動作成も可能）

-- まず users テーブルに記録を作成
INSERT INTO users (id, email, name, company_name, role, is_active)
VALUES (
  gen_random_uuid(),
  'admin@example.com',
  'システム管理者',
  'Admin Company',
  'admin',
  true
);
```

> **注意**: 実際の admin@example.com ユーザーを作成する場合は、
> Supabase ダッシュボードの **Authentication** → **Users** から
> 「Invite user」を使って、招待メールを送信してください。

---

## 5. 動作確認

### 5.1 Supabase Client の接続確認

アプリケーションを起動して、以下を確認：

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開き、ログイン画面が表示されることを確認。

### 5.2 コンソールログで接続確認

デベロッパーツール（F12）のコンソールで、Supabase 接続エラーがないことを確認。

---

## 6. トラブルシューティング

| エラー | 原因 | 対策 |
|--------|------|------|
| `Invalid API key` | `.env.local` の Anon Key が違う | 値を再確認・コピー |
| `CORS エラー` | Supabase のホスト設定が必要 | Supabase → **Auth** → **URL Configuration** で localhost:3000 を追加 |
| `RLS permission denied` | ユーザーが作成されていない | Supabase UI から招待メール送信後、リンク設定 |

---

## 7. 本番環境での準備

（将来的に Vercel デプロイの際）

1. Vercel プロジェクト → **Environment Variables** に以下を登録：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

2. Supabase ダッシュボード → **Settings** → **API** → **URL Configuration** に以下を追加：
   - 本番ドメイン（例：`https://yourapp.vercel.app`）
