<?php
header('Content-Type: application/json');
require_once 'db.php';

if (!isset($_GET['id'])) {
    http_response_code(400);
    echo json_encode(['error'=>'id required']);
    exit;
}

$id = (int)$_GET['id'];
$mysqli = get_db();
$stmt = $mysqli->prepare("SELECT * FROM students WHERE id = ?");
$stmt->bind_param('i', $id);
$stmt->execute();
$res = $stmt->get_result();
$row = $res->fetch_assoc();
if (!$row) {
    http_response_code(404);
    echo json_encode(['error'=>'Not found']);
    exit;
}
echo json_encode(['student'=>$row]);
$stmt->close();
$mysqli->close();
?>