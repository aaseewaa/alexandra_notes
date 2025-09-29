import { useState } from "react";
import "./NoteForm.css";

type Props = { onAdd: (p: { title: string; description: string }) => void };

export default function NoteForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const t = title.trim();
    const d = description.trim();
    if (!t) { setError("Введите название"); return; }
    setError(""); onAdd({ title: t, description: d });
    setTitle(""); setDescription("");
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <label>Название
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="напр: погулять с псом" />
      </label>
      <label>Описание
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="описание…" />
      </label>
      {error && <div className="note-error">{error}</div>}
      <button type="submit">Добавить</button>
    </form>
  );
}
