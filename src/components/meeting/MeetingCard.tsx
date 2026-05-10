import Link from "next/link";
import { MeetingDetail } from "@/lib/types";
import { formatDateJapanese } from "@/lib/utils";
import {
  EventNote as EventNoteIcon,
  LocationOn as LocationIcon,
  Edit as EditIcon,
} from "@mui/icons-material";

interface MeetingCardProps {
  meeting: MeetingDetail;
  isSelected: boolean;
  onSelect: (meetingId: string) => void;
}

export function MeetingCard({
  meeting,
  isSelected,
  onSelect,
}: MeetingCardProps) {
  return (
    <div
      onClick={() => onSelect(meeting.id)}
      className={`p-4 rounded-lg cursor-pointer transition ${
        isSelected
          ? "ring-2 ring-blue-600 bg-blue-50"
          : "hover:ring-2 hover:ring-blue-300 bg-white shadow"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{meeting.name}</h3>
        <Link
          href={`/dashboard/meetings/${meeting.id}/edit-meeting`}
          onClick={(e) => e.stopPropagation()}
          className="text-gray-400 hover:text-blue-600 transition"
        >
          <EditIcon sx={{ fontSize: 20 }} />
        </Link>
      </div>

      <div className="flex flex-col gap-2 mb-3 text-sm text-gray-600">
        <span className="flex items-center gap-1">
          <EventNoteIcon sx={{ fontSize: 16 }} /> {formatDateJapanese(meeting.held_at)}
        </span>
        {meeting.location && (
          <span className="flex items-center gap-1">
            <LocationIcon sx={{ fontSize: 16 }} /> {meeting.location}
          </span>
        )}
      </div>

      <div>
        <p className="text-xs text-gray-500 mb-2">参加企業</p>
        <div className="flex flex-wrap gap-1">
          {meeting.companies.map((company) => (
            <span
              key={company}
              className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded font-medium"
            >
              {company}
            </span>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-600 mt-3">
        {meeting.participants.map((p) => p.participant_name).join(", ")}
      </p>
    </div>
  );
}
