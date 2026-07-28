import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AppContext from "../Context/Context";
import CheckoutModal from "./CheckoutModal";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(AppContext);
  const [cartItems, setCartItems] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    setCartItems(cart.map((item) => ({ ...item })));
  }, [cart]);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const increase = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity < item.stockQuantity
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
      )
    );
  };

  const remove = (id) => {
    removeFromCart(id);
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "48px 48px" }} className="cart-wrapper">

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fire)", marginBottom: 6 }}>
            Your Selection
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              letterSpacing: "-0.03em",
              color: "var(--ink)",
            }}
          >
            Shopping Cart
            {itemCount > 0 && (
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 400, fontSize: "1rem", color: "var(--ash)", marginLeft: 12 }}>
                ({itemCount} item{itemCount !== 1 ? "s" : ""})
              </span>
            )}
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div
            style={{
              background: "var(--white)",
              borderRadius: 20,
              padding: "80px 40px",
              textAlign: "center",
              border: "1.5px solid var(--border)",
            }}
          >
            <div style={{ fontSize: "4rem", marginBottom: 20 }}>🛍️</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem", color: "var(--ink)", marginBottom: 10 }}>
              Your cart is empty
            </h2>
            <p style={{ color: "var(--ash)", marginBottom: 32, fontSize: "0.9375rem" }}>
              Looks like you haven't added anything yet.
            </p>
            <Link to="/shop" className="btn-primary">
              <i className="bi bi-bag" /> Start Shopping
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 28, alignItems: "start" }} className="cart-grid">

            {/* Items */}
            <div style={{ background: "var(--white)", borderRadius: 20, border: "1.5px solid var(--border)", overflow: "hidden" }}>
              {/* Table header */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr 1fr auto",
                  gap: 16,
                  padding: "16px 28px",
                  borderBottom: "1px solid var(--border)",
                  background: "var(--paper)",
                }}
                className="cart-table-header"
              >
                {["Product", "Price", "Quantity", "Total", ""].map((h) => (
                  <div
                    key={h}
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--ash)",
                    }}
                  >
                    {h}
                  </div>
                ))}
              </div>

              {/* Items */}
              {cartItems.map((item, idx) => (
                <CartRow
                  key={item.id}
                  item={item}
                  onIncrease={increase}
                  onDecrease={decrease}
                  onRemove={remove}
                  baseUrl={baseUrl}
                  isLast={idx === cartItems.length - 1}
                />
              ))}

              {/* Footer */}
              <div style={{ padding: "20px 28px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Link to="/shop" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: "0.875rem", fontWeight: 500, color: "var(--ash)", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ash)")}>
                  <i className="bi bi-arrow-left" /> Continue Shopping
                </Link>
                <button
                  onClick={() => { clearCart(); setCartItems([]); }}
                  style={{ fontSize: "0.8rem", fontWeight: 500, color: "#ef4444", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, transition: "opacity 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  <i className="bi bi-trash" /> Clear Cart
                </button>
              </div>
            </div>

            {/* Summary */}
            <div style={{ background: "var(--white)", borderRadius: 20, border: "1.5px solid var(--border)", padding: "32px 28px", position: "sticky", top: "calc(var(--nav-h) + 24px)" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.125rem", color: "var(--ink)", marginBottom: 24 }}>
                Order Summary
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
                <Row label="Subtotal" value={`₹ ${total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`} />
                <Row label="Shipping" value={total >= 999 ? "Free" : "₹ 99"} highlight={total >= 999} />
                <Row label="Discount" value="—" />
              </div>

              <div style={{ height: 1, background: "var(--border)", margin: "20px 0" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--ink)" }}>
                  Total
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.375rem", color: "var(--ink)", letterSpacing: "-0.03em" }}>
                  ₹ {(total + (total >= 999 ? 0 : 99)).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>

              <button
                onClick={() => setShowCheckout(true)}
                style={{
                  width: "100%",
                  padding: "16px 0",
                  background: "var(--ink)",
                  color: "var(--white)",
                  borderRadius: 10,
                  border: "2px solid var(--ink)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 700,
                  fontSize: "0.9375rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  transition: "all 0.25s var(--ease)",
                  marginBottom: 12,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--fire)";
                  e.currentTarget.style.borderColor = "var(--fire)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--ink)";
                  e.currentTarget.style.borderColor = "var(--ink)";
                }}
              >
                Proceed to Checkout <i className="bi bi-arrow-right" />
              </button>

              {/* Trust badges */}
              <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 16 }}>
                {["bi-shield-lock", "bi-truck", "bi-arrow-repeat"].map((icon) => (
                  <div key={icon} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <i className={`bi ${icon}`} style={{ fontSize: "1.1rem", color: "var(--ash-light)" }} />
                  </div>
                ))}
              </div>
              <p style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--ash-light)", marginTop: 8 }}>
                Secure · Fast Delivery · Easy Returns
              </p>
            </div>
          </div>
        )}
      </div>

      {showCheckout && (
        <CheckoutModal
          cartItems={cartItems}
          totalPrice={total}
          onClose={() => setShowCheckout(false)}
          onSuccess={() => { clearCart(); setCartItems([]); setShowCheckout(false); }}
        />
      )}

      <style>{`
        @media (max-width: 1024px) {
          .cart-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .cart-wrapper { padding: 28px 20px !important; }
          .cart-table-header { display: none !important; }
        }
      `}</style>
    </div>
  );
};

