import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { CasaProvider } from "@/lib/revelatio-casa-react";
import { FichaPalabra } from "@/components/ficha-palabra";
import { IdleBar } from "@/components/idle-bar";
import { EnlacesVuelta } from "@/components/enlaces-vuelta";
import { Medicion } from "@/components/medicion";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { FranjaSeccion } from "@/components/franja-seccion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BannerVerdad } from "@/components/banner-verdad";
import appCss from "../styles.css?url";
import { SCRIPT_TEMA } from "@/lib/tema";
import { SCRIPT_VOLVER } from "@/lib/volver-revelatio";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1A2340" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/icons/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/icons/favicon-48.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icons/icon-192.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/icons/icon-512.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/brand/icon-180.png?v=3" },
      {
        rel: "preload",
        href: "/fonts/cormorant-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/source-sans-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "preload", href: "/brand/seal-header.webp", as: "image", type: "image/webp" },
    ],
  }),
  component: () => (
    <html lang="es" className="antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_VOLVER }} />
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-parchment text-ink">
        <PreviewHostBridge />
        <IdleBar />
        <CasaProvider>
        <AuthProvider>
          <div className="flex min-h-dvh flex-col">
            <BannerVerdad />
            <SiteHeader />
            <FranjaSeccion />
            <div id="contenido" className="flex-1" tabIndex={-1}>
              <Outlet />
            </div>
            <SiteFooter />
          </div>
          <FichaPalabra />
          <EnlacesVuelta />
          <Medicion />
        </AuthProvider>
        </CasaProvider>
        <Scripts />
      </body>
    </html>
  ),
});
