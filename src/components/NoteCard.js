
import React from 'react';
import { useNavigate } from 'react-router-dom';

const NoteCard = ({ note }) => {
  const navigate = useNavigate();

  const getCategoryColor = (theme) => {
    const colors = {
      blue: '#3b82f6',
      purple: '#a855f7',
      yellow: '#eab308',
      green: '#22c55e',
      orange: '#f97316',
      gray: '#6b7280'
    };
    return colors[theme] || colors.gray;
  };

  const formatDate = (date) => {
    const now = new Date();
    const noteDate = new Date(date);
    const diffInHours = Math.floor((now - noteDate) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return noteDate.toLocaleDateString();
  };

  return (
    <div 
      className="note-card"
      onClick={() => navigate(`/note/${note._id}`)}
      style={{ borderLeft: `4px solid ${getCategoryColor(note.theme)}` }}
    >
      <div className="note-card-header">
        <span className="note-icon">{note.icon}</span>
        <div className="note-meta">
          <span className="note-category">{note.category}</span>
          {note.subcategory && (
            <>
              <span className="separator">→</span>
              <span className="note-subcategory">{note.subcategory}</span>
            </>
          )}
          <span className="separator">•</span>
          <span className="note-date">{formatDate(note.createdAt)}</span>
        </div>
      </div>

      <div className="note-content">
        <p>{note.cleanText.substring(0, 150)}{note.cleanText.length > 150 ? '...' : ''}</p>
      </div>

      {note.keywords && note.keywords.length > 0 && (
        <div className="note-keywords">
          {note.keywords.slice(0, 3).map((keyword, index) => (
            <span key={index} className="keyword-tag">
              {keyword}
            </span>
          ))}
        </div>
      )}

      {note.aiInsight && (
        <div className="note-insight">
          💡 {note.aiInsight}
        </div>
      )}
    </div>
  );
};

export default NoteCard;