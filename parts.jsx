const { Icon, Button, Card, Badge } = window.DS;

/* Display now uses Archivo Black, lowercase, -0.055em, 0.85 leading. */
function Display({ children, size = 96, tone, style }) {
  return <h1 className="blk" style={{ fontSize:size, color: tone==="inverse" ? "var(--c-lime-200)" : "var(--text-primary)", ...style }}>{children}</h1>;
}

/* Registration marks: the reference's crosshair/plus ornaments. */
function Reg({ mark = "crosshair", size = 22, style }) {
  return <Icon name={mark} size={size} style={{ opacity:.5, ...style }} />;
}

/* Muted looping clip. Plays only while on screen; under reduced motion it holds its first frame. */
function Clip({ src, label }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const v = ref.current; if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    const sync = () => { if (seen && !mq.matches) v.play().catch(() => {}); else v.pause(); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { threshold: .25 });
    io.observe(v); mq.addEventListener("change", sync);
    return () => { io.disconnect(); mq.removeEventListener("change", sync); };
  }, [src]);
  return <video ref={ref} src={src} muted loop playsInline preload="auto" aria-label={label}
    style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />;
}

/* Counts a plain figure ("80%", "10k") up from zero once, when it first comes into view. */
function CountUp({ value }) {
  const m = /^(\d+)(%|k)?$/.exec(String(value));
  const ref = React.useRef(null);
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    if (!m) return;
    const end = +m[1];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { setN(end); return; }
    let raf = 0, t0 = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const step = (t) => { t0 = t0 || t; const p = Math.min(1, (t - t0) / 700);
        setN(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }, { threshold: .6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  if (!m) return value;
  return <span ref={ref}><span aria-hidden="true">{n}{m[2] || ""}</span><span className="sr">{value}</span></span>;
}

/* Measures the element matching `selector` inside the ref'd container, so an indicator can slide to it. */
function useSlide(selector, dep) {
  const ref = React.useRef(null);
  const [box, setBox] = React.useState(null);
  const [ready, setReady] = React.useState(false);
  React.useLayoutEffect(() => {
    let live = true;
    const place = () => { if (!live) return; const el = ref.current && ref.current.querySelector(selector);
      setBox((b) => el ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : b && { ...b, off: true }); };
    place();
    const id = requestAnimationFrame(() => live && setReady(true));
    window.addEventListener("resize", place);
    if (document.fonts) document.fonts.ready.then(place);
    return () => { live = false; cancelAnimationFrame(id); window.removeEventListener("resize", place); };
  }, [dep]);
  return [ref, box, ready];
}

function Shot({ id, tone = "mint", ratio = "4 / 3", label, radius = "var(--radius-media)", clip, img, pos = "center", eager = false }) {
  const bg = { mint:"var(--surface-mint)", mid:"var(--c-mid)", ink:"var(--surface-inverse)",
    accent:"var(--surface-accent)", sunken:"var(--surface-sunken)", lime:"var(--surface-lime)" }[tone] || "var(--surface-mint)";
  return (
    <div className={img && img.size ? "shot-whole" : undefined} style={{ "--whole": img && img.size, position:"relative", aspectRatio:ratio, borderRadius:radius, overflow:"hidden", background:bg, width:"100%", height:"100%" }}>
      {clip ? <Clip src={clip} label={label} />
        : img ? <img src={img.src} alt={img.alt} loading={eager ? "eager" : "lazy"} fetchpriority={eager ? "high" : undefined} decoding="async" style={{ width:"100%", height:"100%", objectFit:img.fit || "cover", objectPosition: img.fit === "contain" ? "center" : pos, display:"block", padding: img.fit === "contain" ? "6% 0" : 0, boxSizing:"border-box" }} />
        : <div role="img" aria-label={label} style={{ width:"100%", height:"100%" }} />}
    </div>
  );
}

/* Superscript-plus, slanted numerals, straight from the reference. */
function BigStat({ plus, value, label, tone }) {
  const inv = tone === "inverse";
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
      <span style={{ display:"inline-flex", alignItems:"flex-start", fontFamily:"var(--font-display)", fontWeight:700,
        fontStyle:"italic", fontSize:"clamp(40px,6vw,56px)", lineHeight:.9, letterSpacing:"-.04em", fontVariantNumeric:"tabular-nums",
        color: inv ? "var(--c-lime-200)" : "var(--text-primary)" }}>
        {plus ? <span style={{ fontSize:"0.42em", marginTop:"0.12em", marginRight:1 }}>+</span> : null}<CountUp value={value} />
      </span>
      <span style={{ font:"var(--type-body-sm)", maxWidth:"22ch", color: inv ? "rgba(236,244,214,.7)" : "var(--text-secondary)" }}>{label}</span>
    </div>
  );
}

/* Full-bleed word marquee, clipped at both edges. */
function Marquee({ word, tone = "ink", size = "clamp(96px,11vw,118px)" }) {
  const inv = tone === "ink";
  const items = Array.from({ length: 10 }, (_, i) => i);
  return (
    <div style={{ background: inv ? "var(--surface-inverse)" : "var(--surface-lime)", padding:"22px 0", overflow:"hidden" }}>
      <div className="marq">
        {items.map((i) => (
          <span key={i} className="blk" style={{ fontSize:size, color: inv ? "var(--c-lime-200)" : "var(--c-ink-800)",
            display:"inline-flex", alignItems:"center", gap:40 }}>
            {word}<span style={{ color:"var(--c-orange-500)", fontSize:"0.34em", lineHeight:1 }}>●</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Quote({ children, attribution, tone = "paper" }) {
  const inv = tone === "inverse";
  return (
    <blockquote style={{ margin:0, padding:"var(--space-8) 0", borderTop:"2px solid var(--c-orange-500)" }}>
      <p className="blk" style={{ fontSize:38, textTransform:"none", lineHeight:1.05, maxWidth:"34ch",
        color: inv ? "var(--c-lime-200)" : "var(--text-primary)" }}>{children}</p>
      <cite className="mono" style={{ display:"block", marginTop:20, fontStyle:"normal",
        color: inv ? "rgba(236,244,214,.6)" : "var(--text-secondary)" }}>{attribution}</cite>
    </blockquote>
  );
}

Object.assign(window, { Display, Shot, Clip, CountUp, useSlide, Reg, BigStat, Marquee, Quote });
