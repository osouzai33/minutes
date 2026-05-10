import { Todo } from "@/lib/types";
import { formatDateJapanese } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  Person as PersonIcon,
  EventNote as EventNoteIcon,
} from "@mui/icons-material";

interface TodoCardProps {
  todo: Todo;
  onStatusChange: (todoId: string, newStatus: string) => void;
  isExpired: boolean;
}

export function TodoCard({
  todo,
  onStatusChange,
  isExpired,
}: TodoCardProps) {
  return (
    <div
      className={`flex items-center justify-between p-4 rounded-lg border transition ${
        isExpired
          ? "border-red-200 bg-red-50 ring-2 ring-red-300"
          : "border-gray-200 hover:bg-gray-50"
      }`}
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

      <div className="ml-4">
        <StatusBadge status={todo.status} />
      </div>
    </div>
  );
}
