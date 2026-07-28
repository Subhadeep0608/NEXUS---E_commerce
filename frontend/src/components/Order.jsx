// import React, { useEffect, useState } from "react";
// import axios from "../axios";
// import { Link } from "react-router-dom";

// const Order = () => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const baseUrl = import.meta.env.VITE_BASE_URL;

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     axios
//       .get("/api/orders")
//       .then((res) => setOrders(res.data || []))
//       .catch(() => setError("Unable to fetch orders. Please check your backend connection."))
//       .finally(() => setLoading(false));
//   }, []);

//   const statusColor = (status) => {
//     switch ((status || "").toLowerCase()) {
//       case "delivered":  return { bg: "#dcfce7", color: "#16a34a" };
//       case "shipped":    return { bg: "#dbeafe", color: "#1d4ed8" };
//       case "cancelled":  return { bg: "#fee2e2", color: "#dc2626" };
//       case "pending":
//       default:           return { bg: "#fef3c7", color: "#d97706" };
//     }
//   };

//   const statusIcon = (status) => {
//     switch ((status || "").toLowerCase()) {
//       case "delivered":  return "bi-check-circle-fill";
//       case "shipped":    return "bi-truck";
//       case "cancelled":  return "bi-x-circle-fill";
//       default:           return "bi-clock-history";
//     }
//   };

//   return (
//     <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
//       <div style={{ maxWidth: 1000, margin: "0 auto", padding: "48px 48px" }} className="orders-wrapper">

//         {/* Header */}
//         <div style={{ marginBottom: 40 }}>
//           <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fire)", marginBottom: 6 }}>
//             Your History
//           </p>
//           <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", letterSpacing: "-0.03em", color: "var(--ink)" }}>
//             Order History
//           </h1>
//         </div>

//         {/* States */}
//         {loading && (
//           <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//             {Array.from({ length: 3 }).map((_, i) => (
//               <div key={i} style={{ height: 120, background: "var(--white)", borderRadius: 16, border: "1.5px solid var(--border)", animation: "pulse 1.5s ease infinite" }} />
//             ))}
//           </div>
//         )}

//         {!loading && error && (
//           <div style={{ background: "var(--white)", borderRadius: 20, border: "1.5px solid var(--border)", padding: "60px 40px", textAlign: "center" }}>
//             <div style={{ fontSize: "2.5rem", marginBottom: 16 }}>⚠️</div>
//             <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--ink)", marginBottom: 8 }}>Something went wrong</h3>
//             <p style={{ color: "var(--ash)", fontSize: "0.9rem", marginBottom: 24 }}>{error}</p>
//             <button className="btn-primary" onClick={() => window.location.reload()}>
//               <i className="bi bi-arrow-clockwise" /> Retry
//             </button>
//           </div>
//         )}

//         {!loading && !error && orders.length === 0 && (
//           <div style={{ background: "var(--white)", borderRadius: 20, border: "1.5px solid var(--border)", padding: "80px 40px", textAlign: "center" }}>
//             <div style={{ fontSize: "3.5rem", marginBottom: 20 }}>📦</div>
//             <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem", color: "var(--ink)", marginBottom: 10 }}>
//               No orders yet
//             </h2>
//             <p style={{ color: "var(--ash)", marginBottom: 32, fontSize: "0.9375rem" }}>
//               When you place an order, it will appear here.
//             </p>
//             <Link to="/shop" className="btn-primary">
//               <i className="bi bi-bag" /> Start Shopping
//             </Link>
//           </div>
//         )}

//         {!loading && !error && orders.length > 0 && (
//           <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//             {orders.map((order, idx) => {
//               const { bg, color } = statusColor(order.status);
//               const icon = statusIcon(order.status);
//               const total = order.totalAmount ?? order.total ?? order.orderItems?.reduce(
//                 (sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0
//               ) ?? 0;

//               return (
//                 <div
//                   key={order.id || idx}
//                   style={{
//                     background: "var(--white)",
//                     border: "1.5px solid var(--border)",
//                     borderRadius: 16,
//                     overflow: "hidden",
//                     animation: `fadeUp 0.5s ${idx * 0.05}s var(--ease) both`,
//                     transition: "box-shadow 0.3s, border-color 0.3s",
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.boxShadow = "var(--shadow-md)";
//                     e.currentTarget.style.borderColor = "transparent";
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.boxShadow = "none";
//                     e.currentTarget.style.borderColor = "var(--border)";
//                   }}
//                 >
//                   {/* Order Header */}
//                   <div style={{ padding: "20px 28px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, background: "var(--paper)" }}>
//                     <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
//                       <div>
//                         <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ash)", marginBottom: 2 }}>
//                           Order ID
//                         </div>
//                         <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--ink)" }}>
//                           #{String(order.id || idx + 1).padStart(5, "0")}
//                         </div>
//                       </div>

