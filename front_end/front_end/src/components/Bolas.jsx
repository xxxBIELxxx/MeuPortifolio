import { useEffect, useState } from "react";

export default function Bola({ palcoWidth, palcoHeight }) {
  const formatos = ["circle", "square", "rounded"];
  const tipo = formatos[Math.floor(Math.random() * formatos.length)];

  const [bola, setBola] = useState(() => {
    const tam = Math.floor(Math.random() * 40) + 10;

    return {
      tam,
      x: Math.random() * Math.max(0, palcoWidth - tam),
      y: Math.random() * Math.max(0, palcoHeight - tam),
      r: Math.floor(Math.random() * 255),
      g: 0,
      b: Math.floor(Math.random() * 255),
    };
  });

  useEffect(() => {
    if (!palcoWidth || !palcoHeight) return;

    const interval = setInterval(() => {
      setBola((prev) => ({
        ...prev,
        x: Math.random() * (palcoWidth - prev.tam),
        y: Math.random() * (palcoHeight - prev.tam),
      }));
    }, 80);

  }, [palcoWidth, palcoHeight]);

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: bola.x,
        top: bola.y,
        width: bola.tam,
        height: bola.tam,
        backgroundColor: `rgb(${bola.r},${bola.g},${bola.b})`,
        borderRadius:
          tipo === "circle"
            ? "50%"
            : tipo === "rounded"
            ? "20%"
            : "0",
        opacity: 0.7,
      }}
    />
  );
}
