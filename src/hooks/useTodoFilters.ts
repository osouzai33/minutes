import { useState, useMemo } from "react";
import { TodoStatus, Todo } from "@/lib/types";

interface UseTodoFiltersReturn {
  selectedStatuses: TodoStatus[];
  selectedAssignees: string[];
  toggleStatus: (status: TodoStatus) => void;
  toggleAssignee: (assignee: string) => void;
  clearFilters: () => void;
  filter: (todos: Todo[]) => Todo[];
}

export function useTodoFilters(): UseTodoFiltersReturn {
  const [selectedStatuses, setSelectedStatuses] = useState<TodoStatus[]>([]);
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([]);

  const toggleStatus = (status: TodoStatus) => {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const toggleAssignee = (assignee: string) => {
    setSelectedAssignees((prev) =>
      prev.includes(assignee)
        ? prev.filter((a) => a !== assignee)
        : [...prev, assignee]
    );
  };

  const clearFilters = () => {
    setSelectedStatuses([]);
    setSelectedAssignees([]);
  };

  const filter = (todos: Todo[]) => {
    let result = [...todos];

    if (selectedStatuses.length > 0) {
      result = result.filter((todo) =>
        selectedStatuses.includes(todo.status as TodoStatus)
      );
    }

    if (selectedAssignees.length > 0) {
      result = result.filter((todo) =>
        selectedAssignees.includes(todo.assignee_name)
      );
    }

    return result;
  };

  return {
    selectedStatuses,
    selectedAssignees,
    toggleStatus,
    toggleAssignee,
    clearFilters,
    filter,
  };
}
