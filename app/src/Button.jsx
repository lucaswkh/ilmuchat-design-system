import React from "react";
export function Button({ plain = false, danger = false, children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className="demo-btn"
      data-plain={plain}
      data-danger={danger}
    >
      {children}
    </button>
  );
}
