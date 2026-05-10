import { useState } from "react";
import { MeetingDetail } from "@/lib/types";

interface MeetingFormData {
  name: string;
  held_at: string;
  location: string;
  companies: string[];
  participants: string[];
}

interface UseMeetingFormReturn {
  formData: MeetingFormData;
  companyInput: string;
  participantInput: string;
  setField: (field: keyof MeetingFormData, value: any) => void;
  setCompanyInput: (value: string) => void;
  setParticipantInput: (value: string) => void;
  addCompany: () => void;
  removeCompany: (index: number) => void;
  addParticipant: () => void;
  removeParticipant: (index: number) => void;
}

export function useMeetingForm(
  initialMeeting?: MeetingDetail
): UseMeetingFormReturn {
  const [formData, setFormData] = useState<MeetingFormData>({
    name: initialMeeting?.name || "",
    held_at: initialMeeting?.held_at || "",
    location: initialMeeting?.location || "",
    companies: initialMeeting?.companies || [],
    participants: initialMeeting?.participants.map((p) => p.participant_name) || [],
  });

  const [companyInput, setCompanyInput] = useState("");
  const [participantInput, setParticipantInput] = useState("");

  const setField = (field: keyof MeetingFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addCompany = () => {
    if (companyInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        companies: [...prev.companies, companyInput.trim()],
      }));
      setCompanyInput("");
    }
  };

  const removeCompany = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      companies: prev.companies.filter((_, i) => i !== index),
    }));
  };

  const addParticipant = () => {
    if (participantInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        participants: [...prev.participants, participantInput.trim()],
      }));
      setParticipantInput("");
    }
  };

  const removeParticipant = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      participants: prev.participants.filter((_, i) => i !== index),
    }));
  };

  return {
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
  };
}
