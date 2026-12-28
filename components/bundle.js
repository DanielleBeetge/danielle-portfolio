
(() => {

const __ds_ns = (window.CardinalPortfolioDesignSystem_3dfbe2 = window.CardinalPortfolioDesignSystem_3dfbe2 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  neutral: {
    bg: "var(--surface-sunken)",
    fg: "var(--text-secondary)"
  },
  accent: {
    bg: "var(--c-orange-100)",
    fg: "var(--c-orange-700)"
  },
  positive: {
    bg: "var(--feedback-positive-bg)",
    fg: "var(--feedback-positive)"
  },
  ink: {
    bg: "var(--surface-inverse)",
    fg: "var(--text-inverse)"
  },
  lime: {
    bg: "var(--surface-lime)",
    fg: "var(--text-on-lime)"
  }
};

/** Small status marker. Mono, uppercase, tracked out. */
function Badge({
  tone = "neutral",
  children,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      alignSelf: "flex-start",
      height: 22,
      padding: "0 var(--space-3)",
      borderRadius: "var(--radius-pill)",
      background: t.bg,
      color: t.fg,
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  paper: {
    bg: "var(--surface-card)",
    fg: "var(--text-primary)",
    border: "var(--border-subtle)"
  },
  lime: {
    bg: "var(--surface-lime)",
    fg: "var(--text-on-lime)",
    border: "transparent"
  },
  mint: {
    bg: "var(--surface-mint)",
    fg: "var(--text-on-mint)",
    border: "transparent"
  },
  ink: {
    bg: "var(--surface-inverse)",
    fg: "var(--text-inverse)",
    border: "transparent"
  },
  accent: {
    bg: "var(--surface-accent)",
    fg: "var(--text-on-orange)",
    border: "transparent"
  },
  outline: {
    bg: "transparent",
    fg: "var(--text-primary)",
    border: "var(--border-strong)"
  }
};

/** Flat surface block. Tone carries the meaning; there is no shadow. */
function Card({
  tone = "paper",
  padding = "var(--space-6)",
  radius = "var(--radius-card)",
  children,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.paper;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      background: t.bg,
      color: t.fg,
      border: "var(--border-width) solid " + t.border,
      borderRadius: radius,
      padding,
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CDN = "icons/";

/** Lucide glyph rendered as a CSS mask so it inherits currentColor. */
function Icon({
  name,
  size = 20,
  style,
  ...rest
}) {
  const url = CDN + name + ".svg";
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true"
  }, rest, {
    style: {
      display: "inline-block",
      width: size,
      height: size,
      flex: "0 0 auto",
      backgroundColor: "currentColor",
      WebkitMaskImage: "url(" + url + ")",
      maskImage: "url(" + url + ")",
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    padding: "0 var(--space-4)",
    height: 34,
    font: "var(--type-ui-sm)",
    gap: "var(--space-2)",
    icon: 16
  },
  md: {
    padding: "0 var(--space-5)",
    height: 44,
    font: "var(--type-ui)",
    gap: "var(--space-3)",
    icon: 18
  },
  lg: {
    padding: "0 var(--space-6)",
    height: 54,
    font: "var(--type-ui)",
    gap: "var(--space-3)",
    icon: 20
  }
};
const VARIANTS = {
  primary: {
    bg: "var(--surface-accent)",
    fg: "var(--text-on-orange)",
    border: "transparent",
    hoverBg: "var(--state-hover-accent)"
  },
  ink: {
    bg: "var(--surface-inverse)",
    fg: "var(--text-inverse)",
    border: "transparent",
    hoverBg: "var(--c-ink-600)"
  },
  mint: {
    bg: "var(--surface-mint)",
    fg: "var(--text-on-mint)",
    border: "transparent",
    hoverBg: "var(--c-mint-500)"
  },
  outline: {
    bg: "transparent",
    fg: "var(--text-primary)",
    border: "var(--border-strong)",
    hoverBg: "var(--surface-lime)"
  },
  ghost: {
    bg: "transparent",
    fg: "var(--text-primary)",
    border: "transparent",
    hoverBg: "var(--surface-sunken)"
  }
};

/** Primary action control. Square-ish 4px corners, flat fill, no shadow. */
function Button({
  variant = "primary",
  size = "md",
  icon,
  iconAfter,
  fullWidth = false,
  disabled = false,
  href,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.primary;
  const Tag = href ? "a" : "button";
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    disabled: Tag === "button" ? disabled : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  }, rest, {
    style: {
      display: fullWidth ? "flex" : "inline-flex",
      width: fullWidth ? "100%" : undefined,
      alignItems: "center",
      justifyContent: "center",
      gap: s.gap,
      height: s.height,
      padding: s.padding,
      font: s.font,
      letterSpacing: "-0.01em",
      textDecoration: "none",
      borderRadius: "var(--radius-control)",
      border: "var(--border-width) solid " + (disabled ? "transparent" : v.border),
      background: disabled ? "var(--state-disabled-bg)" : hover ? v.hoverBg : v.bg,
      color: disabled ? "var(--state-disabled-fg)" : v.fg,
      cursor: disabled ? "not-allowed" : "pointer",
      transform: press && !disabled ? "scale(var(--press-scale))" : "none",
      transition: "var(--transition-control)",
      ...style
    }
  }), icon ? typeof icon === "string" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: s.icon
  }) : icon : null, children, iconAfter ? typeof iconAfter === "string" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconAfter,
    size: s.icon
  }) : iconAfter : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    box: 34,
    icon: 16
  },
  md: {
    box: 44,
    icon: 20
  },
  lg: {
    box: 54,
    icon: 24
  }
};

