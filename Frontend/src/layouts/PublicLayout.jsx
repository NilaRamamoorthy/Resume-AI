import PublicHeader from "../components/public/PublicHeader";
import PublicFooter from "../components/public/PublicFooter";

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f9fc] text-gray-900">
      <PublicHeader />
      <main>{children}</main>
      <PublicFooter />
    </div>
  );
}