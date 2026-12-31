/* Compiled from screen-case.jsx. Edit the .jsx and rebuild. */
var {
  Button,
  Icon,
  Card
} = window.DS;
function Showcase({
  p,
  next,
  onOpen,
  onNav
}) {
  const media = (window.MEDIA[p.slug] || {}).pieces || {};
  return React.createElement("article", null, React.createElement("header", {
    style: {
      background: "var(--surface-inverse)",
      color: "var(--text-inverse)",
      padding: "var(--space-9) 0"
    }
  }, React.createElement("div", {
    className: "wrap"
  }, React.createElement("button", {
    onClick: () => onNav("home"),
    style: {
      appearance: "none",
      background: "none",
      border: "none",
      padding: 0,
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      font: "var(--type-ui-sm)",
      color: "var(--c-mint-400)",
      cursor: "pointer"
    }
  }, React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), " All work"), React.createElement(Display, {
    size: "clamp(32px,8.5vw,56px)",
    tone: "inverse",
    style: {
      lineHeight: 1.08,
      marginTop: "var(--space-6)",
      maxWidth: "20ch"
    }
  }, p.summary))), React.createElement("div", {
    className: "wrap",
    style: {
      paddingBlock: "var(--space-9)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-10)"
    }
  }, p.pieces.map((c, k) => {
    const imgs = media[c.key] || [];
    const tones = ["sunken", "mint", "lime", "mid"];
    return React.createElement("section", {
      key: c.key,
      "data-reveal": true,
      "aria-labelledby": "pc-" + c.key,
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-6)"
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: "var(--space-4) var(--space-7)"
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)"
      }
    }, React.createElement("span", {
      className: "mono",
      style: {
        font: "var(--type-meta)",
        color: "var(--text-accent)"
      }
    }, String(k + 1).padStart(2, "0"), " \xB7 ", c.what, c.year ? " · " + c.year : ""), React.createElement("h2", {
      id: "pc-" + c.key,
      className: "blk",
      style: {
        margin: 0,
        fontSize: "clamp(32px,4vw,44px)",
        color: "var(--text-primary)"
      }
    }, c.client)), React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)"
      }
    }, React.createElement("p", {
      style: {
        font: "var(--type-body)",
        color: "var(--text-secondary)",
        maxWidth: "36ch",
        margin: 0
      }
    }, c.line), c.logo ? React.createElement("img", {
      src: c.logo.src,
      alt: c.logo.alt,
      style: {
        height: 56,
        width: "auto",
        flex: "none"
      }
    }) : null)), React.createElement(Shot, {
      id: "v3-show-" + c.key + "-1",
      tone: tones[k % 4],
      ratio: "16 / 9",
      label: c.client + ": main image",
      img: imgs[0]
    }), React.createElement("div", {
      className: "two",
      style: {
        gap: "var(--space-6)"
      }
    }, React.createElement(Shot, {
      id: "v3-show-" + c.key + "-2",
      tone: tones[(k + 1) % 4],
      ratio: "4 / 3",
      label: c.client + ": detail",
      img: imgs[1]
    }), React.createElement(Shot, {
      id: "v3-show-" + c.key + "-3",
      tone: tones[(k + 2) % 4],
      ratio: "4 / 3",
      label: c.client + ": detail",
      img: imgs[2]
    })));
  })), React.createElement("div", {
    style: {
      background: "var(--surface-page)",
      borderTop: "1px solid var(--border-subtle)"
    }
  }, React.createElement("div", {
    className: "wrap",
    "data-reveal": true,
    style: {
      paddingBlock: "var(--space-8)",
      display: "flex",
      gap: "var(--space-7)",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap"
    }
  }, React.createElement("div", null, React.createElement("span", {
    className: "ds-label"
  }, "Next"), React.createElement(Display, {
    size: 32,
    style: {
      marginTop: "var(--space-3)"
    }
  }, next.title, ": ", next.theme)), React.createElement(Button, {
    size: "lg",
    iconAfter: "arrow-right",
    onClick: () => onOpen(next.slug)
  }, "Read ", next.title))));
}
function CaseStudy({
  slug,
  onOpen,
  onNav
}) {
  const p = window.PROJECTS.find(x => x.slug === slug) || window.PROJECTS[0];
  const i = window.PROJECTS.indexOf(p);
  const next = window.PROJECTS[(i + 1) % window.PROJECTS.length];
  const sections = ["Problem", "Process", "Outcome"];
  const [tab, setTab] = React.useState("Problem");
  React.useEffect(() => setTab("Problem"), [slug]);
  const barRef = React.useRef(null);
  const pick = s => {
    setTab(s);
    const b = barRef.current,
      top = b.parentElement.getBoundingClientRect().top + window.scrollY + b.previousElementSibling.offsetHeight - parseFloat(getComputedStyle(b).top);
    if (window.scrollY > top) window.scrollTo(0, top);
  };
  const [tabsRef, bar, ready] = useSlide('[aria-selected="true"]', tab);
  if (p.kind === "showcase") return React.createElement(Showcase, {
    p: p,
    next: next,
    onOpen: onOpen,
    onNav: onNav
  });
  return React.createElement("article", null, React.createElement("header", {
    style: {
      background: "var(--surface-inverse)",
      color: "var(--text-inverse)",
      padding: "var(--space-9) 0"
    }
  }, React.createElement("div", {
    className: "wrap"
  }, React.createElement("button", {
    onClick: () => onNav("home"),
    style: {
      appearance: "none",
      background: "none",
      border: "none",
      padding: 0,
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      font: "var(--type-ui-sm)",
      color: "var(--c-mint-400)",
      cursor: "pointer"
    }
  }, React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), " All work"), React.createElement(Display, {
    size: "clamp(32px,8.5vw,56px)",
    tone: "inverse",
    style: {
      lineHeight: 1.08,
      marginTop: "var(--space-6)",
      maxWidth: "20ch"
    }
  }, p.summary), React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-5) var(--space-8)",
      marginTop: "var(--space-7)"
    }
  }, (p.stats || []).filter(([v]) => !/\[/.test(v)).slice(0, 3).map(([v, l]) => React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, React.createElement("span", {
    className: "blk",
    style: {
      fontSize: "clamp(28px,3vw,40px)",
      lineHeight: 1,
      color: "var(--c-lime-200)"
    }
  }, v), React.createElement("span", {
    style: {
      font: "var(--type-body-sm)",
      color: "rgba(251,252,248,.7)"
    }
  }, l)))), React.createElement("div", {
    className: "stats",
    style: {
      marginTop: "var(--space-8)"
    }
  }, [["Company", p.company], ["Role", p.role], ["Team", p.team], ["Dates", p.months], ["Outcome", p.outcome]].map(([k, v]) => React.createElement("div", {
    key: k,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, React.createElement("span", {
    className: "ds-label",
    style: {
      color: "rgba(251,252,248,.5)"
    }
  }, k), React.createElement("span", {
    style: {
      font: "var(--type-ui)",
      color: "var(--text-inverse)"
    }
  }, v)))))), React.createElement("div", {
    ref: barRef,
    style: {
      position: "sticky",
      top: "var(--hdr-h, 82px)",
      zIndex: 2,
      background: "var(--surface-page)",
      boxShadow: "var(--shadow-raised)"
    }
  }, React.createElement("div", {
    className: "wrap casebar"
  }, React.createElement("div", {
    role: "tablist",
    "aria-label": "Case study sections",
    ref: tabsRef,
    className: "casetabs"
  }, React.createElement("span", {
    "aria-hidden": "true",
    className: "tabbar" + (ready ? " anim" : ""),
    style: bar ? {
      transform: "translateX(" + bar.x + "px)",
      width: bar.w,
      opacity: bar.off ? 0 : 1
    } : {
      opacity: 0
    }
  }), sections.map(s => React.createElement("button", {
    key: s,
    role: "tab",
    id: "tab-" + s,
    "aria-selected": tab === s,
    "aria-controls": "panel-" + s,
    onClick: () => pick(s),
    style: {
      appearance: "none",
      background: "none",
      border: "none",
      padding: "var(--space-5) 0",
      borderBottom: "2px solid transparent",
      font: "var(--type-ui)",
      color: tab === s ? "var(--text-primary)" : "var(--text-secondary)",
      cursor: "pointer"
    }
  }, s))), React.createElement(Button, {
    size: "sm",
    variant: "outline",
    iconAfter: "arrow-right",
    "aria-label": "Next: " + next.title,
    onClick: () => onOpen(next.slug)
  }, React.createElement("span", null, "Next", React.createElement("span", {
    className: "next-t"
  }, ": ", next.title))))), React.createElement("div", {
    id: "panel-Problem",
    role: "tabpanel",
    "aria-labelledby": "tab-Problem",
    hidden: tab !== "Problem"
  }, React.createElement("div", {
    className: "wrap",
    "data-reveal": true,
    style: {
      paddingBlock: "var(--space-9)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-8)"
    }
  }, React.createElement(Shot, {
    id: "v3-case-" + p.slug + "-1",
    tone: p.tone,
    ratio: "16 / 9",
    label: "the before state",
    img: (window.MEDIA[p.slug] || {}).lead
  }), React.createElement("div", {
    className: "two"
  }, React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      maxWidth: "var(--measure-prose)"
    }
  }, React.createElement("span", {
    className: "ds-label",
    style: {
      color: "var(--text-accent)"
    }
  }, "The problem"), React.createElement("p", {
    style: {
      font: "var(--type-body-lg)"
    }
  }, p.problem), React.createElement("p", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-secondary)"
    }
  }, p.problemDetail)), React.createElement(Card, {
    tone: "lime",
    padding: "var(--space-7)",
    style: {
      alignSelf: "start",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, React.createElement("span", {
    className: "ds-label"
  }, "Constraints"), p.constraints.map(([t, d]) => React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      gap: "var(--space-4)"
    }
  }, React.createElement(Icon, {
    name: "corner-down-right",
    size: 18,
    style: {
      color: "var(--c-orange-700)",
      marginTop: 3
    }
  }), React.createElement("div", null, React.createElement("div", {
    style: {
      font: "var(--type-ui)"
    }
  }, t), React.createElement("div", {
    style: {
      font: "var(--type-body-sm)",
      color: "var(--c-ink-600)"
    }
  }, d)))))))), React.createElement("div", {
    id: "panel-Process",
    role: "tabpanel",
    "aria-labelledby": "tab-Process",
    hidden: tab !== "Process"
  }, React.createElement("div", {
    className: "wrap",
    style: {
      paddingBlock: "var(--space-9)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-8)"
    }
  }, React.createElement("span", {
    className: "ds-label",
    style: {
      color: "var(--text-accent)"
    }
  }, "Process"), React.createElement("div", {
    className: "grid"
  }, p.process.map(([n, t, d], k) => React.createElement("div", {
    key: n,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, React.createElement(Shot, {
    id: "v3-proc-" + p.slug + "-" + n,
    tone: ["sunken", "lime", "mid", "mint"][k % 4],
    ratio: "4 / 3",
    label: t.toLowerCase() + " artefact",
    img: ((window.MEDIA[p.slug] || {}).process || [])[k],
    pos: (((window.MEDIA[p.slug] || {}).process || [])[k] || {}).pos || "left top"
  }), React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-4)",
      alignItems: "baseline"
    }
  }, React.createElement("span", {
    className: "num",
    style: {
      font: "var(--type-meta)",
      color: "var(--text-accent)"
    }
  }, n), React.createElement("div", null, React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 20,
      letterSpacing: "-.02em",
      margin: 0
    }
  }, t), React.createElement("p", {
    style: {
      font: "var(--type-body-sm)",
      color: "var(--text-secondary)",
      marginTop: "var(--space-3)"
    }
  }, d)))))))), React.createElement("div", {
    id: "panel-Outcome",
    role: "tabpanel",
    "aria-labelledby": "tab-Outcome",
    hidden: tab !== "Outcome"
  }, React.createElement("div", {
    style: {
      background: "var(--surface-lime)"
    }
  }, React.createElement("div", {
    className: "wrap",
    style: {
      paddingBlock: "var(--space-9)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-8)"
    }
  }, React.createElement("span", {
    className: "ds-label",
    style: {
      color: "var(--c-orange-700)"
    }
  }, "Outcome"), React.createElement(Display, {
    size: 44
  }, p.outcomeTitle), React.createElement("div", {
    className: "stats"
  }, p.stats.map(([v, l, s]) => React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, React.createElement("span", {
    className: "num",
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 48,
      lineHeight: 1
    }
  }, v), React.createElement("span", {
    style: {
      font: "var(--type-ui-sm)"
    }
  }, l), React.createElement("span", {
    style: {
      font: "var(--type-meta)",
      color: "var(--c-ink-600)"
    }
  }, s)))), React.createElement("p", {
    style: {
      font: "var(--type-body-lg)",
      color: "var(--c-ink-600)",
      maxWidth: "var(--measure-prose)"
    }
  }, p.note)))), React.createElement("div", {
    style: {
      background: "var(--surface-page)",
      borderTop: "1px solid var(--border-subtle)"
    }
  }, React.createElement("div", {
    className: "wrap",
    "data-reveal": true,
    style: {
      paddingBlock: "var(--space-8)",
      display: "flex",
      gap: "var(--space-7)",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap"
    }
  }, React.createElement("div", null, React.createElement("span", {
    className: "ds-label"
  }, "Next"), React.createElement(Display, {
    size: 32,
    style: {
      marginTop: "var(--space-3)"
    }
  }, next.title, ": ", next.theme)), React.createElement(Button, {
    size: "lg",
    iconAfter: "arrow-right",
    onClick: () => onOpen(next.slug)
  }, "Read ", next.title))));
}
Object.assign(window, {
  CaseStudy
});