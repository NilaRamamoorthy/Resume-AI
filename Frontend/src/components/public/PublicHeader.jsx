import { Link, NavLink } from "react-router-dom";
import { Sparkles } from "lucide-react";
export default function PublicHeader() {
    const navClass = ({ isActive }) =>
        `text-sm font-medium transition ${isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
        }`;

    return (
        <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">


                <Link
                    to="/"
                    className="flex items-center gap-2 text-xl font-bold text-blue-600"
                >
                    <Sparkles size={26} />
                    Resume AI
                </Link>

                <nav className="hidden items-center gap-6 md:flex">
                    <NavLink to="/" className={navClass}>
                        Home
                    </NavLink>
                    <NavLink to="/templates" className={navClass}>
                        Templates
                    </NavLink>
                    <NavLink to="/pricing" className={navClass}>
                        Pricing
                    </NavLink>
                    <NavLink to="/blogs" className={navClass}>
                        Blogs
                    </NavLink>
                </nav>

                <div className="flex items-center gap-3">
                    <Link
                        to="/login"
                        className="rounded-full px-4 py-2 text-sm font-semibold text-gray-700 hover:text-blue-600"
                    >
                        Login
                    </Link>
                    <Link
                        to="/signup"
                        className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </header>
    );
}