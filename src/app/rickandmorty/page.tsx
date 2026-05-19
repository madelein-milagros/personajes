import Link from "next/link";
import Image from "next/image";
import SearchBar from "./SearchBar";  // ← agrega aquí
import { CharacterResponse } from "../../types/rickAndMorty";

async function getCharacters(): Promise<CharacterResponse> {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache",
  });
  if (!res.ok) throw new Error("Error al cargar personajes");
  return res.json();
}

const statusColor = (status: string) => {
  if (status === "Alive") return "#00ff88";
  if (status === "Dead") return "#ef4444";
  return "#94a3b8";
};

const statusBg = (status: string) => {
  if (status === "Alive") return "rgba(0,20,10,0.85)";
  if (status === "Dead") return "rgba(30,0,0,0.85)";
  return "rgba(20,20,20,0.85)";
};

const statusBorder = (status: string) => {
  if (status === "Alive") return "1px solid rgba(0,255,136,0.6)";
  if (status === "Dead") return "1px solid rgba(239,68,68,0.6)";
  return "1px solid rgba(148,163,184,0.4)";
};

const statusLabel = (status: string) => {
  if (status === "Alive") return "Vivo";
  if (status === "Dead") return "Muerto";
  return "?";
};

export default async function RickAndMortyPage() {
  const { results } = await getCharacters();
  const limitedResults = results.slice(0, 20);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0a1a 0%, #0d1b2a 40%, #0a1628 70%, #060d14 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      {/* Orbes de fondo */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
        <div style={{
          position: "absolute", top: "-20%", left: "-10%",
          width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle, #00ff88 0%, #00ccff 40%, transparent 70%)",
          filter: "blur(80px)", opacity: 0.18,
        }} />
        <div style={{
          position: "absolute", bottom: "-10%", right: "-10%",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, #7c3aed 0%, #2563eb 40%, transparent 70%)",
          filter: "blur(80px)", opacity: 0.13,
        }} />
        <style>{`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          .rm-card {
            animation: fadeInUp 0.45s ease forwards;
            opacity: 0;
            border-radius: 16px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            background: rgba(255,255,255,0.04);
            border: 1px solid rgba(255,255,255,0.08);
            box-shadow: 0 4px 20px rgba(0,0,0,0.4);
            transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
            height: 280px;
          }
          .rm-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 32px rgba(0,255,136,0.2);
            border-color: rgba(0,255,136,0.35);
          }
          .rm-card img {
            transition: transform 0.5s ease;
          }
          .rm-card:hover img {
            transform: scale(1.06);
          }
        `}</style>
      </div>

      {/* Header */}
      <header style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(6,13,20,0.88)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(0,255,136,0.15)",
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          padding: "20px 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <h1 style={{
              margin: 0, fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
              fontWeight: 900, letterSpacing: "-0.02em",
              fontFamily: "Georgia, serif",
              background: "linear-gradient(90deg, #00ff88, #00ccff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              RICK &amp; MORTY
            </h1>
            <p style={{ margin: 0, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#00cc77", marginTop: 2 }}>
              Explorando el multiverso · {limitedResults.length} personajes
            </p>
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "8px 16px", borderRadius: 99,
            background: "rgba(0,255,136,0.08)",
            border: "1px solid rgba(0,255,136,0.3)",
            color: "#00ff88", fontSize: 12, fontWeight: 600,
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ff88", boxShadow: "0 0 8px #00ff88", display: "inline-block" }} />
            API activa
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 16px", position: "relative", zIndex: 1 }}>
        <SearchBar />  {/* ← agrega esta línea */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: 16,
        }}>
          {limitedResults.map((char, index) => (
            <Link
              key={char.id}
              href={`/rickandmorty/${char.id}`}
              style={{ textDecoration: "none", animationDelay: `${index * 40}ms` }}
            >
              <div className="rm-card" style={{ animationDelay: `${index * 40}ms` }}>

                {/* Imagen */}
                <div style={{ position: "relative", width: "100%", height: 200, flexShrink: 0, overflow: "hidden" }}>
                  <Image
                    src={char.image}
                    alt={char.name}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 640px) 50vw, 20vw"
                    priority={index < 5}
                  />
                  {/* Gradiente */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to top, rgba(6,13,20,0.95) 0%, rgba(6,13,20,0.2) 55%, transparent 100%)",
                  }} />
                  {/* Badge estado */}
                  <div style={{
                    position: "absolute", top: 8, right: 8,
                    padding: "2px 8px", borderRadius: 99,
                    fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em",
                    display: "flex", alignItems: "center", gap: 4,
                    background: statusBg(char.status),
                    border: statusBorder(char.status),
                    color: statusColor(char.status),
                  }}>
                    <span style={{
                      width: 6, height: 6, borderRadius: "50%",
                      background: statusColor(char.status),
                      boxShadow: char.status === "Alive" ? "0 0 6px #00ff88" : "none",
                    }} />
                    {statusLabel(char.status)}
                  </div>
                  {/* ID */}
                  <div style={{
                    position: "absolute", top: 8, left: 8,
                    width: 22, height: 22, borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: 800,
                    background: "rgba(0,0,0,0.7)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "rgba(255,255,255,0.45)",
                  }}>
                    {char.id}
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", flex: 1, gap: 4 }}>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: "#e2e8f0", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                    {char.name}
                  </p>
                  <p style={{ margin: 0, fontSize: 11, color: "rgba(148,163,184,0.75)", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                    {char.species}
                  </p>
                  <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(0,204,119,0.7)" }}>
                      {char.gender}
                    </span>
                    <span style={{ fontSize: 13, color: "rgba(0,204,119,0.8)" }}>→</span>
                  </div>
                </div>

              </div>
            </Link>
          ))}
        </div>
      </main>

      <footer style={{
        marginTop: 64, padding: "24px 0", textAlign: "center",
        fontSize: 11, textTransform: "uppercase", letterSpacing: "0.15em",
        color: "rgba(0,204,119,0.35)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        position: "relative", zIndex: 1,
      }}>
        Desarrollo de Aplicaciones Web Avanzado · {new Date().getFullYear()}
      </footer>
    </div>
  );
}