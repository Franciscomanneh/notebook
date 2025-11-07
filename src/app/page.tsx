"use client";

import { useState, useMemo } from "react";
import type { Note } from "@/lib/types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import Header from "@/components/Header";
import NoteCard from "@/components/NoteCard";
import NoteDialog from "@/components/NoteDialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [notes, setNotes] = useLocalStorage<Note[]>("notes", []);
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const { toast } = useToast();

  const handleAddNote = () => {
    setCurrentNote(null);
    setDialogOpen(true);
  };

  const handleEditNote = (note: Note) => {
    setCurrentNote(note);
    setDialogOpen(true);
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter((note) => note.id !== noteId));
    toast({
      title: "Note Deleted",
      description: "Your note has been successfully deleted.",
    });
  };

  const handleSaveNote = (noteData: { title: string; content: string }) => {
    if (currentNote) {
      // Editing existing note
      setNotes(
        notes.map((note) =>
          note.id === currentNote.id ? { ...note, ...noteData, updatedAt: new Date().toISOString() } : note
        )
      );
      toast({
        title: "Note Updated",
        description: "Your note has been successfully updated.",
      });
    } else {
      // Adding new note
      const newNote: Note = {
        id: new Date().toISOString(),
        ...noteData,
        createdAt: new Date().toISOString(),
      };
      setNotes([newNote, ...notes]);
      toast({
        title: "Note Created",
        description: "Your new note has been saved.",
      });
    }
    setDialogOpen(false);
    setCurrentNote(null);
  };

  const filteredNotes = useMemo(
    () =>
      notes
        .filter(
          (note) =>
            note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            note.content.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [notes, searchTerm]
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        {filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={() => handleEditNote(note)}
                onDelete={() => handleDeleteNote(note.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full min-h-[60vh]">
            <h2 className="text-2xl font-semibold">No Notes Found</h2>
            <p className="mt-2">
              {searchTerm ? "Try a different search term." : "Click the '+' button to create your first note."}
            </p>
          </div>
        )}
      </main>

      <Button
        onClick={handleAddNote}
        size="icon"
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-lg bg-[#90EE90] text-neutral-800 hover:bg-[#7cdb7c] focus-visible:ring-green-500"
        aria-label="Add new note"
      >
        <Plus className="h-8 w-8" />
      </Button>
      
      <NoteDialog
        isOpen={dialogOpen}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setCurrentNote(null);
          }
          setDialogOpen(isOpen);
        }}
        onSave={handleSaveNote}
        note={currentNote}
      />
    </div>
  );
}
