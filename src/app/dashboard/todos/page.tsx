/**
 * S-07: ToDo一覧画面
 * すべての会議にまたがるToDoを一覧・フィルタ表示
 * タグフィルタリング機能付き
 */

"use client";

import Link from "next/link";
import { mockAllTodos, mockMeetings } from "@/lib/mockData";
import {
  formatDateJapanese,
  isDueDatePassed,
} from "@/lib/utils";
import { useMemo, useState } from "react";
import {
  EventNote as EventNoteIcon,
  Description as DescriptionIcon,
  Warning as WarningIcon,
} from "@mui/icons-material";
import { useTodoFilters } from "@/hooks/useTodoFilters";
import { FilterSidebar } from "@/components/todo/FilterSidebar";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function TodosPage() {
  const {
    selectedStatuses,
    selectedAssignees,
    toggleStatus,
    toggleAssignee,
    clearFilters,
  } = useTodoFilters();

  const [sortBy, setSortBy] = useState<"due_date" | "status" | "created_at">(
    "due_date"
  );

  // 一意の担当者リストを取得
  const uniqueAssignees = useMemo(() => {
    return Array.from(new Set(mockAllTodos.map((t) => t.assignee_name))).sort();
  }, []);

  // フィルタと検索を適用
  const filteredTodos = useMemo(() => {
    let result = [...mockAllTodos];

    // ステータスフィルタ
    if (selectedStatuses.length > 0) {
      result = result.filter((todo) =>
        selectedStatuses.includes(todo.status as any)
      );
    }

    // 担当者フィルタ
    if (selectedAssignees.length > 0) {
      result = result.filter((todo) =>
        selectedAssignees.includes(todo.assignee_name)
      );
    }

    // ソート
    result.sort((a, b) => {
      switch (sortBy) {
        case "due_date":
          if (!a.due_date && !b.due_date) return 0;
          if (!a.due_date) return 1;
          if (!b.due_date) return -1;
          return (
            new Date(a.due_date).getTime() - new Date(b.due_date).getTime()
          );

        case "status":
          return a.status.localeCompare(b.status);

        case "created_at":
          return (
            new Date(b.created_at).getTime() -
            new Date(a.created_at).getTime()
          );

        default:
          return 0;
      }
    });

    return result;
  }, [selectedStatuses, selectedAssignees, sortBy]);

  return (
    <div className="max-w-6xl mx-auto">
      {/* ページタイトル */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">ToDo一覧</h1>
        <p className="text-gray-600 mt-1">全会議にまたがるToDoを管理</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* フィルタサイドバー */}
        <FilterSidebar
          selectedStatuses={selectedStatuses}
          selectedAssignees={selectedAssignees}
          onToggleStatus={toggleStatus}
          onToggleAssignee={toggleAssignee}
          onClear={clearFilters}
          uniqueAssignees={uniqueAssignees}
        />

        {/* ToDoリスト */}
        <div className="lg:col-span-3">
          {/* ソートオプション */}
          <div className="mb-4 flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              ソート:
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "due_date" | "status" | "created_at")
                }
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
              >
                <option value="due_date">期限順</option>
                <option value="status">ステータス順</option>
                <option value="created_at">登録日順</option>
              </select>
            </label>
            <span className="text-sm text-gray-600">
              {filteredTodos.length} 件
            </span>
          </div>

          {/* ToDoカード一覧 */}
          {filteredTodos.length > 0 ? (
            <div className="space-y-3">
              {filteredTodos.map((todo) => {
                const isPassed =
                  todo.due_date && isDueDatePassed(todo.due_date);

                return (
                  <div
                    key={todo.id}
                    className={`rounded-lg shadow p-4 hover:shadow-md transition ${
                      isPassed ? "bg-red-50 ring-2 ring-red-300" : "bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 mb-2">
                          {todo.content}
                        </p>

                        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            {todo.assignee_name}
                          </span>
                          {todo.due_date && (
                            <span
                              className={`flex items-center gap-1 px-2 py-1 rounded-full ${
                                isPassed
                                  ? "bg-red-100 text-red-700 font-medium"
                                  : "text-gray-600"
                              }`}
                            >
                              <EventNoteIcon sx={{ fontSize: 16 }} /> {formatDateJapanese(todo.due_date)}
                              {isPassed && <WarningIcon sx={{ fontSize: 16, marginLeft: "4px" }} />}
                            </span>
                          )}
                        </div>
                      </div>

                      <StatusBadge status={todo.status} />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-600">
                条件に合致するToDoがありません
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
