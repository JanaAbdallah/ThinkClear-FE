import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { noteAPI } from '../services/api';
import { ArrowLeft, Trash2, Edit } from 'lucide-react';

const NoteView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNote();
  }, [id]);

  const loadNote = async () => {
    try {
      const response = await noteAPI.getNote(id);
      setNote(response.data.note);
    } catch (error) {
      console.error('Error loading note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await noteAPI.deleteNote(id);
        navigate('/dashboard');
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading note...</div>;
  }

  if (!note) {
    return <div className="error">Note not found</div>;
  }

  return (
    <div className="note-view-container">
      <div className="note-view-header">
        <button onClick={() => navigate('/dashboard')} className="back-button">
          <ArrowLeft size={20} />
          Back
        </button>
        <div className="note-actions">
          <button className="icon-button" title="Delete">
            <Trash2 size={20} onClick={handleDelete} />
          </button>
        </div>
      </div>

      <div className="note-view-content">
        <div className="note-meta-large">
          <span className="note-icon-large">{note.icon}</span>
          <div>
            <div className="note-category-large">
              {note.category}
              {note.subcategory && ` → ${note.subcategory}`}
            </div>
            <div className="note-date-large">
              {new Date(note.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>

        <div className="note-text-large">
          {note.cleanText}
        </div>

        {note.keywords && note.keywords.length > 0 && (
          <div className="note-keywords-large">
            <h3>Key Concepts</h3>
            <div className="keywords-list">
              {note.keywords.map((keyword, index) => (
                <span key={index} className="keyword-tag-large">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}

        {note.aiInsight && (
          <div className="note-insight-large">
            <h3>💡 AI Insight</h3>
            <p>{note.aiInsight}</p>
          </div>
        )}

        {note.rawText && (
          <details className="raw-text-section">
            <summary>View original text</summary>
            <div className="raw-text">
              {note.rawText}
            </div>
          </details>
        )}
      </div>
    </div>
  );
};

export default NoteView;