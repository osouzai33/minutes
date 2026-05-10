import { useState } from "react";
import { MinutesDetail } from "@/lib/types";

interface MinutesFormData {
  body: string;
  decisions: MinutesDetail["decisions"];
  qa_items: MinutesDetail["qa_items"];
  newDecision: string;
  newQuestion: string;
  newAnswer: string;
}

interface UseMinutesFormReturn {
  formData: MinutesFormData;
  setField: (field: string, value: any) => void;
  addDecision: () => void;
  removeDecision: (index: number) => void;
  addQAItem: () => void;
  removeQAItem: (index: number) => void;
}

export function useMinutesForm(initialMinutes?: MinutesDetail): UseMinutesFormReturn {
  const [formData, setFormData] = useState<MinutesFormData>({
    body: initialMinutes?.body || "",
    decisions: initialMinutes?.decisions || [],
    qa_items: initialMinutes?.qa_items || [],
    newDecision: "",
    newQuestion: "",
    newAnswer: "",
  });

  const setField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addDecision = () => {
    if (formData.newDecision.trim()) {
      setFormData((prev) => ({
        ...prev,
        decisions: [
          ...prev.decisions,
          {
            id: `dec-${Date.now()}`,
            minutes_id: "",
            content: prev.newDecision,
            sort_order: prev.decisions.length + 1,
            created_at: new Date().toISOString(),
          },
        ],
        newDecision: "",
      }));
    }
  };

  const removeDecision = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      decisions: prev.decisions.filter((_, i) => i !== index),
    }));
  };

  const addQAItem = () => {
    if (formData.newQuestion.trim()) {
      setFormData((prev) => ({
        ...prev,
        qa_items: [
          ...prev.qa_items,
          {
            id: `qa-${Date.now()}`,
            minutes_id: "",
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

  const removeQAItem = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      qa_items: prev.qa_items.filter((_, i) => i !== index),
    }));
  };

  return {
    formData,
    setField,
    addDecision,
    removeDecision,
    addQAItem,
    removeQAItem,
  };
}
