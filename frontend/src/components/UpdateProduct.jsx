import React, { useState, useEffect, useRef } from "react";
import axios from "../axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [dragging, setDragging] = useState(false);

  const [form, setForm] = useState({
    name: "", brand: "", description: "", price: "",
    category: "", stockQuantity: "", productAvailable: true,
    releaseDate: "",
  });

  const categories = ["Laptop", "Headphone", "Mobile", "Electronics", "Toys", "Fashion", "Other"];
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`/api/product/${id}`);
        const p = res.data;
        setForm({
          name: p.name || "",
          brand: p.brand || "",
          description: p.description || "",
          price: p.price || "",
          category: p.category || "",
          stockQuantity: p.stockQuantity || "",
          productAvailable: p.productAvailable ?? true,
          releaseDate: p.releaseDate ? p.releaseDate.split("T")[0] : "",
        });
        // Load existing image preview
        try {
          const imgRes = await axios.get(`/api/product/${id}/image`, { responseType: "blob" });
          setImagePreview(URL.createObjectURL(imgRes.data));
        } catch {/* no image yet */}
      } catch {
        toast.error("Failed to load product.");
        navigate("/shop");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const update = (field) => (e) =>
    setForm((prev) => ({
      ...prev,
      [field]: field === "productAvailable" ? e.target.checked : e.target.value,
    }));

  const handleImage = (file) => {
    if (!file || !file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const productData = new FormData();
    Object.entries(form).forEach(([k, v]) => productData.append(k, v));
    if (imageFile) productData.append("imageFile", imageFile);

    try {
      await axios.put(`/api/product/${id}`, productData);
      toast.success("Product updated successfully!");
      navigate(`/product/${id}`);
    } catch {
      toast.error("Failed to update product.");
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    width: "100%", padding: "12px 16px", border: "1.5px solid var(--border)",
    borderRadius: 8, fontFamily: "var(--font-body)", fontSize: "0.9375rem",
    color: "var(--ink)", background: "var(--white)", outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "80vh" }}>
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 48px" }} className="update-wrapper">

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fire)", marginBottom: 6 }}>Admin</p>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", letterSpacing: "-0.03em", color: "var(--ink)" }}>
            Edit Product
          </h1>
          <p style={{ color: "var(--ash)", fontSize: "0.875rem", marginTop: 6 }}>ID: #{String(id).padStart(5, "0")}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="update-form-grid">

            {/* Left */}
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              <FormCard title="Basic Information">
                <Field label="Product Name">
                  <input style={inputStyle} value={form.name} onChange={update("name")} required placeholder="Product name"
                    onFocus={(e) => { e.target.style.borderColor = "var(--ink)"; e.target.style.boxShadow = "0 0 0 3px rgba(13,13,13,0.08)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; }} />
                </Field>
                <Field label="Brand">
                  <input style={inputStyle} value={form.brand} onChange={update("brand")} required placeholder="Brand name"
                    onFocus={(e) => { e.target.style.borderColor = "var(--ink)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--border)"; }} />
                </Field>
                <Field label="Category">
                  <select style={{ ...inputStyle, appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23787270' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", paddingRight: 42 }}
                    value={form.category} onChange={update("category")} required>
                    <option value="">Select category…</option>
                    {categories.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Description">
                  <textarea style={{ ...inputStyle, minHeight: 100, resize: "vertical" }} value={form.description} onChange={update("description")} required placeholder="Product description…"
                    onFocus={(e) => { e.target.style.borderColor = "var(--ink)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--border)"; }} />
                </Field>
              </FormCard>

              <FormCard title="Pricing & Inventory" style={{ marginTop: 20 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <Field label="Price (₹)">
                    <div style={{ position: "relative" }}>
                      <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--ash)", fontWeight: 600 }}>₹</span>
                      <input style={{ ...inputStyle, paddingLeft: 32 }} type="number" min="0" step="0.01" required value={form.price} onChange={update("price")}
                        onFocus={(e) => { e.target.style.borderColor = "var(--ink)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "var(--border)"; }} />
                    </div>
                  </Field>
                  <Field label="Stock Quantity">
                    <input style={inputStyle} type="number" min="0" required value={form.stockQuantity} onChange={update("stockQuantity")}
                      onFocus={(e) => { e.target.style.borderColor = "var(--ink)"; }}
                      onBlur={(e) => { e.target.style.borderColor = "var(--border)"; }} />
                  </Field>
                </div>
                <Field label="Release Date">
                  <input style={inputStyle} type="date" required value={form.releaseDate} onChange={update("releaseDate")}
                    onFocus={(e) => { e.target.style.borderColor = "var(--ink)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--border)"; }} />
                </Field>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--ink)" }}>Product Available</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--ash)", marginTop: 2 }}>Toggle store visibility</div>
                  </div>
                  <label style={{ position: "relative", display: "inline-block", width: 48, height: 26, cursor: "pointer" }}>
                    <input type="checkbox" checked={form.productAvailable} onChange={update("productAvailable")} style={{ opacity: 0, width: 0, height: 0 }} />
                    <span style={{ position: "absolute", inset: 0, borderRadius: 13, background: form.productAvailable ? "var(--ink)" : "var(--border)", transition: "background 0.2s" }}>
                      <span style={{ position: "absolute", width: 20, height: 20, borderRadius: "50%", background: "var(--white)", top: 3, left: form.productAvailable ? 25 : 3, transition: "left 0.2s", boxShadow: "var(--shadow-sm)" }} />
                    </span>
                  </label>
                </div>
              </FormCard>
            </div>

            {/* Right: Image */}
            <div>
              <FormCard title="Product Image">
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onClick={() => fileRef.current?.click()}
                  style={{ border: `2px dashed ${dragging ? "var(--fire)" : imagePreview ? "var(--border)" : "var(--border)"}`, borderRadius: 12, padding: imagePreview ? 0 : "48px 24px", background: dragging ? "rgba(232,64,28,0.04)" : "var(--paper)", cursor: "pointer", textAlign: "center", transition: "all 0.2s", overflow: "hidden", minHeight: imagePreview ? 240 : undefined, position: "relative" }}
                >
                  {imagePreview ? (
                    <>
                      <img src={imagePreview} alt="Preview" style={{ width: "100%", height: 240, objectFit: "contain", padding: 16, background: "var(--paper)" }} />
                      <div style={{ position: "absolute", inset: 0, background: "rgba(13,13,13,0.5)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.2s", color: "var(--white)", fontWeight: 600, fontSize: "0.875rem", gap: 8 }} className="img-overlay">
                        <i className="bi bi-camera" /> Change Image
                      </div>
                    </>
                  ) : (
                    <>
                      <div style={{ width: 56, height: 56, borderRadius: 14, background: "var(--white)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", border: "1.5px solid var(--border)" }}>
                        <i className="bi bi-cloud-upload" style={{ fontSize: "1.4rem", color: "var(--ash)" }} />
                      </div>
                      <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--ink)", marginBottom: 4 }}>Drop or click to replace image</div>
                      <div style={{ fontSize: "0.78rem", color: "var(--ash)" }}>PNG, JPG, WEBP</div>
                    </>
                  )}
                </div>
                <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleImage(e.target.files[0])} />

                {imageFile && (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10, padding: "10px 14px", background: "#dcfce7", borderRadius: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <i className="bi bi-check-circle-fill" style={{ color: "var(--success)" }} />
                      <span style={{ fontSize: "0.8rem", fontWeight: 500, color: "#15803d" }}>{imageFile.name}</span>
                    </div>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setImageFile(null); }} style={{ background: "none", border: "none", color: "#15803d", cursor: "pointer" }}>
                      <i className="bi bi-x-lg" />
                    </button>
                  </div>
                )}
              </FormCard>
            </div>
          </div>

          {/* Submit */}
          <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <button type="button" onClick={() => navigate(`/product/${id}`)}
              style={{ padding: "14px 28px", borderRadius: 8, border: "1.5px solid var(--border)", background: "transparent", fontFamily: "var(--font-body)", fontWeight: 500, cursor: "pointer", color: "var(--ink)", transition: "background 0.2s", fontSize: "0.9375rem" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--white)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
              Cancel
            </button>
            <button type="submit" disabled={saving}
              style={{ padding: "14px 40px", borderRadius: 8, background: saving ? "var(--ash-light)" : "var(--ink)", color: "var(--white)", border: "none", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "0.9375rem", cursor: saving ? "wait" : "pointer", display: "flex", alignItems: "center", gap: 10, transition: "background 0.25s" }}
              onMouseEnter={(e) => { if (!saving) e.currentTarget.style.background = "var(--fire)"; }}
              onMouseLeave={(e) => { if (!saving) e.currentTarget.style.background = "var(--ink)"; }}>
              {saving ? (
                <><div className="spinner spinner-sm" style={{ borderTopColor: "var(--white)", borderColor: "rgba(255,255,255,0.3)" }} /> Saving…</>
              ) : (
                <><i className="bi bi-check2-circle" /> Update Product</>
              )}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .img-overlay:hover { opacity: 1 !important; }
        @media (max-width: 768px) {
          .update-wrapper { padding: 28px 20px !important; }
          .update-form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

const FormCard = ({ title, children, style }) => (
  <div style={{ background: "var(--white)", border: "1.5px solid var(--border)", borderRadius: 16, padding: "28px 28px", ...style }}>
    <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9375rem", color: "var(--ink)", marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
      {title}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>{children}</div>
  </div>
);

const Field = ({ label, children }) => (
  <div>
    <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ash)", marginBottom: 7 }}>
      {label}
    </label>
    {children}
  </div>
);

export default UpdateProduct;
