
import React, { useState } from 'react';
import { noteAPI } from '../services/api';
import { Loader } from 'lucide-react';

const NoteEditor = ({ onNoteSaved }) => {
  const [rawText, setRawText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    if (!rawText.trim()) {
      setError('Please write something');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await noteAPI.createNote(rawText);
      setRawText('');
      if (onNoteSaved) {
        onNoteSaved(response.data.note);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save note');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="note-editor">
      <div className="editor-header">
        <h2>✨ Just start typing...</h2>
      </div>
      
      <textarea
        className="editor-textarea"
        placeholder="Write your messy thoughts here... I'll clean them up for you! 🪄"
        value={rawText}
        onChange={(e) => setRawText(e.target.value)}
        disabled={loading}
        rows={10}
      />

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="editor-footer">
        <button 
          onClick={handleSave} 
          disabled={loading || !rawText.trim()}
          className="save-button"
        >
          {loading ? (
            <>
              <Loader className="spin" size={18} />
              <span>Processing magic...</span>
            </>
          ) : (
            <>
              <span>Save & Beautify</span>
              <span className="shortcut">⌘S</span>
            </>
          )}
        </button>
        
        <div className="word-count">
          {rawText.split(/\s+/).filter(Boolean).length} words
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;
