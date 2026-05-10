/**
 * S-05: 議事録詳細画面
 * 会議情報と紐付く議事録を表示（本文・決定事項・QA・ToDo）
 */

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { mockMeetings, mockMinutes } from "@/lib/mockData";
import { formatDateJapanese, getStatusColor } from "@/lib/utils";
import { useState, use } from "react";
import {
  EventNote as EventNoteIcon,
  LocationOn as LocationIcon,
  Edit as EditIcon,
  EditNote as EditNoteIcon,
  CheckCircle as CheckCircleIcon,
  Help as HelpIcon,
  CheckBox as CheckBoxIcon,
  Person as PersonIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function MinutesDetailPage({ params }: PageProps) {
  const { id: meetingId } = use(params);
  const router = useRouter();

  // ダミーデータから会議と議事録を取得
  const meeting = mockMeetings.find((m) => m.id === meetingId);
  const minutes = mockMinutes.find((m) => m.meeting_id === meetingId);

  const [editingTodo, setEditingTodo] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!meeting || !minutes) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">会議が見つかりません</p>
      </div>
    );
  }

  // 議事録を削除
  const handleDeleteMinutes = () => {
    console.log(`議事録を削除: ${minutes.id}`);
    alert("議事録を削除しました");
    router.push("/dashboard");
  };

  // ToDoのステータスを変更（ダミー処理）
  const handleStatusChange = (todoId: string, newStatus: string) => {
    console.log(`TODO ${todoId} status changed to ${newStatus}`);
    setEditingTodo(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* ページヘッダー */}
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-2 inline-block"
        >
          ← 会議一覧に戻る
        </Link>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {meeting.name}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <EventNoteIcon sx={{ fontSize: 16 }} /> {formatDateJapanese(meeting.held_at)}
              </span>
              {meeting.location && (
                <span className="flex items-center gap-1">
                  <LocationIcon sx={{ fontSize: 16 }} /> {meeting.location}
                </span>
              )}
            </div>
          </div>

          {/* アクションボタン */}
          <div className="flex gap-2">
            <Link
              href={`/dashboard/meetings/${meetingId}/edit`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              <EditIcon sx={{ fontSize: 20 }} /> 議事録編集
            </Link>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
            >
              <DeleteIcon sx={{ fontSize: 20 }} /> 削除
            </button>
          </div>

          {/* 削除確認ダイアログ */}
          {showDeleteConfirm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  議事録を削除しますか？
                </h3>
                <p className="text-gray-600 mb-6">
                  この操作は取り消すことができません。本当に削除してもよろしいですか？
                </p>
                <div className="flex gap-3 justify-end">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition font-medium"
                  >
                    キャンセル
                  </button>
                  <button
                    onClick={handleDeleteMinutes}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
                  >
                    削除
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 参加者情報 */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">参加者情報</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">参加企業</p>
            <div className="flex flex-wrap gap-2">
              {meeting.companies.map((company) => (
                <span
                  key={company}
                  className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded font-medium"
                >
                  {company}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">参加者</p>
            <p className="text-gray-900 font-medium">
              {meeting.participants.map((p) => p.participant_name).join("、")}
            </p>
          </div>
        </div>
      </div>

      {/* 議事録本文 */}
      {minutes.body && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <EditNoteIcon sx={{ fontSize: 24 }} /> 議事録本文
          </h2>
          <div className="prose prose-sm max-w-none whitespace-pre-wrap text-gray-700">
            {minutes.body}
          </div>
        </div>
      )}

      {/* 決定事項 */}
      {minutes.decisions.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircleIcon sx={{ fontSize: 24, color: "#10B981" }} /> 決定事項
          </h2>
          <ul className="space-y-2">
            {minutes.decisions.map((decision, index) => (
              <li key={decision.id} className="flex gap-3">
                <span className="text-blue-600 font-bold">{index + 1}.</span>
                <span className="text-gray-700">{decision.content}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* QA */}
      {minutes.qa_items.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <HelpIcon sx={{ fontSize: 24, color: "#3B82F6" }} /> QA
          </h2>
          <div className="space-y-4">
            {minutes.qa_items.map((qa) => (
              <div key={qa.id} className="p-4 bg-blue-50 rounded-lg ring-2 ring-blue-400">
                <p className="text-sm font-semibold text-gray-900">
                  Q: {qa.question}
                </p>
                {qa.answer && (
                  <p className="text-sm text-gray-700 mt-1">
                    A: {qa.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ToDo */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <CheckBoxIcon sx={{ fontSize: 24, color: "#10B981" }} /> ToDo ({minutes.todos.length})
          </h2>
          <Link
            href={`/dashboard/meetings/${meetingId}/edit`}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            + ToDo追加
          </Link>
        </div>

        {minutes.todos.length > 0 ? (
          <div className="space-y-3">
            {minutes.todos.map((todo) => {
              const statusColor = getStatusColor(todo.status);
              const bgColor = {
                gray: "bg-gray-100",
                blue: "bg-blue-100",
                green: "bg-green-100",
                yellow: "bg-yellow-100",
                red: "bg-red-100",
              }[statusColor];

              const textColor = {
                gray: "text-gray-800",
                blue: "text-blue-800",
                green: "text-green-800",
                yellow: "text-yellow-800",
                red: "text-red-800",
              }[statusColor];

              return (
                <div
                  key={todo.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{todo.content}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <PersonIcon sx={{ fontSize: 16 }} /> {todo.assignee_name}
                      </span>
                      {todo.due_date && (
                        <span className="flex items-center gap-1">
                          <EventNoteIcon sx={{ fontSize: 16 }} /> {formatDateJapanese(todo.due_date)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* ステータス変更ボタン */}
                  <div className="relative">
                    <button
                      onClick={() =>
                        setEditingTodo(
                          editingTodo === todo.id ? null : todo.id
                        )
                      }
                      className={`px-3 py-1 rounded font-medium text-sm ${bgColor} ${textColor}`}
                    >
                      {todo.status}
                    </button>

                    {editingTodo === todo.id && (
                      <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                        {[
                          "未着手",
                          "着手中",
                          "完了",
                          "保留",
                          "キャンセル",
                        ].map((status) => (
                          <button
                            key={status}
                            onClick={() =>
                              handleStatusChange(todo.id, status)
                            }
                            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-gray-700 border-b border-gray-200 last:border-b-0"
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-4">ToDoはまだ登録されていません</p>
        )}
      </div>
    </div>
  );
}
