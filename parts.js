/* Compiled from parts.jsx. Edit the .jsx and rebuild. */
var {
  Icon,
  Button,
  Card,
  Badge
} = window.DS;
function Display({
  children,
  size = 96,
  tone,
  style
}) {
  return React.createElement("h1", {
    className: "blk",
    style: {
      fontSize: size,
      color: tone === "inverse" ? "var(--c-lime-200)" : "var(--text-primary)",
      ...style
    }
  }, children);
}
function Reg({
  mark = "crosshair",
  size = 22,
  style
}) {
  return React.createElement(Icon, {
    name: mark,
    size: size,
    style: {
      opacity: .5,
      ...style
    }
  });
}
function Clip({
  src,
  label
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    const sync = () => {
      if (seen && !mq.matches) v.play().catch(() => {});else v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    }, {
      threshold: .25
    });
    io.observe(v);
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, [src]);
  return React.createElement("video", {
    ref: ref,
    src: src,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "auto",
    "aria-label": label,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  });
}
function CountUp({
  value
}) {
  const m = /^(\d+)(%|k)?$/.exec(String(value));
  const ref = React.useRef(null);
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    if (!m) return;
    const end = +m[1];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setN(end);
      return;
    }
    let raf = 0,
      t0 = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const step = t => {
        t0 = t0 || t;
        const p = Math.min(1, (t - t0) / 700);
        setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, {
      threshold: .6
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  if (!m) return value;
  return React.createElement("span", {
    ref: ref
  }, React.createElement("span", {
    "aria-hidden": "true"
  }, n, m[2] || ""), React.createElement("span", {
    className: "sr"
  }, value));
}
function useSlide(selector, dep) {
  const ref = React.useRef(null);
  const [box, setBox] = React.useState(null);
  const [ready, setReady] = React.useState(false);
  React.useLayoutEffect(() => {
    let live = true;
    const place = () => {
      if (!live) return;
      const el = ref.current && ref.current.querySelector(selector);
      setBox(b => el ? {
        x: el.offsetLeft,
        y: el.offsetTop,
        w: el.offsetWidth,
        h: el.offsetHeight
      } : b && {
        ...b,
        off: true
      });
    };
    place();
    const id = requestAnimationFrame(() => live && setReady(true));
    window.addEventListener("resize", place);
    if (document.fonts) document.fonts.ready.then(place);
    return () => {
      live = false;
      cancelAnimationFrame(id);
      window.removeEventListener("resize", place);
    };
  }, [dep]);
  return [ref, box, ready];
}
function Shot({
  id,
  tone = "mint",
  ratio = "4 / 3",
  label,
  radius = "var(--radius-media)",
  clip,
  img,
  pos = "center",
  eager = false
}) {
  const bg = {
    mint: "var(--surface-mint)",
    mid: "var(--c-mid)",
    ink: "var(--surface-inverse)",
    accent: "var(--surface-accent)",
    sunken: "var(--surface-sunken)",
    lime: "var(--surface-lime)"
  }[tone] || "var(--surface-mint)";
  return React.createElement("div", {
    className: img && img.size ? "shot-whole" : undefined,
    style: {
      "--whole": img && img.size,
      position: "relative",
      aspectRatio: ratio,
      borderRadius: radius,
      overflow: "hidden",
      background: bg,
      width: "100%",
      height: "100%"
    }
  }, clip ? React.createElement(Clip, {
    src: clip,
    label: label
  }) : img ? React.createElement("img", {
    src: img.src,
    alt: img.alt,
    loading: eager ? "eager" : "lazy",
    fetchpriority: eager ? "high" : undefined,
    decoding: "async",
    style: {
      width: "100%",
      height: "100%",
      objectFit: img.fit || "cover",
      objectPosition: img.fit === "contain" ? "center" : pos,
      display: "block",
      padding: img.fit === "contain" ? "6% 0" : 0,
      boxSizing: "border-box"
    }
  }) : React.createElement("div", {
    role: "img",
    "aria-label": label,
    style: {
      width: "100%",
      height: "100%"
    }
  }));
}
function BigStat({
  plus,
  value,
  label,
  tone
}) {
  const inv = tone === "inverse";
  return React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "flex-start",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontStyle: "italic",
      fontSize: "clamp(40px,6vw,56px)",
      lineHeight: .9,
      letterSpacing: "-.04em",
      fontVariantNumeric: "tabular-nums",
      color: inv ? "var(--c-lime-200)" : "var(--text-primary)"
    }
  }, plus ? React.createElement("span", {
    style: {
      fontSize: "0.42em",
      marginTop: "0.12em",
      marginRight: 1
    }
  }, "+") : null, React.createElement(CountUp, {
    value: value
  })), React.createElement("span", {
    style: {
      font: "var(--type-body-sm)",
      maxWidth: "22ch",
      color: inv ? "rgba(236,244,214,.7)" : "var(--text-secondary)"
    }
  }, label));
}
function Marquee({
  word,
  tone = "ink",
  size = "clamp(96px,11vw,118px)"
}) {
  const inv = tone === "ink";
  const items = Array.from({
    length: 10
  }, (_, i) => i);
  return React.createElement("div", {
    style: {
      background: inv ? "var(--surface-inverse)" : "var(--surface-lime)",
      padding: "22px 0",
      overflow: "hidden"
    }
  }, React.createElement("div", {
    className: "marq"
  }, items.map(i => React.createElement("span", {
    key: i,
    className: "blk",
    style: {
      fontSize: size,
      color: inv ? "var(--c-lime-200)" : "var(--c-ink-800)",
      display: "inline-flex",
      alignItems: "center",
      gap: 40
    }
  }, word, React.createElement("span", {
    style: {
      color: "var(--c-orange-500)",
      fontSize: "0.34em",
      lineHeight: 1
    }
  }, "\u25CF")))));
}
function Quote({
  children,
  attribution,
  tone = "paper"
}) {
  const inv = tone === "inverse";
  return React.createElement("blockquote", {
    style: {
      margin: 0,
      padding: "var(--space-8) 0",
      borderTop: "2px solid var(--c-orange-500)"
    }
  }, React.createElement("p", {
    className: "blk",
    style: {
      fontSize: 38,
      textTransform: "none",
      lineHeight: 1.05,
      maxWidth: "34ch",
      color: inv ? "var(--c-lime-200)" : "var(--text-primary)"
    }
  }, children), React.createElement("cite", {
    className: "mono",
    style: {
      display: "block",
      marginTop: 20,
      fontStyle: "normal",
      color: inv ? "rgba(236,244,214,.6)" : "var(--text-secondary)"
    }
  }, attribution));
}
Object.assign(window, {
  Display,
  Shot,
  Clip,
  CountUp,
  useSlide,
  Reg,
  BigStat,
  Marquee,
  Quote
});