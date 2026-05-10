/**
 * S-08: 検索結果画面
 * キーワード検索結果をタグフィルタリング付きで表示
 */

"use client";

import Link from "next/link";
import { mockSearchResults, mockAllTodos } from "@/lib/mockData";
import { formatDateJapanese, getStatusColor } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense } from "react";
import { TodoStatus } from "@/lib/types";
import {
  EventNote as EventNoteIcon,
  Search as SearchIcon,
} from "@mui/icons-material";

function SearchPageContent() {
  const searchParams = useSearchParams();
  const keyword = searchParams.get("q") || "";

  // フィルタ状態
  const [selectedStatuses, setSelectedStatuses] = useState<TodoStatus[]>([]);
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([]);

  // 担当者の一意リストを取得
  const uniqueAssignees = useMemo(() => {
    return Array.from(new Set(mockAllTodos.map((t) => t.assignee_name))).sort();
  }, []);

  // 検索結果をキーワードで絞り込み（実装中はダミー）
  const searchedResults = useMemo(() => {
    if (!keyword) return mockSearchResults;

    return mockSearchResults.filter(
      (result) =>
        result.meeting_name.toLowerCase().includes(keyword.toLowerCase()) ||
        result.preview.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [keyword]);

  // タグフィルタを適用
  const filteredResults = useMemo(() => {
    let result = [...searchedResults];

    // ステータスフィルタ
    if (selectedStatuses.length > 0) {
      // 検索結果内のToDoのステータスでフィルタ
      const todos = mockAllTodos.filter((todo) =>
        selectedStatuses.includes(todo.status as TodoStatus)
      );
      const todoMeetingIds = new Set(todos.map((t) => t.minutes_id));
      result = result.filter((r) => todoMeetingIds.has(r.meeting_id) || r.match_type !== "todo");
    }

    // 担当者フィルタ
    if (selectedAssignees.length > 0) {
      const todos = mockAllTodos.filter((todo) =>
        selectedAssignees.includes(todo.assignee_name)
      );
      const todoMeetingIds = new Set(todos.map((t) => t.minutes_id));
      result = result.filter((r) => todoMeetingIds.has(r.meeting_id) || r.match_type !== "todo");
    }

    return result;
  }, [searchedResults, selectedStatuses, selectedAssignees]);

  // ステータスフィルタのトグル
  const toggleStatusFilter = (status: TodoStatus) => {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  // 担当者フィルタのトグル
  const toggleAssigneeFilter = (assignee: string) => {
    setSelectedAssignees((prev) =>
      prev.includes(assignee)
        ? prev.filter((a) => a !== assignee)
        : [...prev, assignee]
    );
  };

  // フィルタをクリア
  const clearFilters = () => {
    setSelectedStatuses([]);
    setSelectedAssignees([]);
  };

  // マッチタイプを日本語で表示
  const getMatchTypeLabel = (
    matchType: "meeting" | "minutes" | "decision" | "qa" | "todo"
  ): string => {
    const labels: Record<string, string> = {
      meeting: "会議名",
      minutes: "議事録本文",
      decision: "決定事項",
      qa: "QA",
      todo: "ToDo",
    };
    return labels[matchType] || matchType;
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* ページタイトル */}
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-2 inline-block"
        >
          ← 会議一覧に戻る
        </Link>

        <h1 className="text-3xl font-bold text-gray-900">検索結果</h1>
        {keyword && (
          <p className="text-gray-600 mt-1">
            キーワード: <span className="font-semibold">「{keyword}」</span> ({filteredResults.length} 件)
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* フィルタサイドバー */}
        <div className="bg-white rounded-lg shadow p-6 h-fit">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            タグフィルタ
          </h2>

          {/* ステータスフィルタ */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              進行状況
            </h3>
            <div className="space-y-2">
              {["未着手", "着手中", "完了", "保留", "キャンセル"].map(
                (status) => (
                  <label key={status} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedStatuses.includes(status as TodoStatus)}
                      onChange={() => toggleStatusFilter(status as TodoStatus)}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm text-gray-700">{status}</span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* 担当者フィルタ */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              担当者
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {uniqueAssignees.map((assignee) => (
                <label key={assignee} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedAssignees.includes(assignee)}
                    onChange={() => toggleAssigneeFilter(assignee)}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-sm text-gray-700">{assignee}</span>
                </label>
              ))}
            </div>
          </div>

          {/* クリアボタン */}
          {(selectedStatuses.length > 0 || selectedAssignees.length > 0) && (
            <button
              onClick={clearFilters}
              className="w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              フィルタをクリア
            </button>
          )}
        </div>

        {/* 検索結果 */}
        <div className="lg:col-span-3">
          {filteredResults.length > 0 ? (
            <div className="space-y-4">
              {filteredResults.map((result, index) => (
                <Link
                  key={index}
                  href={`/dashboard/meetings/${result.meeting_id}`}
                  className="block bg-white rounded-lg shadow p-4 hover:shadow-md transition hover:ring-2 hover:ring-blue-400"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-blue-600 hover:text-blue-700">
                      {result.meeting_name}
                    </h3>
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded font-medium">
                      {getMatchTypeLabel(result.match_type)}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mb-2 flex items-center gap-1">
                    <EventNoteIcon sx={{ fontSize: 16 }} /> {formatDateJapanese(result.held_at)}
                  </p>

                  <p className="text-gray-700 text-sm leading-relaxed">
                    {result.preview}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <div className="flex justify-center mb-4">
                <SearchIcon sx={{ fontSize: 64, color: "#D1D5DB" }} />
              </div>
              {keyword ? (
                <>
                  <p className="text-gray-600 mb-2">
                    「{keyword}」に関連する結果が見つかりませんでした
                  </p>
                  <p className="text-sm text-gray-500">
                    別のキーワードで検索してみてください
                  </p>
                </>
              ) : (
                <p className="text-gray-600">
                  キーワードを入力して検索してください
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">検索中...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}
