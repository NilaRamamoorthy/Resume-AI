import { useState } from "react";
import { ShoppingCart, Lock, CheckCircle } from "lucide-react";
import { addToCart } from "../../api/cartApi";

function getTemplateStyle(template) {
  const name = (template?.name || "").toLowerCase();

  if (name.includes("modern")) {
    return {
      preview: "bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-100",
      accent: "bg-blue-600",
      chip: "bg-blue-50 text-blue-700",
      title: "text-blue-700",
      line: "border-blue-200",
      mockHeader: "bg-blue-600",
      mockBlock: "bg-blue-100",
    };
  }

  if (name.includes("minimal")) {
    return {
      preview: "bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100",
      accent: "bg-slate-500",
      chip: "bg-slate-100 text-slate-700",
      title: "text-slate-700",
      line: "border-slate-200",
      mockHeader: "bg-slate-700",
      mockBlock: "bg-slate-200",
    };
  }

  if (name.includes("professional")) {
    return {
      preview: "bg-gradient-to-br from-gray-100 via-white to-slate-100",
      accent: "bg-gray-900",
      chip: "bg-gray-100 text-gray-800",
      title: "text-gray-900",
      line: "border-gray-300",
      mockHeader: "bg-gray-900",
      mockBlock: "bg-gray-300",
    };
  }

  if (name.includes("creative")) {
    return {
      preview: "bg-gradient-to-br from-orange-50 via-pink-50 to-purple-100",
      accent: "bg-pink-500",
      chip: "bg-pink-50 text-pink-700",
      title: "text-pink-700",
      line: "border-pink-200",
      mockHeader: "bg-gradient-to-r from-pink-500 to-orange-500",
      mockBlock: "bg-pink-100",
    };
  }

  if (name.includes("executive")) {
    return {
      preview: "bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100",
      accent: "bg-indigo-900",
      chip: "bg-indigo-50 text-indigo-700",
      title: "text-indigo-800",
      line: "border-indigo-200",
      mockHeader: "bg-indigo-900",
      mockBlock: "bg-indigo-100",
    };
  }

  return {
    preview: "bg-gradient-to-br from-white via-slate-50 to-gray-100",
    accent: "bg-gray-700",
    chip: "bg-gray-100 text-gray-700",
    title: "text-gray-800",
    line: "border-gray-200",
    mockHeader: "bg-gray-800",
    mockBlock: "bg-gray-200",
  };
}

export default function TemplateCard({
  template,
  selected = false,
  onSelect,
  showUseButton = true,
  canUse = false,
  isPurchased = false,
  onAddedToCart,
}) {
  const styles = getTemplateStyle(template);
  const [addingToCart, setAddingToCart] = useState(false);
  const [added, setAdded] = useState(false);

  const isFree = template?.is_free || Number(template?.price || 0) === 0;
  const isLocked = !isFree && !canUse && !isPurchased;

  const handleAddToCart = async () => {
    try {
      setAddingToCart(true);
      await addToCart(template.id);
      setAdded(true);
      onAddedToCart?.(template);
    } catch {
      alert("Failed to add template to cart.");
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md ${
        selected ? "border-blue-600 ring-2 ring-blue-100" : styles.line
      }`}
    >
      <div className={`relative h-56 p-4 ${styles.preview}`}>
        {isPurchased && (
          <div className="absolute right-3 top-3 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 shadow-sm">
            Purchased
          </div>
        )}

        {canUse && !isFree && !isPurchased && (
          <div className="absolute right-3 top-3 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm">
            Included
          </div>
        )}

        {isLocked && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/10 backdrop-blur-[1px]">
            <div className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
              Premium Template
            </div>
          </div>
        )}

        <div className="mx-auto h-full max-w-[180px] rounded-xl border border-white/70 bg-white p-3 shadow-sm">
          <div className={`h-3 w-20 rounded-full ${styles.mockHeader}`} />
          <div className="mt-3 space-y-2">
            <div className={`h-2 w-full rounded ${styles.mockBlock}`} />
            <div className={`h-2 w-5/6 rounded ${styles.mockBlock}`} />
            <div className={`h-2 w-4/6 rounded ${styles.mockBlock}`} />
          </div>

          <div className="mt-4">
            <div className={`h-2 w-16 rounded ${styles.accent}`} />
            <div className="mt-2 space-y-2">
              <div className={`h-2 w-full rounded ${styles.mockBlock}`} />
              <div className={`h-2 w-5/6 rounded ${styles.mockBlock}`} />
            </div>
          </div>

          <div className="mt-4">
            <div className={`h-2 w-14 rounded ${styles.accent}`} />
            <div className="mt-2 flex flex-wrap gap-2">
              <div className={`h-5 w-12 rounded-full ${styles.mockBlock}`} />
              <div className={`h-5 w-14 rounded-full ${styles.mockBlock}`} />
              <div className={`h-5 w-10 rounded-full ${styles.mockBlock}`} />
            </div>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className={`text-lg font-bold ${styles.title}`}>{template.name}</h3>
            <p className="mt-1 text-sm capitalize text-gray-500">
              {template.template_type.replace("_", " ")} template
            </p>
          </div>

          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles.chip}`}>
            {isFree ? "Free" : `₹${template.price}`}
          </span>
        </div>

        {showUseButton && (
          <>
            {isFree || canUse || isPurchased ? (
              <button
                type="button"
                onClick={() => onSelect?.(template)}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  selected
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {isPurchased && <CheckCircle size={16} />}
                {selected ? "Selected" : "Use Template"}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={addingToCart || added}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:opacity-70"
              >
                {added ? (
                  <>
                    <CheckCircle size={16} />
                    Added to Cart
                  </>
                ) : addingToCart ? (
                  "Adding..."
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    Add to Cart
                  </>
                )}
              </button>
            )}

            {isLocked && (
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                <Lock size={14} />
                Buy this template or upgrade your plan to use it.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}