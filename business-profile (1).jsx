import { useState, useEffect } from "react";

const business = {
  name: "Euro Chahrazed",
  category: "Traiteur",
  rating: 4.5,
  reviewCount: 128,
  address: "Rue Larbi Ben M'hidi, Tlemcen 13000",
  phones: [
    { type: "mobile", number: "+213 555 12 34 56" },
    { type: "whatsapp", number: "+213 555 12 34 56" },
    { type: "phone", number: "+213 43 20 11 22" },
    { type: "fax", number: "+213 43 20 11 99" },
  ],
  available: true,
  addedDate: "12 Mars 2023",
  description:
    "Euro Chahrazed est un traiteur de prestige basé à Tlemcen, spécialisé dans l'organisation de mariages, réceptions et événements privés. Avec plus de 15 ans d'expérience, notre équipe propose des buffets raffinés, une cuisine fusion algéro-méditerranéenne, et des services de décoration sur mesure. Chaque événement est traité comme une œuvre unique, alliant tradition et modernité pour des souvenirs inoubliables.",
  tags: ["Mariage", "Buffet", "Traiteur à domicile", "Événements VIP", "Cuisine fusion"],
  gallery: [
    "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=85",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85",
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=85",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=85",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=85",
  ],
  reviews: [
    { id: 1, name: "Amira K.", avatar: "A", rating: 5, date: "Jan 2025", text: "Service exceptionnel, buffet magnifique et équipe très professionnelle. Je recommande vivement !" },
    { id: 2, name: "Youcef M.", avatar: "Y", rating: 4, date: "Nov 2024", text: "Très bonne prestation pour notre mariage. Quelques légers retards mais la qualité était au rendez-vous." },
    { id: 3, name: "Sonia B.", avatar: "S", rating: 5, date: "Oct 2024", text: "La décoration était somptueuse et la nourriture délicieuse. Tout le monde a adoré !" },
  ],
  hours: [
    { day: "Lun – Ven", time: "08:00 – 22:00" },
    { day: "Samedi", time: "09:00 – 23:00" },
    { day: "Dimanche", time: "10:00 – 20:00" },
  ],
};

const BackIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>;
const ShareIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>;
const HeartIcon = ({ filled }) => <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "#e25555" : "none"} stroke={filled ? "#e25555" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const PinIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const PhoneIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
const MobileIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>;
const WAIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>;
const CalIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
const ClockIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const SendIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const ChevronIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>;

const StarRow = ({ rating }) => (
  <span style={{ display: "flex", gap: 2 }}>
    {[1,2,3,4,5].map(i => (
      <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill={i <= Math.round(rating) ? "#f59e0b" : "#ddd"}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ))}
  </span>
);

const phoneColor = t => ({ mobile:"#3b82f6", whatsapp:"#25d366", phone:"#8b5cf6", fax:"#64748b" })[t] || "#555";
const phoneLabel = t => ({ mobile:"Mobile", whatsapp:"WhatsApp", phone:"Fixe", fax:"Fax" })[t] || t;
const PhoneTypeIcon = ({ type }) => {
  if (type === "mobile") return <MobileIcon />;
  if (type === "whatsapp") return <WAIcon />;
  return <PhoneIcon />;
};

export default function BusinessProfile() {
  const [liked, setLiked] = useState(false);
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState("about");
  const [expanded, setExpanded] = useState(false);
  const [starHover, setStarHover] = useState(0);
  const [starPick, setStarPick] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSlide(p => (p + 1) % business.gallery.length), 3800);
    return () => clearInterval(t);
  }, []);

  const tabs = [
    { id: "about", label: "À propos" },
    { id: "avis", label: "Avis" },
    { id: "horaires", label: "Horaires" },
    { id: "contact", label: "Contact" },
  ];

  const handleSendReview = () => {
    if (starPick && reviewText.trim()) {
      setSent(true);
      setTimeout(() => { setSent(false); setStarPick(0); setReviewText(""); }, 2800);
    }
  };

  const accent = "#c17f4a";
  const card = { background: "#fff", borderRadius: 20, padding: "20px", marginTop: 14, boxShadow: "0 2px 14px rgba(0,0,0,.07)" };

  return (
    <div style={{ fontFamily: "'DM Sans','Segoe UI',sans-serif", background: "#f0ede8", minHeight: "100vh", display: "flex", justifyContent: "center", padding: "20px 0 60px" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@600;700&display=swap" rel="stylesheet"/>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{display:none}
        @keyframes fadeSlide{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.45}}
        .fade{animation:fadeSlide .35s ease both}
        .btn-press{transition:transform .14s ease,box-shadow .14s ease}
        .btn-press:active{transform:scale(.97)}
        .row-hover{transition:background .15s}
        .row-hover:hover{background:#f7f4f0}
      `}</style>

      <div style={{ width: 420, maxWidth: "100%" }}>

        {/* ── HERO ── */}
        <div style={{ position: "relative", height: 340, borderRadius: "0 0 28px 28px", overflow: "hidden" }}>
          {business.gallery.map((src, i) => (
            <img key={i} src={src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: i === slide ? 1 : 0, transition: "opacity .9s ease" }}/>
          ))}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,.82) 0%,rgba(0,0,0,.1) 55%,transparent 100%)" }}/>

          {/* Top bar */}
          <div style={{ position: "absolute", top: 52, left: 0, right: 0, display: "flex", justifyContent: "space-between", padding: "0 18px" }}>
            <button style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,.2)", backdropFilter: "blur(10px)", border: "none", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><BackIcon/></button>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setLiked(!liked)} style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,.2)", backdropFilter: "blur(10px)", border: "none", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><HeartIcon filled={liked}/></button>
              <button style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,.2)", backdropFilter: "blur(10px)", border: "none", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><ShareIcon/></button>
            </div>
          </div>

          {/* Gallery dots */}
          <div style={{ position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5 }}>
            {business.gallery.map((_, i) => (
              <div key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 20 : 6, height: 6, borderRadius: 3, background: i === slide ? "#fff" : "rgba(255,255,255,.4)", transition: "all .3s ease", cursor: "pointer" }}/>
            ))}
          </div>

          {/* Business info overlay */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 20px 22px" }}>
            <div style={{ display: "flex", gap: 7, marginBottom: 7 }}>
              <span style={{ background: accent, color: "#fff", fontSize: 10.5, fontWeight: 700, padding: "3px 10px", borderRadius: 10, letterSpacing: ".6px", textTransform: "uppercase" }}>{business.category}</span>
              <span style={{ background: business.available ? "#22c55e" : "#ef4444", color: "#fff", fontSize: 10.5, fontWeight: 700, padding: "3px 10px", borderRadius: 10, display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff", animation: business.available ? "pulse 1.5s infinite" : "none" }}/>
                {business.available ? "Disponible" : "Indisponible"}
              </span>
            </div>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 700, color: "#fff", lineHeight: 1.1, marginBottom: 7 }}>{business.name}</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <StarRow rating={business.rating}/>
              <span style={{ color: "#fbbf24", fontSize: 14, fontWeight: 700 }}>{business.rating}</span>
              <span style={{ color: "rgba(255,255,255,.7)", fontSize: 12 }}>({business.reviewCount} avis)</span>
            </div>
          </div>
        </div>

        {/* ── QUICK INFO BAR ── */}
        <div style={{ background: "#fff", margin: "0 12px", borderRadius: "0 0 20px 20px", boxShadow: "0 8px 28px rgba(0,0,0,.09)", padding: "13px 14px", position: "sticky", top: 0, zIndex: 20 }}>
          <div style={{ display: "flex", gap: 7, overflowX: "auto", paddingBottom: 2 }}>
            {[
              { icon: <PinIcon/>, text: "Tlemcen", color: accent },
              { icon: <PhoneIcon/>, text: "+213 555…", color: "#3b82f6" },
              { icon: <CalIcon/>, text: business.addedDate, color: "#8b5cf6" },
              { icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>, text: `${business.rating}/5`, color: "#f59e0b" },
              { icon: <ClockIcon/>, text: business.available ? "Ouvert" : "Fermé", color: business.available ? "#22c55e" : "#ef4444" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, background: "#f7f4f0", borderRadius: 10, padding: "7px 11px", whiteSpace: "nowrap", fontSize: 12, fontWeight: 600, color: "#444", flexShrink: 0 }}>
                <span style={{ color: item.color }}>{item.icon}</span>{item.text}
              </div>
            ))}
          </div>
        </div>

        {/* ── TABS ── */}
        <div style={{ display: "flex", padding: "20px 16px 0", borderBottom: "1.5px solid #e8e4de" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, padding: "10px 2px", border: "none", background: "transparent", fontFamily: "inherit", fontSize: 13, fontWeight: 700, color: tab === t.id ? accent : "#aaa", borderBottom: `2.5px solid ${tab === t.id ? accent : "transparent"}`, cursor: "pointer", marginBottom: -1.5, transition: "all .2s ease" }}>
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ padding: "0 16px 30px" }}>

          {/* ── ABOUT ── */}
          {tab === "about" && (
            <div className="fade">
              <div style={card}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a", marginBottom: 10 }}>Description</h3>
                <p style={{ fontSize: 14, color: "#555", lineHeight: 1.75, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: expanded ? "unset" : 4, WebkitBoxOrient: "vertical" }}>{business.description}</p>
                <button onClick={() => setExpanded(!expanded)} style={{ marginTop: 8, background: "none", border: "none", color: accent, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit", padding: 0 }}>
                  {expanded ? "Voir moins ↑" : "Lire la suite ↓"}
                </button>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
                {business.tags.map(tag => (
                  <span key={tag} style={{ background: "#fff", borderRadius: 10, padding: "6px 14px", fontSize: 12.5, fontWeight: 600, color: "#666", boxShadow: "0 1px 6px rgba(0,0,0,.07)", border: "1px solid #ede9e3" }}>{tag}</span>
                ))}
              </div>

              {/* Map placeholder */}
              <div style={{ marginTop: 14, borderRadius: 20, overflow: "hidden", height: 130, background: "linear-gradient(135deg,#e8d5c4,#d4bfa8)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 7, position: "relative", boxShadow: "0 3px 14px rgba(0,0,0,.1)" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: accent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", boxShadow: `0 4px 14px ${accent}55` }}>
                  <PinIcon/>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#7a5c3e" }}>{business.address}</span>
                <button style={{ position: "absolute", bottom: 10, right: 12, background: "#fff", border: "none", borderRadius: 10, padding: "6px 14px", fontSize: 12, fontWeight: 700, color: accent, cursor: "pointer" }}>Voir sur Maps →</button>
              </div>

              {/* CTA */}
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <button className="btn-press" style={{ flex: 1, background: "#1a1a1a", color: "#fff", border: "none", borderRadius: 16, padding: "14px", fontFamily: "inherit", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <PhoneIcon/> Appeler
                </button>
                <button className="btn-press" style={{ flex: 1, background: "#25d366", color: "#fff", border: "none", borderRadius: 16, padding: "14px", fontFamily: "inherit", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <WAIcon/> WhatsApp
                </button>
              </div>
            </div>
          )}

          {/* ── AVIS ── */}
          {tab === "avis" && (
            <div className="fade">
              {/* Summary */}
              <div style={{ ...card, display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 700, color: "#1a1a1a", lineHeight: 1 }}>{business.rating}</div>
                  <StarRow rating={business.rating}/>
                  <div style={{ fontSize: 11, color: "#aaa", marginTop: 4 }}>{business.reviewCount} avis</div>
                </div>
                <div style={{ flex: 1 }}>
                  {[5,4,3,2,1].map(n => {
                    const pct = [68,22,7,2,1][5-n];
                    return (
                      <div key={n} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
                        <span style={{ fontSize: 11, color: "#999", width: 8 }}>{n}</span>
                        <div style={{ flex: 1, height: 6, background: "#f0ede8", borderRadius: 3, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${pct}%`, background: "#f59e0b", borderRadius: 3 }}/>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Write review */}
              <div style={card}>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", marginBottom: 12 }}>Laisser un avis</h4>
                <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                  {[1,2,3,4,5].map(n => (
                    <span key={n} onMouseEnter={() => setStarHover(n)} onMouseLeave={() => setStarHover(0)} onClick={() => setStarPick(n)}
                      style={{ fontSize: 28, color: n <= (starHover || starPick) ? "#f59e0b" : "#ddd", cursor: "pointer", transition: "transform .1s ease", transform: n <= (starHover || starPick) ? "scale(1.2)" : "scale(1)" }}>★</span>
                  ))}
                </div>
                <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Partagez votre expérience…"
                  style={{ width: "100%", background: "#f7f4f0", border: "none", borderRadius: 12, padding: "12px", fontSize: 13, fontFamily: "inherit", color: "#444", resize: "none", height: 82, outline: "none" }}/>
                <button onClick={handleSendReview} className="btn-press"
                  style={{ marginTop: 10, width: "100%", background: sent ? "#22c55e" : accent, color: "#fff", border: "none", borderRadius: 14, padding: "13px", fontFamily: "inherit", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background .3s" }}>
                  {sent ? "✓ Merci pour votre avis !" : <><SendIcon/> Publier</>}
                </button>
              </div>

              {/* List */}
              {business.reviews.map((r, i) => (
                <div key={r.id} style={{ ...card, animationDelay: `${i * .08}s` }} className="fade">
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg,${accent},#e8a96e)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 16 }}>{r.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>{r.name}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <StarRow rating={r.rating}/>
                        <span style={{ fontSize: 11, color: "#aaa" }}>{r.date}</span>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: "#555", lineHeight: 1.65 }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* ── HORAIRES ── */}
          {tab === "horaires" && (
            <div className="fade">
              <div style={card}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#fff7ed", display: "flex", alignItems: "center", justifyContent: "center", color: accent }}><ClockIcon/></div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a" }}>Horaires d'ouverture</h3>
                </div>
                {business.hours.map((h, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < business.hours.length - 1 ? "1px solid #f0ede8" : "none" }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "#333" }}>{h.day}</span>
                    <span style={{ fontSize: 13, color: accent, fontWeight: 700, background: "#fff7ed", padding: "4px 12px", borderRadius: 8 }}>{h.time}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: business.available ? "#f0fdf4" : "#fef2f2", borderRadius: 18, padding: "16px 20px", marginTop: 14, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: business.available ? "#22c55e" : "#ef4444", animation: business.available ? "pulse 1.5s infinite" : "none", flexShrink: 0 }}/>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: business.available ? "#15803d" : "#b91c1c" }}>{business.available ? "Ouvert maintenant" : "Fermé actuellement"}</div>
                  <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>Sur la plateforme depuis {business.addedDate}</div>
                </div>
              </div>
            </div>
          )}

          {/* ── CONTACT ── */}
          {tab === "contact" && (
            <div className="fade">
              <div style={card}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a", marginBottom: 6 }}>Téléphones</h3>
                {business.phones.map((p, i) => (
                  <div key={i} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 8px", borderRadius: 12, cursor: "pointer" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: phoneColor(p.type) + "18", display: "flex", alignItems: "center", justifyContent: "center", color: phoneColor(p.type), flexShrink: 0 }}>
                      <PhoneTypeIcon type={p.type}/>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, color: "#bbb", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".4px" }}>{phoneLabel(p.type)}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>{p.number}</div>
                    </div>
                    <span style={{ color: "#ccc" }}><ChevronIcon/></span>
                  </div>
                ))}
              </div>

              <div style={card}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a", marginBottom: 10 }}>Adresse</h3>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <span style={{ color: accent, marginTop: 1 }}><PinIcon/></span>
                  <span style={{ fontSize: 14, color: "#555", lineHeight: 1.55 }}>{business.address}</span>
                </div>
              </div>

              <div style={card}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a", marginBottom: 12 }}>Réseaux sociaux</h3>
                <div style={{ display: "flex", gap: 10 }}>
                  {[{l:"Instagram",c:"#e1306c",bg:"#fdf0f4"},{l:"Facebook",c:"#1877f2",bg:"#eff5ff"},{l:"TikTok",c:"#000",bg:"#f4f4f4"}].map(s => (
                    <button key={s.l} style={{ flex: 1, background: s.bg, border: "none", borderRadius: 14, padding: "12px 6px", fontFamily: "inherit", fontSize: 12, fontWeight: 700, color: s.c, cursor: "pointer" }}>{s.l}</button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                <button className="btn-press" style={{ flex: 1, background: "#1a1a1a", color: "#fff", border: "none", borderRadius: 16, padding: "14px", fontFamily: "inherit", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <PhoneIcon/> Appeler
                </button>
                <button className="btn-press" style={{ flex: 1, background: "#25d366", color: "#fff", border: "none", borderRadius: 16, padding: "14px", fontFamily: "inherit", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <WAIcon/> WhatsApp
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
