/**
 * S-04: 会議登録画面
 * 新規会議の登録フォーム
 */

"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save as SaveIcon } from "@mui/icons-material";
import { useMeetingForm } from "@/hooks/useMeetingForm";
import { FormField } from "@/components/ui/FormField";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

export default function NewMeetingPage() {
  const router = useRouter();
  const {
    formData,
    companyInput,
    participantInput,
    setField,
    setCompanyInput,
    setParticipantInput,
    addCompany,
    removeCompany,
    addParticipant,
    removeParticipant,
  } = useMeetingForm();

  const [errors, setErrors] = useState<Record<string, string>>({});

  // バリデーション
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "会議名は必須です";
    }

    if (!formData.held_at) {
      newErrors.held_at = "開催日は必須です";
    }

    if (formData.companies.length === 0) {
      newErrors.companies = "参加企業を最低1つ以上入力してください";
    }

    if (formData.participants.length === 0) {
      newErrors.participants = "参加者を最低1人以上入力してください";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // フォーム送信
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      console.log("新規会議を作成:", formData);
      alert("会議を作成しました");
      router.push("/dashboard");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader
        title="新規会議を作成"
        backHref="/dashboard"
        backLabel="会議一覧に戻る"
      />

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <FormField label="会議名" required error={errors.name}>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setField("name", e.target.value)}
              placeholder="例：2026年5月定例会"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </FormField>

          <FormField label="開催日" required error={errors.held_at}>
            <input
              type="date"
              value={formData.held_at}
              onChange={(e) => setField("held_at", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </FormField>

          <FormField label="場所（オプション）">
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setField("location", e.target.value)}
              placeholder="例：A会議室、オンライン（Teams）"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </FormField>

          <FormField label="参加企業" required error={errors.companies}>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={companyInput}
                onChange={(e) => setCompanyInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCompany();
                  }
                }}
                placeholder="企業名を入力"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={addCompany}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                追加
              </button>
            </div>
            {formData.companies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.companies.map((company, index) => (
                  <div
                    key={index}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {company}
                    <button
                      type="button"
                      onClick={() => removeCompany(index)}
                      className="text-blue-600 hover:text-blue-800 font-bold"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </FormField>

          <FormField label="参加者" required error={errors.participants}>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={participantInput}
                onChange={(e) => setParticipantInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addParticipant();
                  }
                }}
                placeholder="参加者名を入力"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={addParticipant}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                追加
              </button>
            </div>
            {formData.participants.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.participants.map((participant, index) => (
                  <div
                    key={index}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                  >
                    {participant}
                    <button
                      type="button"
                      onClick={() => removeParticipant(index)}
                      className="text-green-600 hover:text-green-800 font-bold"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </FormField>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold inline-flex items-center justify-center gap-2"
            >
              <SaveIcon sx={{ fontSize: 20 }} /> 作成
            </button>
            <Link
              href="/dashboard"
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition font-semibold text-center"
            >
              キャンセル
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