/** Square icon-only control. Always give it an accessible label. */
function IconButton({
  icon,
  label,
  size = "md",
  variant = "outline",
  shape = "square",
  disabled = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const s = SIZES[size] || SIZES.md;
  const fills = {
    outline: {
      bg: "transparent",
      fg: "var(--text-primary)",
      border: "var(--border-default)",
      hoverBg: "var(--surface-lime)"
    },
    ghost: {
      bg: "transparent",
      fg: "var(--text-secondary)",
      border: "transparent",
      hoverBg: "var(--surface-sunken)"
    },
    ink: {
      bg: "var(--surface-inverse)",
      fg: "var(--text-inverse)",
      border: "transparent",
      hoverBg: "var(--c-ink-600)"
    },
    accent: {
      bg: "var(--surface-accent)",
      fg: "var(--text-on-orange)",
      border: "transparent",
      hoverBg: "var(--state-hover-accent)"
    }
  };
  const v = fills[variant] || fills.outline;
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: s.box,
      height: s.box,
      borderRadius: shape === "circle" ? "var(--radius-pill)" : "var(--radius-control)",
      border: "var(--border-width) solid " + v.border,
      background: disabled ? "var(--state-disabled-bg)" : hover ? v.hoverBg : v.bg,
      color: disabled ? "var(--state-disabled-fg)" : v.fg,
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "var(--transition-control)",
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: s.icon
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/PillLinks.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Overlapping circular link cluster. Two-letter labels only. */
function PillLinks({
  links = [],
  size = 46,
  overlap = 10,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(-1);
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      ...style
    }
  }), links.map((l, i) => {
    const label = typeof l === "string" ? l : l.label;
    const href = typeof l === "string" ? "#" : l.href;
    const on = hover === i;
    return /*#__PURE__*/React.createElement("a", {
      key: label,
      href: href,
      title: typeof l === "string" ? label : l.title || label,
      onMouseEnter: () => setHover(i),
      onMouseLeave: () => setHover(-1),
      style: {
        width: size,
        height: size,
        marginLeft: i ? -overlap : 0,
        borderRadius: "var(--radius-pill)",
        border: "var(--border-width) solid " + (on ? "transparent" : "var(--border-strong)"),
        background: on ? "var(--surface-accent)" : "var(--surface-page)",
        color: "var(--text-primary)",
        font: "var(--type-meta)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        transform: on ? "translateY(-3px)" : "none",
        transition: "var(--transition-control)"
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { PillLinks });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PillLinks.jsx", error: String((e && e.message) || e) }); }

// components/core/Reg.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Registration-mark ornament. The system's only decorative element. */
function Reg({
  mark = "crosshair",
  size = 22,
  opacity = 0.5,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Icon, _extends({
    name: mark,
    size: size
  }, rest, {
    style: {
      opacity,
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Reg });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Reg.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Pill-shaped filter/metadata chip. Interactive when onClick or selected is given. */
function Tag({
  selected = false,
  onClick,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const interactive = Boolean(onClick);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    "aria-pressed": interactive ? selected : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      alignSelf: "flex-start",
      height: 32,
      padding: "0 var(--space-5)",
      borderRadius: "var(--radius-pill)",
      border: "var(--border-width) solid " + (selected ? "transparent" : "var(--border-default)"),
      background: selected ? "var(--surface-inverse)" : hover && interactive ? "var(--surface-lime)" : "transparent",
      color: selected ? "var(--text-inverse)" : "var(--text-primary)",
      font: "var(--type-ui-sm)",
      cursor: interactive ? "pointer" : "default",
      transition: "var(--transition-control)",
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/core/Wordmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Type-only brand mark. No logo file was supplied with the brief, so the name IS the mark. */
function Wordmark({
  name = "danielle beetge",
  size = 26,
  tone = "ink",
  showDot = true,
  style,
  ...rest
}) {
  const colors = {
    ink: "var(--text-primary)",
    inverse: "var(--text-inverse)",
    accent: "var(--text-accent)"
  };
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "baseline",
      gap: 1,
      fontFamily: "var(--font-black)",
      fontWeight: 400,
      fontSize: size,
      lineHeight: 1,
      letterSpacing: "var(--tracking-display)",
      textTransform: "lowercase",
      color: colors[tone] || colors.ink,
      ...style
    }
  }), name, showDot ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--c-orange-500)"
    }
  }, ".") : null);
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Centred modal over a blurred navy scrim. */
function Dialog({
  open = true,
  title,
  description,
  onClose,
  footer,
  children,
  width = 480,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "var(--space-6)",
      background: "var(--scrim)",
      backdropFilter: "var(--blur-scrim)"
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    "aria-label": title
  }, rest, {
    style: {
      width: "100%",
      maxWidth: width,
      background: "var(--surface-card)",
      borderRadius: "var(--radius-card)",
      boxShadow: "var(--shadow-overlay)",
      padding: "var(--space-7)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: "var(--type-heading-2)"
    }
  }, title), onClose ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Close",
    size: "sm",
    variant: "ghost",
    onClick: onClose
  }) : null), description ? /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-4)",
      font: "var(--type-body)",
      color: "var(--text-secondary)"
    }
  }, description) : null, children ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-6)"
    }
  }, children) : null, footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-7)",
      display: "flex",
      gap: "var(--space-4)",
      justifyContent: "flex-end"
    }
  }, footer) : null));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  info: {
    bg: "var(--surface-inverse)",
    fg: "var(--text-inverse)",
    icon: "info"
  },
  positive: {
    bg: "var(--surface-mint)",
    fg: "var(--text-on-mint)",
    icon: "check"
  },
  critical: {
    bg: "var(--surface-accent-strong)",
    fg: "var(--c-white)",
    icon: "triangle-alert"
  }
};

