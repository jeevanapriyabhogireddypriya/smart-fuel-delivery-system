import { useState, useEffect, useRef } from "react";

const COLORS = {
  fuel: "#E8500A",
  fuelDark: "#C03D00",
  fuelLight: "#FF6B2B",
  night: "#0D0F14",
  charcoal: "#1A1D24",
  steel: "#2C3040",
  smoke: "#F5F6F8",
  muted: "#8892A0",
  white: "#FFFFFF",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  diesel: "#1A6B3C",
};

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: "⛽" },
  { id: "about", label: "About", icon: "ℹ️" },
  { id: "order", label: "Order Fuel", icon: "📋" },
  { id: "track", label: "Live Track", icon: "📍" },
  { id: "payment", label: "Payment", icon: "💳" },
  { id: "admin", label: "Admin", icon: "🛡️" },
];

const ORDERS_MOCK = [
  { id: "ORD001", name: "Rahul Sharma", phone: "9876543210", fuel: "Petrol", qty: 10, location: "Koramangala, Bangalore", status: "pending", time: "10:32 AM", lat: 12.9352, lng: 77.6244 },
  { id: "ORD002", name: "Priya Nair", phone: "9123456780", fuel: "Diesel", qty: 20, location: "Indiranagar, Bangalore", status: "accepted", time: "10:45 AM", lat: 12.9784, lng: 77.6408 },
  { id: "ORD003", name: "Arun Kumar", phone: "9988776655", fuel: "Petrol", qty: 5, location: "HSR Layout, Bangalore", status: "delivered", time: "09:15 AM", lat: 12.9116, lng: 77.6389 },
];

