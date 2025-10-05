import { Types } from 'mongoose';
import Category from "@/app/lib/models/category";
import { NextRequest, NextResponse } from "next/server";
import dbconnect from "@/app/config/database.js";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    await dbconnect();

    try {
        const filter = Object.fromEntries(searchParams.entries());
        const category = await Category.find({...filter});
        return NextResponse.json({ category }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error }, {status: 401});
    }
}

export async function POST(request: Request) {
    // Parse the request body
    const body = await request.json();
    const { title, context } = body;
    await dbconnect();

    try {
        const newCategory = await Category.create({title, context});
        return NextResponse.json({ category: newCategory }, {status: 201});
    } catch (error) {
        return NextResponse.json({ error }, {status: 401});
    }

}

export async function PATCH(request: Request) {
    // Parse the request body
    const body = await request.json();
    const { _id, title, context } = body;
    await dbconnect();

    try {
        const newCategory = await Category.findByIdAndUpdate(_id, {title, context}, {new: true});
        return NextResponse.json({ category: newCategory }, {status: 201});
    } catch (error) {
        return NextResponse.json({ error }, {status: 401});
    }

}

export async function DELETE(request: Request) {
    // Parse the request body
    const body = await request.json();
    const { _id } = body;
    await dbconnect();

    try {
        console.log(_id);
        const deleted = await Category.findByIdAndDelete(_id);
        return NextResponse.json({ category: deleted }, {status: 201});
    } catch (error) {
        return NextResponse.json({ error }, {status: 401});
    }

}