/** Transient confirmation. One at a time, bottom-left. */
function Toast({
  tone = "info",
  message,
  action,
  onDismiss,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.info;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status"
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-4)",
      padding: "var(--space-4) var(--space-5)",
      background: t.bg,
      color: t.fg,
      borderRadius: "var(--radius-pill)",
      boxShadow: "var(--shadow-overlay)",
      font: "var(--type-ui)",
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 18
  }), /*#__PURE__*/React.createElement("span", null, message), action ? /*#__PURE__*/React.createElement("button", {
    onClick: action.onClick,
    style: {
      appearance: "none",
      background: "none",
      border: "none",
      padding: 0,
      font: "var(--type-ui)",
      color: "inherit",
      textDecoration: "underline",
      cursor: "pointer"
    }
  }, action.label) : null, onDismiss ? /*#__PURE__*/React.createElement("button", {
    onClick: onDismiss,
    "aria-label": "Dismiss",
    style: {
      appearance: "none",
      background: "none",
      border: "none",
      padding: 0,
      color: "inherit",
      cursor: "pointer",
      display: "inline-flex"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Hover label on navy. Wraps its trigger. */
function Tooltip({
  label,
  placement = "top",
  children,
  style,
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  const pos = placement === "bottom" ? {
    top: "calc(100% + 8px)",
    left: "50%",
    transform: "translateX(-50%)"
  } : {
    bottom: "calc(100% + 8px)",
    left: "50%",
    transform: "translateX(-50%)"
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false)
  }, rest, {
    style: {
      position: "relative",
      display: "inline-flex",
      ...style
    }
  }), children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: "absolute",
      ...pos,
      whiteSpace: "nowrap",
      padding: "6px var(--space-4)",
      background: "var(--surface-inverse)",
      color: "var(--text-inverse)",
      borderRadius: "var(--radius-sm)",
      font: "var(--type-ui-sm)",
      opacity: open ? 1 : 0,
      pointerEvents: "none",
      transition: "opacity var(--duration-fast) var(--ease-standard)"
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Square 20px checkbox. Checked fills navy. */
function Checkbox({
  checked = false,
  onChange,
  label,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-4)",
      font: "var(--type-ui)",
      color: disabled ? "var(--state-disabled-fg)" : "var(--text-primary)",
      cursor: disabled ? "not-allowed" : "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled
  }, rest, {
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 20,
      height: 20,
      flex: "0 0 auto",
      borderRadius: "var(--radius-xs)",
      border: "var(--border-width) solid " + (checked ? "transparent" : "var(--border-default)"),
      background: disabled ? "var(--state-disabled-bg)" : checked ? "var(--surface-inverse)" : "var(--surface-card)",
      color: "var(--text-inverse)",
      transition: "var(--transition-control)"
    }
  }, checked ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14
  }) : null), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Label + control + hint/error wrapper. Every form control sits inside a Field. */
