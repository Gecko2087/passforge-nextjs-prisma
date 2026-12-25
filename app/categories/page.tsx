"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ConfirmDelete } from "@/components/confirm-delete";
import { LoadError } from "@/components/key-board";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLang } from "@/lib/i18n";
import { api, messageOf, useCategories, type Category } from "@/lib/vault";

const capNames = ["Tinta", "Petróleo", "Acero", "Musgo", "Grafito", "Bronce"];
const caps = ["#12252f", "#2f5363", "#56798a", "#486152", "#565b5e", "#8a5a0a"];
const blank = { name: "", description: "", color: caps[1] };

export default function CategoriesPage() {
    const { t } = useLang();
    const { data: categories, error, isPending, refetch } = useCategories();
    const [editing, setEditing] = useState<Category | "new" | null>(null);
    const client = useQueryClient();
    const refresh = () => { client.invalidateQueries({ queryKey: ["categories"] }); client.invalidateQueries({ queryKey: ["passwords"] }); };

    const remove = useMutation({
        mutationFn: (id: string) => api(`/api/categories/${id}`, "DELETE"),
        onSuccess: () => { toast.success(t("Categoría eliminada")); refresh(); },
        onError: failure => toast.error(t(messageOf(failure))),
    });

    return (
        <section className="rack">
            <div className="rack-head">
                <h1>{t("Un capuchón por categoría")}</h1>
                <button type="button" className="cut" onClick={() => setEditing("new")}>{t("Nueva categoría")}</button>
            </div>
            {isPending ? <div role="status" className="caps"><span className="sr-only">{t("Cargando categorías")}</span><div className="cap is-ghost" /><div className="cap is-ghost" /></div>
                : error ? <LoadError error={error} onRetry={() => refetch()} />
                    : !categories.length ? <p className="board-message">{t("Todavía no hay categorías. Crea una y elige el color del capuchón que van a llevar sus llaves.")}</p>
                        : <ul className="caps">
                            {categories.map(category => (
                                <li key={category.id} className="cap">
                                    <svg viewBox="30 40 170 228" aria-hidden="true"><path style={{ fill: category.color }} d="M60 76L104 48H168L186 66V242L168 260H104L60 232L40 154Z" /><circle className="cap-hole" cx="84" cy="154" r="21" /></svg>
                                    <div>
                                        <h2><Link href={`/categories/${category.id}`}>{category.name}</Link></h2>
                                        <p>{category.description || t("Sin descripción")}</p>
                                        <p>{category._count.passwords === 1 ? t("1 clave") : t("{n} claves", { n: category._count.passwords })}</p>
                                        <button type="button" className="link" aria-label={t("Editar {title}", { title: category.name })} onClick={() => setEditing(category)}>{t("Editar")}</button>
                                        <ConfirmDelete title={t("¿Eliminar «{title}»?", { title: category.name })} label={t("Eliminar {title}", { title: category.name })} disabled={remove.isPending} onConfirm={() => remove.mutate(category.id)}>
                                            {t("Sus claves quedan en el tablero, sin categoría.")}
                                        </ConfirmDelete>
                                    </div>
                                </li>
                            ))}
                        </ul>}
            <Dialog open={editing !== null} onOpenChange={open => { if (!open) setEditing(null); }}>
                <DialogContent closeLabel={t("Cerrar")}>
                    <DialogHeader>
                        <DialogTitle>{t(editing === "new" ? "Nueva categoría" : "Editar categoría")}</DialogTitle>
                        <DialogDescription>{t("El color identifica a sus llaves en el tablero.")}</DialogDescription>
                    </DialogHeader>
                    {editing ? <CategoryForm category={editing === "new" ? null : editing} onDone={() => { setEditing(null); refresh(); }} onCancel={() => setEditing(null)} /> : null}
                </DialogContent>
            </Dialog>
        </section>
    );
}

function CategoryForm({ category, onDone, onCancel }: { category: Category | null; onDone: () => void; onCancel: () => void }) {
    const { t } = useLang();
    const [form, setForm] = useState(category ? { name: category.name, description: category.description ?? "", color: category.color } : blank);
    const save = useMutation({
        mutationFn: () => category ? api(`/api/categories/${category.id}`, "PUT", form) : api("/api/categories", "POST", form),
        onSuccess: () => { toast.success(t(category ? "Categoría actualizada" : "Categoría creada")); onDone(); },
    });
    const submit = (event: FormEvent) => { event.preventDefault(); if (form.name.trim()) save.mutate(); };
    return (
        <form className="category-form" onSubmit={submit}>
            <label>{t("Nombre")}<input value={form.name} maxLength={80} required placeholder={t("Redes inventadas")} onChange={event => setForm({ ...form, name: event.target.value })} /></label>
            <label>{t("Descripción, si hace falta")}<input value={form.description} maxLength={500} onChange={event => setForm({ ...form, description: event.target.value })} /></label>
            <fieldset>
                <legend>{t("Color del capuchón")}</legend>
                {caps.map((color, index) => (
                    <label key={color} className="swatch" style={{ backgroundColor: color }}>
                        <input type="radio" name="cap" checked={form.color.toLowerCase() === color} aria-label={t(capNames[index])} onChange={() => setForm({ ...form, color })} />
                    </label>
                ))}
                <label className="swatch-free">{t("Otro")}<input type="color" value={form.color} onChange={event => setForm({ ...form, color: event.target.value })} /></label>
            </fieldset>
            <p role="alert" className="form-error">{save.isError ? t(messageOf(save.error)) : ""}</p>
            <div className="form-actions">
                <button type="submit" className="plate" disabled={!form.name.trim() || save.isPending}>{t(save.isPending ? "Guardando…" : "Guardar categoría")}</button>
                <button type="button" className="plate plate-quiet" onClick={onCancel}>{t("Cancelar")}</button>
            </div>
        </form>
    );
}
