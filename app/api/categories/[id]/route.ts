import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/auth-server";
import { LIMITS, isOptionalColor, isOptionalText, isText, readObject } from "@/lib/input";

interface RouteParams {
    params: Promise<{ id: string }>;
}

// GET /api/categories/[id]
export async function GET(request: Request, { params }: RouteParams) {
    try {
        const session = await getServerSession();
        const prisma = getPrisma();
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 });
        }

        const { id } = await params;

        const category = await prisma.category.findFirst({
            where: { id, userId: session.user.id },
            include: {
                passwords: {
                    select: { id: true, title: true, createdAt: true },
                },
            },
        });

        if (!category) {
            return NextResponse.json({ error: "Categoría no encontrada" }, { status: 404 });
        }

        return NextResponse.json(category);
    } catch (error) {
        console.error("category_request_failed");
        return NextResponse.json({ error: "Error interno" }, { status: 500 });
    }
}

// PUT /api/categories/[id]
export async function PUT(request: Request, { params }: RouteParams) {
    try {
        const session = await getServerSession();
        const prisma = getPrisma();
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 });
        }

        const { id } = await params;
        const body = await readObject(request);
        if (!body || ("name" in body && !isText(body.name, LIMITS.name)) ||
            !isOptionalText(body.description, LIMITS.description) || !isOptionalColor(body.color)) {
            return NextResponse.json({ error: "Datos inválidos o demasiado largos" }, { status: 400 });
        }

        const existing = await prisma.category.findFirst({
            where: { id, userId: session.user.id },
        });

        if (!existing) {
            return NextResponse.json({ error: "Categoría no encontrada" }, { status: 404 });
        }

        const { name, description, color } = body as { name?: string; description?: string | null; color?: string | null };

        const updated = await prisma.category.update({
            where: { id },
            data: {
                ...(name && { name: name.trim() }),
                ...(description !== undefined && { description: description?.trim() || null }),
                ...(color && { color }),
            },
        });

        return NextResponse.json(updated);
    } catch (error) {
        console.error("category_request_failed");
        return NextResponse.json({ error: "Error interno" }, { status: 500 });
    }
}

// DELETE /api/categories/[id]
export async function DELETE(request: Request, { params }: RouteParams) {
    try {
        const session = await getServerSession();
        const prisma = getPrisma();
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 });
        }

        const { id } = await params;

        const existing = await prisma.category.findFirst({
            where: { id, userId: session.user.id },
        });

        if (!existing) {
            return NextResponse.json({ error: "Categoría no encontrada" }, { status: 404 });
        }

        await prisma.category.delete({ where: { id } });

        return NextResponse.json({ message: "Categoría eliminada" });
    } catch (error) {
        console.error("category_request_failed");
        return NextResponse.json({ error: "Error interno" }, { status: 500 });
    }
}
