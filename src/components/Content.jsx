import React from "react";
import Box from "./Box";

export default function Content({ subjectCode }) {
  return (
    <main className="content">
      <Box code={subjectCode} />
    </main>
  );
}
