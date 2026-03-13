import { useState, useRef, useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

export default function FeedbackPage() {
  const editorRef = useRef(null);

  const [form, setForm] = useState({
    subject: "",
    message: "",
  });

  const [active, setActive] = useState({
    bold: false,
    italic: false,
    underline: false,
    ul: false,
    ol: false,
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (success) setSuccess("");
    if (error) setError("");
  };

  const applyFormat = (command) => {
    document.execCommand(command, false, null);
    updateActiveStates();
  };

  const updateActiveStates = () => {
    setActive({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
      ul: document.queryCommandState("insertUnorderedList"),
      ol: document.queryCommandState("insertOrderedList"),
    });
  };

  useEffect(() => {
    document.addEventListener("selectionchange", updateActiveStates);
    return () => document.removeEventListener("selectionchange", updateActiveStates);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const messageHTML = editorRef.current.innerHTML;

    if (!form.subject.trim() || !messageHTML.trim()) {
      setError("Please fill in both subject and message.");
      return;
    }

    setSuccess("Thank you! Your feedback has been recorded.");
    setError("");

    setForm({
      subject: "",
      message: "",
    });

    editorRef.current.innerHTML = "";
  };

  const btn = (isActive) =>
    `px-2 py-1 rounded ${isActive ? "bg-blue-200 text-blue-700" : "text-slate-600"}`;

  return (
    <DashboardLayout title="Feedback">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-4xl">
              💬
            </div>

            <h2 className="mt-4 text-3xl font-bold text-slate-900">
              Thank you for your feedback
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-slate-600 leading-7">
              If you face any issue or have suggestions for us, feel free to contact us.
              We’ll use your feedback to improve the platform.
            </p>
          </div>

          <div className="mt-10">
            <h3 className="text-2xl font-bold text-slate-900">Positive feedback</h3>

            {success && (
              <div className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                {success}
              </div>
            )}

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-sky-600">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-sky-600">
                  Message
                </label>

                {/* Toolbar */}
                <div className="rounded-t-xl border border-slate-300 bg-slate-50 px-4 py-3">
                  <div className="flex gap-3 text-lg">

                    <button type="button" onClick={() => applyFormat("bold")} className={btn(active.bold)}>
                      <b>B</b>
                    </button>

                    <button type="button" onClick={() => applyFormat("italic")} className={btn(active.italic)}>
                      <i>I</i>
                    </button>

                    <button type="button" onClick={() => applyFormat("underline")} className={btn(active.underline)}>
                      <u>U</u>
                    </button>

                    <button type="button" onClick={() => applyFormat("insertUnorderedList")} className={btn(active.ul)}>
                      •
                    </button>

                    <button type="button" onClick={() => applyFormat("insertOrderedList")} className={btn(active.ol)}>
                      1.
                    </button>

                  </div>
                </div>

                {/* Editor */}
                <div
                  ref={editorRef}
                  contentEditable
                  className="w-full rounded-b-xl border-x border-b border-slate-300 px-4 py-3 outline-none min-h-[200px]"
                ></div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
