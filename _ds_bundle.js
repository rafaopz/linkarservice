/* @ds-bundle: {"format":3,"namespace":"LinkarServiceDesignSystem_df2e03","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"ServiceCard","sourcePath":"components/surfaces/ServiceCard.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"e76bef9423a0","components/buttons/IconButton.jsx":"dde9f7e6132d","components/feedback/Badge.jsx":"5cf711ce9cd3","components/feedback/Tag.jsx":"2fe0bf92b77f","components/forms/Input.jsx":"8f61e2adda82","components/forms/Switch.jsx":"29fa15a340aa","components/surfaces/Card.jsx":"6e9b8500ce5e","components/surfaces/ServiceCard.jsx":"c412b3ea4380","ui_kits/website/Contact.jsx":"4e6360957b0c","ui_kits/website/Hero.jsx":"f26ee315eeab","ui_kits/website/Services.jsx":"d7a9d6ef39bf","ui_kits/website/SiteFooter.jsx":"f512d897b626","ui_kits/website/SiteHeader.jsx":"4fbfe020f8dc","ui_kits/website/WhyUs.jsx":"9728be0a8ee4","ui_kits/website/icons.jsx":"7706e2a19d02"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LinkarServiceDesignSystem_df2e03 = window.LinkarServiceDesignSystem_df2e03 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Linkar Service — Button
 * Geometric, tech-forward button with a signature neon-magenta primary.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '0 14px',
      height: 36,
      fontSize: 13
    },
    md: {
      padding: '0 20px',
      height: 44,
      fontSize: 14
    },
    lg: {
      padding: '0 28px',
      height: 54,
      fontSize: 16
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    height: s.height,
    padding: s.padding,
    fontFamily: 'var(--font-body)',
    fontSize: s.fontSize,
    fontWeight: 'var(--fw-bold)',
    letterSpacing: '0.01em',
    borderRadius: 'var(--radius-pill)',
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.45 : 1,
    transition: 'transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
    whiteSpace: 'nowrap',
    WebkitTapHighlightColor: 'transparent'
  };
  const variants = {
    primary: {
      background: 'var(--grad-neon)',
      color: 'var(--text-on-accent)',
      boxShadow: 'var(--glow-neon-sm)'
    },
    secondary: {
      background: 'var(--surface-raised)',
      color: 'var(--text-heading)',
      borderColor: 'var(--border-strong)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--neon-300)',
      borderColor: 'var(--neon-500)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-body)'
    }
  };
  const v = variants[variant] || variants.primary;
  const onEnter = e => {
    if (disabled) return;
    e.currentTarget.style.transform = 'translateY(-1px)';
    if (variant === 'primary') e.currentTarget.style.boxShadow = 'var(--glow-neon)';
    if (variant === 'secondary') e.currentTarget.style.borderColor = 'var(--neon-500)';
    if (variant === 'outline') e.currentTarget.style.background = 'rgba(237,30,151,0.12)';
    if (variant === 'ghost') e.currentTarget.style.background = 'var(--surface-hover)';
  };
  const onLeave = e => {
    if (disabled) return;
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = variant === 'primary' ? 'var(--glow-neon-sm)' : 'none';
    if (variant === 'secondary') e.currentTarget.style.borderColor = 'var(--border-strong)';
    if (variant === 'outline') e.currentTarget.style.background = 'transparent';
    if (variant === 'ghost') e.currentTarget.style.background = 'transparent';
  };
  const onDown = e => {
    if (!disabled) e.currentTarget.style.transform = 'translateY(0) scale(0.97)';
  };
  const onUp = e => {
    if (!disabled) e.currentTarget.style.transform = 'translateY(-1px)';
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    style: {
      ...base,
      ...v,
      ...style
    },
    disabled: disabled,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    onMouseDown: onDown,
    onMouseUp: onUp
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Linkar Service — IconButton
 * Square/circular icon-only button. Pass an SVG/element as children.
 */
