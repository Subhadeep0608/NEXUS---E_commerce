import React, { useState, useRef, useEffect, useContext } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import AppContext from "../Context/Context";

const Navbar = ({ onSelectCategory }) => {
  const { cart } = useContext(AppContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  const searchRef = useRef(null);
  const navRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const baseUrl = import.meta.env.VITE_BASE_URL;

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const categories = [
    { name: "Laptop", icon: "bi-laptop" },
    { name: "Headphone", icon: "bi-headphones" },
    { name: "Mobile", icon: "bi-phone" },
    { name: "Electronics", icon: "bi-cpu" },
    { name: "Toys", icon: "bi-stars" },
    { name: "Fashion", icon: "bi-bag" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setIsLoading(true);
    setSearchOpen(false);
    try {
      const res = await axios.get(
        `${baseUrl}/api/products/search?keyword=${encodeURIComponent(input)}`
      );
      navigate("/search-results", { state: { searchData: res.data, keyword: input } });
      setInput("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategorySelect = (cat) => {
    onSelectCategory(cat);
    setCatOpen(false);
    setMenuOpen(false);
    navigate("/shop");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: "var(--nav-h)",
          display: "flex",
          alignItems: "center",
          background: scrolled ? "rgba(255,255,255,0.97)" : "var(--white)",
          borderBottom: `1px solid ${scrolled ? "var(--border)" : "var(--border)"}`,
          backdropFilter: scrolled ? "blur(12px)" : "none",
          transition: "all 0.3s var(--ease)",
          boxShadow: scrolled ? "var(--shadow-sm)" : "none",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1400,
            margin: "0 auto",
            padding: "0 48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "1.375rem",
              letterSpacing: "-0.04em",
              color: "var(--ink)",
              flexShrink: 0,
            }}
          >
            NEXUS
            <span style={{ color: "var(--fire)" }}>.</span>
          </Link>

          {/* Desktop Nav Links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              flex: 1,
              justifyContent: "center",
            }}
            className="nav-desktop-links"
          >
            <NavLink to="/shop" active={isActive("/shop")}>
              Shop
            </NavLink>

            {/* Categories Dropdown */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setCatOpen(!catOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "8px 14px",
                  borderRadius: 6,
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: catOpen ? "var(--fire)" : "var(--ink)",
                  background: catOpen ? "var(--paper)" : "transparent",
                  transition: "all 0.2s",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                }}
              >
                Categories
                <i
                  className="bi bi-chevron-down"
                  style={{
                    fontSize: "0.65rem",
                    transform: catOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s",
                  }}
                />
              </button>

              {catOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "var(--white)",
                    border: "1.5px solid var(--border)",
                    borderRadius: 12,
                    boxShadow: "var(--shadow-xl)",
                    padding: 8,
                    minWidth: 220,
                    animation: "fadeUp 0.2s var(--ease) both",
                  }}
                >
                  <div
                    style={{
                      padding: "8px 12px",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--ash)",
                      borderBottom: "1px solid var(--border)",
                      marginBottom: 4,
                    }}
                  >
                    Browse by Category
                  </div>
                  <button
                    onClick={() => handleCategorySelect("")}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "9px 12px",
                      borderRadius: 6,
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      color: "var(--fire)",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "var(--font-body)",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => (e.target.style.background = "var(--paper)")}
                    onMouseLeave={(e) => (e.target.style.background = "transparent")}
                  >
                    ✦ All Products
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => handleCategorySelect(cat.name)}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "9px 12px",
                        borderRadius: 6,
                        fontSize: "0.875rem",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        color: "var(--ink)",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "var(--font-body)",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--paper)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <i className={`bi ${cat.icon}`} style={{ fontSize: "0.9rem", color: "var(--ash)" }} />
                      {cat.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/orders" active={isActive("/orders")}>
              Orders
            </NavLink>
            <NavLink to="/add_product" active={isActive("/add_product")}>
              Add Product
            </NavLink>
          </div>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            {/* Search button */}
            <button
              onClick={() => setSearchOpen(true)}
              style={{
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 8,
                border: "1.5px solid var(--border)",
                background: "transparent",
                color: "var(--ink)",
                fontSize: "1rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--ink)";
                e.currentTarget.style.color = "var(--white)";
                e.currentTarget.style.borderColor = "var(--ink)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--ink)";
                e.currentTarget.style.borderColor = "var(--border)";
              }}
              aria-label="Search"
            >
              <i className="bi bi-search" />
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              style={{
                position: "relative",
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 8,
                border: "1.5px solid var(--border)",
                color: "var(--ink)",
                fontSize: "1rem",
                transition: "all 0.2s",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--ink)";
                e.currentTarget.style.color = "var(--white)";
                e.currentTarget.style.borderColor = "var(--ink)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--ink)";
                e.currentTarget.style.borderColor = "var(--border)";
              }}
              aria-label="Cart"
            >
              <i className="bi bi-bag" />
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -6,
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: "var(--fire)",
                    color: "var(--white)",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px solid var(--white)",
                  }}
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="nav-hamburger"
              style={{
                width: 40,
                height: 40,
                display: "none",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 8,
                border: "1.5px solid var(--border)",
                background: "transparent",
                cursor: "pointer",
                fontSize: "1.1rem",
                color: "var(--ink)",
              }}
              aria-label="Menu"
            >
              <i className={menuOpen ? "bi bi-x-lg" : "bi bi-list"} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "var(--nav-h)",
            left: 0,
            right: 0,
            bottom: 0,
            background: "var(--white)",
            zIndex: 999,
            padding: 24,
            overflowY: "auto",
            animation: "fadeIn 0.2s var(--ease)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {[
              { to: "/shop", label: "Shop" },
              { to: "/orders", label: "Orders" },
              { to: "/add_product", label: "Add Product" },
              { to: "/cart", label: `Cart (${cartCount})` },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: "16px 0",
                  borderBottom: "1px solid var(--border)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "1.25rem",
                  color: "var(--ink)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                {label}
                <i className="bi bi-arrow-right" style={{ fontSize: "1rem" }} />
              </Link>
            ))}
          </div>

          <div style={{ marginTop: 24 }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--ash)",
                marginBottom: 12,
              }}
            >
              Categories
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => handleCategorySelect(cat.name)}
                  style={{
                    padding: "12px 16px",
                    border: "1.5px solid var(--border)",
                    borderRadius: 8,
                    background: "transparent",
                    textAlign: "left",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "var(--ink)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <i className={`bi ${cat.icon}`} style={{ color: "var(--fire)" }} />
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSearch} style={{ marginTop: 24, display: "flex", gap: 8 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search products…"
              className="form-control"
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn-primary" style={{ padding: "12px 20px" }}>
              <i className="bi bi-search" />
            </button>
          </form>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            background: "rgba(13,13,13,0.6)",
            backdropFilter: "blur(4px)",
            animation: "fadeIn 0.2s var(--ease)",
          }}
          onClick={(e) => e.target === e.currentTarget && setSearchOpen(false)}
        >
          <div
            style={{
              background: "var(--white)",
              padding: "32px 48px",
              animation: "fadeUp 0.25s var(--ease)",
            }}
          >
            <div
              style={{
                maxWidth: 800,
                margin: "0 auto",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <i className="bi bi-search" style={{ fontSize: "1.25rem", color: "var(--ash)" }} />
              <form onSubmit={handleSearch} style={{ flex: 1 }}>
                <input
                  ref={searchRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Search products, brands, categories…"
                  style={{
                    width: "100%",
                    border: "none",
                    outline: "none",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.5rem",
                    fontWeight: 500,
                    color: "var(--ink)",
                    background: "transparent",
                  }}
                />
              </form>
              {isLoading ? (
                <div className="spinner spinner-sm" />
              ) : (
                <button
                  onClick={() => setSearchOpen(false)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1.5px solid var(--border)",
                    background: "transparent",
                    color: "var(--ink)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.9rem",
                  }}
                >
                  <i className="bi bi-x-lg" />
                </button>
              )}
            </div>
            <div
              style={{
                maxWidth: 800,
                margin: "12px auto 0",
                paddingLeft: "calc(1.25rem + 16px)",
                fontSize: "0.8rem",
                color: "var(--ash)",
              }}
            >
              Press Enter to search · Esc to close
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop-links { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
        @media (max-width: 640px) {
          nav > div { padding: 0 20px !important; }
        }
      `}</style>

      {/* Click-outside for categories */}
      {catOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 999 }}
          onClick={() => setCatOpen(false)}
        />
      )}
    </>
  );
};

const NavLink = ({ to, active, children }) => (
  <Link
    to={to}
    style={{
      padding: "8px 14px",
      borderRadius: 6,
      fontSize: "0.875rem",
      fontWeight: active ? 600 : 500,
      color: active ? "var(--fire)" : "var(--ink)",
      background: active ? "var(--paper)" : "transparent",
      transition: "all 0.2s",
      display: "inline-block",
    }}
    onMouseEnter={(e) => {
      if (!active) e.currentTarget.style.background = "var(--paper)";
    }}
    onMouseLeave={(e) => {
      if (!active) e.currentTarget.style.background = "transparent";
    }}
  >
    {children}
  </Link>
);

export default Navbar;
