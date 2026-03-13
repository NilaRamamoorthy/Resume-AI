const tabs = [
  { label: "Resume Templates", value: "resume" },
  { label: "Cover Letter Templates", value: "cover_letter" },
  { label: "Website Templates", value: "website" },
];

export default function TemplateTabs({ activeType, onChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      {tabs.map((tab) => {
        const active = activeType === tab.value;

        return (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              active
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}