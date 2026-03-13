import { Link } from "react-router-dom";

export default function PublicFooter() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-sm text-gray-600 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>© 2026 Resume AI. All rights reserved.</div>

        <div className="flex flex-wrap items-center gap-4">
          <Link to="/privacy" className="hover:text-blue-600">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-blue-600">
            Terms of Service
          </Link>
          <Link to="/contact" className="hover:text-blue-600">
            Contact Support
          </Link>
        </div>
      </div>
    </footer>
  );
}