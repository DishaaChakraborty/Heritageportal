<?php
// ============================================================================
// HERITAGE INSTITUTE CLUB PORTAL - BACKEND API (UPDATED for new features)
// ============================================================================

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// --- 1. Database Configuration (CHANGE THESE VALUES) ---
$host = 'localhost';
$db   = 'heritage_club_portal'; 
$user = 'root'; 
$pass = ''; 

// Define a directory for profile uploads (MUST be writable by PHP)
define('UPLOAD_DIR', __DIR__ . '/uploads/profiles/');

$dsn = "mysql:host=$host;dbname=$db;charset=utf8mb4";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
     $pdo = new PDO($dsn, $user, $pass, $options);
     // Ensure the upload directory exists
     if (!is_dir(UPLOAD_DIR)) {
        mkdir(UPLOAD_DIR, 0777, true);
     }
} catch (\PDOException $e) {
     http_response_code(500);
     echo json_encode(["success" => false, "message" => "Database connection error."]);
     exit;
}

// --- 2. Utility Functions ---
// (get_hashed_password, verify_password, response functions remain the same)
function get_hashed_password($password) { return password_hash($password, PASSWORD_DEFAULT); }
function verify_password($password, $hash) { return password_verify($password, $hash); }
function response($success, $data = null, $message = null) {
    echo json_encode(["success" => $success, "data" => $data, "message" => $message]);
    exit;
}
// Placeholder function for email sending (Requires PHPMailer or similar setup)
function send_notification_email($email, $subject, $body) {
    // === CRITICAL: IMPLEMENT EMAIL LOGIC HERE ===
    // Use PHPMailer or a similar library for reliable email sending.
    // Return true on successful send, false otherwise.
    error_log("Sending email to $email: $subject");
    return true; // Assume success for demonstration
}


// --- 3. Routing and Input Handling ---
$method = $_SERVER['REQUEST_METHOD'];
$request = explode('/', trim($_SERVER['PATH_INFO'] ?? '', '/'));
// For file uploads, input might not be JSON, so check content type
$input = ($method == 'POST' && strpos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== false) 
         ? json_decode(file_get_contents('php://input'), true) 
         : ($_POST ?? []);


// ============================================================================
// A. AUTHENTICATION (Login/Register remain the same)
// ============================================================================

// ... (Login and Register logic remain the same) ...

// ============================================================================
// B. ADMIN APPROVAL ENDPOINTS (UPDATED for Email Notifications)
// ============================================================================

if ($request[0] == 'admin' && count($request) > 1 && $method == 'POST') {
    // ... (rest of security check logic) ...
    
    // Admin action: Approve/Reject User Account (Stage One)
    if ($request[1] == 'approve_user' || $request[1] == 'reject_user') {
        $userId = $input['user_id'];
        $newStatus = ($request[1] == 'approve_user') ? 'approved' : 'rejected';

        // 1. Get user details before update
        $sql_fetch = "SELECT email, full_name FROM users WHERE user_id = ?";
        $stmt_fetch = $pdo->prepare($sql_fetch);
        $stmt_fetch->execute([$userId]);
        $userData = $stmt_fetch->fetch();

        // 2. Update status
        $sql = "UPDATE users SET account_status = ? WHERE user_id = ?";
        $pdo->prepare($sql)->execute([$newStatus, $userId]);
        
        // 3. Send Email Notification (Feature 1)
        if ($newStatus == 'approved' && $userData) {
            $subject = "✅ Your Heritage Club Portal Account is Approved!";
            $body = "Dear {$userData['full_name']},\n\nYour account has been approved by the administrator. You can now log in and apply to join clubs.\n\nThank you,\nClub Portal Team";
            send_notification_email($userData['email'], $subject, $body);
        }

        response(true, null, "User account status updated to '{$newStatus}'.");
    }

    // Admin action: Approve/Reject Club Request (Stage Two)
    if ($request[1] == 'approve_request' || $request[1] == 'reject_request') {
        $requestId = $input['request_id'];
        $newStatus = ($request[1] == 'approve_request') ? 'approved' : 'rejected';

        // 1. Update the request status
        $sql_update = "UPDATE join_requests SET status = ? WHERE request_id = ?";
        $pdo->prepare($sql_update)->execute([$newStatus, $requestId]);

        // 2. Fetch data for email notification and membership update
        $sql_fetch = "
            SELECT r.user_id, r.club_id, u.email, u.full_name, c.club_name 
            FROM join_requests r
            JOIN users u ON r.user_id = u.user_id
            JOIN clubs c ON r.club_id = c.club_id
            WHERE r.request_id = ?";
        $stmt_fetch = $pdo->prepare($sql_fetch);
        $stmt_fetch->execute([$requestId]);
        $requestData = $stmt_fetch->fetch();

        if ($requestData) {
            if ($newStatus == 'approved') {
                // Insert into user_clubs table 
                $sql_insert = "INSERT IGNORE INTO user_clubs (user_id, club_id, join_date) VALUES (?, ?, NOW())";
                $pdo->prepare($sql_insert)->execute([$requestData['user_id'], $requestData['club_id']]);

                // 3. Send Email Notification (Feature 1)
                $subject = "🎉 Congratulations! You Joined {$requestData['club_name']}";
                $body = "Dear {$requestData['full_name']},\n\nYour request to join the {$requestData['club_name']} club has been approved. Welcome aboard!\n\nClub Portal Team";
                send_notification_email($requestData['email'], $subject, $body);
            }
        }

        response(true, null, "Club request status updated to '{$newStatus}'.");
    }
}


