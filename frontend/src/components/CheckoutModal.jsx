import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CheckoutModal = ({ cartItems, totalPrice, onClose, onSuccess }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);
    setError("");

    const orderItems = cartItems.map((item) => ({
      productId: item.id,
      quantity: item.quantity,
    }));

    try {
      await axios.post(`${baseUrl}/api/orders/place`, {
        customerName: name,
        email,
        items: orderItems,
      });
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        navigate("/");
      }, 2000);
    } catch (err) {
      setError("Failed to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={!submitting ? onClose : undefined}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(13,13,13,0.6)",
          backdropFilter: "blur(4px)",
          animation: "fadeIn 0.25s var(--ease)",
        }}
      />

      {/* Panel */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 680,
          background: "var(--white)",
          borderRadius: "24px 24px 0 0",
          padding: "40px 48px 48px",
          animation: "slideUp 0.35s var(--ease)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
        className="checkout-panel"
      >
        {/* Handle */}
        <div
          style={{
            width: 40,
            height: 4,
            background: "var(--border)",
            borderRadius: 2,
            margin: "0 auto 32px",
          }}
        />

        {success ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "#dcfce7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                fontSize: "2rem",
              }}
            >
              ✅
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.75rem",
                color: "var(--ink)",
                marginBottom: 8,
              }}
            >
              Order Placed!
            </h2>
            <p style={{ color: "var(--ash)", fontSize: "0.9375rem" }}>
              Thank you, {name}. Your order is confirmed.
            </p>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 32 }}>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "1.75rem",
                  letterSpacing: "-0.03em",
                  color: "var(--ink)",
                  marginBottom: 4,
                }}
              >
                Checkout
              </h2>
              <p style={{ color: "var(--ash)", fontSize: "0.875rem" }}>
                Review your items and complete your order.
              </p>
            </div>

            {/* Order Items */}
            <div
              style={{
                background: "var(--paper)",
                borderRadius: 12,
                padding: 20,
                marginBottom: 28,
                maxHeight: 240,
                overflowY: "auto",
              }}
            >
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <img
                      src={`${baseUrl}/api/product/${item.id}/image`}
                      alt={item.name}
                      style={{ width: 44, height: 44, borderRadius: 8, objectFit: "cover", background: "var(--white)" }}
                      onError={(e) => (e.target.style.display = "none")}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--ink)" }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "var(--ash)" }}>
                        Qty: {item.quantity}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--ink)" }}>
                    ₹ {(item.price * item.quantity).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </div>
                </div>
              ))}

              <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 14, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.0625rem", color: "var(--ink)" }}>
                <span>Total</span>
                <span>₹ {totalPrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }} className="checkout-form-grid">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    className="form-control"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <div
                  style={{
                    background: "#fef2f2",
                    border: "1px solid #fee2e2",
                    borderRadius: 8,
                    padding: "12px 16px",
                    color: "#ef4444",
                    fontSize: "0.875rem",
                    marginBottom: 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <i className="bi bi-exclamation-circle" /> {error}
                </div>
              )}

              <div style={{ display: "flex", gap: 12 }}>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  style={{
                    flex: "0 0 auto",
                    padding: "14px 28px",
                    borderRadius: 8,
                    border: "1.5px solid var(--border)",
                    background: "transparent",
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    cursor: "pointer",
                    color: "var(--ink)",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "var(--paper)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    flex: 1,
                    padding: "14px 0",
                    borderRadius: 8,
                    background: submitting ? "var(--ash-light)" : "var(--ink)",
                    color: "var(--white)",
                    border: "none",
                    fontFamily: "var(--font-body)",
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    cursor: submitting ? "wait" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (!submitting) e.currentTarget.style.background = "var(--fire)";
                  }}
                  onMouseLeave={(e) => {
                    if (!submitting) e.currentTarget.style.background = "var(--ink)";
                  }}
                >
                  {submitting ? (
                    <>
                      <div className="spinner spinner-sm" style={{ borderTopColor: "var(--white)", borderColor: "rgba(255,255,255,0.3)" }} />
                      Processing…
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check2-circle" /> Confirm Order
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }
        @media (max-width: 640px) {
          .checkout-panel { padding: 28px 20px 36px !important; }
          .checkout-form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default CheckoutModal;
