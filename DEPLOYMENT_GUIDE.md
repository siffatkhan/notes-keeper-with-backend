# Notes-Keeper Deployment Guide

## Prerequisites
- XAMPP installed and running
- MySQL/MariaDB running in XAMPP
- PHP 7.0+ enabled in XAMPP

## Setup Steps

### 1. Database Setup
1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Click "Databases" tab
3. If `notes_keeper` database exists, drop it first
4. Copy the contents of `database.sql`
5. Click "SQL" tab in phpMyAdmin
6. Paste the SQL code and click "Go"
7. Verify the `notes_keeper` database and `notes` table are created

### 2. Application Access
Once the database is set up, access the application at:
```
http://localhost/Notes-Keeper-main/public/
```

### 3. Verify Database Connection
The application will automatically attempt to connect to the database. If you see the interface load properly, the connection is successful.

## Features Overview

### Core Features
- **Create Notes**: Add title, content, category, and choose from 6 predefined colors
- **Edit Notes**: Modify existing notes including category and color
- **Delete Notes**: Move notes to trash (soft delete)
- **Pin Notes**: Star important notes to pin them at the top
- **Search**: Find notes by title or content
- **Categories**: Organize notes by: General, Personal, Work, Ideas, Shopping, Todo

### Color System (6 Predefined Colors)
1. **Yellow (#FFE082)** - General
2. **Pink (#F8BBD0)** - Personal
3. **Blue (#BBDEFB)** - Work
4. **Green (#C5E1A5)** - Ideas
5. **Orange (#FFE0B2)** - Shopping
6. **Purple (#E1BEE7)** - Todo

### Navigation
- **All Notes**: View all non-archived notes
- **Categories**: View notes grouped by category
- **Archive**: View archived notes (coming soon)
- **Trash**: View deleted notes with restore option

## API Endpoints

All APIs are located in `/backend/api/` and use JSON for input/output.

### POST /add_note.php
Create a new note
```json
{
  "title": "Note Title",
  "content": "Note content...",
  "category": "General",
  "color": "#FFE082"
}
```

### POST /update_note.php
Update an existing note
```json
{
  "id": 1,
  "title": "Updated Title",
  "content": "Updated content...",
  "category": "Work",
  "color": "#BBDEFB"
}
```

### POST /delete_note.php
Move note to trash (soft delete)
```json
{"id": 1}
```

### POST /pin_note.php
Toggle pin status
```json
{"id": 1}
```

### POST /restore_note.php
Restore note from trash
```json
{"id": 1}
```

### GET /get_notes.php
Fetch all non-archived notes
Returns array of notes with: id, title, content, category, color, is_pinned, created_at, updated_at

### GET /search_notes.php
Search notes by query or category
```
/search_notes.php?q=search_term&category=Work
```

### GET /get_trash_notes.php
Fetch all archived/trashed notes

### POST /delete_trash_note.php
Permanently delete a note
```json
{"id": 1}
```

### POST /empty_trash.php
Empty entire trash

## Database Schema

### notes Table
```sql
CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content LONGTEXT NOT NULL,
    category VARCHAR(100) DEFAULT 'General',
    color VARCHAR(7) DEFAULT '#FFE082',
    is_pinned BOOLEAN DEFAULT FALSE,
    is_archived BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at),
    INDEX idx_is_archived (is_archived),
    INDEX idx_is_pinned (is_pinned)
)
```

## Testing Checklist

- [ ] Database created and connected
- [ ] Application loads at http://localhost/Notes-Keeper-main/public/
- [ ] Create a new note with title, content, category, and color
- [ ] Verify note appears in All Notes view
- [ ] Edit a note and change title, content, category, and color
- [ ] Verify changes are saved
- [ ] Pin a note and verify it moves to top
- [ ] Search for a note by title or content
- [ ] View notes by category
- [ ] Delete a note and verify it appears in Trash
- [ ] Restore a note from Trash
- [ ] Permanently delete a note from Trash
- [ ] Empty entire trash

## Troubleshooting

### Database Connection Error
- Check that XAMPP MySQL is running
- Verify database name is `notes_keeper`
- Check credentials in `backend/db.php` match your XAMPP setup

### API Returns JSON Error
- Check browser console for detailed error messages
- Verify API files are in `backend/api/` directory
- Check that POST/GET headers are correct (Content-Type: application/json)

### Colors Not Displaying
- Clear browser cache
- Ensure CSS file is loading (check Network tab in DevTools)
- Verify color values in HTML match those in styles.css

### Notes Not Saving
- Check browser console for JavaScript errors
- Verify API endpoints are accessible
- Check database has proper permissions

## Recent Changes (Image Removal)

This version removes image upload functionality for simplification:
- No image upload fields in forms
- Image-related code removed from all APIs
- Color selection simplified to 6 predefined swatches
- Database schema no longer includes `image_path` column

## File Structure

```
Notes-Keeper-main/
├── database.sql                 (Database schema)
├── backend/
│   ├── db.php                   (Database connection)
│   └── api/
│       ├── add_note.php
│       ├── update_note.php
│       ├── delete_note.php
│       ├── pin_note.php
│       ├── restore_note.php
│       ├── get_notes.php
│       ├── search_notes.php
│       ├── get_trash_notes.php
│       ├── delete_trash_note.php
│       └── empty_trash.php
└── public/
    ├── index.html               (Main UI)
    ├── js/
    │   └── script.js            (Application logic)
    └── css/
        └── styles.css           (Styling)
```

## Support

For issues or questions, refer to the README.md and SETUP.md files for more information.
