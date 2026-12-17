import { CURSO_CUENTA, CURSO_LEAD, CURSO_RITMO } from "@/lib/curso/acceso";

/** Las tres primeras oraciones de la cuenta: el curso no se cobra, el día 1 y la cuenta compartida. */
const CUENTA_ABIERTA = `${CURSO_CUENTA.split(". ").slice(0, 3).join(". ")}.`;

/**
 * Preguntas que /curso ya responde en su prosa. No se añade otra doctrina
 * ni otra condición: cada respuesta sale de una frase publicada en esa página.
 */
export const FAQ_CURSO = [
  {
    q: "¿Cuánto dura el Curso Experto Bíblico?",
    a: CURSO_LEAD,
  },
  {
    q: "¿Hay rachas o un plazo para seguir el curso?",
    a: CURSO_RITMO,
  },
  {
    q: "¿El primer día y la cuenta se cobran?",
    a: CUENTA_ABIERTA,
  },
  {
    q: "¿El certificado del curso es un título civil?",
    a: "Al finalizar el curso hay certificado. Cielo Efata no emite un título civil ni un grado universitario. El certificado del curso completo se entrega solo cuando el alumno ha presentado y aprobado la tesina.",
  },
] as const;
