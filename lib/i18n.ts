"use client";

import { useSyncExternalStore } from "react";

export type Lang = "es" | "en";

// Spanish is the source text. Every string shown on screen, server errors included, is a key here.
export const english: Record<string, string> = {
    // Shell
    "PassForge: ejercicio de generación de claves": "PassForge: a password generation exercise",
    "Ir al contenido": "Skip to content",
    "Secciones": "Sections",
    "Idioma": "Language",
    "Máquina": "Machine",
    "Categorías": "Categories",
    "Administrador": "Administrator",
    "Bajar la luz": "Lights down",
    "Prender la luz": "Lights up",
    "Salir": "Leave",
    "Saliste de la demo": "You left the demo",
    "Es un ejercicio, no un gestor de contraseñas. Usa solo claves inventadas: tu espacio vence una hora después de entrar.":
        "This is an exercise, not a password manager. Use made-up passwords only: your space expires an hour after you enter.",

    // Entrance
    "Una máquina de cortar llaves que fabrica claves. Mueves los diales, cada carácter corta un diente y la clave queda colgada en tu tablero.":
        "A key-cutting machine that makes passwords. Set the dials, watch each character cut a tooth, then hang the key on your board.",
    "Entrar como visitante": "Enter as a visitor",
    "Preparando tu espacio…": "Setting up your space…",
    "Sin registro. Tu espacio dura una hora y se borra.": "No sign-up. Your space lasts an hour and is then deleted.",
    "Hay muchas visitas en este momento o se agotó el cupo del día. Prueba en un minuto o vuelve mañana.":
        "There are too many visitors right now, or today's limit has been reached. Try again in a minute or come back tomorrow.",
    "No pudimos preparar tu espacio. Prueba de nuevo.": "We couldn't set up your space. Please try again.",
    "No hay conexión con el servidor. Revisa tu red y vuelve a intentar.": "Can't reach the server. Check your connection and try again.",

    // Machine
    "Corta una clave": "Cut a password",
    "Los dientes salen del valor: a cada clave le toca su perfil.": "The teeth come from the password itself, so each one shapes its own key.",
    "Todavía no hay clave": "No password yet",
    "Clave de {n} caracteres, oculta": "{n}-character password, hidden",
    "Mostrar": "Show",
    "Ocultar": "Hide",
    "Copiar": "Copy",
    "Clave copiada": "Password copied",
    "Largo": "Length",
    "Largo de la clave": "Password length",
    "{n} caracteres": "{n} characters",
    "Caracteres": "Characters",
    "Caracteres que entran": "Characters to include",
    "Mayúsculas": "Uppercase",
    "Minúsculas": "Lowercase",
    "Números": "Numbers",
    "Símbolos": "Symbols",
    "Cortar otra clave": "Cut another one",
    "Con estos diales hay unas": "These dials allow about",
    "claves posibles.": "possible passwords.",
    "La clave de arriba salió con los diales anteriores.": "The password above was cut with the previous settings.",
    "El largo va de 4 a 128 caracteres.": "Length must be between 4 and 128 characters.",
    "Sube al menos una palanca: sin caracteres no hay clave.": "Raise at least one lever: no characters, no password.",
    "Este navegador no pudo generar números aleatorios. Abre la página con https y prueba de nuevo.":
        "This browser couldn't generate random numbers. Open the page over https and try again.",
    "Etiqueta": "Label",
    "Correo inventado": "Made-up email",
    "Categoría": "Category",
    "Cargando…": "Loading…",
    "Sin categoría": "No category",
    "Colgar en el tablero": "Hang it on the board",
    "Colgando…": "Hanging…",
    "Ponle un nombre a la etiqueta.": "Give the label a name.",
    "«{title}» ya cuelga en el tablero": "“{title}” is now on the board",
    "Colgada en el tablero. Corta otra para seguir.": "It's on the board. Cut another one to carry on.",
    "No pudimos cargar las categorías.": "We couldn't load the categories.",
    "Reintentar": "Try again",
    "Todavía no tienes categorías.": "You don't have any categories yet.",
    "Crear una": "Create one",

    // Board
    "El tablero": "The board",
    "Una clave en el tablero": "One key on the board",
    "{n} claves en el tablero": "{n} keys on the board",
    "Cargando claves guardadas": "Loading saved keys",
    "Los ganchos están libres. Ponle una etiqueta a la clave de la máquina y cuélgala aquí.":
        "The hooks are empty. Label the key in the machine and hang it here.",
    "Esta categoría no tiene claves colgadas.": "This category has no keys on the board.",
    "Cortar una clave": "Cut a password",
    "Estos perfiles son decorativos y salen del identificador de cada registro. El valor no viaja con la lista: se pide al servidor cuando tocas «Copiar».":
        "These shapes are decorative and come from each record's ID. The password isn't sent with the list; it is requested from the server when you press “Copy”.",
    "mayúsculas": "uppercase",
    "minúsculas": "lowercase",
    "números": "numbers",
    "símbolos": "symbols",
    "Copiando…": "Copying…",
    "Copiar la clave de {title}": "Copy the password for {title}",
    "Clave de «{title}» copiada": "Password for “{title}” copied",
    "Esta clave no está disponible.": "This password isn't available.",
    "Este navegador no permite copiar desde aquí.": "This browser doesn't allow copying from here.",
    "El navegador no dio permiso para copiar.": "The browser didn't allow access to the clipboard.",
    "Eliminar": "Delete",
    "Eliminar {title}": "Delete {title}",
    "¿Eliminar «{title}»?": "Delete “{title}”?",
    "No se puede recuperar.": "This can't be undone.",
    "Conservar": "Keep",
    "Clave eliminada": "Password deleted",
    "Tu acceso de una hora venció.": "Your one-hour access has expired.",
    "Entrar de nuevo": "Enter again",
    "Cerrar": "Close",

    // Categories
    "Un capuchón por categoría": "A key cap for every category",
    "Nueva categoría": "New category",
    "Editar categoría": "Edit category",
    "Cargando categorías": "Loading categories",
    "Todavía no hay categorías. Crea una y elige el color del capuchón que van a llevar sus llaves.":
        "No categories yet. Create one and pick the cap color its keys will wear.",
    "Sin descripción": "No description",
    "1 clave": "1 key",
    "{n} claves": "{n} keys",
    "Editar": "Edit",
    "Editar {title}": "Edit {title}",
    "Sus claves quedan en el tablero, sin categoría.": "Its keys stay on the board without a category.",
    "El color identifica a sus llaves en el tablero.": "The color identifies its keys on the board.",
    "Nombre": "Name",
    "Redes inventadas": "Made-up social accounts",
    "Descripción, si hace falta": "Description, if you need one",
    "Color del capuchón": "Cap color",
    "Tinta": "Ink",
    "Petróleo": "Petrol",
    "Acero": "Steel",
    "Musgo": "Moss",
    "Grafito": "Graphite",
    "Bronce": "Bronze",
    "Otro": "Other",
    "Guardar categoría": "Save category",
    "Guardando…": "Saving…",
    "Cancelar": "Cancel",
    "Categoría creada": "Category created",
    "Categoría actualizada": "Category updated",
    "Categoría eliminada": "Category deleted",
    "Volver a categorías": "Back to categories",
    "Buscando la categoría…": "Finding the category…",
    "Se terminó tu hora": "Your hour is up",
    "No encontramos esta categoría": "We couldn't find this category",

    // Errors that come from the API
    "No se pudo completar la operación.": "That didn't work. Please try again.",
    "Algo falló. Prueba de nuevo.": "Something went wrong. Please try again.",
    "Categoría no encontrada": "Category not found",
    "Categoría inválida": "Invalid category",
    "Contraseña no encontrada": "Password not found",
    "Contraseña inválida": "Invalid password",
    "Datos inválidos": "Invalid data",
    "Datos inválidos o demasiado largos": "Invalid or too long",
    "Nombre requerido o datos demasiado largos": "Name missing, or data too long",
    "Título y contraseña son requeridos": "A label and a password are required",
    "Título inválido": "Invalid label",
    "Longitud inválida": "Invalid length",
    "Opciones inválidas": "Invalid options",
    "Campos no permitidos": "Unexpected fields",
    "Solicitud demasiado grande": "The request is too large",
    "Ruta no disponible en la demo": "Not available in this demo",
    "No autorizado": "You need to enter again",
    "Error interno": "Internal error",
    "Error al actualizar": "Couldn't save the changes",
    "Error al eliminar": "Couldn't delete it",
    "Error al crear categoría": "Couldn't create the category",
    "Error al obtener categorías": "Couldn't load the categories",
    "Error al crear contraseña": "Couldn't save the password",
    "Error al obtener contraseña": "Couldn't load the password",
    "Error al obtener contraseñas": "Couldn't load the passwords",
};

