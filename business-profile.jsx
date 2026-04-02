import { useState, useEffect, useRef } from "react";

// ── Icons ──────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 18, stroke = "currentColor", fill = "none", strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const icons = {
  location: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
  phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.1 6.1l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
  whatsapp: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z",
  fax: "M22 17H2a3 3 0 0 0 3-3V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3 M13 15l3 3 4-4",
  calendar: "M3 4h18M3 12h18M3 20h18",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  chevronLeft: "M15 18l-6-6 6-6",
  chevronRight: "M9 18l6-6-6-6",
  share: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8 M16 6l-4-4-4 4 M12 2v13",
  heart: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
  check: "M20 6L9 17l-5-5",
  close: "M18 6L6 18M6 6l12 12",
  play: "M5 3l14 9-14 9V3z",
  map: "M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4zM8 2v16M16 6v16",
  info: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 7v5m0 4h.01",
  verified: "M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2",
  camera: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  thumbUp: "M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3",
};

// ── Data ───────────────────────────────────────────────────────────────────
const business = {
  name: "Euro Chahrazed",
  category: "Traiteur",
  rating: 4.8,
  reviewCount: 247,
  verified: true,
  available: true,
  addedDate: "Mars 2022",
  address: "12 Rue Ibn Khaldoun, Tlemcen 13000, Algérie",
  phones: [
    { type: "mobile", number: "+213 555 123 456" },
    { type: "whatsapp", number: "+213 555 123 456" },
    { type: "phone", number: "+213 43 123 456" },
  ],
  description: `Euro Chahrazed est un traiteur d'exception basé à Tlemcen, spécialisé dans la gastronomie algérienne et méditerranéenne. Avec plus de 15 ans d'expérience, nous mettons notre savoir-faire au service de vos événements les plus importants : mariages, fiançailles, fêtes familiales, réceptions d'entreprise et cérémonies officielles.

Notre équipe de chefs passionnés sélectionne rigoureusement les meilleurs ingrédients locaux pour vous offrir une expérience culinaire authentique et raffinée. De la mise en place à la dégustation, chaque détail est soigné avec soin.`,
  services: ["Mariage", "Fiançailles", "Anniversaire", "Réception d'entreprise", "Fête familiale", "Ramadan"],
  priceRange: "À partir de 2 500 DA / pers.",
  capacity: "50 – 2 000 personnes",
  images: [
    "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=85",
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=85",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=85",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=85",
  ],
  reviews: [
    { name: "Fatima B.", avatar: "FB", rating: 5, date: "Il y a 2 semaines", text: "Service impeccable pour notre mariage. Les plats étaient délicieux et la présentation magnifique. Tout le monde a adoré !", helpful: 24 },
    { name: "Karim M.", avatar: "KM", rating: 5, date: "Il y a 1 mois", text: "Professionnalisme au top. Équipe ponctuelle, menus variés et savoureux. Je recommande vivement pour tout type d'événement.", helpful: 18 },
    { name: "Amira D.", avatar: "AD", rating: 4, date: "Il y a 2 mois", text: "Très bonne expérience globale. Les quantités étaient généreuses et le service attentionné. Légère attente lors du service mais rien de grave.", helpful: 11 },
    { name: "Youcef T.", avatar: "YT", rating: 5, date: "Il y a 3 mois", text: "Meilleur traiteur de Tlemcen sans hésitation. Notre fête de fiançailles était parfaite grâce à eux.", helpful: 31 },
  ],
  ratingBreakdown: { 5: 78, 4: 14, 3: 5, 2: 2, 1: 1 },
  gallery: [
    "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&q=80",
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
  ],
};

