<?php
header('Content-Type: application/json');
require_once 'db.php';

$mysqli = get_db();

// Optional filtering/sorting params via GET
$search = isset($_GET['search']) ? '%'.sanitize($_GET['search']).'%' : '%';
$order = isset($_GET['order']) && $_GET['order'] === 'enrollment' ? 'enrollment_date' : 'full_name';

$stmt = $mysqli->prepare("SELECT id, full_name, student_id, email, dob, course_of_study, enrollment_date, academic_status FROM students WHERE (full_name LIKE ? OR student_id LIKE ? OR email LIKE ?) ORDER BY $order ASC");
$like1 = $search; $like2 = $search; $like3 = $search;
$stmt->bind_param('sss', $like1, $like2, $like3);
$stmt->execute();
$res = $stmt->get_result();
$students = $res->fetch_all(MYSQLI_ASSOC);
echo json_encode(['students'=>$students]);
$stmt->close();
$mysqli->close();
?>