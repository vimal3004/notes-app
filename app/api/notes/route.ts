import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"

export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db("notes_app")
    const collection = db.collection("notes")

    const notes = await collection.find({}).sort({ createdAt: -1 }).toArray()

    return NextResponse.json(notes)
  } catch (error) {
    console.error("Failed to fetch notes:", error)
    return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, content } = await request.json()

    if (!title || !content) {
      return NextResponse.json({ error: "Title and content are required" }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db("notes_app")
    const collection = db.collection("notes")

    const newNote = {
      title,
      content,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await collection.insertOne(newNote)

    return NextResponse.json({
      _id: result.insertedId,
      ...newNote,
    })
  } catch (error) {
    console.error("Failed to create note:", error)
    return NextResponse.json({ error: "Failed to create note" }, { status: 500 })
  }
}
