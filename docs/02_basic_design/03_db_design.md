# DB設計書

**プロジェクト名：** 議事録管理アプリ  
**作成日：** 2026-05-06  
**DB：** Supabase (PostgreSQL)

---

## 1. テーブル一覧

| テーブル名 | 論理名 | 説明 |
|-----------|--------|------|
| users | ユーザー | アプリ利用者。Supabase Auth の auth.users と連携 |
| meetings | 会議 | 会議の基本情報 |
| meeting_companies | 参加企業 | 会議に参加した企業（RLS判定に使用） |
| meeting_participants | 参加者 | 会議に参加した人物 |
| minutes | 議事録 | 議事録本文 |
| decisions | 決定事項 | 議事録に紐づく決定事項 |
| qa_items | QA | 議事録に紐づく質問と回答 |
| todos | ToDo | タスク管理 |

---

## 2. テーブル定義

### users（ユーザー）

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | uuid | NOT NULL | gen_random_uuid() | PK。Supabase Auth の user_id と一致させる |
| email | text | NOT NULL | - | メールアドレス（ユニーク） |
| name | text | NOT NULL | - | 表示名 |
| company_name | text | NOT NULL | - | 所属企業名。RLSポリシーの判定キー |
| role | text | NOT NULL | 'member' | 'admin' または 'member' |
| is_active | boolean | NOT NULL | true | false の場合ログイン不可 |
| created_at | timestamptz | NOT NULL | now() | 作成日時 |
| updated_at | timestamptz | NOT NULL | now() | 更新日時 |

**制約：**
- PK: id
- UNIQUE: email
- CHECK: role IN ('admin', 'member')

---

### meetings（会議）

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | uuid | NOT NULL | gen_random_uuid() | PK |
| name | text | NOT NULL | - | 会議名 |
| held_at | date | NOT NULL | - | 開催日 |
| location | text | NULL | - | 場所（オンライン・会議室名など） |
| created_by | uuid | NOT NULL | - | 作成者ユーザーID（FK: users.id） |
| created_at | timestamptz | NOT NULL | now() | 作成日時 |
| updated_at | timestamptz | NOT NULL | now() | 更新日時 |

**制約：**
- PK: id
- FK: created_by → users.id

---

### meeting_companies（参加企業）

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | uuid | NOT NULL | gen_random_uuid() | PK |
| meeting_id | uuid | NOT NULL | - | FK: meetings.id |
| company_name | text | NOT NULL | - | 企業名（自由入力） |
| created_at | timestamptz | NOT NULL | now() | 作成日時 |

**制約：**
- PK: id
- FK: meeting_id → meetings.id（CASCADE DELETE）
- UNIQUE: (meeting_id, company_name)

**備考：** RLSポリシーはこのテーブルの company_name と users.company_name を照合して判定する

---

### meeting_participants（参加者）

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | uuid | NOT NULL | gen_random_uuid() | PK |
| meeting_id | uuid | NOT NULL | - | FK: meetings.id |
| participant_name | text | NOT NULL | - | 参加者名（自由入力） |
| company_name | text | NULL | - | 所属企業名（任意） |
| created_at | timestamptz | NOT NULL | now() | 作成日時 |

**制約：**
- PK: id
- FK: meeting_id → meetings.id（CASCADE DELETE）

**備考：** ToDoの担当者選択候補として使用する

---

### minutes（議事録）

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | uuid | NOT NULL | gen_random_uuid() | PK |
| meeting_id | uuid | NOT NULL | - | FK: meetings.id（1:1） |
| body | text | NULL | - | 議事録本文 |
| created_by | uuid | NOT NULL | - | 作成者ユーザーID（FK: users.id） |
| created_at | timestamptz | NOT NULL | now() | 作成日時 |
| updated_at | timestamptz | NOT NULL | now() | 更新日時 |

**制約：**
- PK: id
- FK: meeting_id → meetings.id（CASCADE DELETE）
- FK: created_by → users.id
- UNIQUE: meeting_id（1会議に1議事録）

---

### decisions（決定事項）

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | uuid | NOT NULL | gen_random_uuid() | PK |
| minutes_id | uuid | NOT NULL | - | FK: minutes.id |
| content | text | NOT NULL | - | 決定事項の内容 |
| sort_order | integer | NOT NULL | 0 | 表示順 |
| created_at | timestamptz | NOT NULL | now() | 作成日時 |

