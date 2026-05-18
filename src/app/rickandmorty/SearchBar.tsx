"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Character } from "../../types/rickAndMorty";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [gender, setGender] = useState("");
  const [results, setResults] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!query && !status && !gender) {
        setResults([]);
        setHasSearched(false);
        return;
      }
      setLoading(true);
      setHasSearched(true);
      const params = new URLSearchParams();
      if (query) params.append("name", query);
      if (status) params.append("status", status);
      if (gender) params.append("gender", gender);
      try {
        const res = await fetch(
          `https://rickandmortyapi.com/api/character/?${params.toString()}`
        );
        const data = await res.json();
        setResults(data.results || []);
      } catch (error) {
        console.error("Error:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };
    const debounceTimer = setTimeout(fetchData, 300);
    return () => clearTimeout(debounceTimer);
  }, [query, status, gender]);

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(0,255,136,0.2)",
    color: "#e2e8f0",
    borderRadius: "12px",
    padding: "10px 16px",
    fontSize: "14px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "rgba(0,255,136,0.6)";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,255,136,0.1)";
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "rgba(0,255,136,0.2)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <div className="w-full mb-8">
      {/* Panel de búsqueda */}
      <div
        className="rounded-2xl p-5"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(0,255,136,0.15)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
        }}
      >
        <h2
          className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2"
          style={{ color: "#00ff88" }}
        >
          <span>⬡</span> Buscar Personajes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Input nombre */}
          <input
            type="text"
            placeholder="Nombre del personaje..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={inputStyle}
          />

          {/* Select estado */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={{ ...inputStyle, cursor: "pointer" }}
          >
            <option value="" style={{ background: "#0d1b2a" }}>Todos los estados</option>
            <option value="Alive" style={{ background: "#0d1b2a" }}>Vivo</option>
            <option value="Dead" style={{ background: "#0d1b2a" }}>Muerto</option>
            <option value="unknown" style={{ background: "#0d1b2a" }}>Desconocido</option>
          </select>

          {/* Select género */}
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={{ ...inputStyle, cursor: "pointer" }}
          >
            <option value="" style={{ background: "#0d1b2a" }}>Todos los géneros</option>
            <option value="Male" style={{ background: "#0d1b2a" }}>Masculino</option>
            <option value="Female" style={{ background: "#0d1b2a" }}>Femenino</option>
            <option value="Genderless" style={{ background: "#0d1b2a" }}>Sin género</option>
            <option value="unknown" style={{ background: "#0d1b2a" }}>Desconocido</option>
          </select>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div
          className="mt-3 text-center py-4 text-sm font-medium"
          style={{ color: "#00cc77" }}
        >
          <span
            className="inline-block w-4 h-4 border-2 rounded-full mr-2 align-middle"
            style={{
              borderColor: "transparent",
              borderTopColor: "#00ff88",
              animation: "spin 0.7s linear infinite",
            }}
          />
          Buscando en el multiverso...
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {/* Sin resultados */}
      {!loading && hasSearched && results.length === 0 && (
        <div
          className="mt-3 text-center py-4 text-sm rounded-xl"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.2)",
            color: "rgba(239,68,68,0.8)",
          }}
        >
          No se encontraron personajes con esos filtros
        </div>
      )}

      {/* Resultados */}
      {!loading && results.length > 0 && (
        <div
          className="mt-3 rounded-2xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(0,255,136,0.12)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          }}
        >
          <div
            className="px-4 py-2.5 flex items-center justify-between"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "rgba(0,204,119,0.7)" }}>
              {results.length} resultados encontrados
            </span>
          </div>
<div className="divide-y divide-white/5 max-h-72 overflow-y-auto">            {results.map((char) => (
              <Link
                key={char.id}
                href={`/rickandmorty/${char.id}`}
                className="flex items-center gap-3 px-4 py-3 transition-all duration-200 group"
                style={{ background: "transparent" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(0,255,136,0.05)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0 w-10 h-10 rounded-full overflow-hidden" style={{ border: "1px solid rgba(0,255,136,0.25)" }}>
                  <Image
                    src={char.image}
                    alt={char.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate" style={{ color: "#e2e8f0" }}>
                    {char.name}
                  </p>
                  <p className="text-xs truncate" style={{ color: "rgba(148,163,184,0.7)" }}>
                    {char.species} ·{" "}
                    <span
                      style={{
                        color:
                          char.status === "Alive"
                            ? "#00ff88"
                            : char.status === "Dead"
                            ? "#ef4444"
                            : "#94a3b8",
                      }}
                    >
                      {char.status === "Alive"
                        ? "Vivo"
                        : char.status === "Dead"
                        ? "Muerto"
                        : "Desconocido"}
                    </span>
                  </p>
                </div>

                {/* Flecha */}
                <span
                  className="text-sm flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  style={{ color: "rgba(0,204,119,0.5)" }}
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}