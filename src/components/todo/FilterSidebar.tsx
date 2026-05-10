import { TodoStatus } from "@/lib/types";

interface FilterSidebarProps {
  selectedStatuses: TodoStatus[];
  selectedAssignees: string[];
  onToggleStatus: (status: TodoStatus) => void;
  onToggleAssignee: (assignee: string) => void;
  onClear: () => void;
  uniqueAssignees: string[];
}

export function FilterSidebar({
  selectedStatuses,
  selectedAssignees,
  onToggleStatus,
  onToggleAssignee,
  onClear,
  uniqueAssignees,
}: FilterSidebarProps) {
  return (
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
                  onChange={() => onToggleStatus(status as TodoStatus)}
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
                onChange={() => onToggleAssignee(assignee)}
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
          onClick={onClear}
          className="w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition"
        >
          フィルタをクリア
        </button>
      )}
    </div>
  );
}
