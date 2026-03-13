import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getCart, removeCartItem, checkoutCart } from "../../api/cartApi";

function getTemplateStyle(templateName = "") {
  const name = templateName.toLowerCase();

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

function CartTemplateCard({ item, onRemove }) {
  const styles = getTemplateStyle(item.template_name || "");

  return (
    <div className={`overflow-hidden rounded-2xl border bg-white shadow-sm ${styles.line}`}>
      <div className={`h-48 p-4 ${styles.preview}`}>
        <div className="mx-auto h-full max-w-[160px] rounded-xl border border-white/70 bg-white p-3 shadow-sm">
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
            <h3 className={`text-lg font-bold ${styles.title}`}>
              {item.template_name}
            </h3>
            <p className="mt-1 text-sm capitalize text-gray-500">
              Premium template
            </p>
          </div>

          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles.chip}`}>
            ₹{item.template_price}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="mt-5 w-full rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          Remove from Cart
        </button>
      </div>
    </div>
  );
}

export default function CartPage() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadCart = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getCart();
      setCart(data);
    } catch {
      setError("Failed to load cart.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleRemoveItem = async (id) => {
    try {
      await removeCartItem(id);
      loadCart();
    } catch {
      setError("Failed to remove item.");
    }
  };

  const handleCheckout = async () => {
    try {
      setCheckingOut(true);
      setError("");
      setMessage("");

      const data = await checkoutCart();
      setMessage(data.message || "Purchase successful!");
      loadCart();
    } catch {
      setError("Checkout failed.");
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <DashboardLayout title="Cart">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Your Cart</h2>
          <p className="mt-1 text-slate-500">
            Review premium templates before checkout.
          </p>
        </div>

        {message && (
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-2xl border bg-white"
              />
            ))}
          </div>
        ) : cart.items.length === 0 ? (
          <div className="rounded-2xl border border-dashed bg-white p-10 text-center">
            <h3 className="text-2xl font-bold text-gray-900">Your cart is empty</h3>
            <p className="mt-2 text-gray-500">
              Add premium templates to your cart and purchase them here.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {cart.items.map((item) => (
                <CartTemplateCard
                  key={item.id}
                  item={item}
                  onRemove={handleRemoveItem}
                />
              ))}
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between text-lg font-bold text-slate-900">
                <span>Total</span>
                <span>₹{cart.total}</span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                disabled={checkingOut}
                className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
              >
                {checkingOut ? "Processing..." : "Checkout"}
              </button>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}