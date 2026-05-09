<?php
/**
 * Pin or unpin a note
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

include '../db.php';

try {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input || !isset($input['id'])) {
        throw new Exception('Note ID is required');
    }
    
    $note_id = intval($input['id']);
    
    if ($note_id <= 0) {
        throw new Exception('Invalid note ID');
    }
    
    // Toggle pin status
    $sql = "UPDATE notes SET is_pinned = NOT is_pinned WHERE id = ?";
    $stmt = $conn->prepare($sql);
    
    if (!$stmt) {
        throw new Exception('Prepare failed: ' . $conn->error);
    }
    
    $stmt->bind_param('i', $note_id);
    
    if (!$stmt->execute()) {
        throw new Exception('Execute failed: ' . $stmt->error);
    }
    
    if ($stmt->affected_rows === 0) {
        throw new Exception('Note not found');
    }
    
    $stmt->close();
    
    echo json_encode([
        'success' => true,
        'message' => 'Note pin status updated'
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