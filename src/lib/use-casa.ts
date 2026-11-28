import { createContext, useContext } from "react";
import type { CasaNote, CasaSession } from "@/lib/revelatio-casa";

export type CasaEstado = {
  sesion: CasaSession | null;
  notas: CasaNote[];
  listo: boolean;
  error: string;
  entrar: () => void;
  salir: () => void;
  guardar: (notes: CasaNote[]) => Promise<void>;
};

export const CasaContext = createContext<CasaEstado | null>(null);

export function useCasa(): CasaEstado {
  const value = useContext(CasaContext);
  if (!value) {
    return {
      sesion: null,
      notas: [],
      listo: true,
      error: "",
      entrar: () => undefined,
      salir: () => undefined,
      guardar: async () => undefined,
    };
  }
  return value;
}
