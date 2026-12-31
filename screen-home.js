/* Compiled from screen-home.jsx. Edit the .jsx and rebuild. */
var {
  Button,
  Icon,
  IconButton,
  Badge,
  Card
} = window.DS;
function Hero({
  onOpen
}) {
  return React.createElement("section", {
    style: {
      padding: "48px 0 96px",
      position: "relative"
    }
  }, React.createElement("div", {
    className: "wrap two"
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 22
    }
  }, React.createElement(Reg, {
    mark: "crosshair",
    size: 20
  }), React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--text-secondary)"
    }
  }, "product designer \xB7 global payroll & eor platforms")), React.createElement("h1", {
    className: "blk",
    style: {
      fontSize: "clamp(52px,7.4vw,116px)"
    }
  }, "complex things,", React.createElement("br", null), "made", React.createElement("br", null), "obvious", React.createElement("span", {
    style: {
      color: "var(--c-orange-500)"
    }
  }, ".")), React.createElement("p", {
    style: {
      font: "var(--type-lead)",
      color: "var(--text-secondary)",
      maxWidth: "40ch",
      marginTop: 28
    }
  }, "Product designer for complex, cross-border software, currently global payroll at Playroll."), React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 24,
      marginTop: 34,
      flexWrap: "wrap"
    }
  }, React.createElement("div", {
    className: "pillrow"
  }, [["in", window.CONTACT.linkedin, "LinkedIn"], ["cv", window.CONTACT.cv, "CV (PDF)"], ["@", "mailto:" + window.CONTACT.email, "Email"]].map(([s, h, t]) => React.createElement("a", {
    key: s,
    href: h,
    title: t,
    "aria-label": t
  }, s))), React.createElement("span", {
    style: {
      height: 1,
      flex: 1,
      minWidth: 40,
      background: "var(--border-default)"
    }
  }), React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--text-secondary)"
    }
  }, "open to senior / lead roles \xB7 johannesburg")), React.createElement("div", {
    className: "statrow",
    style: {
      marginTop: 44
    }
  }, React.createElement(BigStat, {
    value: "4h\u21924m",
    label: "University application time, Adapt IT"
  }), React.createElement(BigStat, {
    value: "6\u21921",
    label: "Months to select students, Adapt IT"
  }))), React.createElement("div", {
    className: "sq"
  }, React.createElement("div", {
    className: "sq-pad",
    style: {
      background: "var(--surface-accent)",
      borderRadius: "var(--squircle)",
      position: "relative"
    }
  }, React.createElement("div", {
    className: "sq-media",
    style: {
      aspectRatio: "4 / 4.5"
    }
  }, React.createElement(Shot, {
    id: "v3-hero",
    eager: true,
    tone: "accent",
    ratio: "4 / 4.5",
    label: "your strongest screen",
    radius: "inherit",
    clip: window.CLIPS.hero,
    img: (window.MEDIA["global-payroll"] || {}).hero,
    pos: "center 40%"
  })), React.createElement("span", {
    className: "mono sq-meta",
    style: {
      color: "#16233a"
    }
  }, "global payroll \xB7 playroll")), React.createElement("div", {
    className: "sq-notch"
  }), React.createElement("button", {
    className: "sq-open",
    onClick: () => onOpen("global-payroll"),
    "aria-label": "Open the Global Payroll case study",
    style: {
      borderRadius: 999,
      border: "none",
      background: "var(--surface-inverse)",
      color: "var(--c-lime-200)",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 4
    }
  }, React.createElement(Icon, {
    name: "arrow-up-right",
    size: 26,
    className: "turn"
  }), React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 9,
      letterSpacing: ".12em"
    }
  }, "open")), React.createElement("div", {
    className: "sq-discs"
  }, [["a", "var(--surface-mint)"], ["b", "var(--surface-mid)"]].map(([k, bg]) => React.createElement("span", {
    key: k,
    "aria-hidden": "true",
    className: "sq-disc",
    style: {
      borderRadius: 999,
      background: bg,
      display: "block"
    }
  }))))));
}
function Featured({
  onOpen
}) {
  return React.createElement("section", {
    style: {
      background: "var(--surface-page)"
    }
  }, React.createElement("div", {
    className: "wrap",
    "data-reveal": true,
    style: {
      marginTop: "clamp(-64px,-6vw,-52px)",
      position: "relative",
      zIndex: 3
    }
  }, React.createElement("div", {
    className: "two",
    style: {
      background: "var(--surface-mint)",
      borderRadius: "var(--squircle)",
      padding: "clamp(24px,4vw,44px)",
      alignItems: "end"
    }
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, React.createElement(Reg, {
    mark: "plus",
    size: 18,
    style: {
      opacity: .7
    }
  }), React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--c-ink-600)"
    }
  }, "the one to read first")), React.createElement("h2", {
    className: "blk",
    style: {
      fontSize: "clamp(34px,4.4vw,62px)",
      marginTop: 18,
      maxWidth: "20ch"
    }
  }, "every country's payroll, one place"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      marginTop: 28,
      flexWrap: "wrap"
    }
  }, React.createElement(Button, {
    size: "lg",
    variant: "ink",
    iconAfter: "arrow-right",
    onClick: () => onOpen("global-payroll")
  }, "Read the case study"), React.createElement("span", {
    className: "mono",
    style: {
      alignSelf: "center",
      color: "var(--c-ink-600)"
    }
  }, "playroll \xB7 2025 \u2013 present"))), React.createElement("div", {
    className: "statrow",
    style: {
      flexDirection: "column",
      gap: 26
    }
  }, React.createElement(BigStat, {
    plus: true,
    value: "10k",
    label: "Employers on the platform"
  }), React.createElement(BigStat, {
    value: "80%",
    label: "Less payroll processing time, Playroll Global Payroll"
  })))));
}
var TONE_FILL = {
  mint: "var(--surface-mint)",
  lime: "var(--surface-lime)",
  accent: "var(--surface-accent)",
  mid: "var(--surface-mid)",
  sunken: "var(--surface-sunken)",
  ink: "var(--surface-inverse)"
};
function TileArt({
  p
}) {
  const m = window.MEDIA[p.slug];
  if (m && m.phones) return React.createElement("div", {
    className: "pt-art pt-phones"
  }, m.phones.map((ph, k) => React.createElement("span", {
    key: k,
    className: "pt-phone"
  }, React.createElement("img", {
    src: ph.src,
    alt: ph.alt,
    loading: "lazy",
    decoding: "async"
  }))), m.badge ? React.createElement("span", {
    className: "pt-badge mono"
  }, m.badge) : null);
  if (m && m.back) return React.createElement("div", {
    className: "pt-art"
  }, React.createElement("span", {
    className: "pt-shot back"
  }, React.createElement("img", {
    src: m.back.src,
    alt: m.back.alt,
    loading: "lazy",
    decoding: "async",
    style: m.back.pos ? {
      objectPosition: m.back.pos
    } : undefined
  })), m.front ? React.createElement("span", {
    className: "pt-shot front" + (m.front.tall ? " tall" : "")
  }, React.createElement("img", {
    src: m.front.src,
    alt: m.front.alt,
    loading: "lazy",
    decoding: "async"
  })) : null, m.badge ? React.createElement("span", {
    className: "pt-badge mono"
  }, m.badge) : null);
  const s = (p.stats || []).find(([v]) => v.indexOf("[") < 0);
  return React.createElement("div", {
    className: "pt-art pt-fig"
  }, s ? React.createElement(React.Fragment, null, React.createElement("span", {
    className: "blk pt-num"
  }, s[0]), React.createElement("span", {
    className: "mono dim"
  }, s[1])) : React.createElement("span", {
    className: "blk pt-line"
  }, p.outcome.toLowerCase()));
}
function TileShape({
  tone
}) {
  return React.createElement("div", {
    className: "pt-sq pt-shape",
    style: {
      background: TONE_FILL[tone] || TONE_FILL.mint
    }
  }, React.createElement("svg", {
    viewBox: "0 0 100 100",
    "aria-hidden": "true"
  }, React.createElement("circle", {
    cx: "50",
    cy: "52",
    r: "30",
    fill: "var(--surface-inverse)"
  }), React.createElement("circle", {
    cx: "74",
    cy: "30",
    r: "14",
    fill: TONE_FILL[tone] || TONE_FILL.mint
  }), React.createElement("circle", {
    cx: "74",
    cy: "30",
    r: "6",
    fill: tone === "accent" ? "var(--surface-lime)" : "var(--c-orange-500)"
  })));
}
function IndexRows({
  onOpen
}) {
  const [theme, setTheme] = React.useState("All");
  const list = theme === "All" ? window.PROJECTS : window.PROJECTS.filter(p => p.theme === theme);
  const {
    Tag
  } = window.DS;
  return React.createElement("section", {
    style: {
      padding: "104px 0 96px"
    }
  }, React.createElement("div", {
    className: "wrap"
  }, React.createElement("div", {
    "data-reveal": true,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: 24,
      flexWrap: "wrap"
    }
  }, React.createElement("div", null, React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--text-accent)"
    }
  }, "02 \xB7 the whole shelf"), React.createElement("h2", {
    className: "blk",
    style: {
      fontSize: "clamp(38px,5vw,74px)",
      marginTop: 16
    }
  }, "seven projects,", React.createElement("br", null), "three sectors")), React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }
  }, window.THEMES.map(t => React.createElement(Tag, {
    key: t,
    selected: t === theme,
    onClick: () => setTheme(t)
  }, t.toLowerCase())))), React.createElement("p", {
    "aria-live": "polite",
    className: "mono",
    style: {
      color: "var(--text-muted)",
      margin: "26px 0 24px"
    }
  }, "showing ", list.length, " of ", window.PROJECTS.length), React.createElement("div", {
    className: "tiles",
    "data-reveal": true
  }, list.map((p, i) => {
    const m = window.MEDIA[p.slug] || {};
    return React.createElement("article", {
      key: theme + "/" + p.slug,
      className: "pt" + (i % 2 ? " flip" : ""),
      style: {
        "--i": i,
        "--tone": TONE_FILL[p.tone] || "var(--surface-inverse)"
      }
    }, React.createElement("a", {
      className: "pt-main",
      href: "#/case/" + p.slug,
      onClick: e => {
        e.preventDefault();
        onOpen(p.slug);
      },
      "aria-label": p.title + ", " + p.theme + " case study at " + p.company
    }, React.createElement(TileArt, {
      p: p
    }), React.createElement("div", {
      className: "pt-cap"
    }, React.createElement("div", {
      className: "pt-txt"
    }, React.createElement("span", {
      className: "blk pt-title"
    }, p.title.toLowerCase()), React.createElement("span", {
      className: "mono dim"
    }, p.company, " \xB7 ", p.year), React.createElement("span", {
      className: "pt-out"
    }, p.outcome)), React.createElement("span", {
      className: "go"
    }, React.createElement(Icon, {
      name: "arrow-right",
      size: 18
    })))), React.createElement("div", {
      className: "pt-side",
      "aria-hidden": "true"
    }, m.square ? React.createElement("div", {
      className: "pt-sq pt-photo"
    }, React.createElement("img", {
      src: m.square.src,
      alt: "",
      loading: "lazy",
      decoding: "async"
    })) : React.createElement(TileShape, {
      tone: p.tone
    }), React.createElement("div", {
      className: "pt-sq pt-co"
    }, m.logo ? React.createElement("img", {
      src: m.logo.src,
      alt: ""
    }) : React.createElement("span", {
      className: "blk"
    }, p.company.toLowerCase()))));
  }))));
}
function Method() {
  const items = [["01", "test with real users", "Usability testing with the people who use it, and validation with the teams who run it.", "lime"], ["02", "design for the rules", "Regulatory, financial and multi-jurisdiction complexity, turned into interfaces that hold up at scale.", "mint"], ["03", "one designer, many squads", "Research, UX and shipped UI, with PMs and engineering squads keeping the roadmap grounded.", "accent"]];
  return React.createElement("section", {
    style: {
      padding: "0 0 104px"
    }
  }, React.createElement("div", {
    className: "wrap"
  }, React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
      gap: 22
    }
  }, items.map(([n, t, d, tone], i) => React.createElement("div", {
    key: n,
    "data-reveal": true,
    style: {
      transitionDelay: i * 60 + "ms",
      background: tone === "accent" ? "var(--surface-accent)" : tone === "mint" ? "var(--surface-mint)" : "var(--surface-lime)",
      borderRadius: "var(--squircle)",
      padding: "34px 30px",
      minHeight: 200,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start"
    }
  }, React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--c-ink-800)"
    }
  }, n), React.createElement(Reg, {
    mark: "crosshair",
    size: 20,
    style: {
      opacity: .45,
      color: "var(--c-ink-800)"
    }
  })), React.createElement("div", null, React.createElement("h3", {
    className: "blk",
    style: {
      fontSize: 32,
      color: "var(--c-ink-800)"
    }
  }, t)))))));
}
function Close({
  onNav
}) {
  const {
    Icon
  } = window.DS;
  return React.createElement("section", {
    style: {
      background: "var(--surface-accent)",
      padding: "84px 0",
      position: "relative",
      overflow: "hidden"
    }
  }, React.createElement("div", {
    className: "wrap",
    "data-reveal": true,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 40,
      flexWrap: "wrap"
    }
  }, React.createElement("div", null, React.createElement("span", {
    className: "mono",
    style: {
      color: "#16233a",
      opacity: .7
    }
  }, "open to senior / lead roles in tech and banking"), React.createElement("h2", {
    className: "blk",
    style: {
      fontSize: "clamp(46px,7vw,110px)",
      color: "#16233a",
      marginTop: 14
    }
  }, "let's talk", React.createElement("span", {
    style: {
      color: "var(--surface-inverse)"
    }
  }, ".")), React.createElement("p", {
    style: {
      font: "var(--type-body-lg)",
      color: "#16233a",
      marginTop: 18
    }
  }, React.createElement("a", {
    href: "mailto:" + window.CONTACT.email,
    style: {
      color: "#16233a",
      borderBottom: "2px solid #16233a"
    }
  }, window.CONTACT.email), "\xA0\xB7\xA0", React.createElement("a", {
    href: window.CONTACT.cv,
    target: "_blank",
    rel: "noopener",
    style: {
      color: "#16233a",
      borderBottom: "2px solid transparent"
    }
  }, "cv (pdf)"), "\xA0\xB7\xA0", React.createElement("a", {
    href: window.CONTACT.linkedin,
    target: "_blank",
    rel: "noopener",
    style: {
      color: "#16233a",
      borderBottom: "2px solid transparent"
    }
  }, "linkedin"))), React.createElement("button", {
    className: "close-btn",
    onClick: () => onNav("contact"),
    "aria-label": "Get in touch",
    style: {
      borderRadius: 999,
      border: "none",
      background: "var(--surface-inverse)",
      color: "var(--c-lime-200)",
      cursor: "pointer",
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 8
    }
  }, React.createElement(Icon, {
    name: "arrow-up-right",
    size: 38,
    className: "turn"
  }), React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 10
    }
  }, "get in touch"))));
}
function HomeV3({
  onOpen,
  onNav
}) {
  return React.createElement("div", null, React.createElement(Hero, {
    onOpen: onOpen
  }), React.createElement(Marquee, {
    word: "selected work",
    tone: "ink"
  }), React.createElement(Featured, {
    onOpen: onOpen
  }), React.createElement(IndexRows, {
    onOpen: onOpen
  }), React.createElement(Method, null), React.createElement(Close, {
    onNav: onNav
  }));
}
Object.assign(window, {
  HomeV3
});