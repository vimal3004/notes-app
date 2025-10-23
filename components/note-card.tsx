"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { EditNoteDialog } from "./edit-note-dialog"
import { Trash2 } from "lucide-react"

interface Note {
  _id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

interface NoteCardProps {
  note: Note
  onDelete: (noteId: string) => void
  onUpdate: (note: Note) => void
}

export function NoteCard({ note, onDelete, onUpdate }: NoteCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this note?")) return

    setIsDeleting(true)
    try {
      const response = await fetch(`/api/notes/${note._id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        onDelete(note._id)
      }
    } catch (error) {
      console.error("Failed to delete note:", error)
    } finally {
      setIsDeleting(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-foreground line-clamp-2 flex-1">{note.title}</h3>
        <div className="flex gap-2 ml-2">
          <EditNoteDialog note={note} onNoteUpdated={onUpdate} />
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <p className="text-sm text-muted-foreground line-clamp-4 mb-3">{note.content}</p>

      <p className="text-xs text-muted-foreground">{formatDate(note.createdAt)}</p>
    </Card>
  )
}
