"use client"

import { useEffect, useState, useMemo } from "react"
import { NotesGrid } from "@/components/notes-grid"
import { CreateNoteDialog } from "@/components/create-note-dialog"
import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { SortDropdown } from "@/components/sort-dropdown"

export default function Home() {
  const [notes, setNotes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("newest")

  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    try {
      const response = await fetch("/api/notes")
      const data = await response.json()
      setNotes(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("Failed to fetch notes:", error)
      setNotes([])
    } finally {
      setLoading(false)
    }
  }

  const filteredAndSortedNotes = useMemo(() => {
    if (!Array.isArray(notes)) {
      return []
    }

    const filtered = notes.filter(
      (note: any) =>
        note.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content?.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    // Sort based on selected option
    switch (sortBy) {
      case "oldest":
        return filtered.sort((a: any, b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      case "title-asc":
        return filtered.sort((a: any, b: any) => a.title.localeCompare(b.title))
      case "title-desc":
        return filtered.sort((a: any, b: any) => b.title.localeCompare(a.title))
      case "newest":
      default:
        return filtered.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }
  }, [notes, searchQuery, sortBy])

  const handleNoteCreated = (newNote: any) => {
    if (newNote && newNote._id && newNote.title && newNote.content) {
      setNotes([newNote, ...notes])
    } else {
      console.error("Invalid note object received:", newNote)
    }
  }

  const handleNoteDeleted = (noteId: string) => {
    setNotes(notes.filter((note: any) => note._id !== noteId))
  }

  const handleNoteUpdated = (updatedNote: any) => {
    setNotes(notes.map((note: any) => (note._id === updatedNote._id ? updatedNote : note)))
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">My Notes</h1>
          <CreateNoteDialog onNoteCreated={handleNoteCreated} />
        </div>

        <div className="flex gap-4 mb-6 flex-col sm:flex-row">
          <div className="flex-1">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
          <SortDropdown value={sortBy} onChange={setSortBy} />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-muted-foreground">Loading notes...</div>
          </div>
        ) : filteredAndSortedNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="text-muted-foreground mb-4">
              {searchQuery ? "No notes match your search" : "No notes yet"}
            </div>
            <p className="text-sm text-muted-foreground">
              {searchQuery ? "Try a different search term" : "Create your first note to get started"}
            </p>
          </div>
        ) : (
          <NotesGrid
            notes={filteredAndSortedNotes}
            onNoteDeleted={handleNoteDeleted}
            onNoteUpdated={handleNoteUpdated}
          />
        )}
      </div>
    </main>
  )
}
