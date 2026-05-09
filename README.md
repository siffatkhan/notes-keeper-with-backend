# Keeper Notes App

A simple and intuitive notes application with vanilla HTML, CSS, JavaScript frontend and PHP/MySQL backend.

## Features
- ✅ Create notes with title and content
- ✅ View all notes in a beautiful card layout
- ✅ Delete notes with confirmation
- ✅ All notes stored in MySQL database
- ✅ Responsive design for desktop and mobile
- ✅ No frameworks - pure vanilla JavaScript
- ✅ XSS protection with HTML escaping
- ✅ SQL injection prevention with prepared statements

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend:** PHP 7.0+
- **Database:** MySQL 5.7+
- **Fonts:** Montserrat, McLaren (Google Fonts)
- **Icons:** Material Symbols

## Project Structure

```
Notes-Keeper-main/
├── public/
│   ├── index.html          # Main HTML file
│   ├── css/
│   │   └── styles.css      # All styling
│   └── js/
│       └── script.js       # Frontend JavaScript with API calls
├── backend/
│   ├── db.php              # Database connection configuration
│   └── api/
│       ├── get_notes.php   # Fetch all notes
│       ├── add_note.php    # Create a new note
│       └── delete_note.php # Delete a note
├── database.sql            # Database schema and setup
├── SETUP.md               # Detailed setup instructions
├── .htaccess              # Apache configuration
└── README.md              # This file
```

## Quick Start

### Prerequisites
- PHP 7.0 or higher
- MySQL 5.7 or higher
- A local development server (Apache, Nginx, or PHP's built-in server)

### Installation

1. **Create the Database:**
   ```bash
   mysql -u root -p < database.sql
   ```
   Or execute the SQL statements in `database.sql` through phpMyAdmin.

2. **Configure Database Connection:**
   Edit `backend/db.php` and update credentials:
   ```php
   define('DB_HOST', 'localhost');    // Your MySQL host
   define('DB_USER', 'root');         // Your MySQL username
   define('DB_PASS', '');             // Your MySQL password
   define('DB_NAME', 'notes_keeper'); // Database name
   ```

3. **Start a Local Server:**

   **Option A: PHP Built-in Server (Easiest)**
   ```bash
   cd /path/to/Notes-Keeper-main
   php -S localhost:8000
   ```
   Then open `http://localhost:8000/public/`

   **Option B: Apache**
   - Copy project to Apache root (e.g., `/var/www/html/`)
   - Access via `http://localhost/Notes-Keeper-main/public/`

   **Option C: Nginx**
   - Configure to serve the `public` folder

4. **Start Creating Notes!**
   - Enter a title and note content
   - Click the "Add" button
   - Delete notes with the delete button on each card

## API Endpoints

### GET `/backend/api/get_notes.php`
Fetches all notes from the database.

**Response:**
```json
{
  "success": true,
  "notes": [
    {
      "id": 1,
      "title": "My Note",
      "content": "Note content",
      "created_at": "2024-01-15 10:30:00"
    }
  ]
}
```

### POST `/backend/api/add_note.php`
Creates a new note.

**Request Body:**
```json
{
  "title": "Note Title",
  "content": "Note content"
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

### POST `/backend/api/delete_note.php`
Deletes a note by ID.

**Request Body:**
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

## Database Schema

The `notes` table structure:
```sql
CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

## Security Features

- **SQL Injection Prevention:** Uses prepared statements with parameterized queries
- **XSS Protection:** HTML content is properly escaped
- **Input Validation:** Server-side validation for all inputs
- **CORS Headers:** Properly configured for API access

### Production Recommendations

For production deployment, consider adding:
- User authentication & authorization
- HTTPS/SSL encryption
- Rate limiting
- CSRF tokens
- Input length restrictions
- Proper error logging
- Database backups
- API request signing

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Database Connection Error
- Verify MySQL server is running
- Check credentials in `backend/db.php`
- Ensure database `notes_keeper` exists
- Verify user has correct permissions

### API Not Found (404)
- Check file paths and that PHP files are in `backend/api/`
- Verify web server is serving the correct directory
- Check CORS headers if on different domain

### Notes Not Loading
- Open browser console (F12) for JavaScript errors
- Check that database tables exist with correct schema
- Verify PHP error logs for backend issues
- Check network tab to see API response

### Permission Denied
- Ensure proper file permissions on the server
- Check PHP can access MySQL
- Verify web server user has read/write access

## Development Notes

### Adding New Features
1. Add frontend UI in `public/index.html`
2. Add JavaScript handlers in `public/js/script.js`
3. Create PHP API endpoint in `backend/api/`
4. Add database migrations as needed
5. Test with database

### Modifying Database Schema
1. Update `database.sql` for documentation
2. Create/run migration queries
3. Update PHP code to handle new fields
4. Update frontend JavaScript

## Performance Tips

- Notes are loaded on page load (could be paginated)
- Uses async/await for API calls
- Debounce could be added for form inputs
- Caching could reduce database queries

## License

Created by Siffat Khan

## Support

For issues or questions, refer to `SETUP.md` for detailed configuration help.


##  Project Structure

```

src/
├── components/
│   ├── Note.js
│   └── NoteList.js
├── App.js
└── index.js

````


## ⚡ Getting Started

1. **Clone the repository**

```bash
git clone https://github.com/your-username/react-note-keeping-app.git
cd react-note-keeping-app
````

2. **Install dependencies**

```bash
npm install
```

3. **Run the app**

```bash
npm start
```


---
