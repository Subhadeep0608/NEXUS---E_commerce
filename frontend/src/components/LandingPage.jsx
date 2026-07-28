import React, { useState, useEffect, useContext, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppContext from "../Context/Context";

/* ─── Marquee Ticker ───────────────────────────────────────── */
const Ticker = () => {
  const items = [
    "Free Shipping on Orders Over ₹999",
    "New Arrivals Every Week",
    "30-Day Return Policy",
    "Secure Payments",
    "Exclusive Member Deals",
    "Premium Quality Guaranteed",
  ];
  const repeated = [...items, ...items];
  return (
    <div
      style={{
        background: "var(--ink)",
        color: "var(--white)",
        height: 36,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 0,
          animation: "marquee 28s linear infinite",
          whiteSpace: "nowrap",
        }}
      >
        {repeated.map((t, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              fontSize: "0.72rem",
              fontWeight: 500,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "0 48px",
            }}
          >
            {t}
            <span style={{ marginLeft: 48, color: "var(--fire)", fontWeight: 800 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

/* ─── Landing Navbar ───────────────────────────────────────── */
const LandingNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 36,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 68,
        display: "flex",
        alignItems: "center",
        background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        transition: "all 0.4s var(--ease)",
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
        }}
      >
        {/* Logo */}
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "1.375rem",
            letterSpacing: "-0.04em",
            color: scrolled ? "var(--ink)" : "var(--white)",
            transition: "color 0.3s",
          }}
        >
          NEXUS<span style={{ color: "var(--fire)" }}>.</span>
        </span>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="landing-nav-links">
          {["features", "categories", "testimonials"].map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                background: "none",
                border: "none",
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: scrolled ? "var(--ink)" : "rgba(255,255,255,0.85)",
                cursor: "pointer",
                textTransform: "capitalize",
                letterSpacing: "0.01em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = scrolled ? "var(--fire)" : "var(--white)")}
              onMouseLeave={(e) => (e.target.style.color = scrolled ? "var(--ink)" : "rgba(255,255,255,0.85)")}
            >
              {id === "features" ? "Why Us" : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link
            to="/shop"
            style={{
              padding: "10px 24px",
              borderRadius: 6,
              background: "var(--fire)",
              color: "var(--white)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "0.875rem",
              letterSpacing: "0.03em",
              transition: "all 0.2s",
              border: "2px solid var(--fire)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--fire-hover)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--fire)";
              e.currentTarget.style.transform = "none";
            }}
          >
            Shop Now
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="landing-hamburger"
            style={{
              display: "none",
              width: 40,
              height: 40,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 8,
              border: `1.5px solid ${scrolled ? "var(--border)" : "rgba(255,255,255,0.3)"}`,
              background: "transparent",
              color: scrolled ? "var(--ink)" : "var(--white)",
              cursor: "pointer",
              fontSize: "1.1rem",
            }}
          >
            <i className={menuOpen ? "bi bi-x-lg" : "bi bi-list"} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: 68,
            left: 0,
            right: 0,
            background: "var(--white)",
            borderBottom: "1px solid var(--border)",
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {["features", "categories", "testimonials"].map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                background: "none",
                border: "none",
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
                fontWeight: 500,
                color: "var(--ink)",
                cursor: "pointer",
                textAlign: "left",
                padding: "8px 0",
                borderBottom: "1px solid var(--border)",
                textTransform: "capitalize",
              }}
            >
              {id === "features" ? "Why Us" : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .landing-nav-links { display: none !important; }
          .landing-hamburger { display: flex !important; }
        }
        @media (max-width: 640px) {
          nav > div > div:first-child { padding: 0 20px !important; }
        }
      `}</style>
    </nav>
  );
};

/* ─── Hero Section ─────────────────────────────────────────── */
const Hero = () => {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "var(--ink)",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 104,
      }}
    >
      {/* Decorative Background Elements */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(232,64,28,0.18) 0%, transparent 70%)",
          transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
          transition: "transform 0.8s var(--ease)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          left: "-10%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(232,64,28,0.10) 0%, transparent 70%)",
          transform: `translate(${-mousePos.x * 0.3}px, ${-mousePos.y * 0.3}px)`,
          transition: "transform 1s var(--ease)",
          pointerEvents: "none",
        }}
      />
      {/* Grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      {/* Floating badge */}
      <div
        style={{
          position: "absolute",
          top: 140,
          right: "10%",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 12,
          padding: "12px 20px",
          animation: "fadeUp 0.8s 0.8s var(--ease) both",
        }}
        className="hero-badge"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#22A05A",
              animation: "pulse 2s infinite",
            }}
          />
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.78rem", fontWeight: 500 }}>
            New arrivals live
          </span>
        </div>
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 48px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="hero-grid"
      >
        {/* Left: Text */}
        <div>
          <div style={{ animation: "fadeUp 0.7s 0.1s var(--ease) both" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--fire)",
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 28,
                  height: 2,
                  background: "var(--fire)",
                }}
              />
              Premium Collection 2025
            </span>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1.0,
              color: "var(--white)",
              animation: "fadeUp 0.7s 0.2s var(--ease) both",
              marginBottom: 28,
            }}
          >
            Shop the
            <br />
            <span style={{ color: "var(--fire)" }}>Future</span>
            <br />
            Today.
          </h1>

          <p
            style={{
              fontSize: "1.0625rem",
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.75,
              maxWidth: 480,
              animation: "fadeUp 0.7s 0.35s var(--ease) both",
              marginBottom: 40,
              fontWeight: 300,
            }}
          >
            Discover curated electronics, fashion, and lifestyle products. 
            Handpicked for quality, delivered with precision.
          </p>

          <div
            style={{
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
              animation: "fadeUp 0.7s 0.45s var(--ease) both",
            }}
          >
            <Link
              to="/shop"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "var(--fire)",
                color: "var(--white)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.9375rem",
                letterSpacing: "0.02em",
                padding: "16px 36px",
                borderRadius: 6,
                border: "2px solid var(--fire)",
                transition: "all 0.25s var(--ease)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--fire-hover)";
                e.currentTarget.style.borderColor = "var(--fire-hover)";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,64,28,0.35)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--fire)";
                e.currentTarget.style.borderColor = "var(--fire)";
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Shop Now
              <i className="bi bi-arrow-right" />
            </Link>

            <button
              onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "transparent",
                color: "rgba(255,255,255,0.8)",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.9375rem",
                padding: "14px 32px",
                borderRadius: 6,
                border: "2px solid rgba(255,255,255,0.18)",
                cursor: "pointer",
                transition: "all 0.25s var(--ease)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)";
                e.currentTarget.style.color = "var(--white)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
                e.currentTarget.style.color = "rgba(255,255,255,0.8)";
              }}
            >
              Explore Products
            </button>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: 40,
              marginTop: 56,
              paddingTop: 32,
              borderTop: "1px solid rgba(255,255,255,0.1)",
              animation: "fadeUp 0.7s 0.55s var(--ease) both",
            }}
          >
            {[
              { num: "10K+", label: "Products" },
              { num: "50K+", label: "Happy Customers" },
              { num: "4.9★", label: "Avg. Rating" },
            ].map(({ num, label }) => (
              <div key={label}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.5rem",
                    color: "var(--white)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {num}
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "rgba(255,255,255,0.45)",
                    fontWeight: 500,
                    letterSpacing: "0.05em",
                    marginTop: 2,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visual */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            animation: "fadeUp 0.8s 0.3s var(--ease) both",
          }}
          className="hero-visual"
        >
          <div
            style={{
              position: "relative",
              width: 420,
              height: 480,
            }}
          >
            {/* Main card */}
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 24,
                padding: 40,
                backdropFilter: "blur(12px)",
                transform: `translate(${mousePos.x * 0.03}px, ${mousePos.y * 0.03}px)`,
                transition: "transform 0.5s var(--ease)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {/* Category chips */}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["Electronics", "Fashion", "Mobile", "Toys"].map((c, i) => (
                  <span
                    key={c}
                    style={{
                      padding: "5px 12px",
                      borderRadius: 20,
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      background: i === 0 ? "var(--fire)" : "rgba(255,255,255,0.08)",
                      color: i === 0 ? "var(--white)" : "rgba(255,255,255,0.6)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>

              {/* Center art */}
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: 180,
                    height: 180,
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 35% 35%, rgba(232,64,28,0.4), rgba(13,13,13,0.8))",
                    margin: "0 auto 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "5rem",
                  }}
                >
                  🛍️
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    color: "var(--white)",
                    marginBottom: 4,
                  }}
                >
                  Summer Collection
                </div>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)" }}>
                  300+ New Arrivals
                </div>
              </div>

              {/* Bottom bar */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 12,
                  padding: "14px 20px",
                }}
              >
                <div>
                  <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.45)", marginBottom: 2 }}>
                    Starting from
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "1.25rem",
                      color: "var(--white)",
                    }}
                  >
                    ₹ 299
                  </div>
                </div>
                <Link
                  to="/shop"
                  style={{
                    padding: "10px 20px",
                    background: "var(--fire)",
                    color: "var(--white)",
                    borderRadius: 8,
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "0.8rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "var(--fire-hover)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "var(--fire)")}
                >
                  Explore <i className="bi bi-arrow-right" />
                </Link>
              </div>
            </div>

            {/* Floating chips */}
            <div
              style={{
                position: "absolute",
                top: -20,
                left: -30,
                background: "var(--white)",
                borderRadius: 12,
                padding: "10px 16px",
                boxShadow: "var(--shadow-xl)",
                display: "flex",
                alignItems: "center",
                gap: 8,
                animation: "fadeUp 1s 0.7s var(--ease) both",
              }}
            >
              <span style={{ fontSize: "1.2rem" }}>⚡</span>
              <div>
                <div style={{ fontSize: "0.65rem", color: "var(--ash)", fontWeight: 600 }}>
                  FAST DELIVERY
                </div>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--ink)" }}>
                  Same Day
                </div>
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                bottom: -20,
                right: -30,
                background: "var(--white)",
                borderRadius: 12,
                padding: "10px 16px",
                boxShadow: "var(--shadow-xl)",
                display: "flex",
                alignItems: "center",
                gap: 8,
                animation: "fadeUp 1s 0.9s var(--ease) both",
              }}
            >
              <span style={{ fontSize: "1.2rem" }}>🔒</span>
              <div>
                <div style={{ fontSize: "0.65rem", color: "var(--ash)", fontWeight: 600 }}>
                  SECURE
                </div>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--ink)" }}>
                  100% Safe
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          color: "rgba(255,255,255,0.35)",
          fontSize: "0.7rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          animation: "fadeUp 0.8s 1.2s var(--ease) both",
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}
      >
        <div
          style={{
            width: 1.5,
            height: 40,
            background: "rgba(255,255,255,0.2)",
            animation: "pulse 2s infinite",
          }}
        />
        Scroll
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hero-visual { display: none !important; }
          .hero-badge { display: none !important; }
        }
        @media (max-width: 640px) {
          .hero-grid { padding: 0 20px !important; }
        }
      `}</style>
    </section>
  );
};

