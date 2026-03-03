<?php
header('Content-Type: application/json');
require_once 'db.php';

$input = $_POST;
if (!isset($input['id'])) {
    http_response_code(400);
    echo json_encode(['error'=>'id required']);
    exit;
}
$id = (int)$input['id'];
$full_name = sanitize($input['full_name'] ?? '');
$email = sanitize($input['email'] ?? '');
$course = sanitize($input['course_of_study'] ?? '');
$dob = sanitize($input['dob'] ?? '');
$enroll = sanitize($input['enrollment_date'] ?? '');
$status = isset($input['academic_status']) ? (int)$input['academic_status'] : STATUS_ACTIVE;

// validations
$errors = [];
if (strlen($full_name) < 3) $errors[] = "Full name must be at least 3 characters.";
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Invalid email.";
if (!DateTime::createFromFormat('Y-m-d', $dob)) $errors[] = "DOB must be YYYY-MM-DD.";
if (!DateTime::createFromFormat('Y-m-d', $enroll)) $errors[] = "Enrollment date must be YYYY-MM-DD.";

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['errors'=>$errors]);
    exit;
}

$mysqli = get_db();
$stmt = $mysqli->prepare("UPDATE students SET full_name=?, email=?, dob=?, course_of_study=?, enrollment_date=?, academic_status=? WHERE id=?");
$stmt->bind_param('sssssii', $full_name, $email, $dob, $course, $enroll, $status, $id);
if ($stmt->execute()) {
    echo json_encode(['success'=>true]);
} else {
    http_response_code(500);
    echo json_encode(['error'=>$stmt->error]);
}
$stmt->close();
$mysqli->close();
?>