function IconButton({
  children,
  variant = 'secondary',
  size = 'md',
  round = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const dims = {
    sm: 36,
    md: 44,
    lg: 54
  };
  const d = dims[size] || dims.md;
  const variants = {
    primary: {
      background: 'var(--grad-neon)',
      color: '#fff',
      boxShadow: 'var(--glow-neon-sm)',
      border: '1px solid transparent'
    },
    secondary: {
      background: 'var(--surface-raised)',
      color: 'var(--text-heading)',
      border: '1px solid var(--border-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-body)',
      border: '1px solid transparent'
    }
  };
  const v = variants[variant] || variants.secondary;
  return /*#__PURE__*/React.createElement("button", _extends({
    style: {
      width: d,
      height: d,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: round ? 'var(--radius-pill)' : 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: 'transform var(--dur-fast) var(--ease-out), border-color var(--dur-base), background var(--dur-base)',
      ...v,
      ...style
    },
    disabled: disabled,
    onMouseEnter: e => {
      if (!disabled && variant !== 'primary') e.currentTarget.style.borderColor = 'var(--neon-500)';
    },
    onMouseLeave: e => {
      if (!disabled && variant !== 'primary') e.currentTarget.style.borderColor = variant === 'ghost' ? 'transparent' : 'var(--border-strong)';
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.92)';
    },
    onMouseUp: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
/**
 * Linkar Service — Badge
 * Small status/label pill. Use `tone` for semantic color, `glow` for neon emphasis.
 */
function Badge({
  children,
  tone = 'neutral',
  glow = false,
  dot = false,
  style = {}
}) {
  const tones = {
    neutral: {
      bg: 'var(--surface-raised)',
      fg: 'var(--text-body)',
      bd: 'var(--border-strong)'
    },
    neon: {
      bg: 'rgba(237,30,151,0.14)',
      fg: 'var(--neon-300)',
      bd: 'var(--neon-500)'
    },
    purple: {
      bg: 'rgba(154,48,209,0.16)',
      fg: 'var(--purple-300)',
      bd: 'var(--purple-500)'
    },
    success: {
      bg: 'rgba(47,217,138,0.14)',
      fg: 'var(--success)',
      bd: 'var(--success)'
    },
    warning: {
      bg: 'rgba(255,178,46,0.14)',
      fg: 'var(--warning)',
      bd: 'var(--warning)'
    },
    danger: {
      bg: 'rgba(255,77,106,0.14)',
      fg: 'var(--danger)',
      bd: 'var(--danger)'
    }
  };
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '4px 11px',
      borderRadius: 'var(--radius-pill)',
      background: t.bg,
      color: t.fg,
      border: `1px solid ${t.bd}`,
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      fontWeight: 'var(--fw-bold)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      lineHeight: 1,
      boxShadow: glow ? 'var(--glow-neon-sm)' : 'none',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 999,
      background: t.fg
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Linkar Service — Tag
 * Removable / selectable chip for filters and categories.
 */
function Tag({
  children,
  selected = false,
  onRemove = null,
  icon = null,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '7px 14px',
      borderRadius: 'var(--radius-sm)',
      background: selected ? 'var(--grad-neon)' : 'var(--surface-raised)',
      color: selected ? '#fff' : 'var(--text-body)',
      border: `1px solid ${selected ? 'transparent' : 'var(--border-default)'}`,
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 'var(--fw-semibold)',
      cursor: 'pointer',
      userSelect: 'none',
      transition: 'all var(--dur-base) var(--ease-out)',
      ...style
    }
  }, rest), icon, children, onRemove && /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      display: 'inline-flex',
      opacity: 0.7
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6L6 18"
  }))));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Linkar Service — Input
 * Text field on dark surface with neon focus ring.
 */
