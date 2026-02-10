import React from "react";

export default function Box({ code }) {
  return (
    <div className="box">
      <span className="box-text">{code}</span>
    </div>
  );
}
