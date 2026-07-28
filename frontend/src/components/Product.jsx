import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import AppContext from "../Context/Context";
import axios from "../axios";
import { toast } from "react-toastify";

const Product = () => {
  const { id } = useParams();
  const { addToCart, removeFromCart, cart, refreshData } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [imgLoading, setImgLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`/api/product/${id}`);
        setProduct(res.data);
        if (res.data.imageName) {
          const imgRes = await axios.get(`/api/product/${id}/image`, {
            responseType: "blob",
          });
          setImageUrl(URL.createObjectURL(imgRes.data));
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to load product.");
      } finally {
        setLoading(false);
        setImgLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const deleteProduct = async () => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await axios.delete(`/api/product/${id}`);
      removeFromCart(Number(id));
      toast.success("Product deleted");
      refreshData();
      navigate("/shop");
    } catch {
      toast.error("Failed to delete product.");
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const inCart = cart.some((item) => item.id === product?.id);
  const outOfStock = product && (!product.productAvailable || product.stockQuantity === 0);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "80vh",
        }}
      >
        <div className="spinner" />
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <div style={{ fontSize: "3rem", marginBottom: 16 }}>😕</div>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          Product not found
        </h2>
        <Link to="/shop" className="btn-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--white)", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div
        style={{
          background: "var(--paper)",
          borderBottom: "1px solid var(--border)",
          padding: "14px 48px",
        }}
        className="product-breadcrumb"
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: "0.8rem",
            color: "var(--ash)",
          }}
        >
          <Link to="/shop" style={{ color: "var(--ash)", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.target.style.color = "var(--fire)")}
            onMouseLeave={(e) => (e.target.style.color = "var(--ash)")}>
            Shop
          </Link>
          <i className="bi bi-chevron-right" style={{ fontSize: "0.65rem" }} />
          <span style={{ color: "var(--ash)" }}>{product.category}</span>
          <i className="bi bi-chevron-right" style={{ fontSize: "0.65rem" }} />
          <span style={{ color: "var(--ink)", fontWeight: 500 }}>{product.name}</span>
        </div>
      </div>

      {/* Main */}
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "56px 48px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "start",
        }}
        className="product-main"
      >
        {/* Left: Image */}
        <div style={{ animation: "fadeUp 0.6s var(--ease) both" }}>
          <div
            style={{
              background: "var(--paper)",
              borderRadius: 20,
              overflow: "hidden",
              aspectRatio: "1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {imgLoading && (
              <div className="spinner" style={{ position: "absolute" }} />
            )}
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
                onLoad={() => setImgLoading(false)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  padding: 32,
                  opacity: imgLoading ? 0 : 1,
                  transition: "opacity 0.3s",
                }}
              />
            ) : (
              <div style={{ fontSize: "6rem" }}>🛍️</div>
            )}

            {/* Category tag */}
            <div
              style={{
                position: "absolute",
                top: 16,
                left: 16,
                background: "var(--white)",
                borderRadius: 20,
                padding: "5px 14px",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ink)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              {product.category}
            </div>

            {outOfStock && (
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  background: "var(--ink)",
                  color: "var(--white)",
                  borderRadius: 20,
                  padding: "5px 14px",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Out of Stock
              </div>
            )}
          </div>

          {/* Admin actions */}
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button
              onClick={() => navigate(`/product/update/${id}`)}
              style={{
                flex: 1,
                padding: "12px 0",
                borderRadius: 8,
                border: "1.5px solid var(--border)",
                background: "transparent",
                color: "var(--ink)",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.875rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--ink)";
                e.currentTarget.style.color = "var(--white)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--ink)";
              }}
            >
              <i className="bi bi-pencil" /> Edit Product
            </button>
            <button
              onClick={deleteProduct}
              style={{
                flex: 1,
                padding: "12px 0",
                borderRadius: 8,
                border: "1.5px solid #fee2e2",
                background: "transparent",
                color: "#ef4444",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.875rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#fef2f2";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <i className="bi bi-trash" /> Delete
            </button>
          </div>
        </div>

        {/* Right: Details */}
        <div style={{ animation: "fadeUp 0.6s 0.15s var(--ease) both" }}>
          {/* Brand */}
          <div
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--fire)",
              marginBottom: 10,
            }}
          >
            {product.brand}
          </div>

          {/* Name */}
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "var(--ink)",
              marginBottom: 16,
            }}
          >
            {product.name}
          </h1>

          {/* Meta */}
          <div
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              marginBottom: 28,
              flexWrap: "wrap",
            }}
          >
            {/* Stars placeholder */}
            <div style={{ display: "flex", gap: 2 }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <i
                  key={i}
                  className={`bi ${i < 4 ? "bi-star-fill" : "bi-star"}`}
                  style={{ color: "#F59E0B", fontSize: "0.8rem" }}
                />
              ))}
            </div>
            <span style={{ fontSize: "0.8rem", color: "var(--ash)" }}>
              Listed {new Date(product.releaseDate).toLocaleDateString("en-IN")}
            </span>
            <span
              style={{
                padding: "3px 10px",
                borderRadius: 20,
                fontSize: "0.72rem",
                fontWeight: 600,
                background: outOfStock ? "#fee2e2" : "#dcfce7",
                color: outOfStock ? "#ef4444" : "var(--success)",
              }}
            >
              {outOfStock ? "Out of Stock" : `${product.stockQuantity} In Stock`}
            </span>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: "var(--border)", marginBottom: 28 }} />

          {/* Price */}
          <div style={{ marginBottom: 28 }}>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "2.25rem",
                color: "var(--ink)",
                letterSpacing: "-0.04em",
              }}
            >
              ₹ {product.price?.toLocaleString("en-IN")}
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--ash)", marginTop: 4 }}>
              Inclusive of all taxes
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--ash)",
                marginBottom: 10,
              }}
            >
              Description
            </div>
            <p
              style={{
                fontSize: "0.9375rem",
                color: "var(--ink-soft)",
                lineHeight: 1.8,
              }}
            >
              {product.description}
            </p>
          </div>

          {/* Quantity + Add to cart */}
          {!outOfStock && (
            <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center" }}>
              {/* Qty Control */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1.5px solid var(--border)",
                  borderRadius: 8,
                  overflow: "hidden",
                  height: 52,
                }}
              >
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{
                    width: 44,
                    height: "100%",
                    border: "none",
                    background: "transparent",
                    color: "var(--ink)",
                    fontSize: "1.1rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "var(--paper)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <i className="bi bi-dash" />
                </button>
                <div
                  style={{
                    width: 48,
                    textAlign: "center",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "1rem",
                    borderLeft: "1px solid var(--border)",
                    borderRight: "1px solid var(--border)",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {qty}
                </div>
                <button
                  onClick={() => setQty((q) => Math.min(product.stockQuantity, q + 1))}
                  style={{
                    width: 44,
                    height: "100%",
                    border: "none",
                    background: "transparent",
                    color: "var(--ink)",
                    fontSize: "1.1rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "var(--paper)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <i className="bi bi-plus" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                style={{
                  flex: 1,
                  height: 52,
                  background: "var(--ink)",
                  color: "var(--white)",
                  borderRadius: 8,
                  border: "2px solid var(--ink)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  transition: "all 0.25s var(--ease)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--fire)";
                  e.currentTarget.style.borderColor = "var(--fire)";
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-md)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--ink)";
                  e.currentTarget.style.borderColor = "var(--ink)";
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <i className="bi bi-bag-plus" />
                Add to Cart
              </button>

              {/* Go to Cart */}
              {inCart && (
                <Link
                  to="/cart"
                  style={{
                    height: 52,
                    padding: "0 20px",
                    borderRadius: 8,
                    border: "1.5px solid var(--border)",
                    background: "transparent",
                    color: "var(--ink)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    transition: "all 0.2s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--paper)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <i className="bi bi-bag" /> View Cart
                </Link>
              )}
            </div>
          )}

          {outOfStock && (
            <button
              disabled
              style={{
                width: "100%",
                height: 52,
                background: "var(--paper)",
                color: "var(--ash-light)",
                borderRadius: 8,
                border: "1.5px solid var(--border)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.9375rem",
                cursor: "not-allowed",
                marginBottom: 16,
              }}
            >
              Out of Stock
            </button>
          )}

          {/* Trust signals */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginTop: 24,
            }}
          >
            {[
              { icon: "bi-truck", text: "Free Delivery above ₹999" },
              { icon: "bi-arrow-repeat", text: "30-Day Easy Returns" },
              { icon: "bi-shield-check", text: "100% Authentic" },
              { icon: "bi-credit-card", text: "Secure Payment" },
            ].map(({ icon, text }) => (
              <div
                key={text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 14px",
                  background: "var(--paper)",
                  borderRadius: 8,
                }}
              >
                <i className={`bi ${icon}`} style={{ color: "var(--fire)", fontSize: "1rem" }} />
                <span style={{ fontSize: "0.78rem", fontWeight: 500, color: "var(--ink-soft)" }}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .product-main { grid-template-columns: 1fr !important; gap: 40px !important; padding: 32px 20px !important; }
          .product-breadcrumb { padding: 12px 20px !important; }
        }
      `}</style>
    </div>
  );
};

export default Product;
