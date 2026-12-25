"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDelete } from "@/components/confirm-delete";
import { KeyDrawing } from "@/components/key-drawing";
import { useLang } from "@/lib/i18n";
import { SessionExpired, api, copyText, messageOf, useSavedKeys, type SavedKey } from "@/lib/vault";

export function LoadError({ error, onRetry }: { error: Error; onRetry: () => void }) {
    const { t } = useLang();
    return (
        <div role="alert" className="board-message">
            <p>{t(messageOf(error))}</p>
            {error instanceof SessionExpired
                ? <Link className="plate" href="/login">{t("Entrar de nuevo")}</Link>
                : <button type="button" className="plate" onClick={onRetry}>{t("Reintentar")}</button>}
        </div>
    );
}

export function KeyBoard({ categoryId }: { categoryId?: string }) {
    const { t } = useLang();
    const { data: keys, error, isPending, refetch } = useSavedKeys(categoryId);
    const [copyingId, setCopyingId] = useState<string | null>(null);
    const client = useQueryClient();
    const freshId = client.getQueryData<string>(["fresh-key"]);

    const remove = useMutation({
        mutationFn: (id: string) => api(`/api/passwords/${encodeURIComponent(id)}`, "DELETE"),
        onSuccess: () => {
            toast.success(t("Clave eliminada"));
            client.invalidateQueries({ queryKey: ["passwords"] });
            client.invalidateQueries({ queryKey: ["categories"] });
        },
        onError: failure => toast.error(t(messageOf(failure))),
    });

    async function copy(key: SavedKey) {
        setCopyingId(key.id);
        try {
            const { decryptedPassword } = await api<{ decryptedPassword?: string }>(`/api/passwords/${encodeURIComponent(key.id)}`);
            if (!decryptedPassword) throw new Error("Esta clave no está disponible.");
            await copyText(decryptedPassword);
            toast.success(t("Clave de «{title}» copiada", { title: key.title }));
        } catch (failure) {
            toast.error(t(messageOf(failure)));
        } finally {
            setCopyingId(null);
        }
    }

    return (
        <section className="board" aria-labelledby="board-title">
            <h2 id="board-title">{keys?.length ? keys.length === 1 ? t("Una clave en el tablero") : t("{n} claves en el tablero", { n: keys.length }) : t("El tablero")}</h2>
            {isPending ? (
                <div className="hooks" role="status"><span className="sr-only">{t("Cargando claves guardadas")}</span>{[0, 1, 2, 3].map(index => <div key={index} className="hook is-ghost"><i /></div>)}</div>
            ) : error ? <LoadError error={error} onRetry={() => refetch()} />
                : !keys.length ? (
                    <div className="board-message">
                        <p>{t(categoryId ? "Esta categoría no tiene claves colgadas." : "Los ganchos están libres. Ponle una etiqueta a la clave de la máquina y cuélgala aquí.")}</p>
                        {categoryId ? <Link className="plate" href="/">{t("Cortar una clave")}</Link> : null}
                    </div>
                ) : <>
                    <p className="board-note">{t("Estos perfiles son decorativos y salen del identificador de cada registro. El valor no viaja con la lista: se pide al servidor cuando tocas «Copiar».")}</p>
                    <ul className="hooks">
                        {keys.map(key => {
                            const kinds = [key.hasUppercase && "mayúsculas", key.hasLowercase && "minúsculas", key.hasNumbers && "números", key.hasSymbols && "símbolos"].filter(kind => kind !== false).map(kind => t(kind)).join(", ");
                            return (
                                <li key={key.id} className={key.id === freshId ? "hook is-fresh" : "hook"}>
                                    <svg viewBox="40 20 230 850" aria-hidden="true"><g transform="translate(308 0) rotate(90)">
                                        <KeyDrawing seed={key.id.replaceAll("-", "").slice(0, Math.max(6, Math.min(key.length, 18)))} cap={key.category?.color ?? "#7d8a86"} engraving={key.length} />
                                    </g></svg>
                                    <div className="hook-label">
                                        <h3>{key.title}</h3>
                                        <p>{key.category ? key.category.name : t("Sin categoría")}</p>
                                        <p>{t("{n} caracteres", { n: key.length })}{kinds ? `: ${kinds}` : ""}</p>
                                        <div>
                                            <button type="button" className="plate" disabled={copyingId !== null} aria-label={t("Copiar la clave de {title}", { title: key.title })} onClick={() => copy(key)}>{t(copyingId === key.id ? "Copiando…" : "Copiar")}</button>
                                            <ConfirmDelete title={t("¿Eliminar «{title}»?", { title: key.title })} label={t("Eliminar {title}", { title: key.title })} disabled={remove.isPending} onConfirm={() => remove.mutate(key.id)}>
                                                {t("No se puede recuperar.")}
                                            </ConfirmDelete>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </>}
        </section>
    );
}
