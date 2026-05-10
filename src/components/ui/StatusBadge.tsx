import { getStatusColor } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusColor = getStatusColor(status);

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
    <span className={`px-3 py-1 rounded font-medium text-sm ${bgColor} ${textColor}`}>
      {status}
    </span>
  );
}
