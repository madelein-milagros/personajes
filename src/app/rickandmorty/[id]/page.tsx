import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Character, CharacterResponse } from "../../../types/rickAndMorty";

// Obtener personaje con ISR (10 días = 864000 segundos)
async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 }, // ✅ ISR: 10 días
  });
  if (!res.ok) notFound();
  return res.json();
}

// Generar rutas estáticas para SSG
export async function generateStaticParams() {
  const res = await fetch("https://rickandmortyapi.com/api/character");
  const { results }: CharacterResponse = await res.json();
  return results.map((char) => ({ id: char.id.toString() }));
}

// Metadata dinámica para SEO
export async function generateMetadata({ params }: { params: { id: string } }) {
  const { id } = await params;
  const character = await getCharacter(id);
  return {
    title: `${character.name} - Rick & Morty`,
    description: `Información de ${character.name}: ${character.species}, ${character.status}`,
  };
}

// Colores por estado
const statusStyles = {
  Alive: { text: "#00ff88", bg: "rgba(0,255,136,0.1)", border: "rgba(0,255,136,0.4)" },
  Dead: { text: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.4)" },
  unknown: { text: "#94a3b8", bg: "rgba(148,163,184,0.1)", border: "rgba(148,163,184,0.4)" },
};

export default async function CharacterDetail({ params }: { params: { id: string } }) {
  const { id } = await params;
  const character = await getCharacter(id);
  const status = statusStyles[character.status as keyof typeof statusStyles] || statusStyles.unknown;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a1a 0%, #0d1b2a 40%, #0a1628 70%, #060d14 100%)",
      color: "white", fontFamily: "sans-serif", padding: "24px 16px",
    }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Botón volver */}
        <Link href="/rickandmorty" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          color: "#00ff88", textDecoration: "none", fontSize: 14, fontWeight: 600,
          marginBottom: 24, padding: "8px 16px", borderRadius: 99,
          background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.3)",
        }}>
          ← Volver
        </Link>

        {/* Tarjeta de detalle */}
        <div style={{
          background: "rgba(255,255,255,0.04)",
          border: `1px solid ${status.border}`,
          borderRadius: 24, overflow: "hidden",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}>
          {/* Header con imagen */}
          <div style={{ position: "relative", height: 320, background: "#0d1b2a" }}>
            <Image
              src={character.image}
              alt={character.name}
              fill
              className="object-cover"
              priority
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to top, #0a0a1a 0%, transparent 60%)",
            }} />
            {/* Badge estado */}
            <div style={{
              position: "absolute", bottom: 20, left: 24,
              padding: "6px 16px", borderRadius: 99,
              fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em",
              background: status.bg, border: `1px solid ${status.border}`, color: status.text,
            }}>
              {character.status === "Alive" ? "✓ Vivo" : character.status === "Dead" ? "✕ Muerto" : "? Desconocido"}
            </div>
          </div>

          {/* Información */}
          <div style={{ padding: "24px" }}>
            <h1 style={{ margin: "0 0 8px 0", fontSize: "clamp(1.8rem, 5vw, 2.5rem)", fontWeight: 800 }}>
              {character.name}
            </h1>
            <p style={{ margin: 0, fontSize: 14, color: "rgba(148,163,184,0.8)", marginBottom: 24 }}>
              ID: #{character.id} · Creado: {new Date(character.created).toLocaleDateString()}
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              <InfoItem label="Especie" value={character.species} />
              <InfoItem label="Tipo" value={character.type || "N/A"} />
              <InfoItem label="Género" value={character.gender} />
              <InfoItem label="Origen" value={character.origin.name} />
              <InfoItem label="Última ubicación" value={character.location.name} />
              <InfoItem label="Episodios" value={`${character.episode.length} apariciones`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Componente auxiliar para items de info
function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: "12px 16px", background: "rgba(255,255,255,0.03)", borderRadius: 12 }}>
      <p style={{ margin: "0 0 4px 0", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(0,204,119,0.7)" }}>
        {label}
      </p>
      <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: "#e2e8f0", wordBreak: "break-word" }}>
        {value}
      </p>
    </div>
  );
}