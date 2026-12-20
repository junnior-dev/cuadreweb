// ==========================================================================
// DESCARGAR CAPTURAS — trae las capturas reales del sistema (.webp) antes
// de compilar, igual que las miniaturas de TikTok. Los archivos viven en un
// host temporal porque la API de GitHub no permite subir binarios con este
// token; si el archivo ya está en el repo (o ya se descargó), se omite.
// Jamás rompe el build: si una descarga falla, avisa y continúa.
// ==========================================================================
import { existsSync, mkdirSync, statSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const CAPTURAS = [
  ["app-dashboard", "https://paste.rs/3qOE8"],
  ["app-carga-rapida", "https://paste.rs/pt75P"],
  ["app-forma30", "https://paste.rs/vgQrX"],
  ["app-retenciones", "https://paste.rs/YtMcF"],
  ["app-nomina", "https://paste.rs/Qacri"],
];

const dir = path.join(process.cwd(), "public", "images");
mkdirSync(dir, { recursive: true });

for (const [nombre, url] of CAPTURAS) {
  const destino = path.join(dir, `${nombre}.webp`);
  if (existsSync(destino) && statSync(destino).size > 5000) {
    console.log(`capturas: ${nombre}.webp ya existe, omitido`);
    continue;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length < 5000) {
      throw new Error(`respuesta incompleta (${bytes.length} B)`);
    }
    await writeFile(destino, bytes);
    console.log(`capturas: ${nombre}.webp descargada (${bytes.length} B)`);
  } catch (err) {
    console.warn(`capturas: no se pudo bajar ${nombre}: ${err.message}`);
  }
}
