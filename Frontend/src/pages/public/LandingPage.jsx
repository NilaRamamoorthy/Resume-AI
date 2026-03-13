import { Link } from "react-router-dom";
import PublicLayout from "../../layouts/PublicLayout";
import heroImg from "../../assets/cover.png"; // you'll replace this with your actual image

export default function LandingPage() {
  return (
    <PublicLayout>
      <section className="mx-auto grid max-w-7xl gap-16 px-8 py-20 md:grid-cols-2 md:items-center">
        {/* LEFT CONTENT */}
        <div>
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            AI-Powered Resume Builder V2.0
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-gray-900">
            Create your Resume in Minutes Using AI
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-lg">
            Stop struggling with formatting. Our AI-powered builder writes,
            formats and optimizes your resume to help you land your dream job
            2x faster.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/signup"
              className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white shadow-md hover:bg-blue-700 transition"
            >
              Generate Resume
            </Link>

            <Link
              to="/templates"
              className="rounded-full border border-gray-400 px-8 py-3 font-semibold hover:bg-gray-50 transition"
            >
              View Templates
            </Link>
          </div>

          {/* CHECKMARK FEATURES */}
          <div className="mt-8 flex gap-6 text-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-green-600 text-xl">✔</span>
              <span className="font-medium">ATS-Friendly</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-green-600 text-xl">✔</span>
              <span className="font-medium">Professional Templates</span>
            </div>
          </div>

          {/* COMPANY LOGOS */}
          <div className="mt-12">
            <p className="text-gray-500 text-sm mb-4">
              Professionals hired at:
            </p>

            <div className="flex flex-wrap gap-8 opacity-70">
              <span className="font-semibold text-gray-700">DataCo</span>
              <span className="font-semibold text-gray-700">Launch Pad</span>
              <span className="font-semibold text-gray-700">Green Tech</span>
              <span className="font-semibold text-gray-700">Fin Corp</span>
              <span className="font-semibold text-gray-700">Net Works</span>
            </div>
          </div>
        </div>

        {/* RIGHT HERO IMAGE */}
        <div className="flex h-[480px] items-center justify-center rounded-3xl bg-white shadow-xl overflow-hidden">
          <img
            src={heroImg}
            alt="Resume Builder Illustration"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-sm text-gray-500">
        <div className="flex justify-center gap-6 mb-3">
          <Link to="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:underline">
            Terms of Service
          </Link>
          <Link to="/support" className="hover:underline">
            Contact Support
          </Link>
        </div>
        <p>© 2025 Resume AI. All rights reserved.</p>
      </footer>
    </PublicLayout>
  );
}
