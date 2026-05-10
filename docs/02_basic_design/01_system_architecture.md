# システム構成図

**プロジェクト名：** 議事録管理アプリ  
**作成日：** 2026-05-06

---

## 1. システム全体構成

```
┌──────────────────────────────────────────────────────────┐
│                        クライアント                        │
│           ブラウザ（Chrome / Safari / Edge）               │
└─────────────────────┬────────────────────────────────────┘
                      │ HTTPS
┌─────────────────────▼────────────────────────────────────┐
│                      Vercel                               │
│                                                          │
│  ┌─────────────────────────────────────────────────┐    │
│  │              Next.js (App Router)                │    │
│  │                                                  │    │
│  │  ┌──────────────┐    ┌────────────────────────┐ │    │
│  │  │  React UI    │    │   API Routes           │ │    │
│  │  │  (画面表示)  │    │   (Server Actions)     │ │    │
│  │  └──────────────┘    └───────────┬────────────┘ │    │
│  └──────────────────────────────────┼───────────────┘    │
└─────────────────────────────────────┼────────────────────┘
                                      │ HTTPS (Supabase JS SDK)
┌─────────────────────────────────────▼────────────────────┐
│                      Supabase                             │
│                                                          │
│  ┌─────────────────┐  ┌────────────────────────────────┐ │
│  │  Supabase Auth  │  │     PostgreSQL (Database)      │ │
│  │  ・JWT発行      │  │     ・Row Level Security (RLS) │ │
│  │  ・招待メール   │  │     ・全データ管理              │ │
│  └─────────────────┘  └────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

---

## 2. 技術スタック詳細

| レイヤー | 技術 | 役割 |
|---------|------|------|
| フロントエンド | Next.js 15 (App Router) + TypeScript | UIレンダリング・ルーティング |
| スタイリング | Tailwind CSS 4 | レイアウト・デザイン |
| 認証 | Supabase Auth | ログイン・招待・セッション管理 |
| データベース | Supabase (PostgreSQL) | 全データ永続化 |
| アクセス制御 | Row Level Security (RLS) | 企業間データ分離 |
| ホスティング | Vercel | デプロイ・CDN・Edge Functions |
| 開発言語 | TypeScript 5 | 型安全性確保 |
| テスト | Vitest + Testing Library | 単体・結合テスト |

---

## 3. 認証・アクセス制御フロー

```
[ユーザーがアクセス]
       ↓
[Supabase Auth でJWT検証]
       ↓
  ログイン済み？
   ↓ No      ↓ Yes
ログイン画面  [JWTにuser_id・company_nameを含む]
              ↓
         [DBへのクエリ実行]
              ↓
         [RLSポリシーが自動評価]
              ↓
    自社が参加する会議のデータのみ返却
```

### RLS ポリシーの考え方

```sql
-- meetings テーブルのRLSポリシー（概念）
-- 「自分の所属企業が参加企業として登録されている会議のみ閲覧可」

CREATE POLICY "企業ベースのアクセス制御" ON meetings
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM meeting_companies
      WHERE meeting_companies.meeting_id = meetings.id
        AND meeting_companies.company_name = auth.jwt()->>'company_name'
    )
  );
```

---

## 4. データフロー

### 議事録作成フロー
```
ブラウザ
  → Server Action（Next.js）
    → Supabase Client（JWT付き）
      → PostgreSQL（RLS検証 → INSERT）
        → レスポンス返却
```

### 検索フロー
```
ブラウザ（キーワード入力）
  → Server Action（Next.js）
    → Supabase Client（full-text search）
      → PostgreSQL（RLS付きで横断検索）
        → 検索結果返却
```

---

## 5. 環境構成

| 環境 | 用途 | 構成 |
|------|------|------|
| ローカル開発 | 開発・デバッグ | Next.js dev server + Supabase ローカル or クラウドProject |
| 本番 | 実運用 | Vercel（Next.js）+ Supabase クラウド |