const isLang = (value: unknown): value is Lang => value === "es" || value === "en";
const listeners = new Set<() => void>();
let current: Lang | null = null;

/** ?lang= wins, then the saved choice, then Spanish. The sign-in redirect keeps ?lang= inside its own parameter. */
function initial(): Lang {
    const search = new URLSearchParams(window.location.search);
    const wanted = search.get("lang") ?? new URLSearchParams(search.get("redirect")?.split("?")[1]).get("lang");
    if (isLang(wanted)) {
        remember(wanted);
        return wanted;
    }
    try {
        const saved = localStorage.getItem("lang");
        if (isLang(saved)) return saved;
    } catch { /* Storage can be blocked. */ }
    return "es";
}

function remember(lang: Lang) {
    try { localStorage.setItem("lang", lang); } catch { /* The choice lasts until the page is closed. */ }
}

export function setLang(lang: Lang) {
    current = lang;
    remember(lang);
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", lang);
        window.history.replaceState(window.history.state, "", url);
    }
    listeners.forEach(listener => listener());
}

const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };

export function translate(lang: Lang, text: string, values: Record<string, string | number> = {}) {
    const template = lang === "en" ? english[text] ?? text : text;
    return template.replace(/\{(\w+)\}/g, (whole, name) => name in values ? String(values[name]) : whole);
}

export function useLang() {
    const lang = useSyncExternalStore<Lang>(subscribe, () => current ??= initial(), () => "es");
    return { lang, t: (text: string, values?: Record<string, string | number>) => translate(lang, text, values) };
}