/* ─── Cart Row ──────────────────────────────────────────────── */
const CartRow = ({ item, onIncrease, onDecrease, onRemove, baseUrl, isLast }) => {
  const [imgSrc, setImgSrc] = useState(`${baseUrl}/api/product/${item.id}/image`);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1fr auto",
        gap: 16,
        padding: "20px 28px",
        borderBottom: isLast ? "none" : "1px solid var(--border)",
        alignItems: "center",
      }}
      className="cart-row"
    >
      {/* Product */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 72, height: 72, borderRadius: 10, overflow: "hidden", background: "var(--paper)", flexShrink: 0 }}>
          <img
            src={imgSrc}
            alt={item.name}
            onError={() => setImgSrc("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Crect width='72' height='72' fill='%23F7F5F2'/%3E%3Ctext x='36' y='44' text-anchor='middle' font-size='28'%3E🛍️%3C/text%3E%3C/svg%3E")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.9375rem", color: "var(--ink)", marginBottom: 3 }}>
            {item.name}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--ash)", fontWeight: 500 }}>
            {item.brand}
          </div>
        </div>
      </div>

      {/* Price */}
      <div style={{ fontWeight: 600, color: "var(--ink)", fontSize: "0.9375rem" }}>
        ₹ {item.price?.toLocaleString("en-IN")}
      </div>

      {/* Qty */}
      <div>
        <div style={{ display: "inline-flex", alignItems: "center", border: "1.5px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
          <button
            onClick={() => onDecrease(item.id)}
            style={{ width: 32, height: 32, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ink)", transition: "background 0.15s" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--paper)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <i className="bi bi-dash" />
          </button>
          <span style={{ width: 32, textAlign: "center", fontWeight: 700, fontSize: "0.875rem", borderLeft: "1px solid var(--border)", borderRight: "1px solid var(--border)", height: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {item.quantity}
          </span>
          <button
            onClick={() => onIncrease(item.id)}
            style={{ width: 32, height: 32, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ink)", transition: "background 0.15s" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--paper)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <i className="bi bi-plus" />
          </button>
        </div>
      </div>

      {/* Total */}
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--ink)" }}>
        ₹ {(item.price * item.quantity).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
      </div>

      {/* Remove */}
      <button
        onClick={() => onRemove(item.id)}
        style={{ width: 34, height: 34, borderRadius: "50%", border: "1.5px solid #fee2e2", background: "transparent", color: "#ef4444", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", transition: "all 0.2s" }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "#fef2f2"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
        title="Remove"
      >
        <i className="bi bi-x-lg" />
      </button>

      <style>{`
        @media (max-width: 768px) {
          .cart-row { grid-template-columns: 1fr auto !important; gap: 10px !important; }
          .cart-row > *:not(:first-child):not(:last-child) { display: none; }
        }
      `}</style>
    </div>
  );
};

const Row = ({ label, value, highlight }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
    <span style={{ fontSize: "0.875rem", color: "var(--ash)" }}>{label}</span>
    <span style={{ fontSize: "0.9375rem", fontWeight: 600, color: highlight ? "var(--success)" : "var(--ink)" }}>
      {value}
    </span>
  </div>
);

export default Cart;
