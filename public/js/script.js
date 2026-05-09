// API Base URL
const API_BASE = '../backend/api';

// Category colors mapping
const categoryColors = {
  'General': '#FFE082',
  'Personal': '#F8BBD0',
  'Work': '#BBDEFB',
  'Ideas': '#C5E1A5',
  'Shopping': '#FFE0B2',
  'Todo': '#E1BEE7'
};

// DOM Elements
const noteForm = document.getElementById('note-form');
const noteTitleInput = document.getElementById('note-title');
const noteContentInput = document.getElementById('note-content');
const noteCategoryInput = document.getElementById('note-category');
const noteColorInput = document.getElementById('note-color');

const notesContainer = document.getElementById('notes-container');
const searchInput = document.getElementById('search-input');
const errorMessage = document.getElementById('error-message');
const yearSpan = document.getElementById('year');

// View switcher navigation
const navAllBtn = document.getElementById('nav-all');
const navCategoriesBtn = document.getElementById('nav-categories');
const navTrashBtn = document.getElementById('nav-trash');

const notesView = document.getElementById('notes-view');
const categoriesView = document.getElementById('categories-view');
const trashView = document.getElementById('trash-view');

const categoriesContainer = document.getElementById('categories-container');
const trashContainer = document.getElementById('trash-container');
const emptyTrashBtn = document.getElementById('empty-trash-btn');

// Edit modal
const editModal = document.getElementById('edit-modal');
const editForm = document.getElementById('edit-form');
const closeModalBtn = document.querySelector('.close-modal');
const cancelEditBtn = document.getElementById('cancel-edit');

// Set current year
yearSpan.textContent = new Date().getFullYear();

// Event listeners
document.addEventListener('DOMContentLoaded', loadNotes);
noteForm.addEventListener('submit', handleAddNote);
searchInput.addEventListener('input', handleSearch);
emptyTrashBtn.addEventListener('click', handleEmptyTrash);

// Navigation listeners
navAllBtn.addEventListener('click', switchToNotesView);
navCategoriesBtn.addEventListener('click', switchToCategoriesView);
navTrashBtn.addEventListener('click', switchToTrashView);

// Edit modal
closeModalBtn.addEventListener('click', closeEditModal);
cancelEditBtn.addEventListener('click', closeEditModal);
editForm.addEventListener('submit', handleUpdateNote);
editModal.addEventListener('click', function(e) {
  if (e.target === editModal) closeEditModal();
});

// Color swatch selection
document.querySelectorAll('.color-swatch').forEach(swatch => {
  swatch.addEventListener('click', function(e) {
    e.preventDefault();
    const color = this.getAttribute('data-color');
    const container = this.closest('.color-picker-container');
    const hiddenInput = container.querySelector('input[type="hidden"]');
    
    // Update hidden input
    hiddenInput.value = color;
    
    // Update active state
    container.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
    this.classList.add('active');
  });
});

// Set initial active color swatch
document.querySelectorAll('.color-swatch').forEach(swatch => {
  if (swatch.getAttribute('data-color') === '#FFE082') {
    swatch.classList.add('active');
  }
});

/**
 * Load all non-archived notes
 */
async function loadNotes() {
  try {
    const response = await fetch(`${API_BASE}/get_notes.php`);
    
    if (!response.ok) {
      throw new Error('Failed to load notes');
    }
    
    const data = await response.json();
    
    if (data.success) {
      renderNotes(data.notes);
    } else {
      console.error('Error loading notes:', data.message);
    }
  } catch (error) {
    console.error('Error:', error);
    errorMessage.textContent = 'Failed to load notes. Please refresh the page.';
    errorMessage.classList.remove('hidden');
  }
}

/**
 * Handle adding a new note
 */
