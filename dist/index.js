import { useState as H, useEffect as K, forwardRef as S, useRef as z, useMemo as ne, useId as Ce, useImperativeHandle as ze, useCallback as q } from "react";
import { jsxs as d, jsx as e } from "react/jsx-runtime";
import * as Ie from "@radix-ui/react-checkbox";
import * as re from "@radix-ui/react-select";
import * as me from "@radix-ui/react-popover";
import * as Me from "@radix-ui/react-tabs";
import * as he from "@radix-ui/react-accordion";
import * as xe from "@radix-ui/react-tooltip";
import * as fe from "@radix-ui/react-dialog";
import { DayPicker as Te } from "react-day-picker";
const ve = {
  cyber: {
    black: "#000000",
    void: "#0a0a0f",
    dark: "#0d0d12",
    panel: "#12121a",
    border: "#1a1a2e",
    muted: "#2a2a3e"
  },
  neon: {
    cyan: "#00ffff",
    magenta: "#ff00ff",
    pink: "#ff1493",
    green: "#00ff00",
    lime: "#39ff14",
    yellow: "#ffd000",
    amber: "#ffbf00",
    orange: "#ff6600",
    red: "#ff0040",
    purple: "#9d00ff",
    blue: "#00a2ff"
  },
  terminal: {
    green: "#00ff00",
    amber: "#ffbf00",
    red: "#ff3333",
    blue: "#00bfff"
  }
}, br = {
  cyan: ve.neon.cyan,
  magenta: ve.neon.magenta,
  green: ve.neon.green,
  amber: ve.neon.amber,
  red: ve.neon.red
};
function fr() {
  const [t, r] = H(() => typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  return K(() => {
    const o = window.matchMedia("(prefers-reduced-motion: reduce)"), n = (s) => r(s.matches);
    return o.addEventListener("change", n), () => o.removeEventListener("change", n);
  }, []), t;
}
const Ue = {
  cyan: "",
  amber: "glitch-btn-amber",
  magenta: "glitch-btn-magenta",
  green: "glitch-btn-green",
  red: "glitch-btn-red",
  ghost: "glitch-btn-ghost"
}, Je = {
  sm: "px-3 py-2 text-xs",
  md: "px-4 py-2 text-xs"
}, Ze = () => /* @__PURE__ */ d(
  "svg",
  {
    className: "w-4 h-4 animate-spin relative z-10",
    fill: "none",
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ e("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }),
      /* @__PURE__ */ e(
        "path",
        {
          className: "opacity-75",
          fill: "currentColor",
          d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        }
      )
    ]
  }
), Qe = S(
  ({
    text: t,
    children: r,
    loadingText: o,
    loading: n = !1,
    disabled: s = !1,
    variant: a = "cyan",
    size: c = "sm",
    icon: m,
    className: i,
    onClick: k,
    ...u
  }, N) => {
    const f = t ?? (typeof r == "string" ? r : ""), B = n ? o ?? f : f, x = B.toUpperCase(), l = [
      "glitch-btn flex items-center gap-2",
      Ue[a],
      Je[c],
      i
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d(
      "button",
      {
        ref: N,
        type: "button",
        disabled: n || s,
        className: l,
        "data-text": x,
        onClick: k,
        ...u,
        children: [
          n ? /* @__PURE__ */ e(Ze, {}) : m ?? null,
          /* @__PURE__ */ e("span", { className: "btn-text", children: B })
        ]
      }
    );
  }
);
Qe.displayName = "CyberButton";
const Ke = {
  cyan: "",
  magenta: "cyber-icon-btn-glitch-magenta",
  amber: "cyber-icon-btn-glitch-amber",
  green: "cyber-icon-btn-glitch-green",
  ghost: "cyber-icon-btn-glitch-ghost"
}, Ve = {
  cyan: "cyber-icon-btn-glitch-active",
  magenta: "cyber-icon-btn-glitch-active-magenta",
  amber: "cyber-icon-btn-glitch-active-amber",
  green: "cyber-icon-btn-glitch-active-green",
  ghost: "cyber-icon-btn-glitch-active-ghost"
}, et = {
  xs: "cyber-icon-btn-xs",
  sm: "cyber-icon-btn-sm",
  md: "cyber-icon-btn-md",
  lg: "cyber-icon-btn-lg",
  xl: "cyber-icon-btn-xl"
}, tt = () => /* @__PURE__ */ d("svg", { className: "animate-spin", fill: "none", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
  /* @__PURE__ */ e("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }),
  /* @__PURE__ */ e(
    "path",
    {
      className: "opacity-75",
      fill: "currentColor",
      d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    }
  )
] }), rt = S(
  ({
    children: t,
    active: r = !1,
    variant: o = "cyan",
    size: n = "sm",
    disabled: s = !1,
    loading: a = !1,
    label: c,
    className: m,
    onClick: i,
    ...k
  }, u) => {
    const N = !a && !s, f = [
      "cyber-icon-btn-glitch",
      Ke[o],
      et[n],
      r ? Ve[o] : void 0,
      m
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d(
      "button",
      {
        ref: u,
        type: "button",
        disabled: a || s,
        className: f,
        onClick: i,
        ...k,
        children: [
          /* @__PURE__ */ e("span", { className: "icon-main", children: a ? /* @__PURE__ */ e(tt, {}) : t }),
          N && /* @__PURE__ */ e("span", { className: "icon-glitch icon-glitch-1", "aria-hidden": "true", children: t }),
          N && /* @__PURE__ */ e("span", { className: "icon-glitch icon-glitch-2", "aria-hidden": "true", children: t }),
          c && /* @__PURE__ */ e("span", { className: "btn-label", children: c })
        ]
      }
    );
  }
);
rt.displayName = "CyberIconButton";
const nt = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-lg font-bold",
  xl: "text-xl"
}, ot = {
  sm: "font-mono",
  md: "font-mono",
  lg: "font-display",
  xl: "font-display"
}, st = {
  cyan: "neon-text-cyan",
  magenta: "neon-text-magenta",
  green: "neon-text-green",
  amber: "text-neon-amber",
  red: "text-neon-red",
  inherit: ""
}, He = S(
  ({ value: t, size: r = "md", color: o = "inherit", className: n }, s) => {
    const [a, c] = H(/* @__PURE__ */ new Set()), m = z(null), i = z(""), k = z(!1), u = ne(() => t == null ? "—" : String(t), [t]);
    K(() => {
      if (!k.current) {
        k.current = !0, i.current = u;
        return;
      }
      const l = /* @__PURE__ */ new Set(), p = i.current.split(""), j = u.split(""), L = Math.max(p.length, j.length);
      for (let $ = 0; $ < L; $++)
        p[$] !== j[$] && l.add($);
      l.size > 0 && (i.current = u, m.current && clearTimeout(m.current), c(l), m.current = setTimeout(() => {
        c(/* @__PURE__ */ new Set()), m.current = null;
      }, 500));
    }, [u]), K(() => () => {
      m.current && clearTimeout(m.current);
    }, []);
    const N = ne(() => u.split("").map((l, p) => ({
      value: l,
      isGlitching: a.has(p)
    })), [u, a]), f = nt[r], B = ot[r], x = st[o];
    return /* @__PURE__ */ e(
      "span",
      {
        ref: s,
        className: `inline-block ${f} ${x} ${B} ${n ?? ""}`,
        children: N.map((l, p) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: character-level rendering where index is the stable identity
          /* @__PURE__ */ e("span", { className: l.isGlitching ? "char-glitch" : void 0, children: l.value }, p)
        ))
      }
    );
  }
);
He.displayName = "GlitchText";
const at = {
  success: "cyber-tag-success",
  info: "cyber-tag-info",
  warn: "cyber-tag-warn",
  danger: "cyber-tag-danger",
  secondary: "cyber-tag-secondary"
}, ct = S(
  ({ severity: t = "info", icon: r, rounded: o = !1, className: n, children: s, ...a }, c) => {
    const m = [
      "cyber-tag",
      at[t],
      o && "cyber-tag-rounded",
      n
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d("span", { ref: c, className: m, ...a, children: [
      r && /* @__PURE__ */ e("span", { className: "cyber-tag-icon", children: r }),
      s
    ] });
  }
);
ct.displayName = "CyberTag";
const it = S(
  ({ className: t, ...r }, o) => {
    const n = ["cyber-loader inline-flex items-center gap-1 font-mono text-[10px]", t].filter(Boolean).join(" ");
    return /* @__PURE__ */ d("span", { ref: o, className: n, ...r, children: [
      /* @__PURE__ */ e("span", { className: "cyber-loader-bracket text-neon-cyan/50", children: "[" }),
      /* @__PURE__ */ d("span", { className: "cyber-loader-dots", children: [
        /* @__PURE__ */ e("span", { className: "cyber-loader-dot", style: { animationDelay: "0ms" }, children: "▪" }),
        /* @__PURE__ */ e("span", { className: "cyber-loader-dot", style: { animationDelay: "150ms" }, children: "▪" }),
        /* @__PURE__ */ e("span", { className: "cyber-loader-dot", style: { animationDelay: "300ms" }, children: "▪" })
      ] }),
      /* @__PURE__ */ e("span", { className: "cyber-loader-bracket text-neon-cyan/50", children: "]" })
    ] });
  }
);
it.displayName = "CyberLoader";
function lt(t) {
  return t >= 1e3 ? `$${t.toLocaleString(void 0, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}` : t >= 1 ? `$${t.toFixed(2)}` : `$${t.toFixed(4)}`;
}
const dt = S(
  ({ price: t, size: r = "md", colorBySign: o = !1, className: n }, s) => {
    const a = ne(() => {
      if (t == null) return null;
      const i = typeof t == "string" ? Number.parseFloat(t) : t;
      return Number.isNaN(i) ? null : i;
    }, [t]), c = ne(() => a === null ? "—" : lt(a), [a]), m = ne(() => !o || a === null ? "inherit" : a > 0 ? "green" : a < 0 ? "red" : "inherit", [o, a]);
    return /* @__PURE__ */ e(
      He,
      {
        ref: s,
        value: c,
        size: r,
        color: m,
        className: n
      }
    );
  }
);
dt.displayName = "GlitchPrice";
const ut = {
  sm: "w-4 h-4 rounded-sm",
  md: "w-6 h-6 rounded",
  lg: "w-8 h-8 rounded",
  xl: "w-10 h-10 rounded-md"
}, mt = S(
  ({ src: t, size: r = "sm", className: o, alt: n = "" }, s) => {
    const [a, c] = H(!1);
    K(() => {
      c(!1);
    }, [t]);
    const m = ut[r];
    return a ? /* @__PURE__ */ d(
      "svg",
      {
        viewBox: "0 0 24 24",
        role: "img",
        "aria-label": n || "icon",
        className: `${m} text-neon-cyan/40 ${o ?? ""}`,
        children: [
          /* @__PURE__ */ e("rect", { x: "2", y: "2", width: "20", height: "20", rx: "2", fill: "currentColor", opacity: "0.2" }),
          /* @__PURE__ */ e("line", { x1: "12", y1: "5", x2: "12", y2: "19", stroke: "currentColor", strokeWidth: "1" }),
          /* @__PURE__ */ e("rect", { x: "9", y: "8", width: "6", height: "8", rx: "1", fill: "currentColor", opacity: "0.6" })
        ]
      }
    ) : /* @__PURE__ */ e(
      "img",
      {
        ref: s,
        src: t,
        alt: n,
        className: `${m} ${o ?? ""}`,
        onError: () => c(!0)
      }
    );
  }
);
mt.displayName = "CyberIcon";
const bt = {
  cyan: "border-neon-cyan/30 hover:border-neon-cyan/50",
  magenta: "border-neon-magenta/30 hover:border-neon-magenta/50",
  green: "border-neon-green/30 hover:border-neon-green/50",
  amber: "border-neon-amber/30 hover:border-neon-amber/50"
}, ft = {
  cyan: "focus-within:border-neon-cyan",
  magenta: "focus-within:border-neon-magenta",
  green: "focus-within:border-neon-green",
  amber: "focus-within:border-neon-amber"
}, pt = {
  cyan: "text-neon-cyan/60 group-focus-within:text-neon-cyan",
  magenta: "text-neon-magenta/60 group-focus-within:text-neon-magenta",
  green: "text-neon-green/60 group-focus-within:text-neon-green",
  amber: "text-neon-amber/60 group-focus-within:text-neon-amber"
}, ht = {
  cyan: "text-neon-cyan caret-neon-cyan placeholder-neon-cyan/30",
  magenta: "text-neon-magenta caret-neon-magenta placeholder-neon-magenta/30",
  green: "text-neon-green caret-neon-green placeholder-neon-green/30",
  amber: "text-neon-amber caret-neon-amber placeholder-neon-amber/30"
}, yt = S(
  ({
    label: t,
    variant: r = "cyan",
    showGlowCursor: o = !0,
    glitchOnType: n = !0,
    borderOnFocusOnly: s = !1,
    reserveSuffixSpace: a = !1,
    prefix: c,
    suffix: m,
    disabled: i = !1,
    className: k,
    onFocus: u,
    onBlur: N,
    onInput: f,
    onKeyDown: B,
    ...x
  }, l) => {
    const p = z(null), [j, L] = H(!1), [$, W] = H(!1), D = z(null), C = Ce(), I = x.id ?? `cyber-input-${C}`;
    ze(l, () => ({
      focus: () => {
        var w;
        return (w = p.current) == null ? void 0 : w.focus();
      },
      blur: () => {
        var w;
        return (w = p.current) == null ? void 0 : w.blur();
      },
      select: () => {
        var w;
        return (w = p.current) == null ? void 0 : w.select();
      }
    }));
    const h = q(() => {
      !n || $ || (W(!0), D.current && clearTimeout(D.current), D.current = setTimeout(() => {
        W(!1);
      }, 200));
    }, [n, $]), A = (w) => {
      L(!0), u == null || u(w);
    }, E = (w) => {
      L(!1), N == null || N(w);
    }, U = (w) => {
      h(), f == null || f(w);
    }, y = (w) => {
      n && h(), B == null || B(w);
    }, v = [
      "cyber-input-wrapper group",
      j && "is-focused",
      i && "is-disabled",
      `variant-${r}`,
      k
    ].filter(Boolean).join(" "), b = [
      "cyber-input-container",
      s ? "border-transparent" : bt[r],
      ft[r]
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d("div", { className: v, children: [
      t && /* @__PURE__ */ e(
        "label",
        {
          htmlFor: I,
          className: `cyber-input-label ${pt[r]}`,
          "data-text": t.toUpperCase(),
          children: t
        }
      ),
      /* @__PURE__ */ d("div", { className: b, children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: `corner-accent corner-tl ${s ? "hide-until-focus" : ""}`
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            className: `corner-accent corner-br ${s ? "hide-until-focus" : ""}`
          }
        ),
        c && /* @__PURE__ */ e("div", { className: "cyber-input-prefix", children: c }),
        /* @__PURE__ */ e(
          "input",
          {
            id: I,
            ref: p,
            disabled: i,
            className: `cyber-input-field ${ht[r]} ${$ ? "has-glitch" : ""}`,
            onFocus: A,
            onBlur: E,
            onInput: U,
            onKeyDown: y,
            ...x
          }
        ),
        $ && /* @__PURE__ */ e("div", { className: "glitch-overlay" }),
        (m || a) && /* @__PURE__ */ e("div", { className: `cyber-input-suffix ${a ? "reserve-space" : ""}`, children: m })
      ] }),
      j && /* @__PURE__ */ e("div", { className: "scan-line" })
    ] });
  }
);
yt.displayName = "CyberInput";
function Ne(t, r, o) {
  return t == null || Number.isNaN(t) ? "" : t.toLocaleString("en-US", {
    minimumFractionDigits: r,
    maximumFractionDigits: o,
    useGrouping: !1
  });
}
function Pe(t) {
  if (!t || t.trim() === "") return null;
  const r = t.replace(/[^0-9.-]/g, ""), o = Number.parseFloat(r);
  return Number.isNaN(o) ? null : o;
}
const gt = S(
  ({
    value: t = null,
    min: r,
    max: o,
    step: n = 1,
    minFractionDigits: s = 0,
    maxFractionDigits: a = 10,
    mode: c = "decimal",
    placeholder: m = "",
    disabled: i = !1,
    className: k,
    onChange: u,
    onFocus: N,
    onBlur: f,
    onKeyDown: B,
    ...x
  }, l) => {
    const p = z(null), [j, L] = H(!1), [$, W] = H("");
    ze(l, () => ({
      focus: () => {
        var y;
        return (y = p.current) == null ? void 0 : y.focus();
      },
      blur: () => {
        var y;
        return (y = p.current) == null ? void 0 : y.blur();
      },
      select: () => {
        var y;
        return (y = p.current) == null ? void 0 : y.select();
      }
    }));
    const D = q(
      (y) => {
        if (y === null) return null;
        let v = y;
        return r !== void 0 && v < r && (v = r), o !== void 0 && v > o && (v = o), v;
      },
      [r, o]
    );
    K(() => {
      j || W(Ne(t, s, a));
    }, [t, j, s, a]);
    const C = j ? $ : Ne(t, s, a), I = (y) => {
      const v = y.target.value;
      W(v);
      const b = Pe(v), w = D(b);
      u == null || u(w);
    }, h = (y) => {
      L(!0), W(t != null ? String(t) : ""), N == null || N(y);
    }, A = (y) => {
      L(!1);
      const v = Pe($), b = D(v);
      u == null || u(b), W(Ne(b, s, a)), f == null || f(y);
    }, E = (y) => {
      if (y.key === "ArrowUp") {
        y.preventDefault();
        const b = D((t ?? 0) + n);
        u == null || u(b), W(Ne(b, s, a));
      } else if (y.key === "ArrowDown") {
        y.preventDefault();
        const b = D((t ?? 0) - n);
        u == null || u(b), W(Ne(b, s, a));
      } else y.key === "Enter" && A(y);
      B == null || B(y);
    }, U = ["cyber-input-number-wrapper", i && "is-disabled", k].filter(Boolean).join(" ");
    return /* @__PURE__ */ e("div", { className: U, children: /* @__PURE__ */ d("div", { className: "cyber-input-number-container", children: [
      /* @__PURE__ */ e("div", { className: "corner-accent corner-tl" }),
      /* @__PURE__ */ e("div", { className: "corner-accent corner-br" }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: p,
          type: "text",
          inputMode: "decimal",
          value: C,
          placeholder: m,
          disabled: i,
          className: "cyber-input-number-field",
          onChange: I,
          onFocus: h,
          onBlur: A,
          onKeyDown: E,
          ...x
        }
      )
    ] }) });
  }
);
gt.displayName = "CyberInputNumber";
const xt = S(
  ({ checked: t = !1, onCheckedChange: r, id: o, label: n, children: s, disabled: a = !1, className: c }, m) => {
    const i = Ce(), k = o ?? `cyber-checkbox-${i}`, u = ["inline-flex items-center gap-2", c].filter(Boolean).join(" "), N = [
      "text-sm text-zinc-300 cursor-pointer select-none",
      a && "opacity-50 cursor-not-allowed"
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d("div", { className: u, children: [
      /* @__PURE__ */ e(
        Ie.Root,
        {
          ref: m,
          id: k,
          checked: t,
          onCheckedChange: (f) => r == null ? void 0 : r(f === !0),
          disabled: a,
          className: "cyber-checkbox flex items-center justify-center w-4 h-4 bg-cyber-dark border border-neon-cyan/30 transition-all cursor-pointer focus:outline-none data-[state=checked]:border-neon-cyan data-[state=checked]:bg-neon-cyan/20 hover:border-neon-cyan/60 disabled:opacity-50 disabled:cursor-not-allowed",
          children: /* @__PURE__ */ e(Ie.Indicator, { className: "flex items-center justify-center text-neon-cyan", children: /* @__PURE__ */ e(
            "svg",
            {
              className: "w-3 h-3",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24",
              "aria-hidden": "true",
              children: /* @__PURE__ */ e(
                "path",
                {
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  strokeWidth: 3,
                  d: "M5 13l4 4L19 7"
                }
              )
            }
          ) })
        }
      ),
      n && /* @__PURE__ */ e("label", { htmlFor: k, className: N, children: n }),
      !n && s && /* @__PURE__ */ e("label", { htmlFor: k, className: N, children: s })
    ] });
  }
);
xt.displayName = "CyberCheckbox";
const vt = S(
  ({ text: t, active: r, className: o, onClick: n, ...s }, a) => {
    const c = ["cyber-toggle", r && "cyber-toggle-active", o].filter(Boolean).join(" ");
    return /* @__PURE__ */ e(
      "button",
      {
        ref: a,
        type: "button",
        className: c,
        "data-text": t.toUpperCase(),
        onClick: n,
        ...s,
        children: t
      }
    );
  }
);
vt.displayName = "CyberToggle";
function Se(t, r) {
  return String(typeof t == "string" || typeof t == "number" ? t : r && typeof t == "object" && t !== null ? t[r] ?? "" : t);
}
function We(t, r) {
  return typeof t == "string" || typeof t == "number" ? String(t) : r && typeof t == "object" && t !== null ? String(t[r] ?? "") : JSON.stringify(t);
}
const Nt = S(
  ({
    value: t,
    onValueChange: r,
    options: o,
    optionLabel: n,
    optionValue: s,
    placeholder: a = "Select...",
    disabled: c = !1,
    triggerClass: m
  }, i) => {
    const [k, u] = H(t), N = t !== void 0 ? t : k, f = q(
      (l) => {
        u(l), r == null || r(l);
      },
      [r]
    ), B = ne(() => {
      if (!N) return null;
      const l = o.find(
        (p) => We(p, s) === String(N)
      );
      return l ? Se(l, n) : null;
    }, [N, o, n, s]), x = [
      "cyber-select-trigger group flex items-center justify-between gap-2 w-full px-3 py-2 bg-cyber-dark border border-neon-cyan/30 text-neon-cyan font-mono text-sm transition-all focus:outline-none data-[state=open]:border-neon-cyan hover:border-neon-cyan/60",
      m
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d(
      re.Root,
      {
        defaultValue: t,
        onValueChange: f,
        disabled: c,
        children: [
          /* @__PURE__ */ d(re.Trigger, { ref: i, className: x, children: [
            /* @__PURE__ */ e(re.Value, { placeholder: a, children: B ? /* @__PURE__ */ e("span", { className: "text-neon-cyan truncate text-left flex-1", children: B }) : void 0 }),
            /* @__PURE__ */ e(re.Icon, { className: "flex-shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180", children: /* @__PURE__ */ e(
              "svg",
              {
                className: "w-4 h-4 text-neon-cyan/60",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: /* @__PURE__ */ e(
                  "path",
                  {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    d: "M19 9l-7 7-7-7"
                  }
                )
              }
            ) })
          ] }),
          /* @__PURE__ */ e(re.Portal, { children: /* @__PURE__ */ d(
            re.Content,
            {
              className: "cyber-select-content z-[200] min-w-[var(--radix-select-trigger-width)] max-h-[300px] overflow-hidden bg-cyber-dark border border-neon-cyan/30",
              sideOffset: 4,
              position: "popper",
              children: [
                /* @__PURE__ */ e("div", { className: "absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neon-cyan/50" }),
                /* @__PURE__ */ e("div", { className: "absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neon-magenta/50" }),
                /* @__PURE__ */ e(re.Viewport, { className: "p-1", children: o.map((l) => {
                  const p = We(l, s), j = Se(l, n);
                  return /* @__PURE__ */ d(
                    re.Item,
                    {
                      value: p,
                      className: "cyber-select-item relative flex items-center px-3 py-2 text-sm font-mono cursor-pointer select-none transition-colors text-neon-cyan/70 data-[highlighted]:bg-neon-cyan/10 data-[highlighted]:text-neon-cyan data-[state=checked]:text-neon-green focus:outline-none",
                      children: [
                        /* @__PURE__ */ e(re.ItemIndicator, { className: "absolute left-1 w-4 h-4 flex items-center justify-center text-neon-green", children: /* @__PURE__ */ e(
                          "svg",
                          {
                            className: "w-3 h-3",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true",
                            children: /* @__PURE__ */ e(
                              "path",
                              {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: "3",
                                d: "M5 13l4 4L19 7"
                              }
                            )
                          }
                        ) }),
                        /* @__PURE__ */ e(re.ItemText, { className: "pl-5", children: j })
                      ]
                    },
                    p
                  );
                }) })
              ]
            }
          ) })
        ]
      }
    );
  }
);
Nt.displayName = "CyberSelect";
function Ee(t, r) {
  return String(typeof t == "string" || typeof t == "number" ? t : r && typeof t == "object" && t !== null ? t[r] ?? "" : t);
}
function Ye(t, r) {
  return typeof t == "string" || typeof t == "number" ? String(t) : r && typeof t == "object" && t !== null ? String(t[r] ?? "") : JSON.stringify(t);
}
function wt(t, r, o, n) {
  const s = r.find((a) => Ye(a, n) === t);
  return s ? Ee(s, o) : String(t);
}
const kt = S(
  ({
    value: t = [],
    onValueChange: r,
    options: o,
    optionLabel: n,
    optionValue: s,
    placeholder: a = "Select...",
    maxSelectedLabels: c = 3,
    disabled: m = !1,
    className: i
  }, k) => {
    const [u, N] = H(!1), f = ne(() => t ?? [], [t]), B = q(
      (l) => {
        const p = f.includes(l) ? f.filter((j) => j !== l) : [...f, l];
        r == null || r(p);
      },
      [f, r]
    ), x = ["cyber-multiselect", i].filter(Boolean).join(" ");
    return /* @__PURE__ */ e(me.Root, { open: u, onOpenChange: N, children: /* @__PURE__ */ d("div", { className: x, children: [
      /* @__PURE__ */ e("div", { className: "cyber-multiselect-anchor", children: /* @__PURE__ */ e(me.Trigger, { asChild: !0, disabled: m, children: /* @__PURE__ */ d(
        "button",
        {
          ref: k,
          type: "button",
          className: "cyber-multiselect-container w-full",
          "data-focus": u ? "true" : "false",
          children: [
            /* @__PURE__ */ e("div", { className: "cyber-multiselect-corner cyber-multiselect-corner-tl" }),
            /* @__PURE__ */ e("div", { className: "cyber-multiselect-corner cyber-multiselect-corner-br" }),
            /* @__PURE__ */ d("div", { className: "cyber-multiselect-selected", children: [
              f.length === 0 && /* @__PURE__ */ e("span", { className: "cyber-multiselect-placeholder", children: a }),
              f.length > 0 && f.length <= c && f.map((l) => /* @__PURE__ */ e("span", { className: "cyber-multiselect-chip", children: wt(l, o, n, s) }, l)),
              f.length > c && /* @__PURE__ */ d("span", { className: "cyber-multiselect-summary", children: [
                f.length,
                " selected"
              ] })
            ] }),
            /* @__PURE__ */ e("span", { className: "cyber-multiselect-trigger", children: /* @__PURE__ */ e(
              "svg",
              {
                className: "w-4 h-4",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: /* @__PURE__ */ e(
                  "path",
                  {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    d: "M19 9l-7 7-7-7"
                  }
                )
              }
            ) })
          ]
        }
      ) }) }),
      /* @__PURE__ */ e(me.Portal, { children: /* @__PURE__ */ d(
        me.Content,
        {
          className: "cyber-multiselect-content",
          sideOffset: 4,
          align: "start",
          style: { minWidth: "var(--radix-popover-trigger-width)" },
          children: [
            /* @__PURE__ */ e("div", { className: "absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neon-cyan/50 z-10" }),
            /* @__PURE__ */ e("div", { className: "absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neon-magenta/50 z-10" }),
            /* @__PURE__ */ e("div", { className: "cyber-multiselect-viewport", children: o.map((l) => {
              const p = Ye(l, s), j = Ee(l, n), L = f.includes(p);
              return /* @__PURE__ */ d(
                "button",
                {
                  type: "button",
                  className: "cyber-multiselect-item w-full text-left",
                  onClick: () => B(p),
                  children: [
                    /* @__PURE__ */ e(
                      "span",
                      {
                        className: "cyber-multiselect-indicator",
                        "data-checked": L ? "true" : "false",
                        children: /* @__PURE__ */ e(
                          "svg",
                          {
                            className: "w-3 h-3",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true",
                            children: /* @__PURE__ */ e(
                              "path",
                              {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: "3",
                                d: "M5 13l4 4L19 7"
                              }
                            )
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ e("span", { className: "cyber-multiselect-item-label", children: j })
                  ]
                },
                p
              );
            }) })
          ]
        }
      ) })
    ] }) });
  }
);
kt.displayName = "CyberMultiSelect";
const Mt = S(
  ({ value: t, defaultValue: r = 0, onValueChange: o, tabs: n, children: s, className: a }, c) => {
    const m = ["cyber-tabs", a].filter(Boolean).join(" ");
    return /* @__PURE__ */ d(
      Me.Root,
      {
        ref: c,
        value: t !== void 0 ? String(t) : void 0,
        defaultValue: String(r),
        onValueChange: (i) => o == null ? void 0 : o(Number(i)),
        className: m,
        children: [
          /* @__PURE__ */ d(Me.List, { className: "cyber-tabs-list", children: [
            n.map((i, k) => /* @__PURE__ */ e(
              Me.Trigger,
              {
                value: String(k),
                className: "cyber-tab-trigger",
                children: i.header
              },
              i.header
            )),
            /* @__PURE__ */ e("div", { className: "cyber-tabs-indicator" })
          ] }),
          /* @__PURE__ */ e("div", { className: "cyber-tabs-content-wrapper", children: s })
        ]
      }
    );
  }
);
Mt.displayName = "CyberTabs";
const Ct = S(({ index: t, children: r, className: o }, n) => {
  const s = ["cyber-tab-content", o].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(Me.Content, { ref: n, value: String(t), className: s, children: r });
});
Ct.displayName = "CyberTabPanel";
const $t = S(
  ({ multiple: t = !1, defaultValue: r, collapsible: o = !0, className: n, children: s }, a) => {
    const c = ["cyber-accordion", n].filter(Boolean).join(" ");
    return t ? /* @__PURE__ */ e(
      he.Root,
      {
        ref: a,
        type: "multiple",
        defaultValue: Array.isArray(r) ? r : r ? [r] : void 0,
        className: c,
        children: s
      }
    ) : /* @__PURE__ */ e(
      he.Root,
      {
        ref: a,
        type: "single",
        defaultValue: typeof r == "string" ? r : void 0,
        collapsible: o,
        className: c,
        children: s
      }
    );
  }
);
$t.displayName = "CyberAccordion";
const Lt = S(
  ({ value: t, header: r = "", headerContent: o, className: n, children: s }, a) => {
    const c = ["cyber-accordion-item", n].filter(Boolean).join(" ");
    return /* @__PURE__ */ d(he.Item, { ref: a, value: t, className: c, children: [
      /* @__PURE__ */ e(he.Header, { className: "cyber-accordion-header", children: /* @__PURE__ */ d(he.Trigger, { className: "cyber-accordion-trigger", children: [
        o ?? r,
        /* @__PURE__ */ e(
          "svg",
          {
            className: "cyber-accordion-chevron",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            "aria-hidden": "true",
            children: /* @__PURE__ */ e(
              "path",
              {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: "2",
                d: "M19 9l-7 7-7-7"
              }
            )
          }
        )
      ] }) }),
      /* @__PURE__ */ e(he.Content, { className: "cyber-accordion-content", children: /* @__PURE__ */ e("div", { className: "cyber-accordion-content-inner", children: s }) })
    ] });
  }
);
Lt.displayName = "CyberAccordionItem";
const Bt = S(
  ({ rows: t, totalRecords: r, first: o = 0, pageLinkSize: n = 5, onPage: s, className: a }, c) => {
    const m = ne(() => Math.ceil(r / t) || 1, [r, t]), i = ne(() => Math.floor(o / t), [o, t]), k = r > 0 ? o + 1 : 0, u = Math.min(o + t, r), N = ne(() => {
      const x = [], l = m, p = i;
      if (l <= n)
        for (let j = 0; j < l; j++)
          x.push(j);
      else {
        let j = Math.max(0, p - Math.floor(n / 2)), L = j + n - 1;
        L >= l && (L = l - 1, j = Math.max(0, L - n + 1));
        for (let $ = j; $ <= L; $++)
          x.push($);
      }
      return x;
    }, [m, i, n]), f = (x) => {
      x < 0 || x >= m || x !== i && (s == null || s({ page: x, first: x * t, rows: t }));
    }, B = ["cyber-paginator", a].filter(Boolean).join(" ");
    return /* @__PURE__ */ d("div", { ref: c, className: B, children: [
      /* @__PURE__ */ e("div", { className: "cyber-paginator-info", children: /* @__PURE__ */ d("span", { className: "text-neon-cyan/40 font-mono text-xs", children: [
        k,
        "-",
        u,
        " of ",
        r
      ] }) }),
      /* @__PURE__ */ d("div", { className: "cyber-paginator-controls", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "cyber-paginator-btn",
            disabled: i === 0,
            onClick: () => f(0),
            title: "First page",
            children: /* @__PURE__ */ e(
              "svg",
              {
                className: "w-3.5 h-3.5",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: /* @__PURE__ */ e(
                  "path",
                  {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    d: "M11 19l-7-7 7-7m8 14l-7-7 7-7"
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "cyber-paginator-btn",
            disabled: i === 0,
            onClick: () => f(i - 1),
            title: "Previous page",
            children: /* @__PURE__ */ e(
              "svg",
              {
                className: "w-3.5 h-3.5",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: /* @__PURE__ */ e(
                  "path",
                  {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    d: "M15 19l-7-7 7-7"
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ e("div", { className: "cyber-paginator-pages", children: N.map((x) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: `cyber-paginator-page${x === i ? " cyber-paginator-page--active" : ""}`,
            onClick: () => f(x),
            children: x + 1
          },
          x
        )) }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "cyber-paginator-btn",
            disabled: i === m - 1,
            onClick: () => f(i + 1),
            title: "Next page",
            children: /* @__PURE__ */ e(
              "svg",
              {
                className: "w-3.5 h-3.5",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M9 5l7 7-7 7" })
              }
            )
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "cyber-paginator-btn",
            disabled: i === m - 1,
            onClick: () => f(m - 1),
            title: "Last page",
            children: /* @__PURE__ */ e(
              "svg",
              {
                className: "w-3.5 h-3.5",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: /* @__PURE__ */ e(
                  "path",
                  {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    d: "M13 5l7 7-7 7M5 5l7 7-7 7"
                  }
                )
              }
            )
          }
        )
      ] })
    ] });
  }
);
Bt.displayName = "CyberPaginator";
const jt = {
  default: "border-neon-cyan/20 hover:border-neon-cyan/40",
  cyan: "border-neon-cyan/20 hover:border-neon-cyan/40",
  magenta: "border-neon-magenta/20 hover:border-neon-magenta/40",
  green: "border-neon-green/20 hover:border-neon-green/40",
  red: "border-neon-red/20 hover:border-neon-red/40",
  amber: "border-neon-amber/20 hover:border-neon-amber/40"
}, It = {
  default: "border-neon-cyan/50",
  cyan: "border-neon-cyan/50",
  magenta: "border-neon-magenta/50",
  green: "border-neon-green/50",
  red: "border-neon-red/50",
  amber: "border-neon-amber/50"
}, Tt = {
  default: "text-neon-cyan",
  cyan: "text-neon-cyan",
  magenta: "text-neon-magenta",
  green: "text-neon-green",
  red: "text-neon-red",
  amber: "text-neon-amber"
}, De = {
  default: "border-neon-cyan/20",
  cyan: "border-neon-cyan/20",
  magenta: "border-neon-magenta/20",
  green: "border-neon-green/20",
  red: "border-neon-red/20",
  amber: "border-neon-amber/20"
}, Pt = {
  default: "text-neon-cyan/50",
  cyan: "text-neon-cyan/50",
  magenta: "text-neon-magenta/50",
  green: "text-neon-green/50",
  red: "text-neon-red/50",
  amber: "text-neon-amber/50"
}, Le = S(
  ({ children: t, className: r, ...o }, n) => /* @__PURE__ */ e("div", { ref: n, className: r, ...o, children: t })
);
Le.displayName = "CyberCard.Header";
const Be = S(
  ({ children: t, className: r, ...o }, n) => /* @__PURE__ */ e("div", { ref: n, className: r, ...o, children: t })
);
Be.displayName = "CyberCard.Content";
const je = S(
  ({ children: t, className: r, ...o }, n) => /* @__PURE__ */ e("div", { ref: n, className: r, ...o, children: t })
);
je.displayName = "CyberCard.Footer";
function St(t) {
  let r = null, o = null, n = null;
  const s = [], a = Array.isArray(t) ? t : [t];
  for (const c of a)
    c && typeof c == "object" && "type" in c ? c.type === Le ? r = c.props.children : c.type === Be ? o = c.props.children : c.type === je ? n = c.props.children : s.push(c) : s.push(c);
  return { headerChild: r, contentChild: o, footerChild: n, otherChildren: s };
}
const Xe = S(
  ({ title: t, terminalPath: r, variant: o = "default", noPadding: n = !1, children: s, className: a, ...c }, m) => {
    const { headerChild: i, contentChild: k, footerChild: u, otherChildren: N } = St(s), f = r || i !== null, B = u !== null, x = k ?? (N.length > 0 ? N : null), l = [
      "cyber-card relative bg-cyber-dark border hover:border-opacity-40 transition-colors",
      jt[o],
      a
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d("div", { ref: m, className: l, ...c, children: [
      /* @__PURE__ */ e(
        "div",
        {
          className: `absolute top-0 right-0 w-2 h-2 border-t border-r ${It[o]}`
        }
      ),
      f && /* @__PURE__ */ e("div", { className: `border-b px-4 py-2 ${De[o]}`, children: i ?? (r && /* @__PURE__ */ e(
        "span",
        {
          className: `text-[10px] font-mono tracking-wider uppercase ${Pt[o]}`,
          children: r
        }
      )) }),
      t && /* @__PURE__ */ e("div", { className: "px-4 pt-4 pb-2", children: /* @__PURE__ */ e(
        "h3",
        {
          className: `text-lg font-display tracking-wider uppercase ${Tt[o]}`,
          children: t
        }
      ) }),
      /* @__PURE__ */ e("div", { className: n ? "" : "p-4", children: x }),
      B && /* @__PURE__ */ e("div", { className: `border-t px-4 py-3 ${De[o]}`, children: u })
    ] });
  }
);
Xe.displayName = "CyberCard";
const pr = Object.assign(Xe, {
  Header: Le,
  Content: Be,
  Footer: je
}), Wt = {
  error: "bg-neon-red/10 border-neon-red/50 text-neon-red",
  warn: "bg-neon-amber/10 border-neon-amber/50 text-neon-amber",
  info: "bg-neon-cyan/10 border-neon-cyan/50 text-neon-cyan",
  success: "bg-neon-green/10 border-neon-green/50 text-neon-green"
}, Dt = {
  error: "[ERROR]",
  warn: "[WARN]",
  info: "[INFO]",
  success: "[OK]"
}, Ae = {
  error: "border-neon-red/70",
  warn: "border-neon-amber/70",
  info: "border-neon-cyan/70",
  success: "border-neon-green/70"
}, Fe = {
  error: "text-neon-red",
  warn: "text-neon-amber",
  info: "text-neon-cyan",
  success: "text-neon-green"
}, At = {
  error: "text-neon-red/60 hover:text-neon-red",
  warn: "text-neon-amber/60 hover:text-neon-amber",
  info: "text-neon-cyan/60 hover:text-neon-cyan",
  success: "text-neon-green/60 hover:text-neon-green"
}, Ft = () => /* @__PURE__ */ e("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  }
) }), Rt = () => /* @__PURE__ */ e("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
  }
) }), _t = () => /* @__PURE__ */ e("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
  }
) }), Gt = () => /* @__PURE__ */ e("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  }
) }), Ot = {
  error: Ft,
  warn: Rt,
  success: _t,
  info: Gt
}, zt = S(
  ({
    severity: t = "info",
    closable: r = !1,
    icon: o = !0,
    children: n,
    className: s,
    onClose: a,
    ...c
  }, m) => {
    const [i, k] = H(!0), u = q(() => {
      k(!1), a == null || a();
    }, [a]);
    if (!i) return null;
    const N = Ot[t], f = [
      "cyber-message relative font-mono text-sm border",
      Wt[t],
      r ? "pr-10" : "",
      s
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d("div", { ref: m, className: f, ...c, children: [
      /* @__PURE__ */ e(
        "div",
        {
          className: `absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 ${Ae[t]}`
        }
      ),
      /* @__PURE__ */ e(
        "div",
        {
          className: `absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 ${Ae[t]}`
        }
      ),
      /* @__PURE__ */ d("div", { className: "flex items-start gap-3 p-3", children: [
        o && /* @__PURE__ */ e("span", { className: `shrink-0 mt-0.5 ${Fe[t]}`, children: /* @__PURE__ */ e(N, {}) }),
        /* @__PURE__ */ d("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ e("span", { className: `font-bold tracking-wider mr-2 ${Fe[t]}`, children: Dt[t] }),
          /* @__PURE__ */ e("span", { className: "text-inherit", children: n })
        ] })
      ] }),
      r && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: u,
          className: `absolute top-2 right-2 p-1 transition-colors ${At[t]}`,
          children: /* @__PURE__ */ e(
            "svg",
            {
              className: "w-4 h-4",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24",
              "aria-hidden": "true",
              children: /* @__PURE__ */ e(
                "path",
                {
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  strokeWidth: 2,
                  d: "M6 18L18 6M6 6l12 12"
                }
              )
            }
          )
        }
      ),
      t === "error" && /* @__PURE__ */ e("div", { className: "absolute inset-0 pointer-events-none overflow-hidden opacity-20", children: /* @__PURE__ */ e("div", { className: "absolute inset-0 bg-scanlines" }) })
    ] });
  }
);
zt.displayName = "CyberMessage";
const Ht = {
  cyan: "bg-neon-cyan",
  magenta: "bg-neon-magenta",
  green: "bg-neon-green",
  amber: "bg-neon-amber",
  red: "bg-neon-red",
  gradient: "cyber-progress-segment--gradient"
}, Et = {
  cyan: "shadow-[0_0_6px_rgba(0,255,255,0.6)]",
  magenta: "shadow-[0_0_6px_rgba(255,0,255,0.6)]",
  green: "shadow-[0_0_6px_rgba(0,255,0,0.6)]",
  amber: "shadow-[0_0_6px_rgba(255,191,0,0.6)]",
  red: "shadow-[0_0_6px_rgba(255,0,64,0.6)]",
  gradient: "shadow-[0_0_6px_rgba(0,255,255,0.4)]"
}, Yt = {
  cyan: "text-neon-cyan",
  magenta: "text-neon-magenta",
  green: "text-neon-green",
  amber: "text-neon-amber",
  red: "text-neon-red",
  gradient: "text-neon-cyan"
}, Xt = {
  cyan: "cyber-progress-indeterminate-scanner--gradient",
  magenta: "bg-gradient-to-r from-transparent via-neon-magenta to-transparent",
  green: "bg-gradient-to-r from-transparent via-neon-green to-transparent",
  amber: "bg-gradient-to-r from-transparent via-neon-amber to-transparent",
  red: "bg-gradient-to-r from-transparent via-neon-red to-transparent",
  gradient: "cyber-progress-indeterminate-scanner--gradient"
}, qt = 6, Re = 2, Ut = S(
  ({
    value: t = 0,
    max: r = 100,
    segments: o = 20,
    variant: n = "cyan",
    size: s = "md",
    showLabel: a = !1,
    label: c = "PROGRESS",
    glow: m = !0,
    format: i = "percent",
    vertical: k = !1,
    mode: u = "determinate",
    className: N,
    ...f
  }, B) => {
    const x = z(null), [l, p] = H(0), [j, L] = H(0), $ = z(null);
    K(() => {
      if (!k) return;
      const v = x.current;
      if (!v) return;
      p(v.offsetWidth);
      const b = new ResizeObserver((w) => {
        for (const O of w)
          p(O.contentRect.width);
      });
      return b.observe(v), () => b.disconnect();
    }, [k]);
    const W = k && l > 0 ? Math.max(
      1,
      Math.round(
        (l + Re) / (qt + Re)
      )
    ) : o, D = Math.min(t / r, 1), C = Math.round(D * W), I = k ? 15 : 40, h = q(() => {
      L((v) => v < C ? ($.current = setTimeout(() => h(), I), v + 1) : v > C ? ($.current = setTimeout(() => h(), I / 2), v - 1) : v);
    }, [C, I]);
    K(() => ($.current && (clearTimeout($.current), $.current = null), h(), () => {
      $.current && clearTimeout($.current);
    }), [h]);
    const A = Math.round(t / r * 100);
    let E;
    switch (i) {
      case "value":
        E = `${t} / ${r}`;
        break;
      case "fraction":
        E = `${t}/${r}`;
        break;
      default:
        E = `${A}%`;
    }
    const U = n === "cyan" && u === "indeterminate" ? "cyber-progress-indeterminate--gradient" : `cyber-progress-indeterminate--${n}`, y = [
      "cyber-progress-bar",
      `cyber-progress-bar--${s}`,
      k ? "cyber-progress-bar--vertical" : "",
      N
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d("div", { ref: B, className: y, ...f, children: [
      a && /* @__PURE__ */ d("div", { className: "cyber-progress-label", children: [
        /* @__PURE__ */ e("span", { className: "font-mono text-[10px] text-zinc-500 uppercase tracking-wider", children: c }),
        /* @__PURE__ */ e("span", { className: `font-mono text-xs ${Yt[n]}`, children: E })
      ] }),
      u === "indeterminate" ? /* @__PURE__ */ e(
        "div",
        {
          ref: x,
          className: `cyber-progress-indeterminate ${U}`,
          children: /* @__PURE__ */ e("div", { className: "cyber-progress-indeterminate-track", children: /* @__PURE__ */ e("div", { className: `cyber-progress-indeterminate-scanner ${Xt[n]}` }) })
        }
      ) : /* @__PURE__ */ e("div", { ref: x, className: "cyber-progress-track", children: Array.from({ length: W }, (v, b) => {
        const w = b + 1, O = w <= j, T = [
          "cyber-progress-segment",
          O ? Ht[n] : "bg-zinc-800/60",
          O && m ? Et[n] : ""
        ].filter(Boolean).join(" ");
        return /* @__PURE__ */ e("div", { className: T }, w);
      }) })
    ] });
  }
);
Ut.displayName = "CyberProgressBar";
const ue = {
  cyan: "#00ffff",
  magenta: "#ff00ff",
  green: "#00ff00",
  amber: "#ffbf00",
  red: "#ff0040"
}, Jt = {
  sm: { size: 80, stroke: 6, valueFont: 14, labelFont: 8 },
  md: { size: 120, stroke: 8, valueFont: 20, labelFont: 10 },
  lg: { size: 160, stroke: 10, valueFont: 28, labelFont: 12 },
  xl: { size: 200, stroke: 12, valueFont: 36, labelFont: 14 }
};
function $e(t) {
  const r = Math.max(0, Math.min(1, t));
  let o, n, s;
  if (r < 0.5) {
    const a = r * 2;
    o = 255, n = Math.round(191 * a), s = Math.round(64 * (1 - a));
  } else {
    const a = (r - 0.5) * 2;
    o = Math.round(255 * (1 - a)), n = Math.round(191 + 64 * a), s = 0;
  }
  return `rgb(${o}, ${n}, ${s})`;
}
function we(t, r, o, n) {
  const s = (n - 90) * Math.PI / 180;
  return {
    x: t + o * Math.cos(s),
    y: r + o * Math.sin(s)
  };
}
function _e(t, r, o, n, s) {
  const a = we(t, r, o, n), c = we(t, r, o, s), m = s - n <= 180 ? "0" : "1";
  return ["M", a.x, a.y, "A", o, o, 0, m, 1, c.x, c.y].join(" ");
}
const Zt = S(
  ({
    value: t,
    min: r = 0,
    max: o = 100,
    type: n = "circular",
    variant: s = "cyan",
    size: a = "md",
    showValue: c = !0,
    suffix: m = "",
    prefix: i = "",
    showSign: k = !1,
    label: u = "",
    glow: N = !0,
    showTicks: f = !1,
    tickCount: B = 10,
    showNeedle: x = !1,
    zones: l,
    animated: p = !0,
    className: j,
    ...L
  }, $) => {
    const D = Ce().replace(/:/g, ""), C = Jt[a], I = C.size / 2, h = C.size / 2, A = (C.size - C.stroke) / 2 - 4, E = 2 * Math.PI * A, U = Math.PI * A, [y, v] = H(t), b = z(null), w = z(y);
    w.current = y, K(() => {
      if (!p) {
        v(t);
        return;
      }
      b.current && cancelAnimationFrame(b.current);
      const M = performance.now(), J = 500, oe = w.current, se = (le) => {
        const de = le - M, ae = Math.min(de / J, 1), qe = 1 - (1 - ae) ** 3;
        v(oe + (t - oe) * qe), ae < 1 && (b.current = requestAnimationFrame(se));
      };
      return b.current = requestAnimationFrame(se), () => {
        b.current && cancelAnimationFrame(b.current);
      };
    }, [t, p]);
    const O = Math.max(0, Math.min(1, (y - r) / (o - r))), T = E * (1 - O), ye = U * (1 - O), be = n === "semi" ? C.size / 2 + C.stroke + 20 : C.size, pe = n === "semi" ? `0 0 ${C.size} ${be}` : `0 0 ${C.size} ${C.size}`, ce = (M) => {
      const J = Math.max(0, Math.min(1, (M - r) / (o - r)));
      return n === "semi" ? -180 + J * 180 : -90 + J * 360;
    }, Q = n === "semi" ? _e(I, h, A, -180, 0) : "", P = () => s === "gradient" ? `url(#gauge-gradient-${D})` : s === "spectrum" ? $e(O) : ue[s] || ue.cyan, F = () => {
      if (l != null && l.length) {
        for (const M of l)
          if (y >= M.start && y <= M.end)
            return ue[M.variant] || M.variant;
      }
      return P();
    }, Z = () => {
      if (l != null && l.length) {
        for (const M of l)
          if (y >= M.start && y <= M.end)
            return ue[M.variant] || M.variant;
      }
      return s === "gradient" ? "#00ffff" : s === "spectrum" ? $e(O) : ue[s] || ue.cyan;
    }, ee = () => {
      if (l != null && l.length) {
        for (const M of l)
          if (y >= M.start && y <= M.end)
            return ue[M.variant] || M.variant;
      }
      return s === "spectrum" ? $e(O) : P();
    }, te = ce(y), ge = we(I, h, A - 10, te), g = l ? l.map((M, J) => {
      const oe = Math.max(M.start, r), se = Math.min(M.end, o), le = ce(oe), de = ce(se);
      return {
        key: `zone-${J}`,
        path: _e(I, h, A, le, de),
        color: ue[M.variant] || M.variant
      };
    }) : [], R = f ? Array.from({ length: B + 1 }, (M, J) => {
      const oe = A + 2, se = A - 6, le = n === "semi" ? -180 : -90, de = n === "semi" ? 180 : 360, ae = le + J / B * de;
      return {
        key: `tick-${ae.toFixed(1)}`,
        outer: we(I, h, oe, ae),
        inner: we(I, h, se, ae)
      };
    }) : [], _ = n === "semi" ? h - 5 : u ? h - 8 : h, Y = n === "semi" ? h + C.labelFont + 2 : h + C.valueFont / 2 + 4, G = Math.round(y * 10) / 10;
    let X = "";
    k && G > 0 && (X += "+"), X += i, X += G % 1 === 0 ? G.toString() : G.toFixed(1), X += m;
    const V = N ? `url(#gauge-glow-${D})` : void 0, ie = [
      "cyber-gauge",
      `cyber-gauge--${a}`,
      `cyber-gauge--${n}`,
      j
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ e("div", { ref: $, className: ie, ...L, children: /* @__PURE__ */ d(
      "svg",
      {
        width: C.size,
        height: be,
        viewBox: pe,
        className: "overflow-visible",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ d("defs", { children: [
            /* @__PURE__ */ d("filter", { id: `gauge-glow-${D}`, x: "-50%", y: "-50%", width: "200%", height: "200%", children: [
              /* @__PURE__ */ e("feGaussianBlur", { stdDeviation: "3", result: "blur1" }),
              /* @__PURE__ */ e("feGaussianBlur", { stdDeviation: "6", result: "blur2" }),
              /* @__PURE__ */ d("feMerge", { children: [
                /* @__PURE__ */ e("feMergeNode", { in: "blur2" }),
                /* @__PURE__ */ e("feMergeNode", { in: "blur1" }),
                /* @__PURE__ */ e("feMergeNode", { in: "SourceGraphic" })
              ] })
            ] }),
            /* @__PURE__ */ d("linearGradient", { id: `gauge-gradient-${D}`, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
              /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#00ffff" }),
              /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#ff00ff" })
            ] })
          ] }),
          n === "circular" ? /* @__PURE__ */ e(
            "circle",
            {
              cx: I,
              cy: h,
              r: A,
              fill: "none",
              stroke: "rgba(255, 255, 255, 0.1)",
              strokeWidth: C.stroke,
              transform: `rotate(-90 ${I} ${h})`
            }
          ) : /* @__PURE__ */ e(
            "path",
            {
              d: Q,
              fill: "none",
              stroke: "rgba(255, 255, 255, 0.1)",
              strokeWidth: C.stroke,
              strokeLinecap: "round"
            }
          ),
          g.map((M) => /* @__PURE__ */ e(
            "path",
            {
              d: M.path,
              fill: "none",
              stroke: M.color,
              strokeWidth: C.stroke,
              strokeLinecap: "round",
              opacity: 0.3
            },
            M.key
          )),
          R.map((M) => /* @__PURE__ */ e(
            "line",
            {
              x1: M.outer.x,
              y1: M.outer.y,
              x2: M.inner.x,
              y2: M.inner.y,
              stroke: "rgba(255, 255, 255, 0.3)",
              strokeWidth: 1
            },
            M.key
          )),
          !x && (n === "circular" ? /* @__PURE__ */ e(
            "circle",
            {
              cx: I,
              cy: h,
              r: A,
              fill: "none",
              stroke: F(),
              strokeWidth: C.stroke,
              strokeLinecap: "round",
              strokeDasharray: E,
              strokeDashoffset: T,
              transform: `rotate(-90 ${I} ${h})`,
              filter: V,
              className: "value-arc"
            }
          ) : /* @__PURE__ */ e(
            "path",
            {
              d: Q,
              fill: "none",
              stroke: F(),
              strokeWidth: C.stroke,
              strokeLinecap: "round",
              strokeDasharray: U,
              strokeDashoffset: ye,
              filter: V,
              className: "value-arc"
            }
          )),
          x && /* @__PURE__ */ d("g", { className: "needle-group", children: [
            /* @__PURE__ */ e(
              "line",
              {
                x1: I,
                y1: h,
                x2: ge.x,
                y2: ge.y,
                stroke: ee(),
                strokeWidth: 3,
                strokeLinecap: "round",
                filter: V,
                className: "needle"
              }
            ),
            /* @__PURE__ */ e("circle", { cx: I, cy: h, r: 6, fill: ee(), filter: V })
          ] }),
          c && /* @__PURE__ */ d("g", { className: "value-display", children: [
            /* @__PURE__ */ e(
              "text",
              {
                x: I,
                y: _,
                textAnchor: "middle",
                dominantBaseline: "central",
                fill: Z(),
                fontSize: C.valueFont,
                className: "gauge-value-text",
                children: X
              }
            ),
            u && /* @__PURE__ */ e(
              "text",
              {
                x: I,
                y: Y,
                textAnchor: "middle",
                fill: "#71717a",
                fontSize: C.labelFont,
                className: "gauge-label-text",
                children: u
              }
            )
          ] })
        ]
      }
    ) });
  }
);
Zt.displayName = "CyberGauge";
const Qt = S(
  ({
    children: t,
    content: r,
    variant: o = "magenta",
    side: n = "top",
    align: s = "center",
    sideOffset: a = 8,
    delayDuration: c = 200,
    className: m,
    open: i,
    onOpenChange: k
  }, u) => {
    const N = ["cyber-tooltip", `cyber-tooltip-${o}`, m].filter(Boolean).join(" ");
    return /* @__PURE__ */ e(xe.Provider, { delayDuration: c, children: /* @__PURE__ */ d(xe.Root, { open: i, onOpenChange: k, children: [
      /* @__PURE__ */ e(xe.Trigger, { asChild: !0, children: t }),
      /* @__PURE__ */ e(xe.Portal, { children: /* @__PURE__ */ d(
        xe.Content,
        {
          ref: u,
          className: N,
          side: n,
          align: s,
          sideOffset: a,
          children: [
            /* @__PURE__ */ e("div", { className: "cyber-tooltip-corner cyber-tooltip-corner-tl" }),
            /* @__PURE__ */ e("div", { className: "cyber-tooltip-corner cyber-tooltip-corner-br" }),
            /* @__PURE__ */ e("div", { className: "cyber-tooltip-content", children: r })
          ]
        }
      ) })
    ] }) });
  }
);
Qt.displayName = "CyberTooltip";
const Kt = S(
  ({
    children: t,
    content: r,
    variant: o = "cyan",
    side: n = "bottom",
    align: s = "end",
    sideOffset: a = 4,
    minWidth: c = 200,
    maxHeight: m = "16rem",
    className: i,
    open: k,
    onOpenChange: u,
    modal: N = !1
  }, f) => {
    const B = ["cyber-popover-panel", `cyber-popover-${o}`, i].filter(Boolean).join(" ");
    return /* @__PURE__ */ d(me.Root, { open: k, onOpenChange: u, modal: N, children: [
      /* @__PURE__ */ e(me.Trigger, { asChild: !0, children: t }),
      /* @__PURE__ */ e(me.Portal, { children: /* @__PURE__ */ d(
        me.Content,
        {
          ref: f,
          className: B,
          side: n,
          align: s,
          sideOffset: a,
          style: { minWidth: `${c}px` },
          children: [
            /* @__PURE__ */ e("div", { className: "cyber-popover-corner cyber-popover-corner-tl" }),
            /* @__PURE__ */ e("div", { className: "cyber-popover-corner cyber-popover-corner-br" }),
            /* @__PURE__ */ e("div", { className: "cyber-popover-content", style: { maxHeight: m }, children: r })
          ]
        }
      ) })
    ] });
  }
);
Kt.displayName = "CyberPopover";
const Vt = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl"
}, er = {
  sm: "max-w-lg",
  md: "max-w-2xl",
  lg: "max-w-3xl",
  xl: "max-w-4xl",
  "2xl": "max-w-5xl",
  "3xl": "max-w-6xl",
  "4xl": "max-w-7xl"
}, tr = {
  cyan: "text-neon-cyan",
  magenta: "text-neon-magenta",
  red: "text-neon-red",
  green: "text-neon-green",
  amber: "text-neon-amber"
}, rr = {
  cyan: "border-neon-cyan",
  magenta: "border-neon-magenta",
  red: "border-neon-red",
  green: "border-neon-green",
  amber: "border-neon-amber"
}, nr = {
  cyan: "border-neon-magenta",
  magenta: "border-neon-cyan",
  red: "border-neon-red",
  green: "border-neon-green",
  amber: "border-neon-cyan"
}, or = {
  cyan: "border-neon-cyan/30",
  magenta: "border-neon-magenta/30",
  red: "border-neon-red/30",
  green: "border-neon-green/30",
  amber: "border-neon-amber/30"
}, sr = S(
  ({
    open: t,
    onOpenChange: r,
    trigger: o,
    title: n,
    terminalPath: s = "SCRANNR://MODAL",
    maxWidth: a = "md",
    size: c = "normal",
    variant: m = "cyan",
    dismissable: i = !0,
    showClose: k = !0,
    resizable: u = !0,
    initialWidth: N = 400,
    initialHeight: f = 300,
    minWidth: B = 200,
    minHeight: x = 150,
    className: l,
    children: p,
    footer: j
  }, L) => {
    const $ = z(null), [W, D] = H(N), [C, I] = H(f), [h, A] = H(!1), E = z(!1), U = z(!1), y = z(null), v = z({ x: 0, y: 0, w: 0, h: 0 });
    K(() => {
      t && (A(!1), D(N), I(f));
    }, [t, N, f]);
    const b = q(
      (P) => {
        if (P.preventDefault(), !U.current || !y.current) return;
        const F = (P.clientX - v.current.x) * 2, Z = (P.clientY - v.current.y) * 2;
        let ee = v.current.w, te = v.current.h;
        switch (y.current) {
          case "se":
            ee = v.current.w + F, te = v.current.h + Z;
            break;
          case "sw":
            ee = v.current.w - F, te = v.current.h + Z;
            break;
          case "ne":
            ee = v.current.w + F, te = v.current.h - Z;
            break;
          case "nw":
            ee = v.current.w - F, te = v.current.h - Z;
            break;
        }
        D(Math.max(B, ee)), I(Math.max(x, te));
      },
      [B, x]
    ), w = q(() => {
      U.current = !1, y.current = null, document.removeEventListener("mousemove", b), document.removeEventListener("mouseup", w), document.body.style.cursor = "", document.body.style.userSelect = "", E.current = !0, setTimeout(() => {
        E.current = !1;
      }, 100);
    }, [b]), O = q(
      (P, F) => {
        if (P.preventDefault(), P.stopPropagation(), !!u) {
          if (!h && $.current) {
            const Z = $.current.getBoundingClientRect();
            D(Z.width), I(Z.height), A(!0), v.current = {
              x: P.clientX,
              y: P.clientY,
              w: Z.width,
              h: Z.height
            };
          } else
            v.current = {
              x: P.clientX,
              y: P.clientY,
              w: W,
              h: C
            };
          U.current = !0, y.current = F, document.addEventListener("mousemove", b), document.addEventListener("mouseup", w), document.body.style.cursor = F === "nw" || F === "se" ? "nwse-resize" : "nesw-resize", document.body.style.userSelect = "none";
        }
      },
      [u, h, W, C, b, w]
    ), T = q(
      (P) => {
        !P && E.current || !P && !i || r == null || r(P);
      },
      [i, r]
    ), ye = c === "wide" ? er[a] : Vt[a], be = rr[m], pe = nr[m], ce = or[m], Q = tr[m];
    return /* @__PURE__ */ d(fe.Root, { open: t, onOpenChange: T, children: [
      o && /* @__PURE__ */ e(fe.Trigger, { asChild: !0, children: o }),
      /* @__PURE__ */ d(fe.Portal, { children: [
        /* @__PURE__ */ d(fe.Overlay, { className: "cyber-modal-overlay", "data-modal": !0, children: [
          /* @__PURE__ */ e("div", { className: "absolute inset-0 bg-grid-pattern bg-grid opacity-20" }),
          /* @__PURE__ */ e("div", { className: "absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-magenta/5" }),
          /* @__PURE__ */ e("div", { className: "absolute inset-0 bg-scanlines opacity-30 pointer-events-none" }),
          /* @__PURE__ */ e("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: /* @__PURE__ */ e("div", { className: "absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent animate-scan" }) })
        ] }),
        /* @__PURE__ */ e(
          fe.Content,
          {
            ref: L,
            className: `cyber-modal-content-wrapper ${l ?? ""}`,
            onPointerDownOutside: (P) => {
              (!i || E.current) && P.preventDefault();
            },
            onEscapeKeyDown: (P) => {
              i || P.preventDefault();
            },
            children: /* @__PURE__ */ d(
              "div",
              {
                ref: $,
                className: `relative ${h ? "" : `${ye} w-full`}`,
                style: h ? { width: `${W}px`, height: `${C}px` } : void 0,
                children: [
                  /* @__PURE__ */ e(
                    "div",
                    {
                      className: `absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 ${be} ${u ? "cursor-nwse-resize" : ""}`,
                      onMouseDown: (P) => u && O(P, "nw")
                    }
                  ),
                  /* @__PURE__ */ e(
                    "div",
                    {
                      className: `absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 ${pe} ${u ? "cursor-nesw-resize" : ""}`,
                      onMouseDown: (P) => u && O(P, "ne")
                    }
                  ),
                  /* @__PURE__ */ e(
                    "div",
                    {
                      className: `absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 ${pe} ${u ? "cursor-nesw-resize" : ""}`,
                      onMouseDown: (P) => u && O(P, "sw")
                    }
                  ),
                  /* @__PURE__ */ e(
                    "div",
                    {
                      className: `absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 ${be} ${u ? "cursor-nwse-resize" : ""}`,
                      onMouseDown: (P) => u && O(P, "se")
                    }
                  ),
                  /* @__PURE__ */ d("div", { className: `cyber-panel relative ${ce} ${h ? "h-full" : ""}`, children: [
                    /* @__PURE__ */ d("div", { className: "absolute top-0 left-0 right-0 h-8 bg-cyber-dark border-b border-neon-cyan/20 flex items-center px-3", children: [
                      /* @__PURE__ */ e(fe.Title, { className: "text-[10px] text-neon-cyan/50 font-mono tracking-wider uppercase m-0", children: s }),
                      k && /* @__PURE__ */ e(fe.Close, { className: "ml-auto p-1 text-neon-cyan/40 hover:text-neon-cyan transition-colors cursor-pointer", children: /* @__PURE__ */ e(
                        "svg",
                        {
                          className: "w-4 h-4",
                          fill: "none",
                          stroke: "currentColor",
                          viewBox: "0 0 24 24",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ e(
                            "path",
                            {
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              strokeWidth: "2",
                              d: "M6 18L18 6M6 6l12 12"
                            }
                          )
                        }
                      ) })
                    ] }),
                    /* @__PURE__ */ d(
                      "div",
                      {
                        className: `pt-10 p-6 text-base flex flex-col ${h ? "h-[calc(100%-2.5rem)] overflow-auto" : ""}`,
                        children: [
                          n && /* @__PURE__ */ e(
                            "h3",
                            {
                              className: `text-lg font-display tracking-wider uppercase mb-4 ${Q}`,
                              children: n
                            }
                          ),
                          /* @__PURE__ */ e("div", { className: "flex-1", children: p }),
                          j && /* @__PURE__ */ e("div", { className: "mt-4 pt-4 border-t border-neon-cyan/20", children: j })
                        ]
                      }
                    )
                  ] })
                ]
              }
            )
          }
        )
      ] })
    ] });
  }
);
sr.displayName = "CyberModal";
const ar = S(
  ({
    data: t,
    width: r = "auto",
    height: o = 50,
    strokeWidth: n = 1.5,
    lineColorStart: s = "#00ffff",
    lineColorEnd: a = "#ff00ff",
    showAreaFill: c = !0,
    showScanlines: m = !0,
    showSpark: i = !0,
    showEndPulse: k = !0,
    showDataPoints: u = !1,
    showEndpointDots: N = !1,
    sparkInterval: f = 30,
    sparkDuration: B = 2,
    className: x,
    ...l
  }, p) => {
    const L = Ce().replace(/:/g, ""), $ = z(null), [W, D] = H(r === "auto" ? 800 : r), C = z(null), I = z(0), h = z(0), [, A] = H(0), [E, U] = H(!1), [y, v] = H([]), b = 4, w = t || [];
    K(() => {
      if (r !== "auto") {
        D(r);
        return;
      }
      const g = () => {
        $.current && D($.current.clientWidth || 800);
      };
      g();
      const R = new ResizeObserver(g);
      return $.current && R.observe($.current), () => R.disconnect();
    }, [r]);
    const T = q(() => {
      if (w.length === 0) return [];
      const g = Math.min(...w), _ = Math.max(...w) - g || 1, Y = o - 2 * b, G = W - 2 * b;
      return w.map((X, V) => {
        const ie = b + V / Math.max(w.length - 1, 1) * G, M = (X - g) / _, J = o - b - M * Y;
        return { x: ie, y: J, value: X };
      });
    }, [w, o, W])(), ye = T.map((g) => `${g.x},${g.y}`).join(" "), be = (() => {
      var Y, G;
      if (T.length === 0) return "";
      const g = T.map((X) => `${X.x},${X.y}`), R = ((Y = T[0]) == null ? void 0 : Y.x) ?? b, _ = ((G = T[T.length - 1]) == null ? void 0 : G.x) ?? W - b;
      return `${R},${o} ${g.join(" ")} ${_},${o}`;
    })(), pe = (() => {
      if (T.length === 0) return [];
      const g = Math.max(1, Math.floor(T.length / 30));
      return T.filter((R, _) => _ % g === 0);
    })(), ce = h.current < 0.7 ? 1 : 1 - (h.current - 0.7) / 0.3, Q = T.length > 0 ? { x: T[T.length - 1].x, y: T[T.length - 1].y } : null, F = q(() => {
      if (T.length === 0) return null;
      const g = Math.floor(I.current), R = I.current - g;
      if (g >= T.length - 1) {
        const G = T[T.length - 1];
        return G ? { x: G.x, y: G.y } : null;
      }
      const _ = T[g], Y = T[g + 1];
      return !_ || !Y ? null : {
        x: _.x + (Y.x - _.x) * R,
        y: _.y + (Y.y - _.y) * R
      };
    }, [T])(), Z = (() => {
      if (T.length === 0) return null;
      const g = 8, R = Math.floor(I.current), _ = Math.max(0, R - g);
      if (_ >= R) return null;
      const Y = T.slice(_, R + 1);
      return F && R < T.length - 1 && Y.push(F), Y.map((G) => `${G.x},${G.y}`).join(" ");
    })(), ee = q(
      (g) => {
        const R = [], _ = Math.floor(Math.random() * 3) + 1;
        for (let Y = 0; Y < _; Y++) {
          const G = 10 + Math.random() * 15, X = (Math.random() - 0.5) * Math.PI * 1.2, V = 2 + Math.floor(Math.random() * 2);
          let ie = `M ${g.x} ${g.y}`, M = g.x, J = g.y;
          for (let oe = 0; oe < V; oe++) {
            const se = G / V, le = (Math.random() - 0.5) * 8, de = M + Math.cos(X) * se + le, ae = J + Math.sin(X) * se + le * 0.5;
            ie += ` L ${de} ${ae}`, M = de, J = ae;
          }
          R.push({
            path: ie,
            color: Math.random() > 0.5 ? s : a,
            width: 1 + Math.random(),
            opacity: 0.6 + Math.random() * 0.4
          });
        }
        v(R);
      },
      [s, a]
    );
    K(() => {
      if (!i || w.length === 0) return;
      let g = 0, R = 0, _ = 0;
      const Y = (G) => {
        g === 0 && (g = G);
        const X = (G - g) / 1e3;
        g = G;
        const V = w.length;
        if (V === 0) {
          C.current = requestAnimationFrame(Y);
          return;
        }
        if (_ += X, _ >= f && (_ = 0, h.current = 0), h.current < 1) {
          h.current += X / B, h.current > 1 && (h.current = 1);
          const ie = 1 - (1 - h.current) ** 3;
          I.current = ie * (V - 1), R += X;
          const M = 0.05 + h.current * 0.15;
          R > M && h.current < 0.95 && (R = 0, A((J) => J + 1)), A((J) => J + 1);
        }
        C.current = requestAnimationFrame(Y);
      };
      return C.current = requestAnimationFrame(Y), () => {
        C.current && cancelAnimationFrame(C.current);
      };
    }, [i, w.length, f, B]), K(() => {
      if (!(!i || !F || h.current >= 0.95 || h.current >= 1) && h.current > 0 && h.current < 0.95) {
        const g = setInterval(() => {
          F && (ee(F), U(!0), setTimeout(() => U(!1), 80));
        }, 120);
        return () => clearInterval(g);
      }
    }, [i, F, ee]);
    const te = q(
      (g) => {
        $.current = g, typeof p == "function" ? p(g) : p && (p.current = g);
      },
      [p]
    ), ge = ["cyber-sparkline-container relative", x].filter(Boolean).join(" ");
    return w.length === 0 ? /* @__PURE__ */ e("div", { ref: te, className: ge, ...l, children: /* @__PURE__ */ e("div", { className: "flex items-center justify-center", style: { height: `${o}px` }, children: /* @__PURE__ */ e("div", { className: "text-zinc-600 font-mono text-xs", children: "—" }) }) }) : /* @__PURE__ */ d("div", { ref: te, className: ge, ...l, children: [
      m && /* @__PURE__ */ e("div", { className: "absolute inset-0 pointer-events-none scanlines opacity-20" }),
      /* @__PURE__ */ d(
        "svg",
        {
          width: W,
          height: o,
          className: "cyber-sparkline",
          viewBox: `0 0 ${W} ${o}`,
          preserveAspectRatio: "none",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ d("defs", { children: [
              /* @__PURE__ */ d("filter", { id: `neon-glow-${L}`, x: "-50%", y: "-50%", width: "200%", height: "200%", children: [
                /* @__PURE__ */ e("feGaussianBlur", { stdDeviation: "2", result: "blur1" }),
                /* @__PURE__ */ e("feGaussianBlur", { stdDeviation: "4", result: "blur2" }),
                /* @__PURE__ */ d("feMerge", { children: [
                  /* @__PURE__ */ e("feMergeNode", { in: "blur2" }),
                  /* @__PURE__ */ e("feMergeNode", { in: "blur1" }),
                  /* @__PURE__ */ e("feMergeNode", { in: "SourceGraphic" })
                ] })
              ] }),
              /* @__PURE__ */ d("filter", { id: `spark-glow-${L}`, x: "-100%", y: "-100%", width: "300%", height: "300%", children: [
                /* @__PURE__ */ e("feGaussianBlur", { stdDeviation: "3", result: "blur1" }),
                /* @__PURE__ */ e("feGaussianBlur", { stdDeviation: "6", result: "blur2" }),
                /* @__PURE__ */ e("feGaussianBlur", { stdDeviation: "10", result: "blur3" }),
                /* @__PURE__ */ d("feMerge", { children: [
                  /* @__PURE__ */ e("feMergeNode", { in: "blur3" }),
                  /* @__PURE__ */ e("feMergeNode", { in: "blur2" }),
                  /* @__PURE__ */ e("feMergeNode", { in: "blur1" }),
                  /* @__PURE__ */ e("feMergeNode", { in: "SourceGraphic" })
                ] })
              ] }),
              /* @__PURE__ */ d("linearGradient", { id: `line-gradient-${L}`, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
                /* @__PURE__ */ e("stop", { offset: "0%", stopColor: s, stopOpacity: 0.3 }),
                /* @__PURE__ */ e("stop", { offset: "50%", stopColor: s, stopOpacity: 1 }),
                /* @__PURE__ */ e("stop", { offset: "100%", stopColor: a, stopOpacity: 0.8 })
              ] }),
              /* @__PURE__ */ d("linearGradient", { id: `area-gradient-${L}`, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ e("stop", { offset: "0%", stopColor: s, stopOpacity: 0.15 }),
                /* @__PURE__ */ e("stop", { offset: "100%", stopColor: s, stopOpacity: 0 })
              ] }),
              /* @__PURE__ */ d("linearGradient", { id: `spark-gradient-${L}`, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
                /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#ffffff", stopOpacity: 0 }),
                /* @__PURE__ */ e("stop", { offset: "40%", stopColor: s, stopOpacity: 0.8 }),
                /* @__PURE__ */ e("stop", { offset: "50%", stopColor: "#ffffff", stopOpacity: 1 }),
                /* @__PURE__ */ e("stop", { offset: "60%", stopColor: a, stopOpacity: 0.8 }),
                /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#ffffff", stopOpacity: 0 })
              ] })
            ] }),
            c && /* @__PURE__ */ e(
              "polygon",
              {
                points: be,
                fill: `url(#area-gradient-${L})`,
                className: "area-fill"
              }
            ),
            /* @__PURE__ */ e(
              "polyline",
              {
                points: ye,
                fill: "none",
                stroke: `url(#line-gradient-${L})`,
                strokeWidth: n,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                filter: `url(#neon-glow-${L})`,
                className: "base-line"
              }
            ),
            i && F && ce > 0 && /* @__PURE__ */ d("g", { className: "spark-runner", opacity: ce, children: [
              /* @__PURE__ */ e(
                "circle",
                {
                  cx: F.x,
                  cy: F.y,
                  r: 6,
                  fill: s,
                  opacity: 0.3,
                  filter: `url(#spark-glow-${L})`
                }
              ),
              /* @__PURE__ */ e(
                "circle",
                {
                  cx: F.x,
                  cy: F.y,
                  r: 3,
                  fill: "#ffffff",
                  filter: `url(#spark-glow-${L})`
                }
              ),
              Z && /* @__PURE__ */ e(
                "polyline",
                {
                  points: Z,
                  fill: "none",
                  stroke: `url(#spark-gradient-${L})`,
                  strokeWidth: 3,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  filter: `url(#spark-glow-${L})`
                }
              )
            ] }),
            k && Q && /* @__PURE__ */ d("g", { className: "current-time-pulse", children: [
              /* @__PURE__ */ e(
                "circle",
                {
                  cx: Q.x,
                  cy: Q.y,
                  r: 4,
                  fill: "none",
                  stroke: s,
                  strokeWidth: 1,
                  className: "pulse-ring"
                }
              ),
              /* @__PURE__ */ e(
                "circle",
                {
                  cx: Q.x,
                  cy: Q.y,
                  r: 2,
                  fill: s,
                  opacity: 0.8
                }
              )
            ] }),
            i && E && /* @__PURE__ */ e("g", { className: "lightning-bolts", children: y.map((g) => /* @__PURE__ */ e(
              "path",
              {
                d: g.path,
                fill: "none",
                stroke: g.color,
                strokeWidth: g.width,
                filter: `url(#spark-glow-${L})`,
                opacity: g.opacity,
                className: "lightning-bolt"
              },
              g.path
            )) }),
            u && /* @__PURE__ */ e("g", { className: "data-points", children: pe.map((g) => /* @__PURE__ */ e(
              "circle",
              {
                cx: g.x,
                cy: g.y,
                r: 2,
                fill: s,
                opacity: g.value > 0 ? 0.6 : 0,
                className: "data-point"
              },
              `${g.x}-${g.y}`
            )) }),
            N && Q && /* @__PURE__ */ e("g", { className: "endpoint-dots", children: /* @__PURE__ */ e(
              "circle",
              {
                cx: Q.x,
                cy: Q.y,
                r: 2,
                fill: a,
                opacity: 0.7
              }
            ) })
          ]
        }
      )
    ] });
  }
);
ar.displayName = "CyberSparkline";
const cr = [
  {
    label: "Today",
    getValue: () => {
      const t = /* @__PURE__ */ new Date();
      return t.setHours(0, 0, 0, 0), { start: t, end: new Date(t) };
    }
  },
  {
    label: "Yesterday",
    getValue: () => {
      const t = /* @__PURE__ */ new Date();
      return t.setDate(t.getDate() - 1), t.setHours(0, 0, 0, 0), { start: t, end: new Date(t) };
    }
  },
  {
    label: "Last 7 days",
    getValue: () => {
      const t = /* @__PURE__ */ new Date();
      t.setHours(0, 0, 0, 0);
      const r = new Date(t);
      return r.setDate(r.getDate() - 6), { start: r, end: t };
    }
  },
  {
    label: "Last 30 days",
    getValue: () => {
      const t = /* @__PURE__ */ new Date();
      t.setHours(0, 0, 0, 0);
      const r = new Date(t);
      return r.setDate(r.getDate() - 29), { start: r, end: t };
    }
  },
  {
    label: "Last 90 days",
    getValue: () => {
      const t = /* @__PURE__ */ new Date();
      t.setHours(0, 0, 0, 0);
      const r = new Date(t);
      return r.setDate(r.getDate() - 89), { start: r, end: t };
    }
  },
  {
    label: "This month",
    getValue: () => {
      const t = /* @__PURE__ */ new Date();
      return t.setHours(0, 0, 0, 0), { start: new Date(t.getFullYear(), t.getMonth(), 1), end: t };
    }
  },
  {
    label: "Last month",
    getValue: () => {
      const t = /* @__PURE__ */ new Date(), r = new Date(t.getFullYear(), t.getMonth() - 1, 1), o = new Date(t.getFullYear(), t.getMonth(), 0);
      return { start: r, end: o };
    }
  },
  {
    label: "This year",
    getValue: () => {
      const t = /* @__PURE__ */ new Date();
      return t.setHours(0, 0, 0, 0), { start: new Date(t.getFullYear(), 0, 1), end: t };
    }
  }
], ir = () => /* @__PURE__ */ e("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
  }
) }), Ge = () => /* @__PURE__ */ e("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 19l-7-7 7-7" }) }), Oe = () => /* @__PURE__ */ e("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 5l7 7-7 7" }) });
function ke(t) {
  const r = String(t.getMonth() + 1).padStart(2, "0"), o = String(t.getDate()).padStart(2, "0"), n = t.getFullYear();
  return `${r}/${o}/${n}`;
}
const lr = S(
  ({
    mode: t = "single",
    value: r = null,
    onChange: o,
    rangeValue: n = null,
    onRangeChange: s,
    placeholder: a = "Select date",
    disabled: c = !1,
    minDate: m,
    maxDate: i,
    numberOfMonths: k,
    showPresets: u,
    presets: N,
    className: f,
    ...B
  }, x) => {
    const [l, p] = H(!1), j = z(null), L = z(null), $ = k ?? (t === "range" ? 2 : 1), W = u ?? t === "range", D = N ?? cr;
    K(() => {
      if (!l) return;
      const b = (O) => {
        j.current && !j.current.contains(O.target) && L.current && !L.current.contains(O.target) && p(!1);
      }, w = (O) => {
        O.key === "Escape" && p(!1);
      };
      return document.addEventListener("mousedown", b), document.addEventListener("keydown", w), () => {
        document.removeEventListener("mousedown", b), document.removeEventListener("keydown", w);
      };
    }, [l]);
    const C = q(
      (b) => {
        o == null || o(b ?? null), b && p(!1);
      },
      [o]
    ), I = q(
      (b) => {
        if (!b) {
          s == null || s(null);
          return;
        }
        s == null || s({
          start: b.from ?? null,
          end: b.to ?? null
        }), b.from && b.to && p(!1);
      },
      [s]
    ), h = q(
      (b) => {
        const w = b.getValue();
        s == null || s(w), p(!1);
      },
      [s]
    ), A = t === "single" ? r ? ke(r) : a : n != null && n.start && (n != null && n.end) ? `${ke(n.start)} – ${ke(n.end)}` : n != null && n.start ? `${ke(n.start)} – ...` : a, E = t === "single" ? !!r : !!(n != null && n.start || n != null && n.end), U = q(
      (b) => {
        j.current = b, typeof x == "function" ? x(b) : x && (x.current = b);
      },
      [x]
    ), y = ["cyber-datepicker", f].filter(Boolean).join(" "), v = n != null && n.start || n != null && n.end ? { from: (n == null ? void 0 : n.start) ?? void 0, to: (n == null ? void 0 : n.end) ?? void 0 } : void 0;
    return /* @__PURE__ */ d("div", { ref: U, className: y, ...B, children: [
      /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: `cyber-datepicker-field ${l ? "is-open" : ""} ${c ? "is-disabled" : ""}`,
          onClick: () => !c && p(!l),
          disabled: c,
          children: [
            /* @__PURE__ */ e("div", { className: "corner-accent corner-tl" }),
            /* @__PURE__ */ e("div", { className: "corner-accent corner-br" }),
            /* @__PURE__ */ e("span", { className: `cyber-datepicker-text ${E ? "has-value" : ""}`, children: A }),
            /* @__PURE__ */ e("span", { className: "cyber-datepicker-icon", children: /* @__PURE__ */ e(ir, {}) })
          ]
        }
      ),
      l && /* @__PURE__ */ d(
        "div",
        {
          ref: L,
          className: `cyber-datepicker-popover ${t === "range" ? "cyber-datepicker-range-popover" : ""}`,
          children: [
            /* @__PURE__ */ e("div", { className: "absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neon-cyan/50 z-10" }),
            /* @__PURE__ */ e("div", { className: "absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neon-magenta/50 z-10" }),
            /* @__PURE__ */ d("div", { className: "flex", children: [
              W && t === "range" && /* @__PURE__ */ e("div", { className: "cyber-datepicker-presets", children: D.map((b) => /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "cyber-datepicker-preset-btn",
                  onClick: () => h(b),
                  children: b.label
                },
                b.label
              )) }),
              /* @__PURE__ */ e("div", { className: "cyber-datepicker-calendar", children: t === "single" ? /* @__PURE__ */ e(
                Te,
                {
                  mode: "single",
                  selected: r ?? void 0,
                  onSelect: C,
                  numberOfMonths: 1,
                  disabled: m || i ? [
                    ...m ? [{ before: m }] : [],
                    ...i ? [{ after: i }] : []
                  ] : void 0,
                  classNames: {
                    root: "cyber-rdp",
                    months: "cyber-rdp-months",
                    month: "cyber-rdp-month",
                    month_caption: "cyber-rdp-caption",
                    nav: "cyber-rdp-nav",
                    button_previous: "cyber-rdp-nav-btn",
                    button_next: "cyber-rdp-nav-btn",
                    weekdays: "cyber-rdp-weekdays",
                    weekday: "cyber-rdp-weekday",
                    weeks: "cyber-rdp-weeks",
                    week: "cyber-rdp-week",
                    day: "cyber-rdp-day",
                    day_button: "cyber-rdp-day-btn",
                    selected: "cyber-rdp-selected",
                    today: "cyber-rdp-today",
                    outside: "cyber-rdp-outside",
                    disabled: "cyber-rdp-disabled",
                    chevron: "cyber-rdp-chevron"
                  },
                  components: {
                    Chevron: ({ orientation: b }) => b === "left" ? /* @__PURE__ */ e(Ge, {}) : /* @__PURE__ */ e(Oe, {})
                  }
                }
              ) : /* @__PURE__ */ e(
                Te,
                {
                  mode: "range",
                  selected: v,
                  onSelect: I,
                  numberOfMonths: $,
                  disabled: m || i ? [
                    ...m ? [{ before: m }] : [],
                    ...i ? [{ after: i }] : []
                  ] : void 0,
                  classNames: {
                    root: "cyber-rdp",
                    months: "cyber-rdp-months",
                    month: "cyber-rdp-month",
                    month_caption: "cyber-rdp-caption",
                    nav: "cyber-rdp-nav",
                    button_previous: "cyber-rdp-nav-btn",
                    button_next: "cyber-rdp-nav-btn",
                    weekdays: "cyber-rdp-weekdays",
                    weekday: "cyber-rdp-weekday",
                    weeks: "cyber-rdp-weeks",
                    week: "cyber-rdp-week",
                    day: "cyber-rdp-day",
                    day_button: "cyber-rdp-day-btn",
                    selected: "cyber-rdp-selected",
                    today: "cyber-rdp-today",
                    outside: "cyber-rdp-outside",
                    disabled: "cyber-rdp-disabled",
                    range_start: "cyber-rdp-range-start",
                    range_end: "cyber-rdp-range-end",
                    range_middle: "cyber-rdp-range-middle",
                    chevron: "cyber-rdp-chevron"
                  },
                  components: {
                    Chevron: ({ orientation: b }) => b === "left" ? /* @__PURE__ */ e(Ge, {}) : /* @__PURE__ */ e(Oe, {})
                  }
                }
              ) })
            ] })
          ]
        }
      )
    ] });
  }
);
lr.displayName = "CyberDatePicker";
export {
  $t as CyberAccordion,
  Lt as CyberAccordionItem,
  Qe as CyberButton,
  pr as CyberCard,
  xt as CyberCheckbox,
  lr as CyberDatePicker,
  Zt as CyberGauge,
  mt as CyberIcon,
  rt as CyberIconButton,
  yt as CyberInput,
  gt as CyberInputNumber,
  it as CyberLoader,
  zt as CyberMessage,
  sr as CyberModal,
  kt as CyberMultiSelect,
  Bt as CyberPaginator,
  Kt as CyberPopover,
  Ut as CyberProgressBar,
  Nt as CyberSelect,
  ar as CyberSparkline,
  Ct as CyberTabPanel,
  Mt as CyberTabs,
  ct as CyberTag,
  vt as CyberToggle,
  Qt as CyberTooltip,
  dt as GlitchPrice,
  He as GlitchText,
  ve as cyberColors,
  fr as useReducedMotion,
  br as variantColorMap
};
