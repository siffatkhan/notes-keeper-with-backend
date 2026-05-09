<?php
/**
 * Add a new note to the database
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

include '../db.php';

try {
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    $title = isset($input['title']) ? trim($input['title']) : '';
    $content = isset($input['content']) ? trim($input['content']) : '';
    $category = isset($input['category']) ? trim($input['category']) : 'General';
    $color = isset($input['color']) ? trim($input['color']) : '#FFE082';
    
    // Validation
    if ($title === '' && $content === '') {
        throw new Exception('Note cannot be empty');
    }
    
    // Sanitize input
    $title = $conn->real_escape_string($title);
    $content = $conn->real_escape_string($content);
    $category = $conn->real_escape_string($category);
    $color = $conn->real_escape_string($color);
    
    // Insert note
    $sql = "INSERT INTO notes (title, content, category, color, created_at, updated_at) 
            VALUES (?, ?, ?, ?, NOW(), NOW())";
    $stmt = $conn->prepare($sql);
    
    if (!$stmt) {
        throw new Exception('Prepare failed: ' . $conn->error);
    }
    
    $stmt->bind_param('ssss', $title, $content, $category, $color);
    
    if (!$stmt->execute()) {
        throw new Exception('Execute failed: ' . $stmt->error);
    }
    
    $note_id = $stmt->insert_id;
    $stmt->close();
    
    echo json_encode([
        'success' => true,
        'message' => 'Note added successfully',
        'id' => $note_id
    ]);
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}

$conn->close();

?>
