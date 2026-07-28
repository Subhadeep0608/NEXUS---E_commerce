import React, { useContext, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import AppContext from "../Context/Context";
import { toast } from "react-toastify";

const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23F7F5F2'/%3E%3Ctext x='100' y='110' text-anchor='middle' font-size='60'%3E🛍️%3C/text%3E%3C/svg%3E";

const SearchResults = () => {
  const location = useLocation();
  const { addToCart } = useContext(AppContext);
  const { searchData = [], keyword = "" } = location.state || {};
  const baseUrl = import.meta.env.VITE_BASE_URL;

  const [sort, setSort] = useState("newest");

  const handleAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.productAvailable || product.stockQuantity === 0) return;
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  let sorted = [...searchData];
  if (sort === "price_asc") sorted.sort((a, b) => a.price - b.price);
  else if (sort === "price_desc") sorted.sort((a, b) => b.price - a.price);
  else if (sort === "name_asc") sorted.sort((a, b) => a.name?.localeCompare(b.name));

  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--border)", padding: "40px 48px" }} className="sr-header">
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.78rem", color: "var(--ash)", marginBottom: 16 }}>
            <Link to="/shop" style={{ color: "var(--ash)", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.target.style.color = "var(--fire)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--ash)")}>
              Shop
            </Link>
            <i className="bi bi-chevron-right" style={{ fontSize: "0.65rem" }} />
            <span style={{ color: "var(--ink)" }}>Search Results</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
            <div>
              <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", letterSpacing: "-0.03em", color: "var(--ink)" }}>
                Results for{" "}
                <span style={{ color: "var(--fire)" }}>"{keyword}"</span>
              </h1>
              <p style={{ color: "var(--ash)", fontSize: "0.875rem", marginTop: 6 }}>
                {sorted.length} product{sorted.length !== 1 ? "s" : ""} found
              </p>
            </div>

            {sorted.length > 0 && (
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="form-control form-select"
                style={{ width: 200 }}
              >
                <option value="newest">Sort: Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name_asc">Name A–Z</option>
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 48px" }} className="sr-body">
        {sorted.length === 0 ? (
          <div style={{ background: "var(--white)", borderRadius: 20, border: "1.5px solid var(--border)", padding: "80px 40px", textAlign: "center" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: 20 }}>🔍</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem", color: "var(--ink)", marginBottom: 10 }}>
              No results for "{keyword}"
            </h2>
            <p style={{ color: "var(--ash)", marginBottom: 8, fontSize: "0.9375rem" }}>
              Try a different search term or browse all products.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
              <Link to="/shop" className="btn-primary">
                <i className="bi bi-grid" /> Browse All Products
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
            {sorted.map((product, idx) => (
              <SearchProductCard
                key={product.id}
                product={product}
                onAdd={handleAdd}
                delay={idx * 0.04}
                baseUrl={baseUrl}
                keyword={keyword}
              />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .sr-header { padding: 24px 20px !important; }
          .sr-body { padding: 24px 20px !important; }
        }
      `}</style>
    </div>
  );
};

const SearchProductCard = ({ product, onAdd, delay, baseUrl, keyword }) => {
  const { id, brand, name, price, productAvailable, stockQuantity } = product;
  const [hovered, setHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(`${baseUrl}/api/product/${id}/image`);
  const outOfStock = !productAvailable || stockQuantity === 0;

  // Highlight matching text
  const highlight = (text, query) => {
    if (!query || !text) return text;
    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} style={{ background: "rgba(232,64,28,0.15)", color: "var(--fire)", borderRadius: 2, padding: "0 1px" }}>
          {part}
        </mark>
      ) : part
    );
  };

  return (
    <div
      style={{
        background: "var(--white)", border: `1.5px solid ${hovered ? "transparent" : "var(--border)"}`,
        borderRadius: 16, overflow: "hidden", transition: "all 0.3s var(--ease)",
        transform: hovered ? "translateY(-4px)" : "none", boxShadow: hovered ? "var(--shadow-lg)" : "none",
        animation: `fadeUp 0.5s ${delay}s var(--ease) both`, position: "relative",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {outOfStock && (
        <div style={{ position: "absolute", top: 12, left: 12, zIndex: 2 }}>
          <span className="badge badge-ash">Out of Stock</span>
        </div>
      )}

      <Link to={`/product/${id}`} style={{ display: "block" }}>
        <div style={{ height: 200, background: "var(--paper)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img
            src={imgSrc} alt={name}
            onError={() => setImgSrc(FALLBACK)}
            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s var(--ease)", transform: hovered ? "scale(1.06)" : "scale(1)", filter: outOfStock ? "grayscale(40%) opacity(0.75)" : "none" }}
          />
        </div>
      </Link>

      <div style={{ padding: "16px 20px" }}>
        <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--fire)", marginBottom: 4 }}>
          {brand}
        </div>
        <Link to={`/product/${id}`}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.9375rem", color: "var(--ink)", marginBottom: 14, lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {highlight(name, keyword)}
          </h3>
        </Link>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.125rem", color: "var(--ink)", letterSpacing: "-0.02em" }}>
            ₹ {price?.toLocaleString("en-IN")}
          </div>
          <button
            onClick={(e) => onAdd(e, product)}
            disabled={outOfStock}
            style={{ width: 40, height: 40, borderRadius: "50%", border: `1.5px solid ${outOfStock ? "var(--border)" : "var(--ink)"}`, background: hovered && !outOfStock ? "var(--ink)" : "transparent", color: hovered && !outOfStock ? "var(--white)" : outOfStock ? "var(--ash-light)" : "var(--ink)", display: "flex", alignItems: "center", justifyContent: "center", cursor: outOfStock ? "not-allowed" : "pointer", transition: "all 0.25s var(--ease)", fontSize: "1rem" }}
            title={outOfStock ? "Out of stock" : "Add to cart"}
          >
            <i className={outOfStock ? "bi bi-x" : "bi bi-bag-plus"} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
