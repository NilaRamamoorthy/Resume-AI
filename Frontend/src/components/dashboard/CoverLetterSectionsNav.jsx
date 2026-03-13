import {
  LayoutTemplate,
  FileEdit,
  Eye,
} from "lucide-react";

const sections = [
  { key: "template", label: "Template", icon: LayoutTemplate },
  { key: "editor", label: "Editor", icon: FileEdit },
  { key: "preview", label: "Preview", icon: Eye },
];

export default function CoverLetterSectionsNav({
  activeSection,
  setActiveSection,
}) {
  return (
    <div className="sticky top-4 z-20 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm backdrop-blur">
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {sections.map((section) => {
          const Icon = section.icon;
          const active = activeSection === section.key;

          return (
            <button
              key={section.key}
              onClick={() => setActiveSection(section.key)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Icon size={16} />
              <span>{section.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}