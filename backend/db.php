<?php
// db.php - DB connection + helper functions
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', 'Mellow_1'); // <-- This MUST be 'Mellow_1'
define('DB_NAME', 'student_management');

define('STATUS_ACTIVE', 1);
define('STATUS_PROBATION', 2);
define('STATUS_GRADUATED', 3);
define('STATUS_WITHDRAWN', 4);

function get_db() {
$mysqli = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($mysqli->connect_errno) {
http_response_code(500);
echo json_encode(['error' => 'DB connection failed: '.$mysqli->connect_error]);
exit;
}
$mysqli->set_charset("utf8mb4");
return $mysqli;
}

function sanitize($s) {
return trim(htmlspecialchars($s, ENT_QUOTES|ENT_SUBSTITUTE, 'UTF-8'));
}
?>