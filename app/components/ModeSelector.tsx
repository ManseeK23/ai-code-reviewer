type ReviewMode = "quick" | "deep" | "security";

interface Props {
  selected: ReviewMode;
  onChange: (mode: ReviewMode) => void;
}

const MODES = [
  {
    id: "quick" as ReviewMode,
    label: "⚡ Quick Scan",
    desc: "Fast overview, key issues",
  },
  {
    id: "deep" as ReviewMode,
    label: "🔍 Deep Review",
    desc: "Thorough analysis + rewrite",
  },
  {
    id: "security" as ReviewMode,
    label: "🔒 Security Audit",
    desc: "Vulnerabilities + fixes",
  },
];

export default function ModeSelector({ selected, onChange }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {MODES.map((mode) => (
        <button
          key={mode.id}
          onClick={() => onChange(mode.id)}
          className={`p-4 rounded-xl border text-left transition-all
            ${selected === mode.id
              ? "border-blue-500 bg-blue-950 text-white"
              : "border-gray-700 bg-gray-900 text-gray-400 hover:border-gray-500"
            }`}
        >
          <div className="font-medium text-sm">{mode.label}</div>
          <div className="text-xs mt-1 opacity-70">{mode.desc}</div>
        </button>
      ))}
    </div>
  );
}