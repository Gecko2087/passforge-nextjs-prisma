"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { toast } from "sonner";
import { signOut, useSession } from "@/lib/auth-client";
import { setLang, useLang } from "@/lib/i18n";

const items = [["/", "Máquina"], ["/categories", "Categorías"]] as const;

export function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const client = useQueryClient();
    const { resolvedTheme, setTheme } = useTheme();
    const { data: session } = useSession();
    const { lang, t } = useLang();
    const entrance = pathname === "/login";

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const leave = async () => {
        await signOut();
        client.clear();
        toast.success(t("Saliste de la demo"));
        router.push("/login");
        router.refresh();
    };

    return (
        <header className="top">
            <title>{t("PassForge: ejercicio de generación de claves")}</title>
            <a className="skip" href="#main">{t("Ir al contenido")}</a>
            {entrance ? null : <>
                <Link href="/" className="brand">PassForge</Link>
                <nav aria-label={t("Secciones")}>
                    {items.map(([href, label]) => (
                        <Link key={href} href={href} aria-current={(href === "/" ? pathname === href : pathname.startsWith(href)) ? "page" : undefined}>{t(label)}</Link>
                    ))}
                </nav>
            </>}
            <div className="top-actions">
                {session?.user.role === "admin" ? <span>{t("Administrador")}</span> : null}
                <button type="button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
                    <span className="when-light">{t("Bajar la luz")}</span><span className="when-dark">{t("Prender la luz")}</span>
                </button>
                {session && !entrance ? <button type="button" onClick={leave}>{t("Salir")}</button> : null}
            </div>
            <div className="langs" role="group" aria-label={t("Idioma")}>
                <button type="button" lang="es" aria-label="ES, español" aria-pressed={lang === "es"} onClick={() => setLang("es")}>ES</button>
                <button type="button" lang="en" aria-label="EN, English" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            </div>
        </header>
    );
}

export function Footer() {
    const { t } = useLang();
    return <footer className="foot">{t("Es un ejercicio, no un gestor de contraseñas. Usa solo claves inventadas: tu espacio vence una hora después de entrar.")}</footer>;
}