function Field({
  label,
  hint,
  error,
  required = false,
  htmlFor,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      ...style
    }
  }), label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-secondary)"
    }
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-accent)"
    }
  }, " *") : null) : null, children, error ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body-sm)",
      color: "var(--feedback-critical)"
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body-sm)",
      color: "var(--text-muted)"
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Single-line text input. 44px tall, 1px hairline, 4px corners. */
function Input({
  invalid = false,
  disabled = false,
  style,
  ...rest
}) {
  const base = {
    width: "100%",
    background: "var(--surface-card)",
    border: "var(--border-width) solid " + (invalid ? "var(--border-accent)" : "var(--border-default)"),
    borderRadius: "var(--radius-input)",
    color: "var(--text-primary)",
    font: "var(--type-ui)",
    transition: "var(--transition-control)"
  };
  return /*#__PURE__*/React.createElement("input", _extends({
    disabled: disabled,
    "aria-invalid": invalid || undefined
  }, rest, {
    style: {
      ...base,
      height: 44,
      padding: "0 var(--space-5)",
      background: disabled ? "var(--state-disabled-bg)" : base.background,
      color: disabled ? "var(--state-disabled-fg)" : base.color,
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Circular radio, 20px. Selected draws an orange core. */
function Radio({
  checked = false,
  onChange,
  label,
  name,
  value,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-4)",
      font: "var(--type-ui)",
      color: disabled ? "var(--state-disabled-fg)" : "var(--text-primary)",
      cursor: disabled ? "not-allowed" : "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    onChange: onChange,
    disabled: disabled
  }, rest, {
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 20,
      height: 20,
      flex: "0 0 auto",
      borderRadius: "var(--radius-pill)",
      border: "var(--border-width) solid " + (checked ? "var(--border-strong)" : "var(--border-default)"),
      background: disabled ? "var(--state-disabled-bg)" : "var(--surface-card)",
      transition: "var(--transition-control)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: "var(--radius-pill)",
      background: checked ? "var(--surface-accent)" : "transparent"
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Native select with a Lucide chevron overlay. */
function Select({
  options = [],
  invalid = false,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    disabled: disabled,
    "aria-invalid": invalid || undefined
  }, rest, {
    style: {
      width: "100%",
      height: 44,
      padding: "0 var(--space-8) 0 var(--space-5)",
      appearance: "none",
      background: disabled ? "var(--state-disabled-bg)" : "var(--surface-card)",
      border: "var(--border-width) solid " + (invalid ? "var(--border-accent)" : "var(--border-default)"),
      borderRadius: "var(--radius-input)",
      color: disabled ? "var(--state-disabled-fg)" : "var(--text-primary)",
      font: "var(--type-ui)",
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "var(--transition-control)",
      ...style
    }
  }), options.map(o => {
    const value = typeof o === "string" ? o : o.value;
    const label = typeof o === "string" ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: value,
      value: value
    }, label);
  })), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    style: {
      position: "absolute",
      right: "var(--space-5)",
      top: 13,
      color: "var(--text-secondary)",
      pointerEvents: "none"
    }
  }));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Binary toggle, 44x24. On fills mint; the knob stays paper. */
