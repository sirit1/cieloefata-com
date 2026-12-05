import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { CasaContext } from "@/lib/use-casa";
import {
  CASA_EVENT,
  CasaAuthError,
  abrirEntradaRevelatio,
  almacenCasa,
  aplicarMensaje,
  escribirCuaderno,
  esperarMensajeCasa,
  publicarCasa,
  sesionDe,
  sincronizarCuaderno,
  type CasaNote,
  type CasaSession,
} from "@/lib/revelatio-casa";

export function CasaProvider({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<CasaSession | null>(null);
  const [notas, setNotas] = useState<CasaNote[]>([]);
  const listo = true;
  const [error, setError] = useState("");

  const soltar = useCallback(() => {
    almacenCasa().set(null);
    setSesion(null);
    setNotas([]);
  }, []);

  const cargar = useCallback(async () => {
    try {
      const out = await sincronizarCuaderno(almacenCasa());
      setSesion(out.sesion);
      setNotas(out.notes);
      setError("");
    } catch {
      setError("No se pudo abrir el cuaderno.");
    }
  }, []);

  useEffect(() => {
    let vivo = true;
    const guardada = sesionDe(almacenCasa().get());
    if (guardada) setSesion(guardada);
    void sincronizarCuaderno(almacenCasa())
      .then((out) => {
        if (!vivo) return;
        setSesion(out.sesion);
        setNotas(out.notes);
      })
      .catch(() => {
        if (vivo) setError("No se pudo abrir el cuaderno.");
      });
    const onCambio = () => {
      void cargar();
    };
    window.addEventListener(CASA_EVENT, onCambio);
    return () => {
      vivo = false;
      window.removeEventListener(CASA_EVENT, onCambio);
    };
  }, [cargar]);

  const entrar = useCallback(() => {
    const popup = abrirEntradaRevelatio();
    if (!popup) {
      setError("El navegador bloqueó la ventana de entrada.");
      return;
    }
    void esperarMensajeCasa(popup)
      .then((msg) => {
        if (msg.type === "cancelled") return;
        aplicarMensaje(msg, almacenCasa());
        publicarCasa();
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "No se pudo entrar.");
      });
  }, []);

  const salir = useCallback(() => {
    soltar();
    publicarCasa();
  }, [soltar]);

  const guardar = useCallback(
    async (notes: CasaNote[]) => {
      const actual = sesionDe(almacenCasa().get());
      if (!actual) {
        soltar();
        throw new CasaAuthError();
      }
      try {
        const out = await escribirCuaderno(actual.token, notes);
        setNotas(out.notes);
        setError("");
      } catch (err) {
        if (err instanceof CasaAuthError) {
          soltar();
          publicarCasa();
        }
        throw err;
      }
    },
    [soltar],
  );

  const value = useMemo(
    () => ({ sesion, notas, listo, error, entrar, salir, guardar }),
    [sesion, notas, listo, error, entrar, salir, guardar],
  );

  return <CasaContext.Provider value={value}>{children}</CasaContext.Provider>;
}
