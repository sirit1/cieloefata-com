/**
 * Audios MP3 del Curso Experto Bíblico.
 * Carpeta Drive «Audios MP3 (escuchar)», id 1tuHUm74jzpxyQPI6z2EpLLvjEax0JrpB.
 * Los bytes no se copian al repositorio: la lección pide /api/curso/audio/N.
 */

export const CARPETA_AUDIOS = "1tuHUm74jzpxyQPI6z2EpLLvjEax0JrpB";

const ARCHIVOS: Record<number, string> = {
  1: "1_VAcodaLcK4OLQtR-CHWlwTGU8jXVwUI",
  2: "1zM0yDSe_8kfo7N8uG9JWrrUJ6_wq8Z5M",
  3: "1zUSocpfWaAomO6w6893OBVeqMsVdmUUG",
  4: "1hxahzn2PQeI7OU8iYXvNfU3U6kNfBz1I",
  5: "15PcPiWmX7Ddb6i_8QMlWH_RUiG0mvs81",
  6: "1fxTMUtzSIciNLiYY835ADPw8Ds3cWLx1",
  7: "1b25jSbQQjLhx2DuYtVkslzsoiAuju56P",
  8: "1zqclIRcdk87llfaui8J8GS-SHjIiW-0s",
  9: "1R8V9WFBvkF1x3n7IBZwoReDxHVlJQN_z",
  10: "1G6bjwmKl5cYZkNs113AZahPwSormZyje",
  11: "1j7wFCrrYlyBPS4NFCUDO7Cd_Ky1m4QpG",
  12: "1rE6v2jTzJyUOcSuBppwM50wsCaqmqUt-",
  13: "1YzWTxap2ExzKBMLEkvLMHonNBCVVcUhY",
  14: "1IqL-46J8gkN9rN3UC9ShdG88W97wUpjd",
  15: "1tf8rEHMaRqNj1RBXQs5XtkWN0Ev7nzb3",
  16: "1x0b-sp1EjHH5ngZWx-u5Oa_mA4WQAtoG",
  17: "1YgaUO3lnc_dvAm_95EVjBLLwrjKZg7CY",
  18: "1RvLZpc45ec7ICmtCK4ZenOLWGwlDdBqe",
  19: "1MDu2GskAxD_bwt-0je1ADasqudBTZeza",
  20: "1loB6MzYjTYcxuUDVCBpeI7TOwdW8vuF3",
  21: "1TA0baE5VtOet3Xq4b5StLnApmVHvivAt",
  22: "1gjX8yW0T41JKWpMg5wzsmFlIM2pSE1bu",
  23: "1c0P-8WFD-MG7WIgRxvx-WpSvUCURzC7Q",
  24: "1r0KK7lY39eECTgTGVe-OSQ-lz1nknEpM",
  25: "1zRuPXwgd9uspMGZvbCrrxAlkLYgnYWGn",
  26: "1ZHQvyHKIFXTh6qQviiNWR-bZsN9k6mf1",
  27: "1gWu0mWVYybKU88diA0WHR5hSYVbzrWM9",
  28: "1LMSbW0RRBzAteyYWc-8gYdXjV6kgmYFT",
  29: "1Abx7gElbH1tsglp0WzmCWXRivIqIIKbb",
  30: "1TBhStbtkXqT7NTPLss0QfOQgfLKD9tHd",
};

export function idAudioLeccion(dia: number): string | null {
  return ARCHIVOS[dia] ?? null;
}

export function rutaAudioLeccion(dia: number): string | null {
  if (!idAudioLeccion(dia)) return null;
  return `/api/curso/audio/${dia}`;
}

export function diasConAudio(): number[] {
  return Object.keys(ARCHIVOS)
    .map((n) => Number(n))
    .sort((a, b) => a - b);
}
