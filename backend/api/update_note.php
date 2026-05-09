<?php
/**
 * Update an existing note
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

include '../db.php';

try {
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    $note_id = isset($input['id']) ? intval($input['id']) : 0;
    $title = isset($input['title']) ? trim($input['title']) : '';
    $content = isset($input['content']) ? trim($input['content']) : '';
    $category = isset($input['category']) ? trim($input['category']) : 'General';
    $color = isset($input['color']) ? trim($input['color']) : '#FFE082';
    
    if ($note_id <= 0) {
        throw new Exception('Invalid note ID');
    }
    
    if ($title === '' && $content === '') {
        throw new Exception('Note cannot be empty');
    }
    
    // Fetch current note to verify it exists
    $sql = "SELECT id FROM notes WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param('i', $note_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        throw new Exception('Note not found');
    }
    
    $stmt->close();
    
    // Sanitize input
    $title = $conn->real_escape_string($title);
    $content = $conn->real_escape_string($content);
    $category = $conn->real_escape_string($category);
    $color = $conn->real_escape_string($color);
    
    // Update note
    $sql = "UPDATE notes SET title = ?, content = ?, category = ?, color = ?, updated_at = NOW() WHERE id = ?";
    $stmt = $conn->prepare($sql);
    
    if (!$stmt) {
        throw new Exception('Prepare failed: ' . $conn->error);
    }
    
    $stmt->bind_param('ssssi', $title, $content, $category, $color, $note_id);
    
    if (!$stmt->execute()) {
        throw new Exception('Execute failed: ' . $stmt->error);
    }
    
    $stmt->close();
    
    echo json_encode([
        'success' => true,
        'message' => 'Note updated successfully'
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