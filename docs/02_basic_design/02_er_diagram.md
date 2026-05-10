# ER図（エンティティ関連図）

**プロジェクト名：** 議事録管理アプリ  
**作成日：** 2026-05-06

---

## 1. ER図

```
┌─────────────────┐         ┌──────────────────────┐
│     users        │         │       meetings        │
│─────────────────│         │──────────────────────│
│ id (PK)         │         │ id (PK)              │
│ email           │         │ name                 │
│ name            │    1    │ held_at              │
│ company_name    │◄────────│ location             │
│ role            │  作成者  │ created_by (FK)      │
│ is_active       │         │ created_at           │
│ created_at      │         │ updated_at           │
└─────────────────┘         └──────────┬───────────┘
                                        │ 1
                           ┌────────────┼────────────┐
                           │            │            │
                           │ N          │ N          │
              ┌────────────▼──┐  ┌──────▼──────────┐ │
              │meeting_companies│  │meeting_participants│
              │───────────────│  │─────────────────│ │
              │ id (PK)       │  │ id (PK)         │ │
              │ meeting_id(FK)│  │ meeting_id (FK) │ │
              │ company_name  │  │ participant_name │ │
              │ created_at    │  │ company_name    │ │
              └───────────────┘  │ created_at      │ │
                                 └─────────────────┘ │
                                                      │ 1
                                             ┌────────▼──────────┐
                                             │      minutes       │
                                             │──────────────────│
                                             │ id (PK)          │
                                             │ meeting_id (FK)  │
                                             │ body             │
                                             │ created_by (FK)  │
                                             │ created_at       │
                                             │ updated_at       │
                                             └────────┬──────────┘
                                                      │ 1
                               ┌──────────────────────┼─────────────────────┐
                               │ N                    │ N                   │ N
                    ┌──────────▼──────┐  ┌────────────▼──────┐  ┌──────────▼──────┐
                    │    decisions    │  │    qa_items        │  │     todos       │
                    │────────────────│  │──────────────────│  │────────────────│
                    │ id (PK)        │  │ id (PK)          │  │ id (PK)        │
                    │ minutes_id(FK) │  │ minutes_id (FK)  │  │ minutes_id(FK) │
                    │ content        │  │ question         │  │ content        │
                    │ sort_order     │  │ answer           │  │ assignee_name  │
                    │ created_at     │  │ sort_order       │  │ due_date       │
                    └────────────────┘  │ created_at       │  │ status         │
                                        └──────────────────┘  │ created_by(FK) │
                                                               │ created_at     │
                                                               │ updated_at     │
                                                               └────────────────┘
```

---

## 2. リレーション定義

| リレーション | 種別 | 説明 |
|------------|------|------|
| users → meetings | 1:N | 1ユーザーが複数の会議を作成できる |
| meetings → meeting_companies | 1:N | 1会議に複数の参加企業を登録 |
| meetings → meeting_participants | 1:N | 1会議に複数の参加者を登録 |
| meetings → minutes | 1:1 | 1会議に対して1つの議事録 |
| minutes → decisions | 1:N | 1議事録に複数の決定事項 |
| minutes → qa_items | 1:N | 1議事録に複数のQA |
| minutes → todos | 1:N | 1議事録に複数のToDo |
| users → todos | 1:N | 1ユーザーが複数のToDoを作成 |

---

## 3. エンティティ説明

| エンティティ | 説明 |
|------------|------|
| **users** | アプリのユーザー。Supabase Auth と連携。company_name でRLSの企業判定を行う |
| **meetings** | 会議の基本情報。held_at（開催日）・location（場所）を持つ |
| **meeting_companies** | 会議に参加した企業名の一覧。自由入力テキスト。RLSの判定キー |
| **meeting_participants** | 会議の参加者名一覧。自由入力テキスト。ToDoの担当者候補に使用 |
| **minutes** | 議事録本文。meeting_idで会議と1:1紐付け |
| **decisions** | 決定事項の箇条書きリスト。sort_orderで並び順管理 |
| **qa_items** | 質問と回答のペア。sort_orderで並び順管理 |
| **todos** | タスク管理。assignee_name（担当者）・due_date・statusを持つ |
