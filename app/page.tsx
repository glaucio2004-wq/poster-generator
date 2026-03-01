"use client";

import { useState } from "react";
import pica from "pica";

export default function Home() {
  const [loading, setLoading] = useState(false);

  const handleImage = async (file: File) => {
    setLoading(true);

    const img = new Image();
    img.src = URL.createObjectURL(file);

    await new Promise((resolve) => {
      img.onload = resolve;
    });

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    // Limite seguro para imagens gigantes
    const maxSize = 8000;

    let width = img.width;
    let height = img.height;

    if (width > maxSize || height > maxSize) {
      const scale = Math.min(maxSize / width, maxSize / height);
      width = width * scale;
      height = height * scale;
    }

    canvas.width = width;
    canvas.height = height;

    const picaInstance = pica();
    await picaInstance.resize(img, canvas);

    if (ctx) {
      ctx.drawImage(canvas, 0, 0);
    }

    setLoading(false);
    alert("Imagem processada com suporte profissional!");
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="max-w-xl w-full border rounded-xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">
          Poster Generator
        </h1>

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            e.target.files && handleImage(e.target.files[0])
          }
          className="mb-6"
        />

        {loading && (
          <p className="text-blue-600 font-medium">
            Processando imagem de alta resolução...
          </p>
        )}

        <button className="w-full bg-black text-white py-3 rounded-lg font-semibold">
          Gerar Poster
        </button>
      </div>
    </main>
  );
}