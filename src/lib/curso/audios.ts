/**
 * Audios MP3 del Curso Experto Bíblico, días 1–30.
 * Cada archivo está en un Blob público (sin sufijo aleatorio).
 * Los bytes no se copian al repositorio: el reproductor pide /api/curso/audio/N
 * y esa ruta responde 307 hacia la URL de abajo, para que el elemento audio
 * pida Range al Blob y el archivo no atraviese la función.
 */

export const ORIGEN_AUDIO_PUBLICO =
  "https://2z88gsf0bvii1lgk.public.blob.vercel-storage.com";

const ULTIMO_DIA_CON_AUDIO = 30;

export function urlAudioLeccion(dia: number): string | null {
  if (!Number.isInteger(dia) || dia < 1 || dia > ULTIMO_DIA_CON_AUDIO)
    return null;
  return `${ORIGEN_AUDIO_PUBLICO}/curso/dia-${dia}.mp3`;
}

export function rutaAudioLeccion(dia: number): string | null {
  if (!urlAudioLeccion(dia)) return null;
  return `/api/curso/audio/${dia}`;
}

export function diasConAudio(): number[] {
  return Array.from({ length: ULTIMO_DIA_CON_AUDIO }, (_, i) => i + 1);
}
