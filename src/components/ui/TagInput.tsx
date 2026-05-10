import React from "react";

interface TagInputProps {
  label: string;
  items: string[];
  onAdd: (item: string) => void;
  onRemove: (index: number) => void;
  placeholder: string;
  chipColor?: "blue" | "green";
}

export function TagInput({
  label,
  items,
  onAdd,
  onRemove,
  placeholder,
  chipColor = "blue",
}: TagInputProps) {
  const [input, setInput] = React.useState("");

  const handleAdd = () => {
    onAdd(input);
    setInput("");
  };

  const chipClasses = {
    blue: "bg-blue-100 text-blue-800",
    green: "bg-green-100 text-green-800",
  };

  const chipCloseClasses = {
    blue: "text-blue-600 hover:text-blue-800",
    green: "text-green-600 hover:text-green-800",
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-900 mb-2">
        {label}
      </label>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder={placeholder}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
        >
          追加
        </button>
      </div>

      {items.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <div
              key={index}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${chipClasses[chipColor]}`}
            >
              {item}
              <button
                type="button"
                onClick={() => onRemove(index)}
                className={`font-bold ${chipCloseClasses[chipColor]}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
