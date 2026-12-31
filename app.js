/* Compiled from app.jsx. Edit the .jsx and rebuild. */
var {
  Icon,
  IconButton,
  Button
} = window.DS;
var NAV = [["home", "work"], ["about", "about"], ["contact", "contact"]];
function Header({
  view,
  onNav
}) {
  const hdrRef = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = hdrRef.current;
    const set = () => document.documentElement.style.setProperty("--hdr-h", el.offsetHeight + "px");
    set();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [navRef, pill, ready] = useSlide('a[aria-current="page"]', view);
  return React.createElement("header", {
    ref: hdrRef,
    style: {
      position: "sticky",
      top: 0,
      zIndex: 25,
      background: "var(--surface-page)"
    }
  }, React.createElement("div", {
    className: "wrap hdr"
  }, React.createElement("a", {
    href: "#/home",
    onClick: e => {
      e.preventDefault();
      onNav("home");
    },
    className: "blk mark",
    style: {
      textDecoration: "none",
      border: "none",
      color: "var(--text-primary)"
    }
  }, "danielle beetge", React.createElement("span", {
    style: {
      color: "var(--c-orange-500)"
    }
  }, ".")), React.createElement("nav", {
    className: "navrow",
    ref: navRef
  }, React.createElement("span", {
    "aria-hidden": "true",
    className: "navpill" + (ready ? " anim" : ""),
    style: pill ? {
      transform: "translate(" + pill.x + "px," + pill.y + "px)",
      width: pill.w,
      height: pill.h,
      opacity: pill.off ? 0 : 1
    } : {
      opacity: 0
    }
  }), NAV.map(([k, l], i) => React.createElement(React.Fragment, {
    key: k
  }, i ? React.createElement("span", {
    style: {
      color: "var(--border-default)"
    }
  }, "/") : null, React.createElement("a", {
    href: "#/" + k,
    "aria-current": view === k ? "page" : undefined,
    onClick: e => {
      e.preventDefault();
      onNav(k);
    },
    style: {
      position: "relative",
      zIndex: 1,
      font: "var(--type-ui)",
      padding: "6px 12px",
      borderRadius: 999,
      border: "none",
      color: view === k ? "var(--c-lime-200)" : "var(--text-secondary)",
      transition: "color var(--duration-base) var(--ease-out)"
    }
  }, l))), React.createElement("span", {
    className: "no-sm",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      marginLeft: 14,
      padding: "8px 14px",
      borderRadius: 999,
      border: "1px solid var(--border-default)"
    }
  }, React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 999,
      background: "var(--c-mint-400)"
    }
  }), React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--text-secondary)"
    }
  }, "open to lead roles")), React.createElement("a", {
    href: "mailto:" + window.CONTACT.email,
    style: {
      marginLeft: 6,
      width: 44,
      height: 44,
      borderRadius: 999,
      background: "var(--surface-accent)",
      color: "#16233a",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      border: "none"
    },
    "aria-label": "Email " + window.CONTACT.email
  }, React.createElement(Icon, {
    name: "mail",
    size: 20
  })))));
}
function Progress() {
  const [p, setP] = React.useState(0);
  React.useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    on();
    window.addEventListener("scroll", on, {
      passive: true
    });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "prog",
    style: {
      width: (p * 100).toFixed(2) + "%"
    }
  }), React.createElement("span", {
    className: "rail mono",
    style: {
      fontSize: 10
    }
  }, "scroll \xB7 ", String(Math.round(p * 100)).padStart(3, "0")));
}
function AppV3() {
  const [view, setView] = React.useState("home");
  const [slug, setSlug] = React.useState(null);
  const nav = v => {
    setSlug(null);
    setView(v);
    window.scrollTo(0, 0);
  };
  const open = s => {
    setSlug(s);
    setView("case");
    window.scrollTo(0, 0);
  };
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("rv");
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }), {
      threshold: .12,
      rootMargin: "0px 0px -8% 0px"
    });
    document.querySelectorAll("[data-reveal]:not(.in)").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [view, slug]);
  return React.createElement("div", {
    style: {
      minHeight: "100vh"
    }
  }, React.createElement(Progress, null), React.createElement(Header, {
    view: view,
    onNav: nav
  }), view === "home" ? React.createElement(HomeV3, {
    onOpen: open,
    onNav: nav
  }) : null, view === "case" ? React.createElement(CaseStudy, {
    slug: slug,
    onOpen: open,
    onNav: v => nav(v === "archive" ? "home" : v)
  }) : null, view === "about" ? React.createElement(AboutV3, null) : null, view === "contact" ? React.createElement(ContactV3, {
    onNav: nav
  }) : null, view === "privacy" ? React.createElement(PrivacyV3, {
    onNav: nav
  }) : null, React.createElement("footer", {
    style: {
      background: "var(--surface-inverse)",
      paddingTop: 64,
      overflow: "hidden"
    }
  }, React.createElement("div", {
    className: "wrap",
    style: {
      display: "flex",
      gap: "clamp(24px,4vw,48px)",
      flexWrap: "wrap",
      justifyContent: "space-between"
    }
  }, [["work", ["payroll & eor", "education", "brand & web"]], ["elsewhere", ["linkedin", "cv (pdf)", "privacy notice"]], ["practicalities", ["johannesburg, south africa", "hybrid", "senior / lead roles"]]].map(([t, items]) => React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, React.createElement("span", {
    className: "mono",
    style: {
      color: "rgba(236,244,214,.45)"
    }
  }, t), items.map(i => {
    const h = i === "linkedin" ? window.CONTACT.linkedin : i === "cv (pdf)" ? window.CONTACT.cv : null;
    const st = {
      font: "var(--type-body-sm)",
      color: "rgba(236,244,214,.85)"
    };
    if (i === "privacy notice") return React.createElement("a", {
      key: i,
      href: "#/privacy",
      onClick: e => {
        e.preventDefault();
        nav("privacy");
      },
      style: st
    }, i);
    return h ? React.createElement("a", {
      key: i,
      href: h,
      target: "_blank",
      rel: "noopener",
      style: st
    }, i) : React.createElement("span", {
      key: i,
      style: st
    }, i);
  }))), React.createElement("a", {
    href: "mailto:" + window.CONTACT.email,
    style: {
      font: "var(--type-body-lg)",
      color: "var(--c-mint-400)",
      alignSelf: "flex-start"
    }
  }, window.CONTACT.email)), React.createElement("div", {
    className: "blk footmark",
    style: {
      color: "var(--c-lime-200)",
      marginTop: 40,
      marginBottom: "-.22em",
      paddingInline: 40,
      whiteSpace: "nowrap"
    }
  }, "danielle beetge", React.createElement("span", {
    style: {
      color: "var(--c-orange-500)"
    }
  }, "."))));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(AppV3, null));