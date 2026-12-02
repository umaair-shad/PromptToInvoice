"use client";

import React from "react";
import "./Gbtn.css";

export default function AnimatedButton({
  isLoading = false,
  onClick,
  disabled = false,
  label = "Generate",
}) {
  return (
    <button
      className="generate-button"
      onClick={onClick}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      type="button"
    >
      {isLoading ? <span className="spinner" aria-hidden="true" /> : null}
      <span>{isLoading ? "Generating..." : label}</span>
    </button>
  );
}
