import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Modal from "../../components/dashboard/Modal";
import { toolsApi } from "../../api/toolsApi";

function ToolCard({ title, description, buttonText, onClick }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
          📄
        </div>

        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-900">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>

          <button
            onClick={onClick}
            className="mt-5 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ToolsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTool, setActiveTool] = useState("");
  const [url, setUrl] = useState("");

  const openTool = (toolName) => {
    setActiveTool(toolName);
    setModalOpen(true);
  };

  const handleProcess = async () => {
    if (!url.trim()) {
      alert("Please enter a valid URL");
      return;
    }

    let response;

    if (activeTool === "Webpage to PDF") {
      response = await toolsApi.webpageToPdf(url);
    } else if (activeTool === "Webpage to Image") {
      response = await toolsApi.webpageToImage(url);
    } else if (activeTool === "Website Screenshot") {
      response = await toolsApi.screenshot(url);
    }

    console.log("Tool response:", response);
    alert(`${activeTool} processed! (Check console for details)`);

    setUrl("");
    setModalOpen(false);
  };

  return (
    <DashboardLayout title="Tools">
      <div className="space-y-8">
        <div className="rounded-3xl bg-gradient-to-r from-sky-100 to-blue-100 p-6 border border-sky-200">
          <p className="text-base leading-7 text-slate-700">
            <span className="font-bold text-slate-900">Webpage to PDF:</span>{" "}
            Convert a webpage to PDF with one click by entering the webpage URL.
          </p>
          <p className="mt-3 text-base leading-7 text-slate-700">
            <span className="font-bold text-slate-900">Webpage to Image:</span>{" "}
            Convert a webpage to JPG/PNG preview by entering the webpage URL.
          </p>
          <p className="mt-3 text-base leading-7 text-slate-700">
            <span className="font-bold text-slate-900">Website Screenshot:</span>{" "}
            Capture a clean screenshot of any public webpage.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <ToolCard
            title="Webpage to PDF"
            description="Convert a webpage into a downloadable PDF document by entering the webpage URL."
            buttonText="Click Here"
            onClick={() => openTool("Webpage to PDF")}
          />

          <ToolCard
            title="Webpage to Image"
            description="Generate a webpage image preview from a URL and save it as a static image."
            buttonText="Click Here"
            onClick={() => openTool("Webpage to Image")}
          />

          <ToolCard
            title="Website Screenshot"
            description="Capture a website screenshot instantly from a public URL for quick sharing and reference."
            buttonText="Click Here"
            onClick={() => openTool("Website Screenshot")}
          />
        </div>
      </div>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={activeTool}
      >
        <p className="text-slate-600">
          Enter a webpage URL below to use the <b>{activeTool}</b> tool.
        </p>

        <input
          type="text"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="mt-4 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-400"
        />

        <button
          onClick={handleProcess}
          className="mt-4 w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Process
        </button>
      </Modal>
    </DashboardLayout>
  );
}
