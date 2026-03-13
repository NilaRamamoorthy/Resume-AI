import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import useAuthStore from "../../store/authStore";
import AIAssistantPanel from "../../components/dashboard/AIAssistantPanel";

function QuickCard({
  title,
  subtitle,
  active = false,
  image = false,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative h-36 overflow-hidden rounded-2xl border text-left transition ${
        active
          ? "border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-sm hover:shadow-md"
          : "border-slate-200 bg-white hover:border-blue-200 hover:shadow-md"
      }`}
    >
      <div className="flex h-full flex-col justify-between p-4">
        {image ? (
          <>
            <div className="flex items-start justify-between">
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                Saved
              </span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
            </div>
          </>
        ) : (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-500 transition group-hover:bg-blue-100 group-hover:text-blue-600">
              +
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            </div>
          </>
        )}
      </div>
    </button>
  );
}

function SectionBanner({ title, subtitle, buttonText, onButtonClick }) {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-sky-500 to-blue-500 p-5 text-white shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold">{title}</h3>
          <p className="mt-1 text-sm text-blue-50">{subtitle}</p>
        </div>

        <button
          onClick={onButtonClick}
          className="rounded-full border border-white/40 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}

function SplitCreateCard({
  tipTitle,
  tipText,
  ctaText,
  createTitle,
  icon,
  onCtaClick,
  onCreateClick,
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_1.2fr]">
      <div className="rounded-2xl border border-sky-100 bg-sky-50 p-5">
        <h4 className="text-base font-bold text-slate-900">{tipTitle}</h4>
        <p className="mt-2 text-sm leading-6 text-slate-600">{tipText}</p>

        <button
          onClick={onCtaClick}
          className="mt-4 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {ctaText}
        </button>
      </div>

      <button
        onClick={onCreateClick}
        className="flex items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:border-blue-200 hover:shadow-sm"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-700">
          {icon}
        </div>
        <div>
          <h4 className="text-lg font-bold text-slate-900">{createTitle}</h4>
          <p className="mt-1 text-sm text-slate-500">
            Start with a guided workflow
          </p>
        </div>
      </button>
    </div>
  );
}

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-8">
        <div>
          <p className="text-sm text-slate-500">
            Welcome back, <span className="font-semibold text-slate-800">{user?.username}</span>
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Build faster with Resume AI
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <QuickCard
            title="New Resume"
            subtitle="Start from scratch"
            onClick={() => navigate("/dashboard/resumes")}
          />
          <QuickCard
            title="New Letter"
            subtitle="Create cover letter"
            onClick={() => navigate("/dashboard/cover-letters")}
          />
          <QuickCard
            title="My Resume"
            subtitle="Open saved resumes"
            active
            image
            onClick={() => navigate("/dashboard/resumes")}
          />
          <QuickCard
            title="My Letter"
            subtitle="Open saved letters"
            active
            image
            onClick={() => navigate("/dashboard/cover-letters")}
          />
          <QuickCard
            title="Templates"
            subtitle="Browse designs"
            active
            image
            onClick={() => navigate("/dashboard/templates")}
          />
        </div>

        <AIAssistantPanel />

        <section className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Resume</h3>

          <SectionBanner
            title="Create Your Resume in 5 min"
            subtitle="Choose between simple, basic, professional, or creative free resume templates."
            buttonText="Explore Resume Templates"
            onButtonClick={() => navigate("/dashboard/templates")}
          />

          <SplitCreateCard
            tipTitle="Pro tip"
            tipText="Create a custom resume tailored to each job application to improve your chances of getting shortlisted."
            ctaText="Resume Editing Services"
            createTitle="Create New Resume"
            icon="+"
            onCtaClick={() => navigate("/dashboard/resumes")}
            onCreateClick={() => navigate("/dashboard/resumes")}
          />
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Letter</h3>

          <SectionBanner
            title="Create Your Letter in 5 min"
            subtitle="Choose between formal, modern, and professional cover letter templates."
            buttonText="Explore Letter Templates"
            onButtonClick={() => navigate("/dashboard/templates")}
          />

          <SplitCreateCard
            tipTitle="Pro tip"
            tipText="Write a custom cover letter tailored to the role and company to make your application more compelling."
            ctaText="Letter Editing Services"
            createTitle="Create New Letter"
            icon="+"
            onCtaClick={() => navigate("/dashboard/cover-letters")}
            onCreateClick={() => navigate("/dashboard/cover-letters")}
          />
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Website</h3>

          <SectionBanner
            title="Create Your Website in 5 min"
            subtitle="Turn your resume into a professional portfolio website you can share with recruiters."
            buttonText="Explore Website Templates"
            onButtonClick={() => navigate("/dashboard/templates")}
          />

          <SplitCreateCard
            tipTitle="Pro tip"
            tipText="A portfolio website helps recruiters view your work, projects, and profile in a cleaner and more professional format."
            ctaText="Website Setup Help"
            createTitle="Create New Website"
            icon="🌐"
            onCtaClick={() => navigate("/dashboard/templates")}
            onCreateClick={() => navigate("/dashboard/templates")}
          />
        </section>
      </div>
    </DashboardLayout>
  );
}