import type { Note } from "../../types/note";
import "./NoteList.css";

type Props = { notes: Note[] };

export default function NoteList({ notes }: Props) {
  if (!notes.length) return <p className="notes-empty">малыш, добавь чтото</p>;

  return (
    <ul className="notes-list">
      {notes.map((n) => (
        <li className="note-card" key={n.id}>
          <div className="note-head">
            <h3 className="note-name">{n.title}</h3>
            <time className="note-time">{new Date(n.createdAt).toLocaleString()}</time>
          </div>
          {n.description && <p className="note-desc">{n.description}</p>}
        </li>
      ))}
    </ul>
  );
}