/* ─── Categories Section ───────────────────────────────────── */
const CategoryCard = ({ icon, name, desc, delay }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => navigate(`/shop?category=${name}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "var(--ink)" : "var(--white)",
        border: `1.5px solid ${hovered ? "var(--ink)" : "var(--border)"}`,
        borderRadius: 16,
        padding: "36px 28px",
        cursor: "pointer",
        transition: "all 0.3s var(--ease)",
        transform: hovered ? "translateY(-6px)" : "none",
        boxShadow: hovered ? "var(--shadow-xl)" : "none",
        animation: `fadeUp 0.6s ${delay}s var(--ease) both`,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: hovered ? "rgba(232,64,28,0.15)" : "var(--paper)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20,
          transition: "background 0.3s",
        }}
      >
        <i
          className={`bi ${icon}`}
          style={{
            fontSize: "1.5rem",
            color: hovered ? "var(--fire)" : "var(--ink)",
            transition: "color 0.3s",
          }}
        />
      </div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "1.0625rem",
          color: hovered ? "var(--white)" : "var(--ink)",
          marginBottom: 6,
          transition: "color 0.3s",
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontSize: "0.8125rem",
          color: hovered ? "rgba(255,255,255,0.55)" : "var(--ash)",
          lineHeight: 1.5,
          transition: "color 0.3s",
        }}
      >
        {desc}
      </div>
      <div
        style={{
          marginTop: 24,
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: "0.78rem",
          fontWeight: 600,
          color: hovered ? "var(--fire)" : "var(--ash)",
          transition: "color 0.3s",
        }}
      >
        Browse
        <i className="bi bi-arrow-right" style={{ fontSize: "0.75rem" }} />
      </div>
    </div>
  );
};

/* ─── Features / Why Us ────────────────────────────────────── */
const FeatureCard = ({ icon, title, desc, delay }) => (
  <div
    style={{
      display: "flex",
      gap: 20,
      padding: "28px 0",
      borderBottom: "1px solid var(--border)",
      animation: `fadeUp 0.6s ${delay}s var(--ease) both`,
    }}
  >
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: 12,
        background: "var(--paper)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <i className={`bi ${icon}`} style={{ fontSize: "1.25rem", color: "var(--fire)" }} />
    </div>
    <div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "1rem",
          color: "var(--ink)",
          marginBottom: 4,
        }}
      >
        {title}
      </div>
      <div style={{ fontSize: "0.85rem", color: "var(--ash)", lineHeight: 1.6 }}>
        {desc}
      </div>
    </div>
  </div>
);

/* ─── Testimonials ─────────────────────────────────────────── */
const TestimonialCard = ({ name, location, text, stars, delay }) => (
  <div
    style={{
      background: "var(--white)",
      border: "1.5px solid var(--border)",
      borderRadius: 16,
      padding: 32,
      animation: `fadeUp 0.6s ${delay}s var(--ease) both`,
    }}
  >
    <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
      {Array.from({ length: stars }).map((_, i) => (
        <i key={i} className="bi bi-star-fill" style={{ color: "#F59E0B", fontSize: "0.875rem" }} />
      ))}
    </div>
    <p
      style={{
        fontSize: "0.9375rem",
        color: "var(--ink-soft)",
        lineHeight: 1.7,
        marginBottom: 20,
        fontStyle: "italic",
      }}
    >
      "{text}"
    </p>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: "var(--ink)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "1rem",
          color: "var(--white)",
        }}
      >
        {name[0]}
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--ink)" }}>
          {name}
        </div>
        <div style={{ fontSize: "0.75rem", color: "var(--ash)" }}>{location}</div>
      </div>
    </div>
  </div>
);

/* ─── Product Preview Strip ────────────────────────────────── */
const ProductStrip = ({ products }) => {
  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_BASE_URL;

  if (!products || products.length === 0) return null;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 20,
      }}
    >
      {products.slice(0, 4).map((p, i) => (
        <div
          key={p.id}
          onClick={() => navigate(`/product/${p.id}`)}
          style={{
            background: "var(--white)",
            border: "1.5px solid var(--border)",
            borderRadius: 16,
            overflow: "hidden",
            cursor: "pointer",
            transition: "all 0.3s var(--ease)",
            animation: `fadeUp 0.6s ${0.1 + i * 0.1}s var(--ease) both`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "var(--shadow-lg)";
            e.currentTarget.style.borderColor = "transparent";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "none";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.borderColor = "var(--border)";
          }}
        >
          <div
            style={{
              height: 180,
              background: "var(--paper)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src={`${baseUrl}/api/product/${p.id}/image`}
              alt={p.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div
              style={{
                display: "none",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: "100%",
                fontSize: "2.5rem",
              }}
            >
              🛍️
            </div>
          </div>
          <div style={{ padding: "16px 18px" }}>
            <div
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--ash)",
                marginBottom: 4,
              }}
            >
              {p.brand}
            </div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "0.9375rem",
                color: "var(--ink)",
                marginBottom: 10,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {p.name}
            </div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "1.0625rem",
                color: "var(--fire)",
              }}
            >
              ₹ {p.price?.toLocaleString("en-IN")}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ─── Newsletter ───────────────────────────────────────────── */
const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section
      style={{
        background: "var(--ink)",
        padding: "100px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(232,64,28,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          maxWidth: 600,
          margin: "0 auto",
          padding: "0 24px",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className="section-label" style={{ justifyContent: "center", color: "var(--fire)" }}>
          Stay in the Loop
        </div>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
            color: "var(--white)",
            letterSpacing: "-0.03em",
            marginBottom: 16,
          }}
        >
          Get Exclusive Deals
          <br />
          First.
        </h2>
        <p
          style={{
            fontSize: "0.9375rem",
            color: "rgba(255,255,255,0.5)",
            marginBottom: 36,
            lineHeight: 1.7,
          }}
        >
          Subscribe to our newsletter and never miss new arrivals, flash sales,
          and members-only discounts.
        </p>

        {submitted ? (
          <div
            style={{
              background: "rgba(34,160,90,0.15)",
              border: "1px solid rgba(34,160,90,0.3)",
              borderRadius: 12,
              padding: 24,
              color: "#4ade80",
              fontWeight: 500,
              animation: "fadeUp 0.4s var(--ease)",
            }}
          >
            <i className="bi bi-check-circle me-2" />
            You're in! Welcome to the NEXUS community.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", gap: 8, maxWidth: 480, margin: "0 auto" }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              style={{
                flex: 1,
                padding: "14px 20px",
                borderRadius: 8,
                border: "1.5px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.06)",
                color: "var(--white)",
                fontFamily: "var(--font-body)",
                fontSize: "0.9375rem",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "14px 28px",
                background: "var(--fire)",
                color: "var(--white)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.875rem",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--fire-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--fire)")}
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

/* ─── Footer ───────────────────────────────────────────────── */
const Footer = () => (
  <footer style={{ background: "#0A0A0A", paddingTop: 72 }}>
    <div
      style={{
        maxWidth: 1400,
        margin: "0 auto",
        padding: "0 48px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: 48,
          paddingBottom: 60,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
        className="footer-grid"
      >
        {/* Brand */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "1.5rem",
              letterSpacing: "-0.04em",
              color: "var(--white)",
              marginBottom: 16,
            }}
          >
            NEXUS<span style={{ color: "var(--fire)" }}>.</span>
          </div>
          <p
            style={{
              fontSize: "0.875rem",
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.8,
              marginBottom: 24,
              maxWidth: 280,
            }}
          >
            Your destination for premium products, curated with care and 
            delivered with speed. Shop the future today.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { icon: "bi-instagram", href: "#" },
              { icon: "bi-twitter-x", href: "#" },
              { icon: "bi-facebook", href: "#" },
              { icon: "bi-youtube", href: "#" },
            ].map(({ icon, href }) => (
              <a
                key={icon}
                href={href}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "0.9rem",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--fire)";
                  e.currentTarget.style.color = "var(--fire)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                }}
              >
                <i className={`bi ${icon}`} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {[
          {
            title: "Shop",
            links: ["All Products", "New Arrivals", "Best Sellers", "Sale"],
          },
          {
            title: "Company",
            links: ["About Us", "Careers", "Press", "Contact"],
          },
          {
            title: "Support",
            links: ["Help Center", "Returns", "Order Tracking", "Shipping"],
          },
        ].map(({ title, links }) => (
          <div key={title}>
            <div
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.3)",
                marginBottom: 20,
              }}
            >
              {title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {links.map((l) => (
                <a
                  key={l}
                  href="/shop"
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255,255,255,0.5)",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "var(--white)")}
                  onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.5)")}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "24px 0",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.3)" }}>
          © 2025 NEXUS. All rights reserved.
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((t) => (
            <a
              key={t}
              href="#"
              style={{
                fontSize: "0.78rem",
                color: "rgba(255,255,255,0.3)",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "rgba(255,255,255,0.7)")}
              onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.3)")}
            >
              {t}
            </a>
          ))}
        </div>
      </div>
    </div>

    <style>{`
      @media (max-width: 900px) {
        .footer-grid { grid-template-columns: 1fr 1fr !important; }
      }
      @media (max-width: 560px) {
        .footer-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>
  </footer>
);

/* ─── Main LandingPage Component ───────────────────────────── */
const LandingPage = () => {
  const { data } = useContext(AppContext);
  const navigate = useNavigate();

  const categories = [
    { icon: "bi-laptop", name: "Laptop", desc: "Performance machines for work and play" },
    { icon: "bi-headphones", name: "Headphone", desc: "Studio-quality sound, anywhere you go" },
    { icon: "bi-phone", name: "Mobile", desc: "Next-gen smartphones and accessories" },
    { icon: "bi-cpu", name: "Electronics", desc: "Gadgets that power your everyday life" },
    { icon: "bi-stars", name: "Toys", desc: "Fun and educational picks for all ages" },
    { icon: "bi-bag", name: "Fashion", desc: "Style-forward pieces for every occasion" },
  ];

  const features = [
    {
      icon: "bi-shield-check",
      title: "100% Authentic Products",
      desc: "Every item is verified and sourced directly from authorized distributors.",
    },
    {
      icon: "bi-truck",
      title: "Fast & Free Shipping",
      desc: "Free delivery on all orders above ₹999. Express delivery available.",
    },
    {
      icon: "bi-arrow-repeat",
      title: "Hassle-Free Returns",
      desc: "Changed your mind? Return within 30 days, no questions asked.",
    },
    {
      icon: "bi-headset",
      title: "24/7 Customer Support",
      desc: "Our support team is always here to help you with any query.",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai, India",
      text: "NEXUS completely changed how I shop online. The product quality is incredible and delivery was faster than expected. Highly recommend!",
      stars: 5,
    },
    {
      name: "Arjun Mehta",
      location: "Bangalore, India",
      text: "Found the headphones I'd been hunting for months at the best price. Clean UI, smooth experience. Will definitely shop here again.",
      stars: 5,
    },
    {
      name: "Kavita Reddy",
      location: "Hyderabad, India",
      text: "Returns process was the easiest I've ever experienced. No hassle, quick refund. Customer service deserves a 10/10.",
      stars: 5,
    },
  ];

  return (
    <div>
      <Ticker />
      <LandingNav />
      <Hero />

      {/* Categories */}
      <section id="categories" style={{ padding: "100px 0", background: "var(--paper)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ marginBottom: 56 }}>
            <div className="section-label">Browse Catalogue</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Shop by
                <br />
                Category
              </h2>
              <Link
                to="/shop"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "var(--ink)",
                  borderBottom: "2px solid var(--ink)",
                  paddingBottom: 2,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fire)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink)")}
              >
                View All Products
                <i className="bi bi-arrow-right" />
              </Link>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 16,
            }}
          >
            {categories.map((cat, i) => (
              <CategoryCard key={cat.name} {...cat} delay={0.1 + i * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      {data && data.length > 0 && (
        <section style={{ padding: "100px 0" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
            <div style={{ marginBottom: 48 }}>
              <div className="section-label">Hand-Picked for You</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
                <h2 className="section-title" style={{ marginBottom: 0 }}>
                  Trending Right Now
                </h2>
                <Link
                  to="/shop"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--ink)",
                    borderBottom: "2px solid var(--ink)",
                    paddingBottom: 2,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fire)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink)")}
                >
                  See all <i className="bi bi-arrow-right" />
                </Link>
              </div>
            </div>
            <ProductStrip products={data} />
          </div>
        </section>
      )}

      {/* Promo Banner */}
      <section style={{ padding: "0 48px 100px", maxWidth: 1400, margin: "0 auto" }}>
        <div
          style={{
            background: "var(--ink)",
            borderRadius: 24,
            padding: "64px 64px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            alignItems: "center",
            position: "relative",
            overflow: "hidden",
          }}
          className="promo-banner"
        >
          <div
            style={{
              position: "absolute",
              right: -60,
              top: -60,
              width: 320,
              height: 320,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(232,64,28,0.2) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div>
            <span
              style={{
                display: "inline-block",
                background: "var(--fire)",
                color: "var(--white)",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "5px 12px",
                borderRadius: 20,
                marginBottom: 20,
              }}
            >
              Limited Time Offer
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
                color: "var(--white)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: 16,
              }}
            >
              Summer Sale
              <br />
              Up to 40% Off
            </h2>
            <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.55)", marginBottom: 32, lineHeight: 1.7 }}>
              Don't miss our biggest sale of the year on electronics, fashion, and more.
            </p>
            <Link
              to="/shop"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "var(--white)",
                color: "var(--ink)",
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: "0.875rem",
                padding: "14px 32px",
                borderRadius: 8,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Grab the Deal <i className="bi bi-lightning-fill" style={{ color: "var(--fire)" }} />
            </Link>
          </div>
          <div style={{ textAlign: "center", fontSize: "8rem" }} className="promo-emoji">
            🎯
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .promo-banner { grid-template-columns: 1fr !important; padding: 40px 32px !important; }
            .promo-emoji { display: none !important; }
            .promo-banner > div:first-child { padding: 0 !important; }
          }
          @media (max-width: 640px) {
            section > div > .promo-banner { margin: 0 -20px !important; border-radius: 0 !important; }
          }
        `}</style>
      </section>

      {/* Why Us */}
      <section id="features" style={{ padding: "100px 0", background: "var(--paper)" }}>
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "0 48px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
          className="features-grid"
        >
          <div>
            <div className="section-label">Our Commitment</div>
            <h2 className="section-title">
              Why Thousands
              <br />
              Choose NEXUS
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, maxWidth: 440 }}>
              We're not just another online store. We obsess over product quality, 
              customer experience, and making every purchase feel worthwhile.
            </p>
          </div>

          <div>
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={0.1 + i * 0.08} />
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .features-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          }
        `}</style>
      </section>

      {/* Testimonials */}
      <section id="testimonials" style={{ padding: "100px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 48px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-label" style={{ justifyContent: "center" }}>
              Social Proof
            </div>
            <h2 className="section-title">
              What Our Customers
              <br />
              Are Saying
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} delay={0.1 + i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default LandingPage;