async function handleAddNote(event) {
  event.preventDefault();
  
  const title = noteTitleInput.value.trim();
  const content = noteContentInput.value.trim();
  const category = noteCategoryInput.value;
  const color = noteColorInput.value;
  
  // Validation
  if (title === '' && content === '') {
    errorMessage.textContent = 'Note cannot be empty.';
    errorMessage.classList.remove('hidden');
    return;
  }
  
  clearError();
  
  try {
    const response = await fetch(`${API_BASE}/add_note.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: title,
        content: content,
        category: category,
        color: color
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Clear form
      noteTitleInput.value = '';
      noteContentInput.value = '';
      noteCategoryInput.value = 'General';
      noteColorInput.value = '#FFE082';
      
      // Reset color swatches
      document.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.classList.remove('active');
        if (swatch.getAttribute('data-color') === '#FFE082') {
          swatch.classList.add('active');
        }
      });
      
      // Reload notes
      loadNotes();
    } else {
      errorMessage.textContent = data.message || 'Failed to add note';
      errorMessage.classList.remove('hidden');
    }
  } catch (error) {
    console.error('Error:', error);
    errorMessage.textContent = 'Error adding note. Please try again.';
    errorMessage.classList.remove('hidden');
  }
}

/**
 * Handle updating a note
 */
async function handleUpdateNote(event) {
  event.preventDefault();
  
  const noteId = document.getElementById('edit-note-id').value;
  const title = document.getElementById('edit-title').value.trim();
  const content = document.getElementById('edit-content').value.trim();
  const category = document.getElementById('edit-category').value;
  const color = document.getElementById('edit-color').value;
  
  if (title === '' && content === '') {
    alert('Note cannot be empty');
    return;
  }
  
  try {
    const response = await fetch(`${API_BASE}/update_note.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: noteId,
        title: title,
        content: content,
        category: category,
        color: color
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      closeEditModal();
      loadNotes();
    } else {
      alert(data.message || 'Failed to update note');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error updating note. Please try again.');
  }
}

/**
 * Handle deleting a note (move to trash)
 */
async function handleDeleteNote(noteId) {
  try {
    const response = await fetch(`${API_BASE}/delete_note.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: noteId
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      loadNotes();
    } else {
      alert(data.message || 'Failed to delete note');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error deleting note. Please try again.');
  }
}

/**
 * Handle pinning a note
 */
async function handlePinNote(noteId, event) {
  event.stopPropagation();
  
  try {
    const response = await fetch(`${API_BASE}/pin_note.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: noteId
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      loadNotes();
    } else {
      alert(data.message || 'Failed to pin note');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error pinning note. Please try again.');
  }
}

/**
 * Handle restoring note from trash
 */
async function handleRestoreNote(noteId) {
  try {
    const response = await fetch(`${API_BASE}/restore_note.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: noteId
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      loadTrash();
      loadNotes();
    } else {
      alert(data.message || 'Failed to restore note');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error restoring note. Please try again.');
  }
}

/**
 * Handle permanently deleting note from trash
 */
async function handlePermanentlyDeleteNote(noteId) {
  try {
    const response = await fetch(`${API_BASE}/delete_trash_note.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: noteId
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      loadTrash();
    } else {
      alert(data.message || 'Failed to delete note');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error deleting note. Please try again.');
  }
}

/**
 * Handle empty trash
 */
async function handleEmptyTrash() {
  try {
    const response = await fetch(`${API_BASE}/empty_trash.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      loadTrash();
    } else {
      alert(data.message || 'Failed to empty trash');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error emptying trash. Please try again.');
  }
}

/**
 * Handle search
 */
async function handleSearch(event) {
  const query = event.target.value.trim();
  
  if (query === '') {
    loadNotes();
    return;
  }
  
  try {
    const response = await fetch(`${API_BASE}/search_notes.php?q=${encodeURIComponent(query)}`);
    
    if (!response.ok) {
      throw new Error('Search failed');
    }
    
    const data = await response.json();
    
    if (data.success) {
      renderNotes(data.notes);
    } else {
      console.error('Search error:', data.message);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

/**
 * Load trash notes
 */
async function loadTrash() {
  try {
    const response = await fetch(`${API_BASE}/get_trash_notes.php`);
    
    if (!response.ok) {
      throw new Error('Failed to load trash');
    }
    
    const data = await response.json();
    
    if (data.success) {
      renderTrash(data.notes);
      
      // Show/hide empty trash button
      if (data.count > 0) {
        emptyTrashBtn.style.display = 'flex';
      } else {
        emptyTrashBtn.style.display = 'none';
      }
    } else {
      console.error('Error loading trash:', data.message);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

/**
 * Load and render categories view
 */
async function loadCategories() {
  try {
    const response = await fetch(`${API_BASE}/get_notes.php`);
    
    if (!response.ok) {
      throw new Error('Failed to load categories');
    }
    
    const data = await response.json();
    
    if (data.success) {
      const notes = data.notes;
      
      // Count notes by category
      const categoryCounts = {};
      Object.keys(categoryColors).forEach(cat => {
        categoryCounts[cat] = 0;
      });
      
      notes.forEach(note => {
        if (categoryCounts[note.category] !== undefined) {
          categoryCounts[note.category]++;
        }
      });
      
      renderCategories(categoryCounts);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

/**
 * Render notes to the DOM
 */
function renderNotes(notes) {
  notesContainer.innerHTML = '';
  
  if (notes.length === 0) {
    notesContainer.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; color: #999;">No notes yet. Create your first note!</p>';
    return;
  }
  
  notes.forEach(note => {
    const noteElement = createNoteElement(note);
    notesContainer.appendChild(noteElement);
  });
}

/**
 * Render trash notes to the DOM
 */
function renderTrash(notes) {
  trashContainer.innerHTML = '';
  
  if (notes.length === 0) {
    trashContainer.innerHTML = '<div class="trash-empty">Trash is empty</div>';
    return;
  }
  
  notes.forEach(note => {
    const noteElement = createTrashNoteElement(note);
    trashContainer.appendChild(noteElement);
  });
}

/**
 * Render categories to the DOM
 */
function renderCategories(categoryCounts) {
  categoriesContainer.innerHTML = '';
  
  Object.entries(categoryColors).forEach(([category, color]) => {
    const count = categoryCounts[category] || 0;
    const categoryCard = document.createElement('div');
    categoryCard.className = 'category-card';
    categoryCard.style.borderLeftColor = color;
    categoryCard.innerHTML = `
      <div class="category-name">${escapeHtml(category)}</div>
      <div class="category-count">${count} note${count !== 1 ? 's' : ''}</div>
    `;
    
    categoryCard.addEventListener('click', () => {
      searchInput.value = `category:${category}`;
      switchToNotesView();
      handleCategoryFilter(category);
    });
    
    categoriesContainer.appendChild(categoryCard);
  });
}

/**
 * Filter notes by category
 */
async function handleCategoryFilter(category) {
  try {
    const response = await fetch(`${API_BASE}/search_notes.php?category=${encodeURIComponent(category)}`);
    
    if (!response.ok) {
      throw new Error('Search failed');
    }
    
    const data = await response.json();
    
    if (data.success) {
      renderNotes(data.notes);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

/**
 * Create a note element
 */
function createNoteElement(note) {
  const noteDiv = document.createElement('div');
  noteDiv.className = 'note';
  
  // Set border color based on category
  const borderColor = categoryColors[note.category] || '#FFE082';
  noteDiv.style.borderLeftColor = borderColor;
  
  if (note.is_pinned === '1' || note.is_pinned === 1) {
    noteDiv.classList.add('pinned');
  }
  
  const formattedDate = new Date(note.updated_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  
  const isPinned = note.is_pinned === '1' || note.is_pinned === 1;
  
  noteDiv.innerHTML = `
    <div class="note-header">
      <div>
        <div class="note-category">${escapeHtml(note.category)}</div>
        <div class="note-title">${escapeHtml(note.title)}</div>
      </div>
    </div>
    <div class="note-content">${escapeHtml(note.content)}</div>
    <div class="note-date">Updated: ${formattedDate}</div>
    <div class="note-actions">
      <button class="note-action-btn" onclick="handleEditNote(${note.id})" title="Edit">
        <span class="material-symbols-rounded">edit</span> Edit
      </button>
      <button class="note-action-btn ${isPinned ? 'active' : ''}" onclick="handlePinNote(${note.id}, event)" title="Pin">
        <span class="material-symbols-rounded">${isPinned ? 'star' : 'star_outline'}</span> Pin
      </button>
      <button class="note-action-btn delete" onclick="handleDeleteNote(${note.id})" title="Delete">
        <span class="material-symbols-rounded">delete</span> Delete
      </button>
    </div>
  `;
  
  return noteDiv;
}

/**
 * Create a trash note element
 */
function createTrashNoteElement(note) {
  const noteDiv = document.createElement('div');
  noteDiv.className = 'note';
  
  const borderColor = categoryColors[note.category] || '#FFE082';
  noteDiv.style.borderLeftColor = borderColor;
  
  const formattedDate = new Date(note.updated_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  
  noteDiv.innerHTML = `
    <div class="note-header">
      <div>
        <div class="note-category">${escapeHtml(note.category)}</div>
        <div class="note-title">${escapeHtml(note.title)}</div>
      </div>
    </div>
    <div class="note-content">${escapeHtml(note.content)}</div>
    <div class="note-date">Deleted: ${formattedDate}</div>
    <div class="note-actions">
      <button class="note-action-btn" onclick="handleRestoreNote(${note.id})" title="Restore">
        <span class="material-symbols-rounded">restore</span> Restore
      </button>
      <button class="note-action-btn delete" onclick="handlePermanentlyDeleteNote(${note.id})" title="Permanently Delete">
        <span class="material-symbols-rounded">delete_forever</span> Delete
      </button>
    </div>
  `;
  
  return noteDiv;
}

/**
 * Open edit modal and populate with note data
 */
async function handleEditNote(noteId) {
  try {
    // Fetch the specific note
    const response = await fetch(`${API_BASE}/get_notes.php`);
    const data = await response.json();
    
    if (data.success) {
      const note = data.notes.find(n => n.id == noteId);
      
      if (note) {
        document.getElementById('edit-note-id').value = note.id;
        document.getElementById('edit-title').value = note.title;
        document.getElementById('edit-content').value = note.content;
        document.getElementById('edit-category').value = note.category;
        document.getElementById('edit-color').value = note.color;
        
        // Set color swatch active state
        const editColorInput = document.getElementById('edit-color');
        document.querySelectorAll('#edit-form .color-swatch').forEach(swatch => {
          swatch.classList.remove('active');
          if (swatch.getAttribute('data-color') === note.color) {
            swatch.classList.add('active');
          }
        });
        
        editModal.classList.remove('hidden');
        editModal.classList.add('active');
      }
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to load note for editing');
  }
}

/**
 * Close edit modal
 */
function closeEditModal() {
  editModal.classList.add('hidden');
  editModal.classList.remove('active');
}

/**
 * Switch to notes view
 */
function switchToNotesView() {
  hideAllViews();
  notesView.classList.add('active');
  updateActiveNavItem('nav-all');
  loadNotes();
}

/**
 * Switch to categories view
 */
function switchToCategoriesView() {
  hideAllViews();
  categoriesView.classList.add('active');
  updateActiveNavItem('nav-categories');
  loadCategories();
}

/**
 * Switch to trash view
 */
function switchToTrashView() {
  hideAllViews();
  trashView.classList.add('active');
  updateActiveNavItem('nav-trash');
  loadTrash();
}

/**
 * Hide all views
 */
function hideAllViews() {
  notesView.classList.remove('active');
  categoriesView.classList.remove('active');
  trashView.classList.remove('active');
}

/**
 * Update active navigation item
 */
function updateActiveNavItem(activeId) {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  document.getElementById(activeId).classList.add('active');
}

/**
 * Clear error message
 */
function clearError() {
  errorMessage.textContent = '';
  errorMessage.classList.add('hidden');
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
  if (!text) return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
