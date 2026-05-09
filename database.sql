-- Create the database
CREATE DATABASE IF NOT EXISTS notes_keeper;
USE notes_keeper;

-- Drop the old notes table if it exists (to remove old schema)
DROP TABLE IF EXISTS notes;

-- Create the new notes table with all new features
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Optional: Insert sample notes (comment this out if you don't want sample data)
-- INSERT INTO notes (title, content) VALUES ('Welcome', 'Welcome to Notes Keeper! Click the + button to create a new note.');
-- INSERT INTO notes (title, content) VALUES ('Quick Tips', 'Use the delete button on each note to remove it from your collection.');
