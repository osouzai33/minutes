/**
 * 議事録を貼り付ける画面
 * 既存の会議を選択して、議事録本文をそのまま貼り付けられる
 */

"use client";

import Link from "next/link";
import { mockMeetings } from "@/lib/mockData";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save as SaveIcon, ContentPaste as PasteIcon } from "@mui/icons-material";

export default function NewMinutesPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    meeting_id: "",
    body: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.meeting_id) {
      newErrors.meeting_id = "会議を選択してください";
    }

    if (!formData.body.trim()) {
      newErrors.body = "議事録本文を入力してください";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      console.log("議事録を作成:", formData);
      alert("議事録を保存しました");
      router.push(`/dashboard/meetings/${formData.meeting_id}`);
    }
  };

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setFormData((prev) => ({
        ...prev,
        body: clipboardText,
      }));
    } catch {
      alert("クリップボードからテキストを取得できませんでした");
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* ページタイトル */}
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-2 inline-block"
        >
          ← 会議一覧に戻る
        </Link>

        <h1 className="text-3xl font-bold text-gray-900">議事録を貼り付ける</h1>
        <p className="text-gray-600 mt-1">
          既存の会議を選択して、議事録本文をそのまま貼り付けることができます
        </p>
      </div>

      {/* フォーム */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 会議選択 */}
        <div className="bg-white rounded-lg shadow p-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            会議を選択 <span className="text-red-600">*</span>
          </label>
          <select
            value={formData.meeting_id}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, meeting_id: e.target.value }))
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- 会議を選択してください --</option>
            {mockMeetings.map((meeting) => (
              <option key={meeting.id} value={meeting.id}>
                {meeting.name} ({new Date(meeting.held_at).toLocaleDateString("ja-JP")})
              </option>
            ))}
          </select>
          {errors.meeting_id && (
            <p className="text-red-600 text-sm mt-1">{errors.meeting_id}</p>
          )}
        </div>

        {/* 議事録本文 */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-semibold text-gray-900">
              議事録本文 <span className="text-red-600">*</span>
            </label>
            <button
              type="button"
              onClick={handlePaste}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium transition"
            >
              <PasteIcon sx={{ fontSize: 16 }} /> クリップボードから貼り付け
            </button>
          </div>

          <textarea
            value={formData.body}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, body: e.target.value }))
            }
            rows={12}
            placeholder="会議の議事録本文をここに貼り付けてください。Markdown形式で記述できます。&#10;&#10;例：&#10;## 会議概要&#10;日程：2026年5月6日 10:00-11:00&#10;場所：会議室A&#10;&#10;## 議論内容&#10;- テーマ1について協議&#10;- テーマ2について決定&#10;&#10;## 決定事項&#10;- 決定1&#10;- 決定2"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm resize-none"
          />
          <p className="text-xs text-gray-500 mt-2">
            Markdown形式で記述できます。決定事項やQAは編集画面で個別に追加できます。
          </p>
          {errors.body && (
            <p className="text-red-600 text-sm mt-1">{errors.body}</p>
          )}
        </div>

        {/* ボタン */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold inline-flex items-center justify-center gap-2"
          >
            <SaveIcon sx={{ fontSize: 20 }} /> 保存
          </button>
          <Link
            href="/dashboard"
            className="flex-1 px-4 py-3 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition font-semibold text-center"
          >
            キャンセル
          </Link>
        </div>
      </form>
    </div>
  );
}