function Switch({
  checked = false,
  onChange,
  label,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-4)",
      font: "var(--type-ui)",
      color: disabled ? "var(--state-disabled-fg)" : "var(--text-primary)",
      cursor: disabled ? "not-allowed" : "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: checked,
    onChange: onChange,
    disabled: disabled
  }, rest, {
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "relative",
      width: 44,
      height: 24,
      flex: "0 0 auto",
      borderRadius: "var(--radius-pill)",
      background: disabled ? "var(--state-disabled-bg)" : checked ? "var(--surface-mint)" : "var(--c-ink-200)",
      transition: "background-color var(--duration-base) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 3,
      left: checked ? 23 : 3,
      width: 18,
      height: 18,
      borderRadius: "var(--radius-pill)",
      background: "var(--c-white)",
      transition: "left var(--duration-base) var(--ease-out)"
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Multi-line input for enquiry forms and notes. */
function Textarea({
  invalid = false,
  rows = 4,
  disabled = false,
  style,
  ...rest
}) {
  const base = {
    width: "100%",
    background: "var(--surface-card)",
    border: "var(--border-width) solid " + (invalid ? "var(--border-accent)" : "var(--border-default)"),
    borderRadius: "var(--radius-input)",
    color: "var(--text-primary)",
    font: "var(--type-ui)",
    transition: "var(--transition-control)"
  };
  return /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows,
    disabled: disabled,
    "aria-invalid": invalid || undefined
  }, rest, {
    style: {
      ...base,
      padding: "var(--space-4) var(--space-5)",
      lineHeight: 1.6,
      resize: "vertical",
      background: disabled ? "var(--state-disabled-bg)" : base.background,
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Site footer: oversized wordmark, link columns, meta line. */
function Footer({
  name = "STUDIO",
  email = "hello@studio.com",
  columns = [],
  note,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({}, rest, {
    style: {
      background: "var(--surface-inverse)",
      color: "var(--text-inverse)",
      padding: "var(--space-10) var(--space-7) var(--space-7)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-9)",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    name: name,
    size: 56,
    tone: "inverse"
  }), /*#__PURE__*/React.createElement("a", {
    href: "mailto:" + email,
    style: {
      font: "var(--type-body-lg)",
      color: "var(--c-mint-400)",
      borderBottom: "1px solid transparent"
    }
  }, email)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-9)",
      flexWrap: "wrap"
    }
  }, columns.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.title,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "rgba(251,252,248,0.5)"
    }
  }, col.title), col.items.map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      font: "var(--type-body-sm)",
      color: "rgba(251,252,248,0.85)"
    }
  }, i)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-9)",
      paddingTop: "var(--space-5)",
      borderTop: "1px solid rgba(255,255,255,0.14)",
      font: "var(--type-meta)",
      color: "rgba(251,252,248,0.5)"
    }
  }, note));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Site header: wordmark left, links centre-right, one action.
 * @startingPoint
 */
function NavBar({
  name = "STUDIO",
  links = [],
  active,
  onNavigate,
  action,
  tone = "paper",
  style,
  ...rest
}) {
  const inverse = tone === "ink";
  return /*#__PURE__*/React.createElement("header", _extends({}, rest, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-7)",
      height: 76,
      padding: "0 var(--space-7)",
      background: inverse ? "var(--surface-inverse)" : "var(--surface-page)",
      borderBottom: "var(--border-width) solid " + (inverse ? "rgba(255,255,255,0.14)" : "var(--border-subtle)"),
      ...style
    }
  }), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(links[0] && (links[0].value || links[0]));
    },
    style: {
      border: "none",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    name: name,
    size: 20,
    tone: inverse ? "inverse" : "ink"
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-6)"
    }
  }, links.map(l => {
    const id = typeof l === "string" ? l : l.value;
    const label = typeof l === "string" ? l : l.label;
    const on = id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      onClick: () => onNavigate && onNavigate(id),
      style: {
        appearance: "none",
        background: "none",
        border: "none",
        padding: 0,
        font: "var(--type-ui)",
        color: on ? inverse ? "var(--text-inverse)" : "var(--text-primary)" : inverse ? "rgba(251,252,248,0.6)" : "var(--text-secondary)",
        cursor: "pointer",
        transition: "var(--transition-control)"
      }
    }, label, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--c-orange-500)"
      }
    }, on ? " ●" : ""));
  }), action ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: inverse ? "mint" : "outline",
    size: "sm",
    iconAfter: "arrow-up-right",
    onClick: action.onClick
  }, action.label) : null));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Underline tab bar for switching views in place. */
