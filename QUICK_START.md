# Quick Start Guide

## 1. Create the Database

Run this SQL in MySQL (phpMyAdmin or command line):

```sql
CREATE DATABASE notes_keeper;
USE notes_keeper;

CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

## 2. Edit `backend/db.php`

Update database credentials:
```php
define('DB_HOST', 'localhost');    // Your MySQL host
define('DB_USER', 'root');         // Your MySQL username
define('DB_PASS', '');             // Your MySQL password (usually empty on local)
define('DB_NAME', 'notes_keeper'); // Database name
```

## 3. Run a Local Server

Open terminal in the project folder and run:

```bash
php -S localhost:8000
```

## 4. Open Your Browser

Navigate to: **http://localhost:8000/public/**

That's it! You can now create, view, and delete notes!

## Folder Structure

```
Notes-Keeper-main/
├── public/                    ← Frontend (open this in browser)
│   ├── index.html            ← Main page
│   ├── css/styles.css        ← Styling
│   └── js/script.js          ← JavaScript
├── backend/                   ← Backend (PHP APIs)
│   ├── db.php               ← Database config (EDIT THIS)
│   └── api/
│       ├── get_notes.php    ← Get all notes
│       ├── add_note.php     ← Add new note
│       └── delete_note.php  ← Delete note
└── database.sql             ← Database schema
```

## What Each File Does

| File | Purpose |
|------|---------|
| `public/index.html` | Main HTML structure |
| `public/css/styles.css` | Beautiful styling |
| `public/js/script.js` | Handles user interactions & API calls |
| `backend/db.php` | Connects to MySQL database |
| `backend/api/get_notes.php` | Retrieves notes from database |
| `backend/api/add_note.php` | Saves new notes to database |
| `backend/api/delete_note.php` | Removes notes from database |

## Common Issues

**Q: I get "Connection failed" error**
- Make sure MySQL is running
- Check credentials in `backend/db.php`
- Ensure database `notes_keeper` was created

**Q: Notes don't show up**
- Check browser console (F12) for errors
- Verify database table exists
- Make sure PHP server is running

**Q: I can't connect to localhost:8000**
- Make sure you ran `php -S localhost:8000` in the correct folder
- Try a different port: `php -S localhost:3000`

## That's All!

You now have a working notes app with PHP backend and MySQL database! 🎉

For more details, see `README.md` or `SETUP.md`
