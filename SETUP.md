# Notes Keeper - Setup Guide

This is a vanilla HTML/CSS/JavaScript frontend with PHP backend and MySQL database.

## Prerequisites

- PHP 7.0 or higher
- MySQL 5.7 or higher
- A local development server (Apache, Nginx, or PHP's built-in server)

## Installation Steps

### 1. Create Database

1. Open your MySQL client (phpMyAdmin, MySQL Workbench, or command line)
2. Execute the SQL from `database.sql` file:
   ```sql
   CREATE DATABASE IF NOT EXISTS notes_keeper;
   USE notes_keeper;
   
   CREATE TABLE IF NOT EXISTS notes (
       id INT AUTO_INCREMENT PRIMARY KEY,
       title VARCHAR(255) NOT NULL,
       content LONGTEXT NOT NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
       INDEX idx_created_at (created_at)
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
   ```

### 2. Configure Database Connection

Edit `backend/db.php` and update the database credentials:
```php
define('DB_HOST', 'localhost');    // Your MySQL host
define('DB_USER', 'root');         // Your MySQL username
define('DB_PASS', '');             // Your MySQL password
define('DB_NAME', 'notes_keeper'); // Database name
```

### 3. Set Up Local Server

#### Option A: Using PHP Built-in Server
```bash
cd /path/to/Notes-Keeper-main
php -S localhost:8000
```
Then open `http://localhost:8000/public/` in your browser.

#### Option B: Using Apache
1. Copy the project to your Apache root directory (e.g., `/var/www/html/`)
2. Access via `http://localhost/Notes-Keeper-main/public/`

#### Option C: Using Nginx
Configure Nginx to serve the `public` folder as the root and point the API requests to PHP-FPM.

### 4. File Structure

```
Notes-Keeper-main/
├── public/
│   ├── index.html          # Main HTML file
│   ├── css/
│   │   └── styles.css      # Styling
│   └── js/
│       └── script.js       # Frontend JavaScript
├── backend/
│   ├── db.php              # Database connection
│   └── api/
│       ├── get_notes.php   # Fetch all notes
│       ├── add_note.php    # Create a new note
│       └── delete_note.php # Delete a note
└── database.sql            # Database schema
```

## Features

- ✅ Create notes with title and content
- ✅ View all notes in a card layout
- ✅ Delete notes with confirmation
- ✅ All notes stored in MySQL database
- ✅ Responsive design
- ✅ Error handling
- ✅ XSS protection (HTML escaping)

## API Endpoints

All endpoints are located in `backend/api/`

### GET /api/get_notes.php
Returns all notes from the database.

**Response:**
```json
{
  "success": true,
  "notes": [
    {
      "id": 1,
      "title": "Note Title",
      "content": "Note content",
      "created_at": "2024-01-15 10:30:00"
    }
  ]
}
```

### POST /api/add_note.php
Creates a new note.

**Request:**
```json
{
  "title": "My Note",
  "content": "Note content here"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Note added successfully",
  "id": 1
}
```

### POST /api/delete_note.php
Deletes a note by ID.

**Request:**
```json
{
  "id": 1
}
```

**Response:**
```json
{
  "success": true,
  "message": "Note deleted successfully"
}
```

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check credentials in `backend/db.php`
- Ensure database `notes_keeper` exists
- Check user permissions

### API Not Found
- Verify file paths in `public/js/script.js` (check `API_BASE` variable)
- Ensure PHP files are in the correct `backend/api/` directory
- Check CORS headers if accessing from different domain

### Notes Not Displaying
- Check browser console for JavaScript errors
- Verify database tables exist with correct schema
- Check PHP error logs

## Security Notes

- The code uses prepared statements to prevent SQL injection
- HTML content is escaped to prevent XSS attacks
- For production, add:
  - Input validation
  - Authentication & authorization
  - HTTPS
  - Rate limiting
  - CSRF tokens
  - Input length restrictions

## Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend:** PHP 7.0+
- **Database:** MySQL 5.7+
- **Fonts:** Montserrat, McLaren (Google Fonts)
- **Icons:** Material Symbols

