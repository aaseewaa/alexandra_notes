import NoteForm from "./components/NoteForm/NoteForm";     
import NoteList from "./components/NoteList/NoteList";   
import { useState } from "react"; 
import type { Note } from "./types/note";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);

  function addNote(note: { title: string; description: string }) {
    setNotes((prev) => [
      { id: Date.now(), title: note.title.trim(), description: note.description.trim(), createdAt: new Date().toISOString() },
      ...prev,
    ]);
  }

  return (
    <main className="page_title_main">
      <h1 className="page_title">запиши что нибудь тут</h1>
      <NoteForm onAdd={addNote} />
      <NoteList notes={notes} />
    </main>
  );
}
