/**
 * S-06: 議事録編集画面
 * 議事録本文、決定事項、QA、ToDoを編集
 */

"use client";

import Link from "next/link";
import { mockMinutes, mockMeetings, mockAllTodos } from "@/lib/mockData";
import { useState, use } from "react";
import { useRouter } from "next/navigation";
import {
  EditNote as EditNoteIcon,
  CheckCircle as CheckCircleIcon,
  Help as HelpIcon,
  Save as SaveIcon,
} from "@mui/icons-material";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditMinutesPage({ params }: PageProps) {
  const { id: meetingId } = use(params);
  const router = useRouter();

  const meeting = mockMeetings.find((m) => m.id === meetingId);
  const minutes = mockMinutes.find((m) => m.meeting_id === meetingId);

  const [formData, setFormData] = useState({
    body: minutes?.body || "",
    decisions: minutes?.decisions || [],
    qa_items: minutes?.qa_items || [],
    newDecision: "",
    newQuestion: "",
    newAnswer: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("議事録を保存:", formData);
    alert("議事録を保存しました");
    router.push(`/dashboard/meetings/${meetingId}`);
  };

  // 決定事項を追加
  const addDecision = () => {
    if (formData.newDecision.trim()) {
      setFormData((prev) => ({
        ...prev,
        decisions: [
          ...prev.decisions,
          {
            id: `dec-${Date.now()}`,
            minutes_id: meetingId,
            content: prev.newDecision,
            sort_order: prev.decisions.length + 1,
            created_at: new Date().toISOString(),
          },
        ],
        newDecision: "",
      }));
    }
  };

  // 決定事項を削除
  const removeDecision = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      decisions: prev.decisions.filter((_, i) => i !== index),
    }));
  };

  // QAを追加
  const addQAItem = () => {
    if (formData.newQuestion.trim()) {
      setFormData((prev) => ({
        ...prev,
        qa_items: [
          ...prev.qa_items,
          {
            id: `qa-${Date.now()}`,
            minutes_id: meetingId,
            question: prev.newQuestion,
            answer: prev.newAnswer || undefined,
            sort_order: prev.qa_items.length + 1,
            created_at: new Date().toISOString(),
          },
        ],
        newQuestion: "",
        newAnswer: "",
      }));
    }
  };

  // QAを削除
  const removeQAItem = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      qa_items: prev.qa_items.filter((_, i) => i !== index),
    }));
  };

  if (!meeting || !minutes) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">会議が見つかりません</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* ページタイトル */}
      <div className="mb-6">
        <Link
          href={`/dashboard/meetings/${meetingId}`}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-2 inline-block"
        >
          ← 議事録詳細に戻る
        </Link>

        <h1 className="text-3xl font-bold text-gray-900">議事録を編集</h1>
        <p className="text-gray-600 mt-1">{meeting.name}</p>
      </div>

      {/* フォーム */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 議事録本文 */}
        <div className="bg-white rounded-lg shadow p-6">
          <label className="block text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <EditNoteIcon sx={{ fontSize: 24 }} /> 議事録本文
          </label>
          <textarea
            value={formData.body}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, body: e.target.value }))
            }
            rows={8}
            placeholder="会議の概要、議論内容、決定事項などを記入してください"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
          />
          <p className="text-xs text-gray-500 mt-2">Markdown形式で記述できます</p>
        </div>

        {/* 決定事項 */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircleIcon sx={{ fontSize: 24, color: "#10B981" }} /> 決定事項
          </h2>

          {/* 決定事項一覧 */}
          {formData.decisions.length > 0 && (
            <div className="mb-4 space-y-2">
              {formData.decisions.map((decision, index) => (
                <div
                  key={decision.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <span className="text-gray-900">{index + 1}. {decision.content}</span>
                  <button
                    type="button"
                    onClick={() => removeDecision(index)}
                    className="text-red-600 hover:text-red-700 font-bold"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 追加フォーム */}
          <div className="flex gap-2">
            <input
              type="text"
              value={formData.newDecision}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, newDecision: e.target.value }))
              }
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addDecision();
                }
              }}
              placeholder="決定事項を入力"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={addDecision}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              追加
            </button>
          </div>
        </div>

        {/* QA */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <HelpIcon sx={{ fontSize: 24, color: "#3B82F6" }} /> QA
          </h2>

          {/* QA一覧 */}
          {formData.qa_items.length > 0 && (
            <div className="mb-4 space-y-3">
              {formData.qa_items.map((qa, index) => (
                <div
                  key={qa.id}
                  className="p-4 bg-gray-50 rounded-lg ring-2 ring-blue-400"
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-semibold text-gray-900">
                      Q{index + 1}: {qa.question}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeQAItem(index)}
                      className="text-red-600 hover:text-red-700 font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  {qa.answer && (
                    <p className="text-sm text-gray-700">
                      A: {qa.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 追加フォーム */}
          <div className="space-y-2">
            <input
              type="text"
              value={formData.newQuestion}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, newQuestion: e.target.value }))
              }
              placeholder="質問を入力"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              value={formData.newAnswer}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, newAnswer: e.target.value }))
              }
              rows={2}
              placeholder="回答を入力（オプション）"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={addQAItem}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              QAを追加
            </button>
          </div>
        </div>

        {/* ボタン */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-lg inline-flex items-center justify-center gap-2"
          >
            <SaveIcon sx={{ fontSize: 20 }} /> 保存
          </button>
          <Link
            href={`/dashboard/meetings/${meetingId}`}
            className="flex-1 px-4 py-3 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition font-semibold text-center text-lg"
          >
            キャンセル
          </Link>
        </div>
      </form>
    </div>
  );
}
