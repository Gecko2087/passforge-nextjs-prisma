"use client";

import { useQuery } from "@tanstack/react-query";

export interface SavedKey {
    id: string;
    title: string;
    length: number;
    hasUppercase: boolean;
    hasLowercase: boolean;
    hasNumbers: boolean;
    hasSymbols: boolean;
    category?: { id: string; name: string; color: string } | null;
}

export interface Category {
    id: string;
    name: string;
    description: string | null;
    color: string;
    _count: { passwords: number };
}

export class SessionExpired extends Error {
    constructor() { super("Tu acceso de una hora venció."); }
}

export async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
    let response: Response;
    try {
        response = await fetch(path, {
            method, cache: "no-store",
            ...(body !== undefined && { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
        });
    } catch {
        throw new Error("No hay conexión con el servidor. Revisa tu red y vuelve a intentar.");
    }
    if (response.status === 401) throw new SessionExpired();
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.error || "No se pudo completar la operación.");
    return data as T;
}

const retry = (count: number, error: Error) => !(error instanceof SessionExpired) && count < 1;

export const useCategories = () => useQuery({ queryKey: ["categories"], queryFn: () => api<Category[]>("/api/categories"), retry });

export const useSavedKeys = (categoryId?: string) => useQuery({
    queryKey: ["passwords", categoryId ?? "all"],
    queryFn: () => api<SavedKey[]>("/api/passwords" + (categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : "")),
    retry,
});

export async function copyText(value: string) {
    if (!navigator.clipboard?.writeText) throw new Error("Este navegador no permite copiar desde aquí.");
    try {
        await navigator.clipboard.writeText(value);
    } catch {
        throw new Error("El navegador no dio permiso para copiar.");
    }
}

export const messageOf = (error: unknown) => error instanceof Error ? error.message : "Algo falló. Prueba de nuevo.";
