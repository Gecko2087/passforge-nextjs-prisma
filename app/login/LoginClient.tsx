"use client";

import { useEffect, useState } from "react";
import { CuttingBench } from "@/components/key-drawing";
import { useLang } from "@/lib/i18n";
import { signIn } from "@/lib/auth-client";

export default function LoginClient() {
    const { t } = useLang();
    const [entering, setEntering] = useState(false);
    const [error, setError] = useState("");
    // The opening is plain CSS, so it runs before the page hydrates. This only cleans it up.
    const [opening, setOpening] = useState(true);
    useEffect(() => {
        const end = () => setOpening(false);
        const timer = setTimeout(end, 2600);
        window.addEventListener("pointerdown", end);
        window.addEventListener("keydown", end);
        return () => { clearTimeout(timer); window.removeEventListener("pointerdown", end); window.removeEventListener("keydown", end); };
    }, []);

    async function enter() {
        setEntering(true);
        setError("");
        try {
            const result = await signIn.anonymous();
            if (!result.error) {
                window.location.href = "/";
                return;
            }
            setError(result.error.status === 429
                ? "Hay muchas visitas en este momento o se agotó el cupo del día. Prueba en un minuto o vuelve mañana."
                : "No pudimos preparar tu espacio. Prueba de nuevo.");
        } catch {
            setError("No hay conexión con el servidor. Revisa tu red y vuelve a intentar.");
        }
        setEntering(false);
    }

    return (
        <div className="entrance">
            {opening ? (
                <div className="opening" aria-hidden="true">
                    <div className="opening-half"><strong>PassForge</strong></div>
                    <div className="opening-half"><strong>PassForge</strong></div>
                    <div className="opening-line" />
                    <div className="opening-saw"><i /></div>
                </div>
            ) : null}
            <h1>PassForge</h1>
            <p className="entrance-lead">{t("Una máquina de cortar llaves que fabrica claves. Mueves los diales, cada carácter corta un diente y la clave queda colgada en tu tablero.")}</p>
            <button type="button" className="cut" onClick={enter} disabled={entering} aria-busy={entering}>
                {t(entering ? "Preparando tu espacio…" : "Entrar como visitante")}
            </button>
            <p role="alert" className="machine-error">{error && t(error)}</p>
            <p className="entrance-note">{t("Sin registro. Tu espacio dura una hora y se borra.")}</p>
            <CuttingBench seed="visitante-demo" cutting key={String(opening)} />
        </div>
    );
}
