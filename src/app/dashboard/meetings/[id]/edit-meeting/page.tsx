/**
 * S-04: 会議編集画面
 * 登録済みの会議情報を編集
 */

"use client";

import Link from "next/link";
import { mockMeetings } from "@/lib/mockData";
import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { Save as SaveIcon } from "@mui/icons-material";
import { useMeetingForm } from "@/hooks/useMeetingForm";
import { FormField } from "@/components/ui/FormField";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { NotFound } from "@/components/ui/NotFound";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditMeetingPage({ params }: PageProps) {
  const { id: meetingId } = use(params);
  const router = useRouter();

  const meeting = mockMeetings.find((m) => m.id === meetingId);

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
  } = useMeetingForm(meeting);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("会議を更新:", formData);
    alert("会議情報を更新しました");
    router.push(`/dashboard/meetings/${meetingId}`);
  };

  if (!meeting) {
    return <NotFound message="会議が見つかりません" />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader
        title="会議情報を編集"
        backHref={`/dashboard/meetings/${meetingId}`}
        backLabel="議事録詳細に戻る"
      />

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <FormField label="会議名">
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setField("name", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </FormField>

          <FormField label="開催日">
            <input
              type="date"
              value={formData.held_at}
              onChange={(e) => setField("held_at", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </FormField>

          <FormField label="場所">
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setField("location", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </FormField>

          <FormField label="参加企業">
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

          <FormField label="参加者">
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
              <SaveIcon sx={{ fontSize: 20 }} /> 更新
            </button>
            <Link
              href={`/dashboard/meetings/${meetingId}`}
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
