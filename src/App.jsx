import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";

export default function App() {
  const firstName = "Ljay";
  const surname = "Canlas"; // passed to Header via props
  const subjectCode = "C-PEITEL3"; // passed to Box via props

  return (
    <div className="app-container">
      <Header firstName={firstName} surname={surname} />
      <Content subjectCode={subjectCode} />
    </div>
  );
}