//                       {order.customerName && (
//                         <div>
//                           <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ash)", marginBottom: 2 }}>
//                             Customer
//                           </div>
//                           <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--ink)" }}>
//                             {order.customerName}
//                           </div>
//                         </div>
//                       )}

//                       {order.orderDate && (
//                         <div>
//                           <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ash)", marginBottom: 2 }}>
//                             Date
//                           </div>
//                           <div style={{ fontWeight: 500, fontSize: "0.875rem", color: "var(--ink-soft)" }}>
//                             {new Date(order.orderDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
//                           </div>
//                         </div>
//                       )}
//                     </div>

//                     <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
//                       {/* Status badge */}
//                       <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 20, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.04em", background: bg, color }}>
//                         <i className={`bi ${icon}`} style={{ fontSize: "0.75rem" }} />
//                         {order.status || "Pending"}
//                       </span>

//                       {/* Total */}
//                       <div style={{ textAlign: "right" }}>
//                         <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ash)", marginBottom: 2 }}>
//                           Total
//                         </div>
//                         <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.125rem", color: "var(--ink)", letterSpacing: "-0.02em" }}>
//                           ₹ {Number(total).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Order Items */}
//                   {order.orderItems && order.orderItems.length > 0 && (
//                     <div style={{ padding: "16px 28px" }}>
//                       <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
//                         {order.orderItems.map((item, i) => (
//                           <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                             <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                               <div style={{ width: 44, height: 44, borderRadius: 8, background: "var(--paper)", overflow: "hidden", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>
//                                 {item.productId && (
//                                   <img
//                                     src={`${baseUrl}/api/product/${item.productId}/image`}
//                                     alt={item.productName || "Product"}
//                                     style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                                     onError={(e) => {
//                                       e.target.style.display = "none";
//                                       e.target.nextSibling && (e.target.nextSibling.style.display = "block");
//                                     }}
//                                   />
//                                 )}
//                               </div>
//                               <div>
//                                 <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--ink)" }}>
//                                   {item.productName || `Product #${item.productId}`}
//                                 </div>
//                                 <div style={{ fontSize: "0.75rem", color: "var(--ash)" }}>
//                                   Qty: {item.quantity}
//                                   {item.price && ` · ₹ ${Number(item.price).toLocaleString("en-IN")} each`}
//                                 </div>
//                               </div>
//                             </div>
//                             {item.price && (
//                               <div style={{ fontWeight: 700, color: "var(--ink)", fontSize: "0.9375rem" }}>
//                                 ₹ {(item.price * item.quantity).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
//                               </div>
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       <style>{`
//         @media (max-width: 640px) {
//           .orders-wrapper { padding: 28px 20px !important; }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Order;

import React, { useEffect, useState } from "react";
import axios from "../axios";
import { Link } from "react-router-dom";

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    window.scrollTo(0, 0);
    axios
      .get("/api/orders")
      .then((res) => setOrders(res.data || []))
      .catch(() => setError("Unable to fetch orders. Please check your backend connection."))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = (status) => {
    switch ((status || "").toLowerCase()) {
      case "delivered":  return { bg: "#dcfce7", color: "#16a34a" };
      case "shipped":    return { bg: "#dbeafe", color: "#1d4ed8" };
      case "cancelled":  return { bg: "#fee2e2", color: "#dc2626" };
      case "placed":
      case "pending":
      default:           return { bg: "#fef3c7", color: "#d97706" };
    }
  };

  const statusIcon = (status) => {
    switch ((status || "").toLowerCase()) {
      case "delivered":  return "bi-check-circle-fill";
      case "shipped":    return "bi-truck";
      case "cancelled":  return "bi-x-circle-fill";
      case "placed":     return "bi-bag-check-fill";
      default:           return "bi-clock-history";
    }
  };

  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "48px 48px" }} className="orders-wrapper">

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fire)", marginBottom: 6 }}>
            Your History
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", letterSpacing: "-0.03em", color: "var(--ink)" }}>
            Order History
          </h1>
        </div>

        {/* States */}
        {loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} style={{ height: 120, background: "var(--white)", borderRadius: 16, border: "1.5px solid var(--border)", animation: "pulse 1.5s ease infinite" }} />
            ))}
          </div>
        )}

        {!loading && error && (
          <div style={{ background: "var(--white)", borderRadius: 20, border: "1.5px solid var(--border)", padding: "60px 40px", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: 16 }}>⚠️</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--ink)", marginBottom: 8 }}>Something went wrong</h3>
            <p style={{ color: "var(--ash)", fontSize: "0.9rem", marginBottom: 24 }}>{error}</p>
            <button className="btn-primary" onClick={() => window.location.reload()}>
              <i className="bi bi-arrow-clockwise" /> Retry
            </button>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div style={{ background: "var(--white)", borderRadius: 20, border: "1.5px solid var(--border)", padding: "80px 40px", textAlign: "center" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: 20 }}>📦</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem", color: "var(--ink)", marginBottom: 10 }}>
              No orders yet
            </h2>
            <p style={{ color: "var(--ash)", marginBottom: 32, fontSize: "0.9375rem" }}>
              When you place an order, it will appear here.
            </p>
            <Link to="/shop" className="btn-primary">
              <i className="bi bi-bag" /> Start Shopping
            </Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {orders.map((order, idx) => {
              const { bg, color } = statusColor(order.status);
              const icon = statusIcon(order.status);
              // Backend doesn't send a top-level order total — sum it from line items.
              const total = order.items?.reduce(
                (sum, item) => sum + (item.totalPrice || 0), 0
              ) ?? 0;

              return (
                <div
                  key={order.orderId || idx}
                  style={{
                    background: "var(--white)",
                    border: "1.5px solid var(--border)",
                    borderRadius: 16,
                    overflow: "hidden",
                    animation: `fadeUp 0.5s ${idx * 0.05}s var(--ease) both`,
                    transition: "box-shadow 0.3s, border-color 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "var(--shadow-md)";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "var(--border)";
                  }}
                >
                  {/* Order Header */}
                  <div style={{ padding: "20px 28px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, background: "var(--paper)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                      <div>
                        <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ash)", marginBottom: 2 }}>
                          Order ID
                        </div>
                        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--ink)" }}>
                          #{order.orderId || idx + 1}
                        </div>
                      </div>

                      {order.CustomerName && (
                        <div>
                          <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ash)", marginBottom: 2 }}>
                            Customer
                          </div>
                          <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--ink)" }}>
                            {order.CustomerName.trim()}
                          </div>
                        </div>
                      )}

                      {order.orderDate && (
                        <div>
                          <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ash)", marginBottom: 2 }}>
                            Date
                          </div>
                          <div style={{ fontWeight: 500, fontSize: "0.875rem", color: "var(--ink-soft)" }}>
                            {new Date(order.orderDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                          </div>
                        </div>
                      )}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      {/* Status badge */}
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 20, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.04em", background: bg, color }}>
                        <i className={`bi ${icon}`} style={{ fontSize: "0.75rem" }} />
                        {order.status || "Pending"}
                      </span>

                      {/* Total */}
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ash)", marginBottom: 2 }}>
                          Total
                        </div>
                        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.125rem", color: "var(--ink)", letterSpacing: "-0.02em" }}>
                          ₹ {Number(total).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  {order.items && order.items.length > 0 && (
                    <div style={{ padding: "16px 28px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {order.items.map((item, i) => {
                          const unitPrice = item.quantity ? item.totalPrice / item.quantity : item.totalPrice;
                          return (
                            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                <div style={{ width: 44, height: 44, borderRadius: 8, background: "var(--paper)", overflow: "hidden", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>
                                  {item.productId && (
                                    <img
                                      src={`${baseUrl}/api/product/${item.productId}/image`}
                                      alt={item.productName || "Product"}
                                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                      onError={(e) => {
                                        e.target.style.display = "none";
                                        e.target.nextSibling && (e.target.nextSibling.style.display = "block");
                                      }}
                                    />
                                  )}
                                </div>
                                <div>
                                  <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--ink)" }}>
                                    {item.productName || `Product #${item.productId}`}
                                  </div>
                                  <div style={{ fontSize: "0.75rem", color: "var(--ash)" }}>
                                    Qty: {item.quantity}
                                    {item.totalPrice != null && ` · ₹ ${Number(unitPrice).toLocaleString("en-IN")} each`}
                                  </div>
                                </div>
                              </div>
                              {item.totalPrice != null && (
                                <div style={{ fontWeight: 700, color: "var(--ink)", fontSize: "0.9375rem" }}>
                                  ₹ {Number(item.totalPrice).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .orders-wrapper { padding: 28px 20px !important; }
        }
      `}</style>
    </div>
  );
};

export default Order;
