"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
    AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function ConfirmDelete({ title, children, onConfirm, disabled, label }: {
    title: string; children: ReactNode; onConfirm: () => void; disabled?: boolean; label: string;
}) {
    const { t } = useLang();
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <button type="button" className="link" disabled={disabled} aria-label={label}>{t("Eliminar")}</button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>{children}</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel className="plate plate-quiet">{t("Conservar")}</AlertDialogCancel>
                    <AlertDialogAction className="plate plate-danger" onClick={onConfirm}>{t("Eliminar")}</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