// ============================================================================
// C. CLUB AND EVENT ENDPOINTS (UPDATED for Filtering/Calendar)
// ============================================================================

if ($request[0] == 'clubs' && $method == 'GET') {
    $search = $_GET['search'] ?? '';
    $category = $_GET['category'] ?? '';
    $params = [];
    
    $sql = "SELECT * FROM clubs WHERE 1=1"; 

    if (!empty($search)) {
        $sql .= " AND (club_name LIKE ? OR description LIKE ?)";
        $params[] = "%$search%";
        $params[] = "%$search%";
    }
    
    if (!empty($category)) {
        $sql .= " AND category = ?";
        $params[] = $category;
    }
    
    try {
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        response(true, $stmt->fetchAll());
    } catch (\PDOException $e) {
        response(false, null, "Failed to fetch clubs: " . $e->getMessage());
    }
}

if ($request[0] == 'events' && $request[1] == 'calendar' && $method == 'GET') {
    // Fetches all upcoming events for the calendar (Feature 2)
    $sql = "
        SELECT 
            event_id as id, 
            title as title, 
            date as start, 
            venue, 
            description,
            c.club_name
        FROM events e
        JOIN clubs c ON e.club_id = c.club_id
        WHERE e.date >= NOW()
        ORDER BY e.date ASC"; 
    
    try {
        $stmt = $pdo->query($sql);
        response(true, $stmt->fetchAll());
    } catch (\PDOException $e) {
        response(false, null, "Failed to fetch events: " . $e->getMessage());
    }
}

// ============================================================================
// D. STUDENT PROFILE ENDPOINTS (UPDATED for Profile Settings/Photo)
// ============================================================================

if ($request[0] == 'user' && $request[1] == 'profile' && $method == 'PUT') {
    // Update basic profile information (Feature 4)
    if (empty($input['user_id'])) { response(false, null, "User ID required."); }

    $sql = "UPDATE users SET full_name = ?, department = ?, year_of_study = ? WHERE user_id = ?";
    
    try {
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['full_name'], 
            $input['department'], 
            $input['year_of_study'],
            $input['user_id']
        ]);
        response(true, null, "Profile updated successfully!");
    } catch (\PDOException $e) {
        response(false, null, "Failed to update profile: " . $e->getMessage());
    }
}

if ($request[0] == 'user' && $request[1] == 'upload_photo' && $method == 'POST') {
    // Handle Profile Photo Upload (Feature 4)
    if (empty($_FILES['profile_photo']) || empty($input['user_id'])) {
        response(false, null, "File and User ID required.");
    }
    
    $userId = $input['user_id'];
    $file = $_FILES['profile_photo'];

    // Basic Validation
    $allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!in_array($file['type'], $allowedTypes)) {
        response(false, null, "Invalid file type. Only JPEG, PNG, and GIF are allowed.");
    }

    // Generate unique filename
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = $userId . '_' . time() . '.' . $extension;
    $targetPath = UPLOAD_DIR . $filename;
    $publicUrl = '/uploads/profiles/' . $filename; // The URL to store in the DB

    // === CRITICAL: FILE MOVEMENT ===
    if (move_uploaded_file($file['tmp_name'], $targetPath)) {
        // Update database with the public URL
        $sql = "UPDATE users SET profile_picture_url = ? WHERE user_id = ?";
        $pdo->prepare($sql)->execute([$publicUrl, $userId]);
        
        response(true, ["profile_picture_url" => $publicUrl], "Profile picture updated successfully!");
    } else {
        response(false, null, "Failed to move uploaded file. Check directory permissions.");
    }
}

// ... (Other endpoints) ...

// ============================================================================
// 404 CATCH
// ============================================================================

http_response_code(404);
response(false, null, "API Endpoint Not Found.");
?>