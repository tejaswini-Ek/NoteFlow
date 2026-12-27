
import { useNavigate } from "react-router-dom";

function NoteCard({
    note,
    onEdit,
    onDelete,
    deleting
}) {
    const navigate = useNavigate();

    return (
        <div className="note-card">

            <div
                className="note-card-content"
                onClick={() => navigate(`/notes/${note._id}`)}
            >
                <h3>{note.title}</h3>

                <p>
                    {note.description ||
                        "No description available."}
                </p>

                <span className="view-details">
                    View Details →
                </span>
            </div>

            <div className="note-actions">

                <button
                    type="button"
                    onClick={() => onEdit(note)}
                >
                    Edit
                </button>

                <button
                    type="button"
                    disabled={deleting}
                    onClick={() => onDelete(note._id)}
                >
                    {deleting ? "Deleting..." : "Delete"}
                </button>

            </div>

        </div>
    );
}

export default NoteCard;