export default function App() {
  const [page, setPage] = useState("home");
  const [orders, setOrders] = useState(ORDERS_MOCK);
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [paymentDone, setPaymentDone] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [toast, setToast] = useState(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [adminPin, setAdminPin] = useState("");
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const navigate = (p) => { setPage(p); setMobileNav(false); window.scrollTo(0, 0); };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: COLORS.smoke, minHeight: "100vh", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${COLORS.smoke}; }
        .nav-link { cursor: pointer; padding: 8px 14px; border-radius: 8px; font-size: 14px; font-weight: 500; color: ${COLORS.muted}; transition: all 0.2s; display: flex; align-items: center; gap: 6px; }
        .nav-link:hover, .nav-link.active { background: rgba(232,80,10,0.12); color: ${COLORS.fuel}; }
        .btn-primary { background: linear-gradient(135deg, ${COLORS.fuel}, ${COLORS.fuelDark}); color: white; border: none; padding: 14px 28px; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer; transition: transform 0.15s, box-shadow 0.15s; box-shadow: 0 4px 15px rgba(232,80,10,0.35); }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(232,80,10,0.45); }
        .btn-secondary { background: white; color: ${COLORS.fuel}; border: 2px solid ${COLORS.fuel}; padding: 12px 24px; border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
        .btn-secondary:hover { background: ${COLORS.fuel}; color: white; }
        .card { background: white; border-radius: 16px; padding: 24px; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
        .input-field { width: 100%; padding: 12px 16px; border: 2px solid #E5E7EB; border-radius: 10px; font-size: 15px; outline: none; transition: border-color 0.2s; font-family: inherit; }
        .input-field:focus { border-color: ${COLORS.fuel}; }
        .select-field { width: 100%; padding: 12px 16px; border: 2px solid #E5E7EB; border-radius: 10px; font-size: 15px; outline: none; background: white; font-family: inherit; cursor: pointer; }
        .select-field:focus { border-color: ${COLORS.fuel}; }
        .label { font-size: 13px; font-weight: 600; color: ${COLORS.charcoal}; margin-bottom: 6px; display: block; text-transform: uppercase; letter-spacing: 0.5px; }
        .badge { padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
        .badge-pending { background: #FEF3C7; color: #92400E; }
        .badge-accepted { background: #D1FAE5; color: #065F46; }
        .badge-delivered { background: #DBEAFE; color: #1E40AF; }
        .badge-rejected { background: #FEE2E2; color: #991B1B; }
        .flame { display: inline-block; animation: flicker 1.5s ease-in-out infinite alternate; }
        @keyframes flicker { 0% { transform: scaleY(1) rotate(-2deg); } 100% { transform: scaleY(1.08) rotate(2deg); } }
        .pulse-dot { width: 10px; height: 10px; border-radius: 50%; background: ${COLORS.success}; animation: pulse 1.5s infinite; display: inline-block; }
        @keyframes pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.4); opacity: 0.6; } }
        .hero-bg { background: linear-gradient(135deg, ${COLORS.night} 0%, ${COLORS.charcoal} 50%, #1a0a00 100%); }
        .section-title { font-family: 'Syne', sans-serif; font-size: clamp(24px, 5vw, 36px); font-weight: 800; color: ${COLORS.charcoal}; }
        .page-container { max-width: 900px; margin: 0 auto; padding: 24px 16px 80px; }
        .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
        .toast { position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%); padding: 14px 24px; border-radius: 12px; font-weight: 600; font-size: 14px; z-index: 9999; animation: slideUp 0.3s ease; box-shadow: 0 4px 20px rgba(0,0,0,0.2); }
        @keyframes slideUp { from { opacity: 0; transform: translateX(-50%) translateY(20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
        .payment-option { border: 2px solid #E5E7EB; border-radius: 14px; padding: 18px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 14px; }
        .payment-option:hover { border-color: ${COLORS.fuel}; background: rgba(232,80,10,0.04); }
        .payment-option.selected { border-color: ${COLORS.fuel}; background: rgba(232,80,10,0.06); }
        .order-row { display: flex; align-items: center; gap: 12px; padding: 14px; border: 1px solid #F0F0F0; border-radius: 12px; margin-bottom: 10px; flex-wrap: wrap; }
        .stat-card { background: linear-gradient(135deg, var(--from), var(--to)); border-radius: 14px; padding: 20px; color: white; }
        .map-container { width: 100%; height: 300px; border-radius: 14px; overflow: hidden; background: #1a2535; position: relative; display: flex; align-items: center; justify-content: center; }
        .vehicle-dot { position: absolute; width: 18px; height: 18px; background: ${COLORS.fuelLight}; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 0 4px rgba(255,107,43,0.3); animation: vehiclePulse 2s infinite; }
        .customer-dot { position: absolute; width: 18px; height: 18px; background: ${COLORS.success}; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 0 4px rgba(34,197,94,0.3); }
        @keyframes vehiclePulse { 0%,100% { box-shadow: 0 0 0 4px rgba(255,107,43,0.3); } 50% { box-shadow: 0 0 0 8px rgba(255,107,43,0.15); } }
        .mobile-nav-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 100; }
        .mobile-nav-drawer { position: fixed; left: 0; top: 0; bottom: 0; width: 260px; background: white; z-index: 101; padding: 24px 16px; overflow-y: auto; }
        .hamburger { display: none; cursor: pointer; flex-direction: column; gap: 5px; }
        @media (max-width: 640px) { .hamburger { display: flex; } .desktop-nav { display: none !important; } }
        .progress-bar { height: 6px; background: #E5E7EB; border-radius: 3px; overflow: hidden; }
        .progress-fill { height: 100%; border-radius: 3px; background: linear-gradient(90deg, ${COLORS.fuel}, ${COLORS.fuelLight}); transition: width 1s ease; }
        .benefit-icon { width: 52px; height: 52px; border-radius: 14px; background: linear-gradient(135deg, ${COLORS.fuel}, ${COLORS.fuelDark}); display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
      `}</style>

      {/* NAVBAR */}
      <nav style={{ background: COLORS.night, position: "sticky", top: 0, zIndex: 50, boxShadow: "0 2px 20px rgba(0,0,0,0.3)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("home")}>
            <span style={{ fontSize: 28 }} className="flame">🔥</span>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "white" }}>FuelGo</span>
            <span style={{ fontSize: 11, background: COLORS.fuel, color: "white", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>LIVE</span>
          </div>
          <div className="desktop-nav" style={{ display: "flex", gap: 4 }}>
            {NAV_ITEMS.map(n => (
              <div key={n.id} className={`nav-link ${page === n.id ? "active" : ""}`} onClick={() => navigate(n.id)}>
                <span>{n.icon}</span>{n.label}
              </div>
            ))}
          </div>
          <div className="hamburger" onClick={() => setMobileNav(true)}>
            {[0,1,2].map(i => <div key={i} style={{ width: 24, height: 2, background: "white", borderRadius: 2 }} />)}
          </div>
        </div>
      </nav>

      {/* MOBILE NAV */}
      {mobileNav && (
        <>
          <div className="mobile-nav-overlay" onClick={() => setMobileNav(false)} />
          <div className="mobile-nav-drawer">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
              <span style={{ fontSize: 28 }} className="flame">🔥</span>
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: COLORS.charcoal }}>FuelGo</span>
            </div>
            {NAV_ITEMS.map(n => (
              <div key={n.id} className={`nav-link ${page === n.id ? "active" : ""}`} onClick={() => navigate(n.id)} style={{ marginBottom: 4, fontSize: 16 }}>
                <span>{n.icon}</span>{n.label}
              </div>
            ))}
          </div>
        </>
      )}

      {/* PAGES */}
      {page === "home" && <HomePage navigate={navigate} />}
      {page === "about" && <AboutPage navigate={navigate} />}
      {page === "order" && <OrderPage navigate={navigate} orders={orders} setOrders={setOrders} setSubmittedOrder={setSubmittedOrder} showToast={showToast} />}
      {page === "track" && <TrackPage orders={orders} submittedOrder={submittedOrder} />}
      {page === "payment" && <PaymentPage navigate={navigate} submittedOrder={submittedOrder} selectedPayment={selectedPayment} setSelectedPayment={setSelectedPayment} paymentDone={paymentDone} setPaymentDone={setPaymentDone} showToast={showToast} />}
      {page === "admin" && <AdminPage orders={orders} setOrders={setOrders} adminPin={adminPin} setAdminPin={setAdminPin} adminUnlocked={adminUnlocked} setAdminUnlocked={setAdminUnlocked} showToast={showToast} />}

      {/* BOTTOM NAV (mobile) */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: COLORS.night, display: "flex", borderTop: `1px solid ${COLORS.steel}`, zIndex: 50 }}>
        {NAV_ITEMS.map(n => (
          <div key={n.id} onClick={() => navigate(n.id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 4px", cursor: "pointer", color: page === n.id ? COLORS.fuel : COLORS.muted, transition: "color 0.2s" }}>
            <span style={{ fontSize: 18 }}>{n.icon}</span>
            <span style={{ fontSize: 9, fontWeight: 600, marginTop: 2 }}>{n.label}</span>
          </div>
        ))}
      </div>

      {/* TOAST */}
      {toast && (
        <div className="toast" style={{ background: toast.type === "success" ? COLORS.success : toast.type === "error" ? COLORS.danger : COLORS.warning, color: "white" }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

/* ─────────────── HOME PAGE ─────────────── */
function HomePage({ navigate }) {
  const benefits = [
    { icon: "⚡", title: "Delivered in 30 Min", desc: "Our fleet is always ready. Fuel reaches you faster than you expect." },
    { icon: "🚨", title: "Emergency Ready", desc: "Stuck on the road or at home? We deliver during crises, day or night." },
    { icon: "📍", title: "Real-Time Tracking", desc: "Watch your delivery vehicle move live on the map until it reaches you." },
    { icon: "💯", title: "Verified Quality", desc: "Only certified petrol and diesel from licensed suppliers. Zero adulteration." },
    { icon: "💳", title: "Flexible Payments", desc: "Pay with PhonePe, Google Pay, Paytm, or cash on delivery — your choice." },
    { icon: "🔒", title: "Safe & Certified", desc: "All delivery agents are trained, verified, and carry certified equipment." },
  ];

  return (
    <div>
      {/* HERO */}
      <div className="hero-bg" style={{ padding: "60px 16px 80px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 0%, rgba(232,80,10,0.25) 0%, transparent 70%)" }} />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(232,80,10,0.15)", border: "1px solid rgba(232,80,10,0.4)", borderRadius: 20, padding: "6px 16px", marginBottom: 20 }}>
            <span className="pulse-dot" />
            <span style={{ color: COLORS.fuelLight, fontSize: 13, fontWeight: 600 }}>Live Delivery Active · Bangalore</span>
          </div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(36px, 8vw, 64px)", color: "white", lineHeight: 1.1, marginBottom: 16 }}>
            Fuel Delivered <span style={{ color: COLORS.fuelLight }}>To Your</span><br />Door in 30 Min
          </h1>
          <p style={{ color: "#9CA3AF", fontSize: 17, lineHeight: 1.7, marginBottom: 36, maxWidth: 520, margin: "0 auto 36px" }}>
            Never run out of fuel again. Order petrol or diesel from anywhere — home, office, or roadside — and track it live.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => navigate("order")} style={{ fontSize: 17, padding: "16px 36px" }}>
              ⛽ Order Fuel Now
            </button>
            <button className="btn-secondary" onClick={() => navigate("track")} style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.3)" }}>
              📍 Track Live
            </button>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 48, flexWrap: "wrap" }}>
            {[["2,400+", "Orders Delivered"], ["4.9★", "Customer Rating"], ["30 min", "Avg Delivery Time"]].map(([v, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: COLORS.fuelLight }}>{v}</div>
                <div style={{ color: COLORS.muted, fontSize: 13 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BENEFITS */}
      <div className="page-container">
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <p style={{ color: COLORS.fuel, fontWeight: 600, fontSize: 13, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Why Choose FuelGo</p>
          <h2 className="section-title">Built for Real Emergencies</h2>
        </div>
        <div className="grid-2">
          {benefits.map(b => (
            <div key={b.title} className="card" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div className="benefit-icon">{b.icon}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.charcoal, marginBottom: 4 }}>{b.title}</div>
                <div style={{ color: COLORS.muted, fontSize: 14, lineHeight: 1.6 }}>{b.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ background: `linear-gradient(135deg, ${COLORS.night}, ${COLORS.charcoal})`, borderRadius: 20, padding: "40px 24px", textAlign: "center", marginTop: 32 }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", color: "white", fontSize: 26, fontWeight: 800, marginBottom: 12 }}>Ready to Order?</h3>
          <p style={{ color: COLORS.muted, marginBottom: 24, fontSize: 15 }}>Takes less than 2 minutes. Track it live until it arrives.</p>
          <button className="btn-primary" onClick={() => navigate("order")}>Get Fuel Now →</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── ABOUT PAGE ─────────────── */
function AboutPage({ navigate }) {
  const timeline = [
    { year: "2023", event: "FuelGo was founded after a driver was stranded on NH-44 at midnight with no fuel." },
    { year: "2024", event: "Expanded to 5 cities. Partnered with 12 certified fuel suppliers." },
    { year: "2025", event: "Launched live GPS tracking and 30-minute delivery guarantee." },
    { year: "2026", event: "2,400+ orders served. Zero quality complaints." },
  ];

  return (
    <div className="page-container">
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: COLORS.fuel, fontWeight: 600, fontSize: 13, textTransform: "uppercase", letterSpacing: 1 }}>Our Story</p>
        <h2 className="section-title" style={{ marginTop: 6, marginBottom: 16 }}>We Solve a Real Problem</h2>
        <p style={{ color: COLORS.muted, lineHeight: 1.8, fontSize: 16, maxWidth: 700 }}>
          Every year, millions of vehicles run dry — on highways, in traffic, at night. Petrol stations are far. Help is slow. FuelGo was built to solve this with technology: order certified fuel on your phone and watch it come to you, live.
        </p>
      </div>

      <div className="grid-2" style={{ marginBottom: 32 }}>
        {[
          { icon: "🚗", title: "For Drivers", desc: "Stranded on the road, out of fuel? Order in 30 seconds. We come to you." },
          { icon: "🏠", title: "For Homes & Generators", desc: "Power backup, lawn equipment, home generators — delivered to your address." },
          { icon: "🏗️", title: "For Construction Sites", desc: "Bulk diesel delivery for machinery. Scheduled or on-demand." },
          { icon: "🌙", title: "Night Emergency", desc: "We operate 24/7. Fuel emergencies don't follow business hours." },
        ].map(c => (
          <div key={c.title} className="card">
            <div style={{ fontSize: 32, marginBottom: 10 }}>{c.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6, color: COLORS.charcoal }}>{c.title}</div>
            <div style={{ color: COLORS.muted, fontSize: 14, lineHeight: 1.6 }}>{c.desc}</div>
          </div>
        ))}
      </div>

      {/* TIMELINE */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, marginBottom: 20, color: COLORS.charcoal }}>Our Journey</h3>
        {timeline.map((t, i) => (
          <div key={i} style={{ display: "flex", gap: 16, marginBottom: i < timeline.length - 1 ? 20 : 0, position: "relative" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.fuel}, ${COLORS.fuelDark})`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{t.year}</div>
              {i < timeline.length - 1 && <div style={{ width: 2, flex: 1, background: "#E5E7EB", minHeight: 20 }} />}
            </div>
            <div style={{ paddingTop: 8 }}>
              <p style={{ color: COLORS.charcoal, fontSize: 14, lineHeight: 1.6 }}>{t.event}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="btn-primary" style={{ width: "100%" }} onClick={() => navigate("order")}>⛽ Order Fuel Now</button>
    </div>
  );
}

/* ─────────────── ORDER PAGE ─────────────── */
function OrderPage({ navigate, orders, setOrders, setSubmittedOrder, showToast }) {
  const [form, setForm] = useState({ name: "", phone: "", fuel: "Petrol", qty: "", location: "" });
  const [locating, setLocating] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = "Enter valid 10-digit phone";
    if (!form.qty || isNaN(form.qty) || Number(form.qty) < 1) e.qty = "Enter quantity (min 1L)";
    if (!form.location.trim()) e.location = "Location is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const detectLocation = () => {
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`);
          const data = await res.json();
          setForm(f => ({ ...f, location: data.display_name || `${pos.coords.latitude}, ${pos.coords.longitude}` }));
        } catch {
          setForm(f => ({ ...f, location: `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}` }));
        }
        setLocating(false);
      },
      () => { showToast("Location access denied", "error"); setLocating(false); }
    );
  };

  const submit = () => {
    if (!validate()) return;
    const newOrder = {
      id: "ORD" + String(orders.length + 1).padStart(3, "0"),
      ...form, qty: Number(form.qty),
      status: "pending",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      lat: 12.9716 + (Math.random() - 0.5) * 0.1,
      lng: 77.5946 + (Math.random() - 0.5) * 0.1,
    };
    setOrders(prev => [newOrder, ...prev]);
    setSubmittedOrder(newOrder);
    showToast("✅ Order placed successfully!");
    navigate("payment");
  };

  return (
    <div className="page-container">
      <p style={{ color: COLORS.fuel, fontWeight: 600, fontSize: 13, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Place Order</p>
      <h2 className="section-title" style={{ marginBottom: 24 }}>Order Your Fuel</h2>

      <div className="card">
        {/* Name */}
        <div style={{ marginBottom: 18 }}>
          <label className="label">Customer Name</label>
          <input className="input-field" placeholder="Enter your full name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          {errors.name && <p style={{ color: COLORS.danger, fontSize: 12, marginTop: 4 }}>{errors.name}</p>}
        </div>

        {/* Phone */}
        <div style={{ marginBottom: 18 }}>
          <label className="label">Phone Number</label>
          <input className="input-field" placeholder="10-digit mobile number" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} maxLength={10} />
          {errors.phone && <p style={{ color: COLORS.danger, fontSize: 12, marginTop: 4 }}>{errors.phone}</p>}
        </div>

        {/* Fuel Type */}
        <div style={{ marginBottom: 18 }}>
          <label className="label">Fuel Type</label>
          <div style={{ display: "flex", gap: 10 }}>
            {["Petrol", "Diesel"].map(f => (
              <div key={f} onClick={() => setForm(p => ({ ...p, fuel: f }))} style={{ flex: 1, padding: "14px", borderRadius: 12, border: `2px solid ${form.fuel === f ? COLORS.fuel : "#E5E7EB"}`, background: form.fuel === f ? "rgba(232,80,10,0.06)" : "white", cursor: "pointer", textAlign: "center", fontWeight: 700, color: form.fuel === f ? COLORS.fuel : COLORS.muted, transition: "all 0.2s" }}>
                <div style={{ fontSize: 24, marginBottom: 4 }}>{f === "Petrol" ? "🟠" : "🟢"}</div>
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div style={{ marginBottom: 18 }}>
          <label className="label">Quantity (Litres)</label>
          <input className="input-field" type="number" placeholder="e.g. 10" value={form.qty} onChange={e => setForm(f => ({ ...f, qty: e.target.value }))} min={1} />
          {errors.qty && <p style={{ color: COLORS.danger, fontSize: 12, marginTop: 4 }}>{errors.qty}</p>}
          {form.qty && !isNaN(form.qty) && (
            <p style={{ color: COLORS.muted, fontSize: 13, marginTop: 4 }}>
              Estimated cost: ₹{(Number(form.qty) * (form.fuel === "Petrol" ? 105 : 92)).toFixed(2)}
            </p>
          )}
        </div>

        {/* Location */}
        <div style={{ marginBottom: 24 }}>
          <label className="label">Delivery Location</label>
          <div style={{ display: "flex", gap: 8 }}>
            <input className="input-field" placeholder="Enter address or detect GPS" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} style={{ flex: 1 }} />
            <button onClick={detectLocation} disabled={locating} style={{ padding: "12px 14px", background: locating ? "#E5E7EB" : COLORS.charcoal, color: "white", border: "none", borderRadius: 10, cursor: locating ? "not-allowed" : "pointer", fontSize: 18, whiteSpace: "nowrap" }}>
              {locating ? "⏳" : "📍"}
            </button>
          </div>
          {errors.location && <p style={{ color: COLORS.danger, fontSize: 12, marginTop: 4 }}>{errors.location}</p>}
          <p style={{ color: COLORS.muted, fontSize: 12, marginTop: 4 }}>Tap 📍 to auto-detect your GPS location</p>
        </div>

        <button className="btn-primary" style={{ width: "100%", fontSize: 17 }} onClick={submit}>
          Place Order & Pay →
        </button>
      </div>
    </div>
  );
}

/* ─────────────── LIVE TRACK PAGE ─────────────── */
function TrackPage({ orders, submittedOrder }) {
  const [vehiclePos, setVehiclePos] = useState({ x: 30, y: 60 });
  const [eta, setEta] = useState(28);
  const activeOrder = submittedOrder || orders.find(o => o.status === "accepted") || orders[0];

  useEffect(() => {
    const interval = setInterval(() => {
      setVehiclePos(p => ({
        x: Math.min(p.x + 1.5, 58),
        y: Math.max(p.y - 0.8, 42),
      }));
      setEta(e => Math.max(e - 1, 1));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const statusSteps = ["Order Placed", "Accepted", "Fuel Loaded", "En Route", "Delivered"];
  const currentStep = activeOrder?.status === "pending" ? 1 : activeOrder?.status === "accepted" ? 3 : 5;

  return (
    <div className="page-container">
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
        <p style={{ color: COLORS.fuel, fontWeight: 600, fontSize: 13, textTransform: "uppercase", letterSpacing: 1 }}>Live Tracking</p>
        <span className="pulse-dot" />
      </div>
      <h2 className="section-title" style={{ marginBottom: 24 }}>Your Delivery Map</h2>

      {/* SIMULATED MAP */}
      <div className="map-container" style={{ marginBottom: 16 }}>
        {/* Grid lines */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.15 }}>
          {[0,1,2,3,4].map(i => <line key={`h${i}`} x1="0" y1={`${i*25}%`} x2="100%" y2={`${i*25}%`} stroke="#4B9EFF" strokeWidth="1" />)}
          {[0,1,2,3,4,5].map(i => <line key={`v${i}`} x1={`${i*20}%`} y1="0" x2={`${i*20}%`} y2="100%" stroke="#4B9EFF" strokeWidth="1" />)}
          {/* Road */}
          <path d={`M ${vehiclePos.x}% ${vehiclePos.y}% Q 65% 50% 68% 45%`} stroke="#F59E0B" strokeWidth="3" fill="none" strokeDasharray="8 4" />
        </svg>

        {/* Road labels */}
        <div style={{ position: "absolute", top: 12, left: 12, color: "#4B9EFF", fontSize: 11, opacity: 0.6 }}>NH-44 →</div>
        <div style={{ position: "absolute", top: "40%", right: 16, color: "#4B9EFF", fontSize: 11, opacity: 0.6 }}>MG Road</div>

        {/* Delivery vehicle */}
        <div className="vehicle-dot" style={{ left: `${vehiclePos.x}%`, top: `${vehiclePos.y}%`, transform: "translate(-50%, -50%)" }}>
          <div style={{ position: "absolute", top: -28, left: "50%", transform: "translateX(-50%)", background: COLORS.fuelLight, color: "white", padding: "3px 8px", borderRadius: 8, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>🚛 Delivery</div>
        </div>

        {/* Customer location */}
        <div className="customer-dot" style={{ left: "68%", top: "45%", position: "absolute", transform: "translate(-50%, -50%)" }}>
          <div style={{ position: "absolute", top: -28, left: "50%", transform: "translateX(-50%)", background: COLORS.success, color: "white", padding: "3px 8px", borderRadius: 8, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>📍 You</div>
        </div>

        {/* ETA badge */}
        <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", background: "rgba(0,0,0,0.75)", color: "white", padding: "8px 20px", borderRadius: 20, fontSize: 14, fontWeight: 700, backdropFilter: "blur(8px)" }}>
          ETA: ~{eta} min
        </div>

        {/* Map credit */}
        <div style={{ position: "absolute", bottom: 6, right: 10, color: "#6B7280", fontSize: 10 }}>Simulated map · GPS active</div>
      </div>

      {/* ORDER DETAILS */}
      {activeOrder && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ fontWeight: 700, color: COLORS.charcoal }}>Order #{activeOrder.id}</div>
              <div style={{ color: COLORS.muted, fontSize: 13 }}>{activeOrder.time} · {activeOrder.fuel} · {activeOrder.qty}L</div>
            </div>
            <span className={`badge badge-${activeOrder.status}`}>{activeOrder.status.toUpperCase()}</span>
          </div>
          <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 16 }}>📍 {activeOrder.location}</div>

          {/* Progress */}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            {statusSteps.map((s, i) => (
              <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: i < currentStep ? COLORS.fuel : "#E5E7EB", color: i < currentStep ? "white" : COLORS.muted, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, marginBottom: 4 }}>
                  {i < currentStep ? "✓" : i + 1}
                </div>
                <div style={{ fontSize: 9, color: i < currentStep ? COLORS.fuel : COLORS.muted, textAlign: "center", fontWeight: i < currentStep ? 700 : 400 }}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LEGEND */}
      <div className="card">
        <h4 style={{ fontWeight: 700, marginBottom: 12, color: COLORS.charcoal }}>Map Legend</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { color: COLORS.fuelLight, label: "Delivery Vehicle", sub: "Moving in real-time" },
            { color: COLORS.success, label: "Your Location", sub: "Delivery destination" },
            { color: COLORS.warning, label: "Route Path", sub: "Estimated path" },
          ].map(l => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: l.color, border: "2px solid white", boxShadow: `0 0 0 3px ${l.color}44`, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.charcoal }}>{l.label}</div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>{l.sub}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, padding: 10, background: "#FEF9C3", borderRadius: 8, fontSize: 12, color: "#713F12" }}>
          💡 For full live tracking, integrate Google Maps Platform with a real backend & driver app.
        </div>
      </div>
    </div>
  );
}

/* ─────────────── PAYMENT PAGE ─────────────── */
function PaymentPage({ navigate, submittedOrder, selectedPayment, setSelectedPayment, paymentDone, setPaymentDone, showToast }) {
  const [processing, setProcessing] = useState(false);
  const amount = submittedOrder ? (submittedOrder.qty * (submittedOrder.fuel === "Petrol" ? 105 : 92)).toFixed(2) : "0.00";

  const methods = [
    { id: "phonepe", label: "PhonePe", icon: "💜", color: "#5F259F", desc: "UPI · Instant transfer" },
    { id: "gpay", label: "Google Pay", icon: "🔵", color: "#1A73E8", desc: "UPI · Google Pay" },
    { id: "paytm", label: "Paytm", icon: "🔷", color: "#00BAF2", desc: "Wallet & UPI" },
    { id: "cod", label: "Cash on Delivery", icon: "💵", color: "#22C55E", desc: "Pay when fuel arrives" },
  ];

  const pay = () => {
    if (!selectedPayment) { showToast("Select a payment method", "warning"); return; }
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setPaymentDone(true);
      showToast("✅ Payment confirmed!");
    }, 2000);
  };

  if (paymentDone) {
    return (
      <div className="page-container" style={{ textAlign: "center" }}>
        <div style={{ background: "white", borderRadius: 20, padding: "48px 24px", maxWidth: 420, margin: "0 auto", boxShadow: "0 4px 32px rgba(0,0,0,0.1)" }}>
          <div style={{ fontSize: 72, marginBottom: 16 }}>✅</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: COLORS.charcoal, marginBottom: 8 }}>Order Confirmed!</h2>
          <p style={{ color: COLORS.muted, marginBottom: 8 }}>Your fuel is on its way</p>
          {submittedOrder && (
            <div style={{ background: COLORS.smoke, borderRadius: 12, padding: 16, marginBottom: 24, textAlign: "left" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: COLORS.muted, fontSize: 14 }}>Order ID</span>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{submittedOrder.id}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: COLORS.muted, fontSize: 14 }}>Fuel</span>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{submittedOrder.fuel} · {submittedOrder.qty}L</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: COLORS.muted, fontSize: 14 }}>Amount</span>
                <span style={{ fontWeight: 700, fontSize: 14, color: COLORS.fuel }}>₹{amount}</span>
              </div>
            </div>
          )}
          <button className="btn-primary" onClick={() => navigate("track")} style={{ width: "100%", marginBottom: 12 }}>📍 Track Live</button>
          <button className="btn-secondary" onClick={() => navigate("home")} style={{ width: "100%" }}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <p style={{ color: COLORS.fuel, fontWeight: 600, fontSize: 13, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Payment</p>
      <h2 className="section-title" style={{ marginBottom: 24 }}>Choose Payment Method</h2>

      {/* Order Summary */}
      {submittedOrder && (
        <div className="card" style={{ marginBottom: 20, background: `linear-gradient(135deg, ${COLORS.night}, ${COLORS.charcoal})` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ color: COLORS.muted, fontSize: 13 }}>Order Total</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 32, color: "white" }}>₹{amount}</div>
              <div style={{ color: COLORS.muted, fontSize: 13 }}>{submittedOrder.fuel} · {submittedOrder.qty}L · {submittedOrder.id}</div>
            </div>
            <div style={{ fontSize: 48 }}>⛽</div>
          </div>
        </div>
      )}

      {/* Payment Methods */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
        {methods.map(m => (
          <div key={m.id} className={`payment-option ${selectedPayment === m.id ? "selected" : ""}`} onClick={() => setSelectedPayment(m.id)}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: m.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{m.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: COLORS.charcoal }}>{m.label}</div>
              <div style={{ color: COLORS.muted, fontSize: 13 }}>{m.desc}</div>
            </div>
            <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${selectedPayment === m.id ? COLORS.fuel : "#D1D5DB"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {selectedPayment === m.id && <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.fuel }} />}
            </div>
          </div>
        ))}
      </div>

      <button className="btn-primary" style={{ width: "100%", fontSize: 17 }} onClick={pay} disabled={processing}>
        {processing ? "Processing..." : `Pay ₹${amount} →`}
      </button>
      <p style={{ textAlign: "center", color: COLORS.muted, fontSize: 12, marginTop: 12 }}>🔒 Payments are secure and encrypted</p>
    </div>
  );
}

/* ─────────────── ADMIN DASHBOARD ─────────────── */
function AdminPage({ orders, setOrders, adminPin, setAdminPin, adminUnlocked, setAdminUnlocked, showToast }) {
  const [activeTab, setActiveTab] = useState("orders");
  const [stock, setStock] = useState({ petrol: 4800, diesel: 7200 });

  const unlock = () => {
    if (adminPin === "1234") { setAdminUnlocked(true); showToast("Admin access granted"); }
    else { showToast("Wrong PIN", "error"); }
  };

  const updateStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    showToast(`Order ${id} ${status}`);
  };

  if (!adminUnlocked) {
    return (
      <div className="page-container" style={{ display: "flex", justifyContent: "center" }}>
        <div className="card" style={{ maxWidth: 360, width: "100%", textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🛡️</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, marginBottom: 8 }}>Admin Access</h2>
          <p style={{ color: COLORS.muted, marginBottom: 24, fontSize: 14 }}>Enter your 4-digit PIN to continue</p>
          <input className="input-field" type="password" maxLength={4} placeholder="••••" value={adminPin} onChange={e => setAdminPin(e.target.value)} onKeyDown={e => e.key === "Enter" && unlock()} style={{ textAlign: "center", fontSize: 24, letterSpacing: 8, marginBottom: 16 }} />
          <button className="btn-primary" style={{ width: "100%" }} onClick={unlock}>Unlock Dashboard</button>
          <p style={{ color: COLORS.muted, fontSize: 12, marginTop: 12 }}>Demo PIN: 1234</p>
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Total Orders", value: orders.length, icon: "📋", from: "#1E3A5F", to: "#0F2340" },
    { label: "Pending", value: orders.filter(o => o.status === "pending").length, icon: "⏳", from: "#78350F", to: "#451A00" },
    { label: "Accepted", value: orders.filter(o => o.status === "accepted").length, icon: "✅", from: "#064E3B", to: "#022C22" },
    { label: "Delivered", value: orders.filter(o => o.status === "delivered").length, icon: "🚛", from: "#3B0764", to: "#1E0036" },
  ];

  return (
    <div className="page-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <p style={{ color: COLORS.fuel, fontWeight: 600, fontSize: 13, textTransform: "uppercase", letterSpacing: 1 }}>Admin Panel</p>
          <h2 className="section-title">Dashboard</h2>
        </div>
        <button onClick={() => setAdminUnlocked(false)} style={{ background: "#FEE2E2", color: COLORS.danger, border: "none", padding: "8px 14px", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Logout</button>
      </div>

      {/* STATS */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        {stats.map(s => (
          <div key={s.label} className="stat-card" style={{ "--from": s.from, "--to": s.to }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontSize: 32, fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>{s.value}</div>
            <div style={{ opacity: 0.7, fontSize: 13 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* TABS */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["orders", "stock"].map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding: "10px 20px", borderRadius: 10, border: "none", background: activeTab === t ? COLORS.fuel : "white", color: activeTab === t ? "white" : COLORS.muted, fontWeight: 600, cursor: "pointer", fontSize: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            {t === "orders" ? "📋 Orders" : "⛽ Fuel Stock"}
          </button>
        ))}
      </div>

      {activeTab === "orders" && (
        <div>
          {orders.map(o => (
            <div key={o.id} className="order-row">
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{o.id}</span>
                  <span className={`badge badge-${o.status}`}>{o.status}</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 15, color: COLORS.charcoal }}>{o.name}</div>
                <div style={{ color: COLORS.muted, fontSize: 13 }}>📞 {o.phone} · {o.fuel} {o.qty}L</div>
                <div style={{ color: COLORS.muted, fontSize: 12 }}>📍 {o.location?.slice(0, 40)}...</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {o.status === "pending" && (
                  <>
                    <button onClick={() => updateStatus(o.id, "accepted")} style={{ padding: "7px 14px", background: COLORS.success, color: "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Accept</button>
                    <button onClick={() => updateStatus(o.id, "rejected")} style={{ padding: "7px 14px", background: COLORS.danger, color: "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Reject</button>
                  </>
                )}
                {o.status === "accepted" && (
                  <button onClick={() => updateStatus(o.id, "delivered")} style={{ padding: "7px 14px", background: COLORS.charcoal, color: "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Mark Delivered</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "stock" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { type: "Petrol", key: "petrol", max: 10000, color: COLORS.fuel, icon: "🟠" },
            { type: "Diesel", key: "diesel", max: 10000, color: COLORS.diesel, icon: "🟢" },
          ].map(f => (
            <div key={f.key} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 22 }}>{f.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 17, color: COLORS.charcoal }}>{f.type}</span>
                </div>
                <span style={{ fontWeight: 800, fontSize: 20, color: f.color }}>{stock[f.key].toLocaleString()}L</span>
              </div>
              <div className="progress-bar" style={{ marginBottom: 12 }}>
                <div className="progress-fill" style={{ width: `${(stock[f.key] / f.max) * 100}%`, background: f.color }} />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setStock(s => ({ ...s, [f.key]: Math.min(s[f.key] + 500, f.max) }))} style={{ flex: 1, padding: "10px", background: f.color + "22", color: f.color, border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>+ 500L</button>
                <button onClick={() => setStock(s => ({ ...s, [f.key]: Math.max(s[f.key] - 500, 0) }))} style={{ flex: 1, padding: "10px", background: "#F3F4F6", color: COLORS.muted, border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>− 500L</button>
              </div>
              <p style={{ color: COLORS.muted, fontSize: 12, marginTop: 8 }}>{Math.round((stock[f.key] / f.max) * 100)}% capacity · {f.max.toLocaleString()}L max</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}