// ── Star rating display ────────────────────────────────────────────────────
function Stars({ rating, size = 14 }) {
  return (
    <span style={{ display: "flex", gap: 2 }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? "#f59e0b" : "none"}
          stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </span>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function BusinessProfile() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [showContact, setShowContact] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(null);
  const [stickyVisible, setStickyVisible] = useState(false);
  const heroRef = useRef(null);

  // Auto-advance hero
  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % business.images.length), 4000);
    return () => clearInterval(t);
  }, []);

  // Sticky bar on scroll
  useEffect(() => {
    const handler = () => setStickyVisible(window.scrollY > 320);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const phoneIcon = (type) => {
    if (type === "whatsapp") return icons.whatsapp;
    if (type === "phone") return icons.phone;
    return icons.phone;
  };

  const tabs = ["overview", "gallery", "reviews", "contact"];
  const tabLabels = { overview: "Aperçu", gallery: "Galerie", reviews: "Avis", contact: "Contact" };

  return (
    <div style={{ fontFamily: "'Lato', 'Georgia', sans-serif", background: "#faf9f7", minHeight: "100vh", color: "#1c1c1e" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Lato:wght@300;400;700;900&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #f0ede8; }
        ::-webkit-scrollbar-thumb { background: #c8b99a; border-radius: 3px; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideIn { from { opacity:0; transform:translateX(-16px); } to { opacity:1; transform:translateX(0); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }
        .fade-up { animation: fadeUp .5s ease both; }
        .hero-btn:hover { background: rgba(255,255,255,0.25) !important; }
        .tab-item:hover { color: #8b6e4e !important; }
        .card-hover:hover { transform: translateY(-3px); box-shadow: 0 12px 40px rgba(0,0,0,0.13) !important; }
        .service-chip:hover { background: #1c1c1e !important; color: #fff !important; }
        .action-btn:hover { opacity: 0.88; transform: translateY(-1px); }
        .gallery-thumb:hover { opacity: 0.85; transform: scale(1.03); }
        .helpful-btn:hover { background: #f0ede8 !important; }
      `}</style>

      {/* ── HERO ── */}
      <div ref={heroRef} style={{ position: "relative", height: 440, overflow: "hidden" }}>
        {business.images.map((img, i) => (
          <div key={i} style={{
            position: "absolute", inset: 0,
            backgroundImage: `url(${img})`,
            backgroundSize: "cover", backgroundPosition: "center",
            opacity: i === heroIdx ? 1 : 0,
            transition: "opacity 0.8s ease",
          }} />
        ))}
        {/* Dark gradient */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, transparent 40%, rgba(0,0,0,0.72) 100%)" }} />

        {/* Top bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px" }}>
          <button style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setLiked(!liked)} style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width={18} height={18} viewBox="0 0 24 24" fill={liked ? "#ef4444" : "none"} stroke={liked ? "#ef4444" : "white"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>
            </button>
          </div>
        </div>

        {/* Dots */}
        <div style={{ position: "absolute", bottom: 110, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6 }}>
          {business.images.map((_, i) => (
            <button key={i} onClick={() => setHeroIdx(i)} style={{ width: i === heroIdx ? 20 : 6, height: 6, borderRadius: 3, background: i === heroIdx ? "#fff" : "rgba(255,255,255,0.5)", border: "none", cursor: "pointer", transition: "all 0.3s ease", padding: 0 }} />
          ))}
        </div>

        {/* Hero info overlay */}
        <div className="fade-up" style={{ position: "absolute", bottom: 20, left: 20, right: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ background: "#8b6e4e", color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", padding: "3px 10px", borderRadius: 20 }}>{business.category}</span>
            {business.verified && (
              <span style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.2)", backdropFilter: "blur(6px)", color: "#fff", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20 }}>
                <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                Vérifié
              </span>
            )}
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 700, color: "#fff", letterSpacing: "-0.5px", lineHeight: 1.1, textShadow: "0 2px 12px rgba(0,0,0,0.4)", marginBottom: 8 }}>
            {business.name}
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Stars rating={business.rating} size={16} />
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>{business.rating}</span>
            <span style={{ color: "rgba(255,255,255,0.75)", fontSize: 13 }}>({business.reviewCount} avis)</span>
          </div>
        </div>

        {/* Prev/Next */}
        <button className="hero-btn" onClick={() => setHeroIdx(i => (i - 1 + business.images.length) % business.images.length)}
          style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", width: 36, height: 36, borderRadius: "50%", background: "rgba(0,0,0,0.25)", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}>
          <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button className="hero-btn" onClick={() => setHeroIdx(i => (i + 1) % business.images.length)}
          style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", width: 36, height: 36, borderRadius: "50%", background: "rgba(0,0,0,0.25)", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}>
          <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>

      {/* ── STICKY QUICK INFO BAR ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "#fff",
        borderBottom: "1px solid #e8e2d9",
        boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
        padding: "10px 20px",
        overflowX: "auto",
        transition: "all 0.3s ease",
      }}>
        <div style={{ display: "flex", gap: 20, alignItems: "center", minWidth: "max-content" }}>
          {/* Address */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "#555" }}>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#8b6e4e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span style={{ fontWeight: 600 }}>12 Rue Ibn Khaldoun, Tlemcen</span>
          </div>
          <div style={{ width: 1, height: 18, background: "#e8e2d9" }} />

          {/* Phones */}
          {business.phones.map((p, i) => (
            <a key={i} href={`tel:${p.number}`} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12.5, color: "#1c1c1e", textDecoration: "none", fontWeight: 600 }}>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={p.type === "whatsapp" ? "#25d366" : "#8b6e4e"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={phoneIcon(p.type)}/>
              </svg>
              {p.number}
            </a>
          ))}
          <div style={{ width: 1, height: 18, background: "#e8e2d9" }} />

          {/* Availability */}
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: business.available ? "#22c55e" : "#ef4444", display: "inline-block", animation: business.available ? "pulse 2s infinite" : "none" }} />
            <span style={{ fontSize: 12.5, fontWeight: 700, color: business.available ? "#16a34a" : "#dc2626" }}>
              {business.available ? "Disponible aujourd'hui" : "Indisponible aujourd'hui"}
            </span>
          </div>
          <div style={{ width: 1, height: 18, background: "#e8e2d9" }} />

          {/* Rating */}
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Stars rating={business.rating} size={12} />
            <span style={{ fontSize: 12.5, fontWeight: 700, color: "#1c1c1e" }}>{business.rating}</span>
            <span style={{ fontSize: 12, color: "#888" }}>({business.reviewCount})</span>
          </div>
          <div style={{ width: 1, height: 18, background: "#e8e2d9" }} />

          {/* Date added */}
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12.5, color: "#888" }}>
            <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="#8b6e4e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Ajouté en {business.addedDate}
          </div>
        </div>
      </div>

      {/* ── TABS ── */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e8e2d9", padding: "0 20px", display: "flex", gap: 0 }}>
        {tabs.map(tab => (
          <button key={tab} className="tab-item" onClick={() => setActiveTab(tab)} style={{
            padding: "14px 20px", border: "none", background: "transparent", cursor: "pointer",
            fontSize: 13.5, fontWeight: 700, fontFamily: "inherit",
            color: activeTab === tab ? "#8b6e4e" : "#888",
            borderBottom: activeTab === tab ? "2.5px solid #8b6e4e" : "2.5px solid transparent",
            transition: "all 0.2s ease", letterSpacing: 0.3,
          }}>
            {tabLabels[tab]}
          </button>
        ))}
      </div>

      {/* ── CONTENT ── */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 20px 80px" }}>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === "overview" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            {/* CTA row */}
            <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
              <button onClick={() => setShowContact(true)} className="action-btn" style={{
                flex: 1, padding: "13px 0", background: "#1c1c1e", color: "#fff",
                border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700,
                fontFamily: "inherit", cursor: "pointer", transition: "all 0.2s ease",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}>
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.1 6.1l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Contacter
              </button>
              <button className="action-btn" style={{
                flex: 1, padding: "13px 0", background: "#fff",
                border: "2px solid #1c1c1e", borderRadius: 12, fontSize: 14, fontWeight: 700,
                fontFamily: "inherit", cursor: "pointer", transition: "all 0.2s ease", color: "#1c1c1e",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}>
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4zM8 2v16M16 6v16"/></svg>
                Localiser
              </button>
            </div>

            {/* Description */}
            <section style={{ marginBottom: 28 }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, marginBottom: 12, color: "#1c1c1e" }}>À propos</h2>
              <p style={{ fontSize: 14.5, lineHeight: 1.75, color: "#555", whiteSpace: "pre-line" }}>{business.description}</p>
            </section>

            {/* Info cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
              {[
                { label: "Capacité", value: business.capacity, icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" },
                { label: "Tarif", value: business.priceRange, icon: "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" },
              ].map((item, i) => (
                <div key={i} className="card-hover" style={{ background: "#fff", borderRadius: 14, padding: "16px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0ede8", transition: "all 0.2s ease" }}>
                  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#8b6e4e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 8 }}><path d={item.icon}/></svg>
                  <div style={{ fontSize: 11, color: "#aaa", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1c1c1e" }}>{item.value}</div>
                </div>
              ))}
            </div>

            {/* Services */}
            <section style={{ marginBottom: 28 }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, marginBottom: 14, color: "#1c1c1e" }}>Services proposés</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {business.services.map((s, i) => (
                  <span key={i} className="service-chip" style={{
                    padding: "7px 16px", borderRadius: 20,
                    border: "1.5px solid #1c1c1e", fontSize: 13, fontWeight: 600,
                    color: "#1c1c1e", background: "#fff", cursor: "pointer",
                    transition: "all 0.18s ease",
                  }}>{s}</span>
                ))}
              </div>
            </section>

            {/* Mini gallery preview */}
            <section>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, color: "#1c1c1e" }}>Photos</h2>
                <button onClick={() => setActiveTab("gallery")} style={{ fontSize: 13, fontWeight: 700, color: "#8b6e4e", background: "none", border: "none", cursor: "pointer" }}>Voir tout →</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                {business.gallery.slice(0, 3).map((img, i) => (
                  <div key={i} className="gallery-thumb" onClick={() => { setGalleryOpen(i); setActiveTab("gallery"); }}
                    style={{ height: 100, borderRadius: 10, overflow: "hidden", cursor: "pointer", transition: "all 0.2s ease" }}>
                    <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ── GALLERY TAB ── */}
        {activeTab === "gallery" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, marginBottom: 16, color: "#1c1c1e" }}>Galerie photos</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              {business.gallery.map((img, i) => (
                <div key={i} className="gallery-thumb" onClick={() => setGalleryOpen(i)}
                  style={{ height: i % 3 === 0 ? 220 : 160, borderRadius: 12, overflow: "hidden", cursor: "pointer", transition: "all 0.22s ease", gridColumn: i % 5 === 0 ? "1 / -1" : "auto" }}>
                  <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── REVIEWS TAB ── */}
        {activeTab === "reviews" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            {/* Rating summary */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "20px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0ede8", marginBottom: 24 }}>
              <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 56, fontWeight: 700, color: "#1c1c1e", lineHeight: 1 }}>{business.rating}</div>
                  <Stars rating={business.rating} size={18} />
                  <div style={{ fontSize: 12, color: "#aaa", marginTop: 4 }}>{business.reviewCount} avis</div>
                </div>
                <div style={{ flex: 1 }}>
                  {[5,4,3,2,1].map(n => (
                    <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#888", width: 6 }}>{n}</span>
                      <svg width={12} height={12} viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                      <div style={{ flex: 1, height: 6, borderRadius: 3, background: "#f0ede8", overflow: "hidden" }}>
                        <div style={{ height: "100%", borderRadius: 3, background: "#f59e0b", width: `${business.ratingBreakdown[n]}%`, transition: "width 0.8s ease" }} />
                      </div>
                      <span style={{ fontSize: 11, color: "#aaa", width: 28 }}>{business.ratingBreakdown[n]}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Write review */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "20px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0ede8", marginBottom: 24 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14, color: "#1c1c1e" }}>Laisser un avis</h3>
              <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
                {[1,2,3,4,5].map(n => (
                  <button key={n} onMouseEnter={() => setHoverRating(n)} onMouseLeave={() => setHoverRating(0)} onClick={() => setUserRating(n)}
                    style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}>
                    <svg width={28} height={28} viewBox="0 0 24 24" fill={n <= (hoverRating || userRating) ? "#f59e0b" : "none"} stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "fill 0.15s" }}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </button>
                ))}
              </div>
              <textarea value={reviewText} onChange={e => setReviewText(e.target.value)}
                placeholder="Partagez votre expérience avec ce traiteur..."
                style={{ width: "100%", minHeight: 90, border: "1.5px solid #e8e2d9", borderRadius: 10, padding: "12px", fontSize: 13.5, fontFamily: "inherit", resize: "vertical", outline: "none", color: "#333", background: "#faf9f7" }} />
              <button style={{ marginTop: 10, padding: "10px 24px", background: "#1c1c1e", color: "#fff", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}>
                Publier l'avis
              </button>
            </div>

            {/* Review list */}
            {business.reviews.map((r, i) => (
              <div key={i} className="card-hover" style={{ background: "#fff", borderRadius: 14, padding: "18px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", border: "1px solid #f0ede8", marginBottom: 14, transition: "all 0.2s ease", animation: `slideIn 0.4s ease ${i * 0.08}s both` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #8b6e4e, #c8a07a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff" }}>{r.avatar}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#1c1c1e" }}>{r.name}</div>
                      <div style={{ fontSize: 12, color: "#aaa" }}>{r.date}</div>
                    </div>
                  </div>
                  <Stars rating={r.rating} size={13} />
                </div>
                <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "#555", marginBottom: 12 }}>{r.text}</p>
                <button className="helpful-btn" style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 12px", border: "1px solid #e8e2d9", borderRadius: 20, background: "transparent", fontSize: 12, fontWeight: 600, color: "#888", cursor: "pointer", fontFamily: "inherit", transition: "background 0.15s" }}>
                  <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
                  Utile · {r.helpful}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* ── CONTACT TAB ── */}
        {activeTab === "contact" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, marginBottom: 20, color: "#1c1c1e" }}>Nous contacter</h2>

            {/* Phone cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
              {[
                { label: "Téléphone mobile", number: "+213 555 123 456", icon: icons.phone, color: "#8b6e4e", action: "Appeler" },
                { label: "WhatsApp", number: "+213 555 123 456", icon: icons.whatsapp, color: "#25d366", action: "WhatsApp" },
                { label: "Téléphone fixe", number: "+213 43 123 456", icon: icons.fax, color: "#3b82f6", action: "Appeler" },
              ].map((p, i) => (
                <div key={i} className="card-hover" style={{ background: "#fff", borderRadius: 14, padding: "16px 18px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: "1px solid #f0ede8", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all 0.2s ease" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${p.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={p.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={p.icon}/></svg>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: "#aaa", fontWeight: 700, letterSpacing: 0.5 }}>{p.label}</div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#1c1c1e" }}>{p.number}</div>
                    </div>
                  </div>
                  <a href={`tel:${p.number}`} style={{ padding: "8px 18px", background: p.color, color: "#fff", borderRadius: 20, fontSize: 12.5, fontWeight: 700, textDecoration: "none" }}>{p.action}</a>
                </div>
              ))}
            </div>

            {/* Message form */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "22px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0ede8" }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18, color: "#1c1c1e" }}>Envoyer un message</h3>
              {["Votre nom", "Votre numéro de téléphone", "Votre email"].map((ph, i) => (
                <input key={i} placeholder={ph} style={{ display: "block", width: "100%", padding: "11px 14px", border: "1.5px solid #e8e2d9", borderRadius: 10, fontSize: 13.5, fontFamily: "inherit", marginBottom: 12, outline: "none", color: "#333", background: "#faf9f7" }} />
              ))}
              <textarea placeholder="Votre message..." rows={4} style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #e8e2d9", borderRadius: 10, fontSize: 13.5, fontFamily: "inherit", resize: "vertical", outline: "none", color: "#333", background: "#faf9f7", marginBottom: 14 }} />
              <button style={{ width: "100%", padding: "13px", background: "#1c1c1e", color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, fontFamily: "inherit", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                Envoyer le message
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── CONTACT MODAL ── */}
      {showContact && (
        <div onClick={() => setShowContact(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "20px 20px 0 0", padding: "28px 24px 40px", width: "100%", maxWidth: 480, animation: "fadeUp 0.3s ease" }}>
            <div style={{ width: 36, height: 4, background: "#e0d8ce", borderRadius: 2, margin: "0 auto 20px" }} />
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, marginBottom: 20, color: "#1c1c1e" }}>Contacter {business.name}</h3>
            {business.phones.map((p, i) => (
              <a key={i} href={`tel:${p.number}`} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "1px solid #f0ede8", textDecoration: "none", color: "#1c1c1e" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#f7f4f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={p.type === "whatsapp" ? "#25d366" : "#8b6e4e"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={phoneIcon(p.type)}/></svg>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "#aaa", fontWeight: 700 }}>{p.type === "whatsapp" ? "WhatsApp" : p.type === "phone" ? "Fixe" : "Mobile"}</div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{p.number}</div>
                </div>
              </a>
            ))}
            <button onClick={() => setShowContact(false)} style={{ marginTop: 20, width: "100%", padding: "13px", background: "#f0ede8", color: "#1c1c1e", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
