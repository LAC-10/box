import React from "react";

export default function Header({ firstName, surname }) {
  return (
    <header className="header">
      <h1>{firstName} {surname}</h1>
    </header>
  );
}
