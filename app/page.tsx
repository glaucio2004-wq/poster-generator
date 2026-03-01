"use client";

import { useState } from "react";

export default function Home() {
  const [image, setImage] = useState<File | null>(null);

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-2xl">
        
        <h1 className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          🎨 Poster Generator Criativo
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Transforme suas imagens em pôster gigante dividido em várias folhas A4
        </p>

        <div className="border-2 border-dashed border-purple-400 rounded-2xl p-8 text-center hover:bg-purple-50 transition">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            className="mb-4"
          />
          {image && (
            <p className="text-green-600 font-medium">
              ✅ {image.name} carregada com sucesso!
            </p>
          )}
        </div>

        <button className="mt-8 w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 rounded-2xl font-bold text-lg hover:scale-105 transition transform shadow-lg">
          🚀 Gerar Poster
        </button>

      </div>
    </main>
  );
}