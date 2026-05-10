/**
 * S-03: 会議一覧画面
 * アクセス可能な会議の一覧を表示。ダッシュボードのホーム画面
 */

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { mockMeetings, mockCurrentUser } from "@/lib/mockData";
import { MeetingDetail } from "@/lib/types";
import { useMemo, useState } from "react";
import { Add as AddIcon } from "@mui/icons-material";
import { MeetingCard } from "@/components/meeting/MeetingCard";
import { NotFound } from "@/components/ui/NotFound";

export default function MeetingsPage() {
    const router = useRouter();
    const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(
        null,
    );

    // 現在のユーザーがアクセス可能な会議のみをフィルタ
    const accessibleMeetings = useMemo(() => {
        if (mockCurrentUser.role === "admin") {
            return mockMeetings;
        }

        // メンバーの場合は、自社が参加企業に含まれている会議のみ表示
        return mockMeetings.filter((meeting) =>
            meeting.companies.includes(mockCurrentUser.company_name),
        );
    }, []);

    // 開催日の新しい順にソート
    const sortedMeetings = [...accessibleMeetings].sort((a, b) => {
        return new Date(b.held_at).getTime() - new Date(a.held_at).getTime();
    });

    // 会議を選択したら詳細画面に遷移
    const handleSelectMeeting = (meetingId: string) => {
        setSelectedMeetingId(meetingId);
        router.push(`/dashboard/meetings/${meetingId}`);
    };

    return (
        <div>
            {/* ページタイトル */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        会議一覧
                    </h1>
                    <p className="text-gray-600 mt-1">
                        アクセス可能な会議 ({sortedMeetings.length} 件)
                    </p>
                </div>

                {/* 新規作成ボタン */}
                <div className="flex gap-2">
                    <Link
                        href="/dashboard/meetings/new"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                        <AddIcon sx={{ fontSize: 20 }} />
                        新規会議
                    </Link>
                    <Link
                        href="/dashboard/minutes/new"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
                    >
                        <AddIcon sx={{ fontSize: 20 }} />
                        議事録を貼り付ける
                    </Link>
                </div>
            </div>

            {/* 会議一覧カード */}
            {sortedMeetings.length > 0 ? (
                <div className="space-y-3">
                    {sortedMeetings.map((meeting: MeetingDetail) => (
                        <MeetingCard
                            key={meeting.id}
                            meeting={meeting}
                            isSelected={selectedMeetingId === meeting.id}
                            onSelect={handleSelectMeeting}
                        />
                    ))}
                </div>
            ) : (
                <NotFound message="会議がまだ登録されていません" />
            )}
        </div>
    );
}
