<?php
/**
 * Search notes by title or content
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

include '../db.php';

try {
    $search_query = isset($_GET['q']) ? trim($_GET['q']) : '';
    $category = isset($_GET['category']) ? trim($_GET['category']) : '';
    
    if (empty($search_query) && empty($category)) {
        throw new Exception('Search query or category is required');
    }
    
    $search_query = $conn->real_escape_string($search_query);
    $category = $conn->real_escape_string($category);
    
    // Build query
    $sql = "SELECT id, title, content, category, color, is_pinned, created_at, updated_at 
            FROM notes 
            WHERE is_archived = FALSE";
    
    if (!empty($search_query)) {
        $sql .= " AND (title LIKE '%$search_query%' OR content LIKE '%$search_query%')";
    }
    
    if (!empty($category)) {
        $sql .= " AND category = '$category'";
    }
    
    $sql .= " ORDER BY is_pinned DESC, updated_at DESC";
    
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
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}

$conn->close();

?>