import { useState, useEffect } from 'react';
import { noteAPI } from '../services/api';
import './Notes.css';

function Notes({ onClose }) {
  const [notes, setNotes] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const response = await noteAPI.getAll();
      setNotes(response.data.data);
    } catch (error) {
      console.error('Error loading notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    try {
      if (editingNote) {
        await noteAPI.update(editingNote._id, { title, content });
      } else {
        await noteAPI.create({ title, content });
      }
      await loadNotes();
      resetForm();
    } catch (error) {
      console.error('Error saving note:', error);
      const errorMessage = error.response?.data?.message || 'Failed to save note. Please try again.';
      alert(errorMessage);
    }
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
    setShowAddModal(true);
  };

  const handleDeleteNote = async (noteId) => {
    try {
      await noteAPI.delete(noteId);
      await loadNotes();
      setConfirmDelete(null);
    } catch (error) {
      console.error('Error deleting note:', error);
      const errorMessage = error.response?.data?.message || 'Failed to delete note. Please try again.';
      alert(errorMessage);
    }
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setEditingNote(null);
    setShowAddModal(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content notes-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>My Notes</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="notes-container">
          <button
            className="add-note-btn"
            onClick={() => setShowAddModal(true)}
          >
            + Add Note
          </button>

          {loading ? (
            <div className="notes-loading">Loading notes...</div>
          ) : notes.length === 0 ? (
            <div className="notes-empty">
              <p>No notes yet. Create your first note!</p>
            </div>
          ) : (
            <div className="notes-grid">
              {notes.map((note) => (
                <div key={note._id} className="note-card">
                  <div className="note-card-header">
                    <h3 className="note-title">{note.title}</h3>
                    <div className="note-actions">
                      <button
                        className="note-edit-btn"
                        onClick={() => handleEditNote(note)}
                        title="Edit note"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                      </button>
                      <button
                        className="note-delete-btn"
                        onClick={() => setConfirmDelete(note)}
                        title="Delete note"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          <line x1="10" y1="11" x2="10" y2="17"></line>
                          <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <p className="note-content">{note.content}</p>
                  <div className="note-footer">
                    <span className="note-date">
                      {formatDate(note.updatedAt)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {showAddModal && (
          <div className="note-form-overlay" onClick={resetForm}>
            <div className="note-form-modal" onClick={(e) => e.stopPropagation()}>
              <div className="note-form-header">
                <h3>{editingNote ? 'Edit Note' : 'Add New Note'}</h3>
                <button className="close-btn" onClick={resetForm}>✕</button>
              </div>
              <form onSubmit={handleAddNote}>
                <div className="form-group">
                  <label htmlFor="noteTitle">Title</label>
                  <input
                    type="text"
                    id="noteTitle"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter note title"
                    maxLength={100}
                    required
                  />
                  <span className="char-count">{title.length}/100</span>
                </div>
                <div className="form-group">
                  <label htmlFor="noteContent">Content</label>
                  <textarea
                    id="noteContent"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your note here..."
                    rows={8}
                    maxLength={2000}
                    required
                  />
                  <span className="char-count">{content.length}/2000</span>
                </div>
                <div className="form-actions">
                  <button type="button" onClick={resetForm} className="cancel-btn">
                    Cancel
                  </button>
                  <button type="submit" className="save-btn">
                    {editingNote ? 'Update' : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {confirmDelete && (
          <div className="note-form-overlay" onClick={() => setConfirmDelete(null)}>
            <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
              <h3>Delete Note</h3>
              <p>Are you sure you want to delete "{confirmDelete.title}"? This action cannot be undone.</p>
              <div className="confirm-actions">
                <button onClick={() => setConfirmDelete(null)} className="cancel-btn">
                  Cancel
                </button>
                <button onClick={() => handleDeleteNote(confirmDelete._id)} className="confirm-btn danger">
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notes;
