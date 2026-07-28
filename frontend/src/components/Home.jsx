import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppContext from "../Context/Context";
import { toast } from "react-toastify";

const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23F7F5F2'/%3E%3Ctext x='100' y='110' text-anchor='middle' font-size='60'%3E🛍️%3C/text%3E%3C/svg%3E";

const toDataURL = (base64, mime = "image/jpeg") => {
  if (!base64) return FALLBACK;
  if (base64.startsWith("data:") || base64.startsWith("http")) return base64;
  return `data:${mime};base64,${base64}`;
};

const categories = ["All", "Laptop", "Headphone", "Mobile", "Electronics", "Toys", "Fashion"];
const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Name A–Z", value: "name_asc" },
];

const Home = ({ selectedCategory }) => {
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    refreshData().finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (selectedCategory) setActiveCategory(selectedCategory);
  }, [selectedCategory]);

  const handleAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  // Filter
  let filtered = data || [];
  if (activeCategory !== "All") {
    filtered = filtered.filter((p) => p.category === activeCategory);
  }
  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
    );
  }

  // Sort
  filtered = [...filtered].sort((a, b) => {
    if (sort === "price_asc") return a.price - b.price;
    if (sort === "price_desc") return b.price - a.price;
    if (sort === "name_asc") return a.name?.localeCompare(b.name);
    return b.id - a.id; // newest
  });

  if (isError) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          gap: 16,
          padding: 40,
        }}
      >
        <div style={{ fontSize: "3rem" }}>⚠️</div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            color: "var(--ink)",
          }}
        >
          Can't reach the server
        </h3>
        <p style={{ color: "var(--ash)" }}>
          Make sure your Spring Boot backend is running on port 8080.
        </p>
        <button
          className="btn-primary"
          onClick={() => {
            setLoading(true);
            refreshData().finally(() => setLoading(false));
          }}
        >
          <i className="bi bi-arrow-clockwise" /> Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--white)", minHeight: "100vh" }}>
      {/* Page Header */}
      <div
        style={{
          background: "var(--paper)",
          borderBottom: "1px solid var(--border)",
          padding: "40px 48px",
        }}
        className="shop-header"
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
            <div>
              <p
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--fire)",
                  marginBottom: 6,
                }}
              >
                Our Collection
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
                Shop All Products
              </h1>
            </div>

            {/* Search + Sort */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ position: "relative" }}>
                <i
                  className="bi bi-search"
                  style={{
                    position: "absolute",
                    left: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--ash-light)",
                    fontSize: "0.875rem",
                  }}
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter products…"
                  className="form-control"
                  style={{ paddingLeft: 38, width: 220 }}
                />
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="form-control form-select"
                style={{ width: 180 }}
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "7px 18px",
                  borderRadius: 20,
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                  border: `1.5px solid ${activeCategory === cat ? "var(--ink)" : "var(--border)"}`,
                  background: activeCategory === cat ? "var(--ink)" : "var(--white)",
                  color: activeCategory === cat ? "var(--white)" : "var(--ink)",
                  cursor: "pointer",
                  transition: "all 0.2s var(--ease)",
                  fontFamily: "var(--font-body)",
                }}
                onMouseEnter={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.borderColor = "var(--ink)";
                    e.currentTarget.style.background = "var(--paper)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.background = "var(--white)";
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 48px" }} className="shop-body">
        {/* Count */}
        {!loading && (
          <p
            style={{
              fontSize: "0.8125rem",
              color: "var(--ash)",
              marginBottom: 24,
              fontWeight: 500,
            }}
          >
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
            {search ? ` matching "${search}"` : ""}
          </p>
        )}

        {loading ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                style={{
                  background: "var(--paper)",
                  borderRadius: 16,
                  height: 340,
                  animation: "pulse 1.5s ease infinite",
                }}
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "80px 0",
              gap: 16,
            }}
          >
            <div style={{ fontSize: "3rem" }}>🔍</div>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                color: "var(--ink)",
                marginBottom: 4,
              }}
            >
              No Products Found
            </h3>
            <p style={{ color: "var(--ash)", fontSize: "0.9375rem" }}>
              Try a different category or search term.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearch("");
              }}
              className="btn-secondary"
              style={{ marginTop: 8 }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={handleAdd}
                delay={idx * 0.03}
                baseUrl={baseUrl}
              />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .shop-header { padding: 28px 20px !important; }
          .shop-body { padding: 24px 20px !important; }
        }
      `}</style>
    </div>
  );
};

/* ─── Product Card ──────────────────────────────────────────── */
const ProductCard = ({ product, onAdd, delay, baseUrl }) => {
  const { id, brand, name, price, productAvailable, imageData, stockQuantity, category } = product;
  const [hovered, setHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(`${baseUrl}/api/product/${id}/image`);

  const outOfStock = !productAvailable || stockQuantity === 0;

  return (
    <div
      style={{
        background: "var(--white)",
        border: `1.5px solid ${hovered ? "transparent" : "var(--border)"}`,
        borderRadius: 16,
        overflow: "hidden",
        transition: "all 0.3s var(--ease)",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "var(--shadow-lg)" : "none",
        animation: `fadeUp 0.5s ${delay}s var(--ease) both`,
        position: "relative",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Badges */}
      <div
        style={{
          position: "absolute",
          top: 12,
          left: 12,
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {outOfStock && (
          <span className="badge badge-ash">Out of Stock</span>
        )}
        {!outOfStock && stockQuantity <= 5 && (
          <span className="badge badge-warning">Only {stockQuantity} left</span>
        )}
      </div>

      {/* Image */}
      <Link to={`/product/${id}`} style={{ display: "block" }}>
        <div
          style={{
            height: 220,
            background: "var(--paper)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={imgSrc}
            alt={name}
            onError={() => setImgSrc(FALLBACK)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.5s var(--ease)",
              transform: hovered ? "scale(1.06)" : "scale(1)",
              filter: outOfStock ? "grayscale(40%) opacity(0.75)" : "none",
            }}
          />
        </div>
      </Link>

      {/* Body */}
      <div style={{ padding: "18px 20px" }}>
        <div
          style={{
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--fire)",
            marginBottom: 4,
          }}
        >
          {brand}
        </div>
        <Link to={`/product/${id}`} style={{ display: "block" }}>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "0.9375rem",
              color: "var(--ink)",
              marginBottom: 14,
              lineHeight: 1.3,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "var(--fire)")}
            onMouseLeave={(e) => (e.target.style.color = "var(--ink)")}
          >
            {name}
          </h3>
        </Link>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.125rem",
                color: "var(--ink)",
                letterSpacing: "-0.02em",
              }}
            >
              ₹ {price?.toLocaleString("en-IN")}
            </div>
          </div>

          <button
            onClick={(e) => onAdd(e, product)}
            disabled={outOfStock}
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              border: `1.5px solid ${outOfStock ? "var(--border)" : "var(--ink)"}`,
              background: hovered && !outOfStock ? "var(--ink)" : "transparent",
              color: hovered && !outOfStock ? "var(--white)" : outOfStock ? "var(--ash-light)" : "var(--ink)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: outOfStock ? "not-allowed" : "pointer",
              transition: "all 0.25s var(--ease)",
              fontSize: "1rem",
            }}
            title={outOfStock ? "Out of stock" : "Add to cart"}
          >
            <i className={outOfStock ? "bi bi-x" : "bi bi-bag-plus"} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
