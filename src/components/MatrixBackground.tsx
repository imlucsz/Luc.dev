"use client";

import { useEffect, useState } from "react";

const MATRIX_GLYPHS = "012345789:<>[]{}アイウエオカキクケコ";
const STATIC_COLUMN_COUNT = 24;

export function MatrixBackground() {
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setMotionAllowed(!preference.matches);

    updateMotionPreference();
    preference.addEventListener("change", updateMotionPreference);

    return () => preference.removeEventListener("change", updateMotionPreference);
  }, []);

  return (
    <div className="matrix-backdrop" aria-hidden="true">
      {motionAllowed ? (
        <iframe
          className="matrix-backdrop__frame"
          src="/matrix/index.html?suppressWarnings=true&renderer=regl&fps=30&resolution=0.55&numColumns=60"
          title="Animação decorativa de chuva digital"
          tabIndex={-1}
        />
      ) : (
        <div className="matrix-backdrop__static">
          {Array.from({ length: STATIC_COLUMN_COUNT }, (_, column) => (
            <span
              key={column}
              style={{
                left: `${(column / STATIC_COLUMN_COUNT) * 100}%`,
                top: `${-((column * 13) % 48)}%`,
                opacity: 0.28 + ((column * 7) % 10) * 0.045,
              }}
            >
              {Array.from(
                { length: 18 },
                (_, row) =>
                  MATRIX_GLYPHS[(column * 11 + row * 7) % MATRIX_GLYPHS.length],
              ).join("\n")}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
