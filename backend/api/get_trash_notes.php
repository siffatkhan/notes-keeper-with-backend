<?php
/**
 * Get all archived notes (trash)
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

include '../db.php';

try {
    $sql = "SELECT id, title, content, category, color, is_pinned, created_at, updated_at 
            FROM notes 
            WHERE is_archived = TRUE 
            ORDER BY updated_at DESC";
    $result = $conn->query($sql);
    
    if (!$result) {
        throw new Exception($conn->error);
    }
    
    $notes = array();
    
    while ($row = $result->fetch_assoc()) {
        $notes[] = $row;
    }
    
    echo json_encode([
        'success' => true,
        'notes' => $notes,
        'count' => count($notes)
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error retrieving trash: ' . $e->getMessage()
    ]);
}

$conn->close();

?>