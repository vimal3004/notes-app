"use client"

import { NoteCard } from "./note-card"

interface Note {
  _id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

interface NotesGridProps {
  notes: Note[]
  onNoteDeleted: (noteId: string) => void
  onNoteUpdated: (note: Note) => void
}

export function NotesGrid({ notes, onNoteDeleted, onNoteUpdated }: NotesGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note) => (
        <NoteCard key={note._id} note={note} onDelete={onNoteDeleted} onUpdate={onNoteUpdated} />
      ))}
    </div>
  )
}
