
import React, { useState, useEffect } from 'react';
import { noteAPI } from '../services/api';
import NoteEditor from '../components/NoteEditor';
import NoteCard from '../components/NoteCard';
import { Search, Filter } from 'lucide-react';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadNotes();
  }, [selectedCategory]);

  const loadNotes = async () => {
    try {
      const params = selectedCategory !== 'all' ? { category: selectedCategory } : {};
      const response = await noteAPI.getAllNotes(params);
      setNotes(response.data.notes);
    } catch (error) {
      console.error('Error loading notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNoteSaved = (newNote) => {
    setNotes([newNote, ...notes]);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadNotes();
      return;
    }

    try {
      const response = await noteAPI.searchNotes(searchQuery);
      setNotes(response.data.notes);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const categories = ['all', 'Work', 'Personal', 'Ideas', 'Learning', 'Meeting', 'Task'];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>✨ ThinkClear</h1>
        <p>Write messy. Get clean notes. ✨</p>
      </div>

      <div className="editor-section">
        <NoteEditor onNoteSaved={handleNoteSaved} />
      </div>

      <div className="notes-section">
        <div className="notes-toolbar">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search your notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>

          <div className="category-filter">
            <Filter size={20} />
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat.toLowerCase()}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="notes-grid">
          {loading ? (
            <div className="loading">Loading notes...</div>
          ) : notes.length === 0 ? (
            <div className="empty-state">
              <p>📝 No notes yet. Start writing above!</p>
            </div>
          ) : (
            notes.map(note => (
              <NoteCard key={note._id} note={note} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;