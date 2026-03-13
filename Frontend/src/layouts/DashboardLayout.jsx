import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import useAuthStore from "../store/authStore";
import useSubscriptionStore from "../store/subscriptionStore";
import { Sparkles } from "lucide-react";
import {
  LayoutDashboard,
  FileText,
  Mail,
  Layers,
  Briefcase,
  BookOpen,
  Wrench,
  MessageSquare,
  User,
  LogOut,
  ChevronDown,
  CreditCard,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Resumes", path: "/dashboard/resumes", icon: FileText },
  { name: "Cover Letters", path: "/dashboard/cover-letters", icon: Mail },
  { name: "Templates", path: "/dashboard/templates", icon: Layers },
  { name: "Jobs", path: "/dashboard/jobs", icon: Briefcase },
  { name: "Blogs", path: "/dashboard/blogs", icon: BookOpen },
  { name: "Tools", path: "/dashboard/tools", icon: Wrench },
  { name: "Feedback", path: "/dashboard/feedback", icon: MessageSquare },
];

export default function DashboardLayout({ title = "Dashboard", children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const subscription = useSubscriptionStore((state) => state.subscription);

  const currentPlan =
    subscription?.plan?.name ||
    subscription?.plan_name ||
    "Starter";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActiveRoute = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 border-r bg-white p-6 lg:block">
          

<Link
  to="/dashboard"
  className="flex items-center gap-2 text-2xl font-bold text-blue-600"
>
  <Sparkles size={26} />
  Resume AI
</Link>

          <div className="mt-8 rounded-2xl bg-blue-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
                <User size={18} className="text-gray-600" />
              </div>

              <div className="min-w-0">
                <p className="font-semibold text-gray-900">
                  {user?.username || "User"}
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/dashboard/pricing")}
                  className="mt-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm hover:bg-blue-100"
                >
                  {currentPlan} Plan
                </button>
              </div>
            </div>
          </div>

          <nav className="mt-8 space-y-2">
            {navItems.map((item) => {
              const active = isActiveRoute(item.path);
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="flex flex-1 flex-col">
          <header className="border-b bg-white px-6 py-4 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                <p className="mt-1 text-sm text-gray-500">
                  Manage your resumes, templates, tools, and account in one place.
                </p>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100"
                >
                  <User size={16} />
                  {user?.username || "User"}
                  <ChevronDown size={16} />
                </button>
                
                {menuOpen && (
                  <div className="absolute right-0 z-30 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate("/dashboard/pricing");
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
                    >
                      <CreditCard size={16} />
                      Plans
                    </button>
<Link
  to="/dashboard/cart"
  className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-gray-100"
>
  🛒 Cart
</Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        handleLogout();
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto lg:hidden">
              {navItems.map((item) => {
                const active = isActiveRoute(item.path);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <Icon size={16} />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </header>

          <main className="flex-1 p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}