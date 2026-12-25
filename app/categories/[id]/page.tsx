"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { use } from "react";
import { KeyBoard, LoadError } from "@/components/key-board";
import { useLang } from "@/lib/i18n";
import { SessionExpired, api } from "@/lib/vault";

interface CategoryDetail { name: string; description: string | null; color: string }

export default function CategoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { t } = useLang();
    const { data: category, error, isPending, refetch } = useQuery({
        queryKey: ["category", id],
        queryFn: () => api<CategoryDetail>(`/api/categories/${encodeURIComponent(id)}`),
        retry: false,
    });

    return (
        <>
            <section className="rack">
                <p><Link className="link" href="/categories">{t("Volver a categorías")}</Link></p>
                {isPending ? <p role="status">{t("Buscando la categoría…")}</p>
                    : error ? <><h1>{t(error instanceof SessionExpired ? "Se terminó tu hora" : "No encontramos esta categoría")}</h1><LoadError error={error} onRetry={() => refetch()} /></>
                        : <div className="rack-title">
                            <span className="rack-cap" style={{ backgroundColor: category.color }} aria-hidden="true" />
                            <div><h1>{category.name}</h1><p>{category.description || t("Sin descripción")}</p></div>
                        </div>}
            </section>
            {category ? <KeyBoard categoryId={id} /> : null}
        </>
    );
}
