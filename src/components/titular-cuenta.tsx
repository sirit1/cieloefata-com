import { signIn } from "@/lib/auth/client";
import { useCasa } from "@/lib/use-casa";
import { titularDe } from "@/lib/revelatio-casa";

export function TitularCuenta({ alSalir }: { alSalir?: () => void }) {
  const { sesion, listo, entrar, salir } = useCasa();
  const callback =
    typeof window === "undefined" ? "/" : `${window.location.pathname}${window.location.search}`;

  if (!listo) return null;

  if (!sesion) {
    return (
      <button
        type="button"
        className="titular-cuenta titular-entrar"
        onClick={() => {
          void signIn("grok-google", { callbackURL: callback }).catch(() => entrar());
          alSalir?.();
        }}
      >
        Entrar
      </button>
    );
  }

  const nombre = titularDe(sesion);
  return (
    <span className="titular-cuenta">
      {sesion.image ? <img src={sesion.image} alt="" width={28} height={28} /> : null}
      <span className="titular-nombre">{nombre}</span>
      <button
        type="button"
        className="titular-salir"
        onClick={() => {
          salir();
          alSalir?.();
        }}
      >
        Salir
      </button>
    </span>
  );
}
