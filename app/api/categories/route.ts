import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/auth-server";
import { LIMITS, isOptionalColor, isOptionalText, isText, readObject } from "@/lib/input";

// GET /api/categories
export async function GET() {
    try {
        const session = await getServerSession();
        const prisma = getPrisma();

        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 });
        }

        const categories = await prisma.category.findMany({
            where: {
                userId: session.user.id,
            },
            include: {
                _count: {
                    select: { passwords: true },
                },
            },
            orderBy: { createdAt: "desc" },
        });

        return NextResponse.json(categories);
    } catch (error) {
        console.error("category_list_failed");
        return NextResponse.json({ error: "Error al obtener categorías" }, { status: 500 });
    }
}

// POST /api/categories
export async function POST(request: Request) {
    try {
        const session = await getServerSession();
        const prisma = getPrisma();

        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 });
        }

        const { name, description, color } = await readObject(request) ?? {};

        if (!isText(name, LIMITS.name) || !isOptionalText(description, LIMITS.description) || !isOptionalColor(color)) {
            return NextResponse.json({ error: "Nombre requerido o datos demasiado largos" }, { status: 400 });
        }

        const category = await prisma.category.create({
            data: {
                name: name.trim(),
                description: description?.trim() || null,
                color: color || "#2f5363",
                userId: session.user.id,
            },
        });

        return NextResponse.json(category, { status: 201 });
    } catch (error) {
        console.error("category_create_failed");
        return NextResponse.json({ error: "Error al crear categoría" }, { status: 500 });
    }
}
