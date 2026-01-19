import React from "react";

export function Badge({ tone = "neutral", children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

export function Button({ variant = "secondary", size = "md", loading, ...props }) {
  return (
    <button
      className={`btn btn--${variant} btn--${size}`}
      disabled={props.disabled || loading}
      {...props}
    >
      {loading ? <span className="spinner" aria-hidden /> : null}
      <span>{props.children}</span>
    </button>
  );
}

export function IconButton({ label, ...props }) {
  return (
    <button className="iconBtn" aria-label={label} {...props}>
      {props.children}
    </button>
  );
}

export function formatMoney(value) {
  const n = Number(value || 0);
  return new Intl.NumberFormat("ru-RU").format(n) + " ₽";
}
