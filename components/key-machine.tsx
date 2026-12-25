"use client";

import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { toast } from "sonner";
import { CuttingBench } from "@/components/key-drawing";
import { useLang } from "@/lib/i18n";
import { generatePassword, type PasswordConfig } from "@/lib/password";
import { api, copyText, messageOf, useCategories, type SavedKey } from "@/lib/vault";

const MIN = 4;
const MAX = 128;
const presets = [8, 12, 16, 24, 32];
const groups = [
    { key: "hasUppercase", label: "Mayúsculas", sample: "ABC", size: 26 },
    { key: "hasLowercase", label: "Minúsculas", sample: "abc", size: 26 },
    { key: "hasNumbers", label: "Números", sample: "123", size: 10 },
    { key: "hasSymbols", label: "Símbolos", sample: "#$%", size: 29 },
] as const;

type Dials = Required<PasswordConfig>;
interface Cut { value: string; dials: Dials; count: number }

const initial: Dials = { hasUppercase: true, hasLowercase: true, hasNumbers: true, hasSymbols: true, length: 16 };

export function KeyMachine() {
    const { t } = useLang();
    const [dials, setDials] = useState<Dials>(initial);
    const [cut, setCut] = useState<Cut | null>(null);
    const [visible, setVisible] = useState(false);
    const [error, setError] = useState("");
    const [saved, setSaved] = useState(false);
    const lengthRef = useRef<HTMLInputElement>(null);

    const lengthOk = Number.isInteger(dials.length) && dials.length >= MIN && dials.length <= MAX;
    const pool = groups.reduce((sum, group) => sum + (dials[group.key] ? group.size : 0), 0);
    const changed = cut && (Object.keys(dials) as (keyof Dials)[]).some(name => cut.dials[name] !== dials[name]);

    function cutKey() {
        if (!lengthOk) {
            setError("El largo va de 4 a 128 caracteres.");
            lengthRef.current?.focus();
            return;
        }
        if (!pool) {
            setError("Sube al menos una palanca: sin caracteres no hay clave.");
            return;
        }
        try {
            const value = generatePassword(dials);
            setCut(current => ({ value, dials, count: (current?.count ?? 0) + 1 }));
            setVisible(false);
            setSaved(false);
            setError("");
        } catch {
            setError("Este navegador no pudo generar números aleatorios. Abre la página con https y prueba de nuevo.");
        }
    }

    // The first key is cut on arrival, so the machine explains itself.
    useEffect(() => { cutKey(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

    async function copy() {
        if (!cut) return;
        try {
            await copyText(cut.value);
            toast.success(t("Clave copiada"));
        } catch (failure) {
            toast.error(t(messageOf(failure)));
        }
    }

    const set = <K extends keyof Dials>(name: K, value: Dials[K]) => { setDials(current => ({ ...current, [name]: value })); setError(""); };
    const position = lengthOk ? Math.log2(dials.length / MIN) / Math.log2(MAX / MIN) : 0;

    return (
        <section className="machine" aria-labelledby="machine-title">
            <h1 id="machine-title">{t("Corta una clave")}</h1>
            <p className="machine-lead">{t("Los dientes salen del valor: a cada clave le toca su perfil.")}</p>

            <CuttingBench key={`bench-${cut?.count ?? 0}`} seed={cut?.value ?? ""} cutting={cut !== null} />

            <div className="readout">
                <output className={visible ? "value" : "value is-hidden"} aria-live="polite">
                    {!cut ? t("Todavía no hay clave") : visible ? cut.value : <><span aria-hidden="true">{"•".repeat(Math.min(cut.value.length, 40))}</span><span className="sr-only">{t("Clave de {n} caracteres, oculta", { n: cut.value.length })}</span></>}
                </output>
                <button type="button" className="plate" disabled={!cut} aria-pressed={visible} onClick={() => setVisible(!visible)}>{t(visible ? "Ocultar" : "Mostrar")}</button>
                <button type="button" className="plate" disabled={!cut} onClick={copy}>{t("Copiar")}</button>
            </div>

            <form className="controls" noValidate onSubmit={event => { event.preventDefault(); cutKey(); }}>
                <fieldset className="length">
                    <legend>{t("Largo")}</legend>
                    <div className="knob" style={{ "--turn": `${position * 270 - 135}deg` } as CSSProperties}>
                        <input type="range" min={0} max={100} step={1} value={Math.round(position * 100)} aria-label={t("Largo de la clave")}
                            aria-valuetext={t("{n} caracteres", { n: dials.length })}
                            onChange={event => set("length", Math.round(MIN * 2 ** (event.target.valueAsNumber / 100 * Math.log2(MAX / MIN))))} />
                        <span className="knob-face" aria-hidden="true"><i /></span>
                    </div>
                    <div className="length-exact">
                        <label>{t("Caracteres")}
                            <input ref={lengthRef} type="number" inputMode="numeric" min={MIN} max={MAX} value={Number.isNaN(dials.length) ? "" : dials.length}
                                aria-invalid={!lengthOk} aria-describedby="machine-error" onChange={event => set("length", event.target.valueAsNumber)} />
                        </label>
                        <div className="presets">
                            {presets.map(length => <button key={length} type="button" aria-pressed={dials.length === length} aria-label={t("{n} caracteres", { n: length })} onClick={() => set("length", length)}>{length}</button>)}
                        </div>
                    </div>
                </fieldset>

                <fieldset className="levers">
                    <legend>{t("Caracteres que entran")}</legend>
                    {groups.map(({ key, label, sample }) => (
                        <label key={key} className="lever">
                            <input type="checkbox" checked={dials[key]} onChange={event => set(key, event.target.checked)} />
                            <span className="lever-slot" aria-hidden="true"><i /></span>
                            <span>{t(label)}<small aria-hidden="true">{sample}</small></span>
                        </label>
                    ))}
                </fieldset>

                <div className="go">
                    <button type="submit" className="cut">{t("Cortar otra clave")}</button>
                    <p>{lengthOk && pool ? <>{t("Con estos diales hay unas")} 2<sup>{Math.floor(dials.length * Math.log2(pool))}</sup> {t("claves posibles.")}</> : null}
                        {changed ? ` ${t("La clave de arriba salió con los diales anteriores.")}` : ""}</p>
                    <p id="machine-error" role="alert" className="machine-error">{error && t(error)}</p>
                </div>
            </form>

            {cut ? <SaveTag key={`tag-${cut.count}`} cut={cut} saved={saved} onSaved={() => setSaved(true)} /> : null}
        </section>
    );
}

function SaveTag({ cut, saved, onSaved }: { cut: Cut; saved: boolean; onSaved: () => void }) {
    const { t } = useLang();
    const [title, setTitle] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const categories = useCategories();
    const client = useQueryClient();

    async function save(event: FormEvent) {
        event.preventDefault();
        if (!title.trim()) { setError("Ponle un nombre a la etiqueta."); return; }
        setSaving(true);
        setError("");
        try {
            const entry = await api<SavedKey>("/api/passwords", "POST", {
                ...cut.dials, title: title.trim(), password: cut.value, categoryId: categoryId || undefined,
            });
            client.setQueryData(["fresh-key"], entry.id);
            await Promise.all([client.invalidateQueries({ queryKey: ["passwords"] }), client.invalidateQueries({ queryKey: ["categories"] })]);
            onSaved();
            toast.success(t("«{title}» ya cuelga en el tablero", { title: entry.title }));
        } catch (failure) {
            setError(messageOf(failure));
        } finally {
            setSaving(false);
        }
    }

    if (saved) return <p className="tag tag-done" role="status">{t("Colgada en el tablero. Corta otra para seguir.")}</p>;

    return (
        <form className="tag" onSubmit={save} noValidate>
            <label>{t("Etiqueta")}
                <input value={title} maxLength={200} placeholder={t("Correo inventado")} aria-invalid={Boolean(error)} aria-describedby="tag-error"
                    onChange={event => { setTitle(event.target.value); setError(""); }} />
            </label>
            <label>{t("Categoría")}
                <select value={categoryId} disabled={categories.isPending || categories.isError} onChange={event => setCategoryId(event.target.value)}>
                    <option value="">{t(categories.isPending ? "Cargando…" : "Sin categoría")}</option>
                    {categories.data?.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
                </select>
            </label>
            <button type="submit" className="plate" disabled={saving}>{t(saving ? "Colgando…" : "Colgar en el tablero")}</button>
            <p id="tag-error" role="alert">{error && t(error)}</p>
            {categories.isError ? <p>{t("No pudimos cargar las categorías.")} <button type="button" className="link" onClick={() => categories.refetch()}>{t("Reintentar")}</button></p>
                : categories.data?.length === 0 ? <p>{t("Todavía no tienes categorías.")} <Link href="/categories">{t("Crear una")}</Link></p> : null}
        </form>
    );
}