function Tabs({
  items = [],
  value,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist"
  }, rest, {
    style: {
      display: "flex",
      gap: "var(--space-7)",
      borderBottom: "var(--border-width) solid var(--border-subtle)",
      ...style
    }
  }), items.map(item => {
    const id = typeof item === "string" ? item : item.value;
    const label = typeof item === "string" ? item : item.label;
    const active = id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      role: "tab",
      "aria-selected": active,
      onClick: () => onChange && onChange(id),
      style: {
        appearance: "none",
        background: "none",
        border: "none",
        borderBottom: "var(--border-width-strong) solid " + (active ? "var(--c-orange-500)" : "transparent"),
        padding: "0 0 var(--space-4)",
        marginBottom: -1,
        font: "var(--type-ui)",
        color: active ? "var(--text-primary)" : "var(--text-secondary)",
        cursor: "pointer",
        transition: "var(--transition-control)"
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/portfolio/Marquee.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Full-bleed drifting word band. The system's section divider. */
function Marquee({
  word,
  tone = "ink",
  size = "clamp(52px, 11vw, 118px)",
  repeat = 10,
  style,
  ...rest
}) {
  const inv = tone === "ink";
  const items = Array.from({
    length: repeat
  }, (_, i) => i);
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    "aria-hidden": "true",
    style: {
      background: inv ? "var(--surface-inverse)" : tone === "accent" ? "var(--surface-accent)" : "var(--surface-lime)",
      padding: "var(--space-6) 0",
      overflow: "hidden",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-8)",
      whiteSpace: "nowrap",
      animation: "ds-drift var(--duration-drift) linear infinite",
      willChange: "transform"
    }
  }, items.map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "ds-display",
    style: {
      fontSize: size,
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-8)",
      color: inv ? "var(--c-lime-200)" : "var(--c-ink-800)"
    }
  }, word, /*#__PURE__*/React.createElement("span", {
    style: {
      color: inv ? "var(--c-orange-500)" : "var(--c-orange-600)",
      fontSize: "0.34em",
      lineHeight: 1
    }
  }, "\u25CF")))));
}
Object.assign(__ds_scope, { Marquee });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/portfolio/Marquee.jsx", error: String((e && e.message) || e) }); }

// components/portfolio/MediaFrame.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  lime: {
    bg: "var(--surface-lime)",
    fg: "var(--c-ink-400)"
  },
  mint: {
    bg: "var(--surface-mint)",
    fg: "var(--c-ink-600)"
  },
  ink: {
    bg: "var(--surface-inverse)",
    fg: "rgba(251,252,248,0.55)"
  },
  accent: {
    bg: "var(--surface-accent)",
    fg: "rgba(255,255,255,0.75)"
  },
  sunken: {
    bg: "var(--surface-sunken)",
    fg: "var(--text-muted)"
  }
};

/**
 * Image slot. No photography was supplied with the brief, so this renders an honest
 * flat colour block with a mono caption. Swap in a real <img> when assets arrive.
 */
