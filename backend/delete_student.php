<?php
header('Content-Type: application/json');
require_once 'db.php';

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!$data || !isset($data['id'])) {
    http_response_code(400);
    echo json_encode(['error'=>'id required']);
    exit;
}
$id = (int)$data['id'];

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
$stmt->close();

// Delete
$del = $mysqli->prepare("DELETE FROM students WHERE id = ?");
$del->bind_param('i', $id);
if ($del->execute()) {
    // Log deletion to deletions.log
    $logLine = date('Y-m-d H:i:s') . " | Deleted student id={$row['id']} student_id={$row['student_id']} name=\"{$row['full_name']}\" email={$row['email']} \n";
    file_put_contents(__DIR__.'/deletions.log', $logLine, FILE_APPEND | LOCK_EX);
    echo json_encode(['success'=>true]);
} else {
    http_response_code(500);
    echo json_encode(['error'=>$del->error]);
}
$del->close();
$mysqli->close();
?>