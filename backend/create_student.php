<?php
header('Content-Type: application/json');
require_once 'db.php';

$errors = [];

$full_name = isset($_POST['full_name']) ? sanitize($_POST['full_name']) : '';
$student_id = isset($_POST['student_id']) ? sanitize($_POST['student_id']) : '';
$email = isset($_POST['email']) ? sanitize($_POST['email']) : '';
$dob = isset($_POST['dob']) ? sanitize($_POST['dob']) : '';
$course = isset($_POST['course_of_study']) ? sanitize($_POST['course_of_study']) : '';
$enroll = isset($_POST['enrollment_date']) ? sanitize($_POST['enrollment_date']) : '';

// Basic server-side validation
if (strlen($full_name) < 3) $errors[] = "Full name must be at least 3 characters.";
if (!preg_match('/^[A-Za-z0-9\-_]+$/', $student_id)) $errors[] = "Student ID invalid (alphanumeric, - or _).";
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Invalid email.";
if (!DateTime::createFromFormat('Y-m-d', $dob)) $errors[] = "DOB must be YYYY-MM-DD.";
if (!DateTime::createFromFormat('Y-m-d', $enroll)) $errors[] = "Enrollment date must be YYYY-MM-DD.";

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['errors'=>$errors]);
    exit;
}

$mysqli = get_db();
$stmt = $mysqli->prepare("INSERT INTO students (full_name, student_id, email, dob, course_of_study, enrollment_date) VALUES (?, ?, ?, ?, ?, ?)");
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['error'=>'Prepare failed: '.$mysqli->error]);
    exit;
}
$stmt->bind_param('ssssss', $full_name, $student_id, $email, $dob, $course, $enroll);

if ($stmt->execute()) {
    echo json_encode(['success'=>true, 'id'=>$mysqli->insert_id]);
} else {
    http_response_code(500);
    echo json_encode(['error'=>'Execute failed: '.$stmt->error]);
}
$stmt->close();
$mysqli->close();
?>