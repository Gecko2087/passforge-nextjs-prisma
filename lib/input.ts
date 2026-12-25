// Upper bounds for user input. They sit well above normal use and keep one visitor from filling the shared demo database.
export const LIMITS = { title: 200, password: 4096, name: 80, description: 500 } as const;

export const isText = (value: unknown, max: number): value is string =>
    typeof value === "string" && value.trim().length > 0 && value.length <= max;

export const isOptionalText = (value: unknown, max: number): value is string | null | undefined =>
    value == null || (typeof value === "string" && value.length <= max);

export const isOptionalColor = (value: unknown): value is string | null | undefined =>
    value == null || value === "" || (typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value));

export const isOptionalFlag = (value: unknown): value is boolean | null | undefined =>
    value == null || typeof value === "boolean";

/** Returns the JSON body only when it is a plain object. */
export async function readObject(request: Request): Promise<Record<string, unknown> | null> {
    try {
        const body = await request.json();
        return body && typeof body === "object" && !Array.isArray(body) ? body : null;
    } catch {
        return null;
    }
}