function MediaFrame({
  tone = "lime",
  ratio = "4 / 3",
  caption,
  src,
  alt = "",
  radius = "var(--radius-media)",
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.lime;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      position: "relative",
      aspectRatio: ratio,
      overflow: "hidden",
      borderRadius: radius,
      background: t.bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      ...style
    }
  }), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      color: t.fg,
      font: "var(--type-meta)",
      letterSpacing: "0.06em",
      textTransform: "uppercase"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "image",
    size: 16
  }), caption || "image"));
}
Object.assign(__ds_scope, { MediaFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/portfolio/MediaFrame.jsx", error: String((e && e.message) || e) }); }

// components/portfolio/IndexRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A project as a giant type row. Hover fills navy and slides a thumbnail in. */
function IndexRow({
  index,
  title,
  outcome,
  year,
  tone = "mint",
  src,
  thumb,
  onOpen,
  href = "#",
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onClick: e => {
      if (onOpen) {
        e.preventDefault();
        onOpen();
      }
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: "64px 1fr 190px 90px 52px",
      gap: "var(--space-6)",
      alignItems: "center",
      padding: "var(--space-6) var(--space-7)",
      borderTop: "var(--border-width) solid var(--border-subtle)",
      borderBottom: "none",
      textDecoration: "none",
      background: hover ? "var(--surface-inverse)" : "transparent",
      color: hover ? "var(--c-lime-200)" : "var(--text-primary)",
      transition: "background-color var(--duration-base) var(--ease-out), color var(--duration-base) var(--ease-out)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "ds-mono",
    style: {
      color: hover ? "rgba(236,244,214,.6)" : "var(--text-muted)"
    }
  }, index), /*#__PURE__*/React.createElement("span", {
    className: "ds-display",
    style: {
      fontSize: "clamp(28px, 3.4vw, 50px)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body-sm)"
    }
  }, outcome), /*#__PURE__*/React.createElement("span", {
    className: "ds-mono",
    style: {
      color: hover ? "rgba(236,244,214,.6)" : "var(--text-muted)"
    }
  }, year), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: "var(--radius-pill)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      border: "var(--border-width) solid " + (hover ? "transparent" : "currentColor"),
      background: hover ? "var(--surface-accent)" : "transparent",
      color: hover ? "var(--c-ink-800)" : "currentColor",
      transition: "var(--transition-control)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      right: 230,
      top: "50%",
      width: 230,
      height: 140,
      borderRadius: 16,
      overflow: "hidden",
      pointerEvents: "none",
      zIndex: 2,
      opacity: hover ? 1 : 0,
      transform: hover ? "translate(0, -50%) rotate(-3deg)" : "translate(24px, -50%) rotate(-3deg)",
      transition: "opacity var(--duration-base) var(--ease-out), transform var(--duration-slow) var(--ease-out)"
    }
  }, thumb || /*#__PURE__*/React.createElement(__ds_scope.MediaFrame, {
    tone: tone,
    ratio: "23 / 14",
    src: src,
    caption: title,
    radius: "16px"
  })));
}
Object.assign(__ds_scope, { IndexRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/portfolio/IndexRow.jsx", error: String((e && e.message) || e) }); }

// components/portfolio/ProjectCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * A single piece of work in the index. Media on top, meta below.
 * @startingPoint
 */
function ProjectCard({
  title,
  theme,
  year,
  summary,
  tone = "lime",
  ratio = "4 / 3",
  src,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: "#",
    onClick: e => {
      e.preventDefault();
      onClick && onClick();
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      textDecoration: "none",
      border: "none",
      color: "var(--text-primary)",
      cursor: "pointer",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: "var(--radius-media)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.MediaFrame, {
    tone: tone,
    ratio: ratio,
    src: src,
    caption: title,
    style: {
      transform: hover ? "scale(1.02)" : "none",
      transition: "transform var(--duration-slow) var(--ease-out)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "var(--space-4)",
      right: "var(--space-4)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 36,
      height: 36,
      borderRadius: "var(--radius-pill)",
      background: "var(--surface-accent)",
      color: "var(--text-on-orange)",
      opacity: hover ? 1 : 0,
      transform: hover ? "none" : "translateY(-4px)",
      transition: "var(--transition-control), opacity var(--duration-base) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-up-right",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "var(--space-4)",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: "var(--type-heading-3)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-meta)",
      color: "var(--text-muted)"
    }
  }, year)), summary ? /*#__PURE__*/React.createElement("p", {
    style: {
      font: "var(--type-body-sm)",
      color: "var(--text-secondary)",
      maxWidth: "42ch"
    }
  }, summary) : null, theme ? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "neutral"
  }, theme) : null);
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/portfolio/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// components/portfolio/Quote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Pull-quote: display-scale sentence over an orange rule, with attribution. */
function Quote({
  children,
  attribution,
  tone = "paper",
  style,
  ...rest
}) {
  const inv = tone === "inverse";
  return /*#__PURE__*/React.createElement("blockquote", _extends({}, rest, {
    style: {
      margin: 0,
      padding: "var(--space-7) 0",
      borderTop: "var(--border-width-strong) solid var(--c-orange-500)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "ds-display",
    style: {
      font: "var(--type-display-4)",
      letterSpacing: "var(--tracking-display)",
      textTransform: "none",
      maxWidth: "34ch",
      color: inv ? "var(--c-lime-200)" : "var(--text-primary)"
    }
  }, children), /*#__PURE__*/React.createElement("cite", {
    className: "ds-mono",
    style: {
      display: "block",
      marginTop: "var(--space-5)",
      fontStyle: "normal",
      color: inv ? "rgba(236,244,214,.6)" : "var(--text-secondary)"
    }
  }, attribution));
}
Object.assign(__ds_scope, { Quote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/portfolio/Quote.jsx", error: String((e && e.message) || e) }); }

// components/portfolio/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Mono eyebrow + display title + optional lead paragraph. Opens every page section. */
function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "ink",
  style,
  ...rest
}) {
  const fg = tone === "inverse" ? "var(--text-inverse)" : "var(--text-primary)";
  const sub = tone === "inverse" ? "rgba(251,252,248,0.7)" : "var(--text-secondary)";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      alignItems: align === "center" ? "center" : "flex-start",
      textAlign: align,
      ...style
    }
  }), eyebrow ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase",
      color: "var(--text-accent)"
    }
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: "var(--type-display-3)",
      letterSpacing: "var(--tracking-display)",
      textTransform: "lowercase",
      color: fg,
      maxWidth: "22ch"
    }
  }, title), lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      font: "var(--type-lead)",
      color: sub,
      maxWidth: "var(--measure-narrow)"
    }
  }, lead) : null);
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/portfolio/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/portfolio/Squircle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The signature hero shape: oversized soft square, optional bitten corner with an open button. */
function Squircle({
  tone = "accent",
  ratio = "4 / 4.5",
  caption,
  src,
  meta,
  notch = true,
  onOpen,
  openLabel = "open",
  children,
  style,
  ...rest
}) {
  const bg = {
    accent: "var(--surface-accent)",
    mint: "var(--surface-mint)",
    mid: "var(--surface-mid)",
    lime: "var(--surface-lime)",
    ink: "var(--surface-inverse)"
  }[tone] || "var(--surface-accent)";
  const onDark = tone === "ink";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      position: "relative",
      paddingBottom: notch ? 26 : 0,
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      borderRadius: "var(--radius-squircle)",
      padding: "var(--space-5)",
      position: "relative"
    }
  }, children || /*#__PURE__*/React.createElement(__ds_scope.MediaFrame, {
    tone: tone,
    ratio: ratio,
    src: src,
    caption: caption,
    radius: "40px"
  }), meta ? /*#__PURE__*/React.createElement("span", {
    className: "ds-mono",
    style: {
      position: "absolute",
      top: "var(--space-7)",
      right: "var(--space-7)",
      writingMode: "vertical-rl",
      color: onDark ? "var(--c-lime-200)" : "var(--c-ink-800)"
    }
  }, meta) : null), notch ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left: 0,
      bottom: 0,
      width: 150,
      height: 150,
      background: "var(--surface-page)",
      borderRadius: "var(--radius-pill)"
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: onOpen,
    "aria-label": openLabel,
    style: {
      position: "absolute",
      left: 20,
      bottom: 20,
      width: 110,
      height: 110,
      borderRadius: "var(--radius-pill)",
      border: "none",
      background: "var(--surface-inverse)",
      color: "var(--c-lime-200)",
      cursor: "pointer",
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-up-right",
    size: 30
  }), /*#__PURE__*/React.createElement("span", {
    className: "ds-mono",
    style: {
      fontSize: 9
    }
  }, openLabel))) : null);
}
Object.assign(__ds_scope, { Squircle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/portfolio/Squircle.jsx", error: String((e && e.message) || e) }); }

// components/portfolio/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Outcome figure: slanted tabular numerals, optional superscript plus, mono label. */
function StatBlock({
  value,
  label,
  source,
  plus = false,
  tone = "ink",
  style,
  ...rest
}) {
  const fg = tone === "inverse" ? "var(--c-lime-200)" : tone === "accent" ? "var(--text-accent)" : "var(--text-primary)";
  const sub = tone === "inverse" ? "rgba(236,244,214,.7)" : "var(--text-secondary)";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "flex-start",
      font: "var(--type-stat)",
      letterSpacing: "-0.04em",
      fontVariantNumeric: "tabular-nums",
      color: fg
    }
  }, plus ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.42em",
      marginTop: "0.12em",
      marginRight: 1
    }
  }, "+") : null, value), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body-sm)",
      maxWidth: "24ch",
      color: sub
    }
  }, label), source ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-meta)",
      color: tone === "inverse" ? "rgba(236,244,214,.5)" : "var(--text-muted)"
    }
  }, source) : null);
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/portfolio/StatBlock.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;
__ds_ns.Button = __ds_scope.Button;
__ds_ns.Card = __ds_scope.Card;
__ds_ns.Icon = __ds_scope.Icon;
__ds_ns.IconButton = __ds_scope.IconButton;
__ds_ns.PillLinks = __ds_scope.PillLinks;
__ds_ns.Reg = __ds_scope.Reg;
__ds_ns.Tag = __ds_scope.Tag;
__ds_ns.Wordmark = __ds_scope.Wordmark;
__ds_ns.Dialog = __ds_scope.Dialog;
__ds_ns.Toast = __ds_scope.Toast;
__ds_ns.Tooltip = __ds_scope.Tooltip;
__ds_ns.Checkbox = __ds_scope.Checkbox;
__ds_ns.Field = __ds_scope.Field;
__ds_ns.Input = __ds_scope.Input;
__ds_ns.Radio = __ds_scope.Radio;
__ds_ns.Select = __ds_scope.Select;
__ds_ns.Switch = __ds_scope.Switch;
__ds_ns.Textarea = __ds_scope.Textarea;
__ds_ns.Footer = __ds_scope.Footer;
__ds_ns.NavBar = __ds_scope.NavBar;
__ds_ns.Tabs = __ds_scope.Tabs;
__ds_ns.IndexRow = __ds_scope.IndexRow;
__ds_ns.Marquee = __ds_scope.Marquee;
__ds_ns.MediaFrame = __ds_scope.MediaFrame;
__ds_ns.ProjectCard = __ds_scope.ProjectCard;
__ds_ns.Quote = __ds_scope.Quote;
__ds_ns.SectionHeading = __ds_scope.SectionHeading;
__ds_ns.Squircle = __ds_scope.Squircle;
__ds_ns.StatBlock = __ds_scope.StatBlock;
})();