**制約：**
- PK: id
- FK: minutes_id → minutes.id（CASCADE DELETE）

---

### qa_items（QA）

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | uuid | NOT NULL | gen_random_uuid() | PK |
| minutes_id | uuid | NOT NULL | - | FK: minutes.id |
| question | text | NOT NULL | - | 質問内容 |
| answer | text | NULL | - | 回答内容 |
| sort_order | integer | NOT NULL | 0 | 表示順 |
| created_at | timestamptz | NOT NULL | now() | 作成日時 |

**制約：**
- PK: id
- FK: minutes_id → minutes.id（CASCADE DELETE）

---

### todos（ToDo）

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | uuid | NOT NULL | gen_random_uuid() | PK |
| minutes_id | uuid | NOT NULL | - | FK: minutes.id |
| content | text | NOT NULL | - | タスク内容 |
| assignee_name | text | NOT NULL | - | 担当者名（自由入力または参加者から選択） |
| due_date | date | NULL | - | 期限 |
| status | text | NOT NULL | '未着手' | ステータス（下記参照） |
| created_by | uuid | NOT NULL | - | 作成者ユーザーID（FK: users.id） |
| created_at | timestamptz | NOT NULL | now() | 作成日時 |
| updated_at | timestamptz | NOT NULL | now() | 更新日時 |

**制約：**
- PK: id
- FK: minutes_id → minutes.id（CASCADE DELETE）
- FK: created_by → users.id
- CHECK: status IN ('未着手', '着手中', '完了', '保留', 'キャンセル')

---

## 3. インデックス設計

| テーブル | カラム | 種別 | 目的 |
|---------|--------|------|------|
| meetings | held_at | INDEX | 開催日での並び替え・絞り込み |
| meeting_companies | (meeting_id, company_name) | UNIQUE INDEX | 重複防止・RLS高速化 |
| meeting_companies | company_name | INDEX | 企業名でのRLS判定高速化 |
| meeting_participants | meeting_id | INDEX | 会議ごとの参加者取得 |
| minutes | meeting_id | UNIQUE INDEX | 1会議1議事録の保証 |
| todos | minutes_id | INDEX | 議事録ごとのToDo取得 |
| todos | status | INDEX | ステータスでの絞り込み |
| todos | due_date | INDEX | 期限での並び替え |

---

## 4. 全文検索設計

キーワード検索（F-05）のため、以下に全文検索インデックスを設定する。

```sql
-- meetings テーブルに検索用カラムを追加（または別途search_vectorを管理）
ALTER TABLE meetings ADD COLUMN search_vector tsvector;
ALTER TABLE minutes  ADD COLUMN search_vector tsvector;
ALTER TABLE todos    ADD COLUMN search_vector tsvector;

-- Triggerで自動更新（日本語対応のため pgroonga 拡張または LIKE検索を利用）
```

**方針：** Supabase の `ilike` + `or` による簡易検索から始め、必要に応じて `pg_trgm` 拡張や `pgroonga` に移行する。

---

## 5. RLSポリシー設計

### 基本方針
- ユーザーの `company_name` が、会議の `meeting_companies.company_name` に含まれる場合のみアクセス許可
- 管理者（role = 'admin'）は全データにアクセス可能

### meetings テーブル

```sql
-- SELECT
CREATE POLICY "meeting_select" ON meetings FOR SELECT
  USING (
    auth.uid() IN (SELECT id FROM users WHERE role = 'admin')
    OR
    EXISTS (
      SELECT 1 FROM meeting_companies mc
      JOIN users u ON u.id = auth.uid()
      WHERE mc.meeting_id = meetings.id
        AND mc.company_name = u.company_name
    )
  );

-- INSERT / UPDATE / DELETE（自分が作成した会議のみ編集・削除可）
CREATE POLICY "meeting_modify" ON meetings FOR ALL
  USING (created_by = auth.uid())
  WITH CHECK (created_by = auth.uid());
```

### minutes / decisions / qa_items / todos テーブル

```sql
-- 親となる meeting へのアクセス権がある場合のみ許可（JOIN経由で判定）
CREATE POLICY "minutes_select" ON minutes FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM meetings m
      WHERE m.id = minutes.meeting_id
        -- meeting側のRLSが適用されるため、自動的に企業フィルタが効く
    )
  );
```
