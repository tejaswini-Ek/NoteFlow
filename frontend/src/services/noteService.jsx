import api from "./api";

// Create a note
export const createNote = async (noteData) => {
    const response = await api.post("/notes", noteData);
    return response.data;
};

// Get all notes
export const getNotes = async () => {
    const response = await api.get("/notes");
    return response.data;
};

// Get one note
export const getNoteById = async (id) => {
    const response = await api.get(`/notes/${id}`);
    return response.data;
};

// Update a note
export const updateNote = async (id, noteData) => {
    const response = await api.patch(`/notes/${id}`, noteData);
    return response.data;
};

// Delete a note
export const deleteNote = async (id) => {
    const response = await api.delete(`/notes/${id}`);
    return response.data;
};