function Input({
  label,
  hint,
  error,
  iconLeft = null,
  type = 'text',
  style = {},
  id,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || `in-${Math.random().toString(36).slice(2, 8)}`;
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--neon-500)' : 'var(--border-strong)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '7px',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      fontWeight: 'var(--fw-bold)',
      letterSpacing: 'var(--ls-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      background: 'var(--surface-raised)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      padding: '0 14px',
      height: 46,
      boxShadow: focus && !error ? 'var(--glow-neon-sm)' : 'none',
      transition: 'border-color var(--dur-base), box-shadow var(--dur-base)'
    }
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    style: {
      color: focus ? 'var(--neon-300)' : 'var(--text-muted)',
      display: 'flex'
    }
  }, iconLeft), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: 'var(--text-heading)',
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      height: '100%'
    }
  }, rest))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: error ? 'var(--danger)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
/**
 * Linkar Service — Switch
 * Toggle with neon-gradient "on" track.
 */
function Switch({
  checked = false,
  onChange = () => {},
  disabled = false,
  label,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange(!checked),
    style: {
      width: 46,
      height: 26,
      borderRadius: 'var(--radius-pill)',
      background: checked ? 'var(--grad-neon)' : 'var(--surface-active)',
      border: `1px solid ${checked ? 'transparent' : 'var(--border-strong)'}`,
      boxShadow: checked ? 'var(--glow-neon-sm)' : 'none',
      position: 'relative',
      transition: 'background var(--dur-base) var(--ease-out)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: checked ? 22 : 2,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: '#fff',
      transition: 'left var(--dur-base) var(--ease-out)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.4)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Linkar Service — Card
 * Surface container with the brand's dark gradient and soft elevation.
 * `glow` adds a neon edge for highlighted/featured cards.
 */
function Card({
  children,
  glow = false,
  hover = true,
  padding = 'var(--space-5)',
  style = {},
  ...rest
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: 'var(--grad-surface)',
      border: `1px solid ${glow || hover && h ? 'var(--neon-500)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-card)',
      padding,
      boxShadow: glow ? 'var(--glow-neon-sm), var(--shadow-card)' : 'var(--shadow-card)',
      transition: 'border-color var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)',
      transform: hover && h ? 'translateY(-3px)' : 'translateY(0)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Linkar Service — ServiceCard
 * Brand product/service tile: neon icon medallion, title, description.
 * Built for the four core lines: cámaras, cerco eléctrico, computación, redes.
 */
function ServiceCard({
  icon,
  title,
  description,
  badge = null,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Card, _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(237,30,151,0.12)',
      border: '1px solid var(--neon-500)',
      color: 'var(--neon-300)',
      boxShadow: 'var(--glow-neon-sm)'
    }
  }, icon), badge), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-h4)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-heading)',
      letterSpacing: 'var(--ls-tight)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '8px 0 0',
      fontSize: 'var(--fs-body-sm)',
      lineHeight: 'var(--lh-normal)',
      color: 'var(--text-muted)'
    }
  }, description)));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
// Linkar Service — contact / quote section with working form
const {
  Input,
  Button,
  Card,
  Tag,
  Badge
} = window.LinkarServiceDesignSystem_df2e03;
function Contact() {
  const services = ['Cámaras', 'Cerco eléctrico', 'Computación', 'Redes'];
  const [picked, setPicked] = React.useState(['Cámaras']);
  const [sent, setSent] = React.useState(false);
  const toggle = s => setPicked(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 32px',
      background: 'var(--bg-base)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1080,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '0.9fr 1.1fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--neon-300)'
    }
  }, "Cont\xE1ctanos"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '14px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 38,
      letterSpacing: '-0.02em',
      color: 'var(--text-heading)'
    }
  }, "Solicita tu cotizaci\xF3n gratis"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '14px 0 28px',
      color: 'var(--text-body)',
      fontSize: 16,
      lineHeight: 1.6
    }
  }, "Cu\xE9ntanos qu\xE9 necesitas y te respondemos el mismo d\xEDa."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, [[window.LkIcon.pin(), 'La Guaira · Caracas, Venezuela'], [window.LkIcon.phone(), '+58 412 000 0000'], [window.LkIcon.mail(), 'contacto@linkarservice.com']].map(([ic, t]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      color: 'var(--text-body)',
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--neon-300)',
      display: 'flex'
    }
  }, ic), t)))), /*#__PURE__*/React.createElement(Card, {
    hover: false,
    glow: true,
    style: {
      padding: 'var(--space-6)'
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '28px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      margin: '0 auto 18px',
      borderRadius: '50%',
      background: 'rgba(47,217,138,0.14)',
      border: '1px solid var(--success)',
      color: 'var(--success)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, window.LkIcon.check({
    s: 30
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      color: 'var(--text-heading)',
      fontFamily: 'var(--font-display)',
      fontSize: 24
    }
  }, "\xA1Solicitud enviada!"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)',
      marginTop: 10
    }
  }, "Te contactaremos muy pronto."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    onClick: () => setSent(false)
  }, "Enviar otra"))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Nombre",
    placeholder: "Tu nombre",
    defaultValue: ""
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Tel\xE9fono",
    placeholder: "+58 ...",
    iconLeft: window.LkIcon.phone({
      s: 16
    })
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Correo",
    type: "email",
    placeholder: "tu@correo.com",
    iconLeft: window.LkIcon.mail({
      s: 16
    })
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      marginBottom: 10
    }
  }, "\xBFQu\xE9 servicio te interesa?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, services.map(s => /*#__PURE__*/React.createElement(Tag, {
    key: s,
    selected: picked.includes(s),
    onClick: () => toggle(s)
  }, s)))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    iconRight: window.LkIcon.arrow(),
    onClick: () => setSent(true)
  }, "Enviar solicitud")))));
}
window.Contact = Contact;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
// Linkar Service — hero section
const {
  Button,
  Badge
} = window.LinkarServiceDesignSystem_df2e03;
function Hero({
  onNav = () => {}
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      padding: '88px 32px 96px',
      background: 'radial-gradient(120% 90% at 78% 10%, rgba(154,48,209,0.28), transparent 55%), radial-gradient(90% 80% at 12% 90%, rgba(237,30,151,0.22), transparent 50%), var(--bg-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.5,
      pointerEvents: 'none',
      backgroundImage: 'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
      backgroundSize: '46px 46px',
      maskImage: 'radial-gradient(circle at 50% 40%, black, transparent 80%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 1180,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.05fr 0.95fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Badge, {
    tone: "neon",
    glow: true,
    dot: true
  }, "Seguridad & Tecnolog\xEDa \xB7 La Guaira \xB7 Caracas"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '20px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 60,
      lineHeight: 1.02,
      letterSpacing: '-0.02em',
      color: 'var(--text-heading)'
    }
  }, "Protegemos lo que", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--neon-500)'
    }
  }, "m\xE1s importa")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '22px 0 0',
      fontSize: 18,
      lineHeight: 1.6,
      color: 'var(--text-body)',
      maxWidth: 520
    }
  }, "C\xE1maras de seguridad, cerco el\xE9ctrico, redes y computaci\xF3n. Instalaci\xF3n profesional y soporte t\xE9cnico a su alcance."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: () => onNav('contacto')
  }, "Solicitar cotizaci\xF3n"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "lg",
    onClick: () => onNav('servicios')
  }, "Ver servicios")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 40,
      marginTop: 44
    }
  }, [['+500', 'Instalaciones'], ['24/7', 'Monitoreo'], ['10+', 'Años de experiencia']].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 30,
      color: 'var(--neon-300)'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '-8% -6%',
      borderRadius: 28,
      background: 'var(--grad-neon)',
      filter: 'blur(60px)',
      opacity: 0.35
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      border: '1px solid var(--border-strong)',
      boxShadow: 'var(--shadow-lg)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/ad-products.jpg",
    alt: "Productos Linkar",
    style: {
      width: '100%',
      display: 'block'
    }
  })))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Services.jsx
try { (() => {
// Linkar Service — services section
const {
  ServiceCard,
  Badge
} = window.LinkarServiceDesignSystem_df2e03;
function Services({
  onNav = () => {}
}) {
  const items = [{
    icon: window.LkIcon.camera(),
    title: 'Cámaras de seguridad',
    desc: 'CCTV HD/IP, DVR/NVR, visión nocturna y acceso remoto desde tu celular.',
    badge: /*#__PURE__*/React.createElement(Badge, {
      tone: "neon",
      glow: true
    }, "Popular")
  }, {
    icon: window.LkIcon.fence(),
    title: 'Cerco eléctrico',
    desc: 'Perímetros disuasivos con central de alarma, sirena y respaldo de batería.'
  }, {
    icon: window.LkIcon.computer(),
    title: 'Computación',
    desc: 'Venta, ensamblaje y mantenimiento de equipos. Formateo y reparación.'
  }, {
    icon: window.LkIcon.network(),
    title: 'Redes',
    desc: 'Cableado estructurado, configuración de routers y Wi-Fi empresarial.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 32px',
      background: 'var(--bg-base)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1180,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--neon-300)'
    }
  }, "Nuestros servicios"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '14px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 40,
      letterSpacing: '-0.02em',
      color: 'var(--text-heading)'
    }
  }, "Soluciones integrales de tecnolog\xEDa"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '14px auto 0',
      maxWidth: 560,
      color: 'var(--text-muted)',
      fontSize: 16,
      lineHeight: 1.6
    }
  }, "Un solo proveedor para proteger, conectar y equipar tu hogar o negocio.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 20
    }
  }, items.map(it => /*#__PURE__*/React.createElement(ServiceCard, {
    key: it.title,
    icon: it.icon,
    title: it.title,
    description: it.desc,
    badge: it.badge,
    onClick: () => onNav('contacto'),
    style: {
      cursor: 'pointer'
    }
  })))));
}
window.Services = Services;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteFooter.jsx
try { (() => {
// Linkar Service — footer
function SiteFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--ink-900)',
      borderTop: '1px solid var(--border-default)',
      padding: '48px 32px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1180,
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      flexWrap: 'wrap',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/linkar-lion-white.png",
    alt: "Linkar",
    style: {
      height: 40
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 15,
      color: 'var(--text-heading)'
    }
  }, "LINKAR SERVICE"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 9,
      letterSpacing: '0.2em',
      color: 'var(--neon-300)',
      marginTop: 2
    }
  }, "TECNOLOG\xCDA A SU ALCANCE"))), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)',
      fontSize: 14,
      lineHeight: 1.6,
      margin: 0
    }
  }, "Profesionales en c\xE1maras de seguridad, cerco el\xE9ctrico, computaci\xF3n y redes en La Guaira y Caracas.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 64
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      marginBottom: 14
    }
  }, "Servicios"), ['Cámaras', 'Cerco eléctrico', 'Computación', 'Redes'].map(s => /*#__PURE__*/React.createElement("div", {
    key: s,
    style: {
      color: 'var(--text-body)',
      fontSize: 14,
      marginBottom: 9
    }
  }, s))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      marginBottom: 14
    }
  }, "Contacto"), ['+58 412 000 0000', 'contacto@linkarservice.com', 'La Guaira · Caracas'].map(s => /*#__PURE__*/React.createElement("div", {
    key: s,
    style: {
      color: 'var(--text-body)',
      fontSize: 14,
      marginBottom: 9
    }
  }, s))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1180,
      margin: '32px auto 0',
      paddingTop: 20,
      borderTop: '1px solid var(--border-subtle)',
      color: 'var(--text-disabled)',
      fontSize: 12.5,
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Linkar Service. Todos los derechos reservados."), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, "#LaGuaira #Caracas")));
}
window.SiteFooter = SiteFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteHeader.jsx
try { (() => {
// Linkar Service — site header / nav (UI-kit local component)
const {
  IconButton
} = window.LinkarServiceDesignSystem_df2e03;
function SiteHeader({
  active = 'inicio',
  onNav = () => {}
}) {
  const links = [['inicio', 'Inicio'], ['servicios', 'Servicios'], ['nosotros', 'Nosotros'], ['contacto', 'Contacto']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 32px',
      background: 'rgba(10,4,16,0.72)',
      backdropFilter: 'blur(14px)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/linkar-lion-white.png",
    alt: "Linkar",
    style: {
      height: 38
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 16,
      color: 'var(--text-heading)',
      letterSpacing: '0.02em'
    }
  }, "LINKAR SERVICE"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 9.5,
      letterSpacing: '0.22em',
      color: 'var(--neon-300)',
      marginTop: 3
    }
  }, "TECNOLOG\xCDA A SU ALCANCE"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, links.map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    onClick: () => onNav(id),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600,
      padding: '8px 14px',
      borderRadius: 'var(--radius-pill)',
      color: active === id ? 'var(--neon-300)' : 'var(--text-body)',
      transition: 'color var(--dur-base)'
    }
  }, label))), /*#__PURE__*/React.createElement("a", {
    href: "https://wa.me/",
    target: "_blank",
    rel: "noreferrer",
    style: {
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      height: 42,
      padding: '0 18px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--grad-neon)',
      color: '#fff',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 14,
      boxShadow: 'var(--glow-neon-sm)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.7-.9c.2-.3.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.3Z"
  })), "WhatsApp")));
}
window.SiteHeader = SiteHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/WhyUs.jsx
try { (() => {
// Linkar Service — "why us" feature band
function WhyUs() {
  const feats = [{
    icon: window.LkIcon.shield(),
    title: 'Instalación certificada',
    desc: 'Técnicos capacitados y equipos de marcas líderes como Hikvision.'
  }, {
    icon: window.LkIcon.clock(),
    title: 'Monitoreo 24/7',
    desc: 'Tus cámaras y alarmas vigiladas todo el día, todos los días.'
  }, {
    icon: window.LkIcon.wrench(),
    title: 'Soporte cercano',
    desc: 'Atención y mantenimiento en La Guaira y Caracas cuando lo necesites.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 32px',
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--bg-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'url(../../assets/imagery/bg-neon-purple.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      opacity: 0.28
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 1180,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24
    }
  }, feats.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.title,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--surface-card)',
      border: '1px solid var(--neon-500)',
      color: 'var(--neon-300)',
      boxShadow: 'var(--glow-neon-sm)'
    }
  }, f.icon), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 20,
      color: 'var(--text-heading)'
    }
  }, f.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--text-body)',
      fontSize: 15,
      lineHeight: 1.6
    }
  }, f.desc)))));
}
window.WhyUs = WhyUs;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/WhyUs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/icons.jsx
try { (() => {
// Linkar Service — icon set used across the website kit
const LkIcon = {
  camera: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 26,
    height: p.s || 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 7h13l3 3v7H2z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18 10l4-2v8l-4-2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "12",
    r: "2.5"
  })),
  fence: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 26,
    height: p.s || 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 21V8l4-4 4 4 4-4 4 4v13"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 13h16M4 17h16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 3l-2 3"
  })),
  computer: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 26,
    height: p.s || 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "4",
    width: "18",
    height: "12",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 20h8M12 16v4"
  })),
  network: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 26,
    height: p.s || 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "7",
    height: "7",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "14",
    width: "7",
    height: "7",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6.5 10v4h11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M17.5 10v4"
  })),
  shield: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 26,
    height: p.s || 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 12 2 2 4-4"
  })),
  clock: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 26,
    height: p.s || 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7v5l3 2"
  })),
  wrench: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 26,
    height: p.s || 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14.7 6.3a4 4 0 0 0-5.2 5.2L3 18l3 3 6.5-6.5a4 4 0 0 0 5.2-5.2l-2.4 2.4-2.1-2.1z"
  })),
  phone: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 18,
    height: p.s || 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 4h4l2 5-3 2a14 14 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
  })),
  pin: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 18,
    height: p.s || 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "2.5"
  })),
  mail: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 18,
    height: p.s || 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "5",
    width: "18",
    height: "14",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m3 7 9 6 9-6"
  })),
  check: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 18,
    height: p.s || 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m5 12 5 5L20 7"
  })),
  arrow: (p = {}) => /*#__PURE__*/React.createElement("svg", {
    width: p.s || 18,
    height: p.s || 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M13 6l6 6-6 6"
  }))
};
window.LkIcon = LkIcon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/icons.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

})();
