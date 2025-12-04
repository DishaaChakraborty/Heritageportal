-- ============================================================================
-- HERITAGE INSTITUTE CLUB PORTAL - DATABASE SETUP
-- ============================================================================
-- Run this SQL file in phpMyAdmin to create the database and tables

-- Drop existing database if exists (CAREFUL!)
DROP DATABASE IF EXISTS heritage_club_portal;

-- Create Database
CREATE DATABASE IF NOT EXISTS heritage_club_portal;
USE heritage_club_portal;

-- ============================================================================
-- 1. Users Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    roll_number VARCHAR(50),
    department VARCHAR(50),
    year_of_study INT,
    role ENUM('student', 'admin', 'faculty') DEFAULT 'student',
    account_status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================================
-- 2. Clubs Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS clubs (
    club_id INT PRIMARY KEY AUTO_INCREMENT,
    club_name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(50),
    description TEXT,
    member_count INT DEFAULT 0,
    faculty_name VARCHAR(100),
    head_name VARCHAR(100),
    mentor_name VARCHAR(100),
    mentor_phone VARCHAR(15),
    mentor_email VARCHAR(100),
    meeting_days VARCHAR(100),
    meeting_time VARCHAR(20),
    meeting_room VARCHAR(100),
    activities TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- 3. User Clubs (Join Relationships)
-- ============================================================================
CREATE TABLE IF NOT EXISTS user_clubs (
    user_club_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    club_id INT NOT NULL,
    join_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (club_id) REFERENCES clubs(club_id) ON DELETE CASCADE,
    UNIQUE KEY unique_membership (user_id, club_id)
);

-- ============================================================================
-- 4. Join Requests Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS join_requests (
    request_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    club_id INT NOT NULL,
    reason TEXT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    submitted_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_date TIMESTAMP NULL,
    reviewed_by INT,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (club_id) REFERENCES clubs(club_id) ON DELETE CASCADE,
    FOREIGN KEY (reviewed_by) REFERENCES users(user_id) ON DELETE SET NULL
);

-- ============================================================================
-- 5. Events Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS events (
    event_id INT PRIMARY KEY AUTO_INCREMENT,
    club_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    date DATE,
    time TIME,
    venue VARCHAR(150),
    max_participants INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (club_id) REFERENCES clubs(club_id) ON DELETE CASCADE
);

-- ============================================================================
-- 6. Contact Messages Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS contact_messages (
    message_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100),
    subject VARCHAR(150),
    message TEXT,
    status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- INSERT SAMPLE DATA
-- ============================================================================

-- Insert Admin User
INSERT INTO users (full_name, email, password, roll_number, department, year_of_study, role, account_status) 
VALUES ('Admin User', 'admin@heritage.edu.in', '$2y$10$92IXUNpkjOLQw5P.KzVHSuNQrUQ7qBnxRnblxXNbS1O6HjAc2gHYS', 'N/A', 'Administration', 0, 'admin', 'approved');
-- Password: admin123

-- Insert Sample Student Users
INSERT INTO users (full_name, email, password, roll_number, department, year_of_study, role, account_status) 
VALUES ('Rajesh Kumar', 'rajesh.kumar@heritage.edu.in', '$2y$10$92IXUNpkjOLQw5P.KzVHSuNQrUQ7qBnxRnblxXNbS1O6HjAc2gHYS', 'HIT/CSE/21/001', 'CSE', 3, 'student', 'approved');

INSERT INTO users (full_name, email, password, roll_number, department, year_of_study, role, account_status) 
VALUES ('Priya Singh', 'priya.singh@heritage.edu.in', '$2y$10$92IXUNpkjOLQw5P.KzVHSuNQrUQ7qBnxRnblxXNbS1O6HjAc2gHYS', 'HIT/ECE/21/015', 'ECE', 3, 'student', 'approved');

INSERT INTO users (full_name, email, password, roll_number, department, year_of_study, role, account_status) 
VALUES ('Arjun Das', 'arjun.das@heritage.edu.in', '$2y$10$92IXUNpkjOLQw5P.KzVHSuNQrUQ7qBnxRnblxXNbS1O6HjAc2gHYS', 'HIT/ME/21/042', 'ME', 2, 'student', 'pending');

-- Insert Sample Clubs
INSERT INTO clubs (club_id, club_name, category, description, member_count, faculty_name, head_name, mentor_name, mentor_phone, mentor_email, meeting_days, meeting_time, meeting_room, activities)
VALUES (1, 'Coding / Programming Club', 'academic', 'Focus on competitive programming, algorithms, and data structures.', 250, 'Dr. Rajesh Kumar', 'Rohit Sharma', 'Dr. Rajesh Kumar (Faculty)', '+91 98765 10001', 'rajesh.kumar@heritage.edu.in', 'Every Saturday', '2:00 PM', 'CSE Lab - 101', 'Hackathons,Competitive Programming,Workshops on DSA');

INSERT INTO clubs (club_id, club_name, category, description, member_count, faculty_name, head_name, mentor_name, mentor_phone, mentor_email, meeting_days, meeting_time, meeting_room, activities)
VALUES (2, 'Robotics Club', 'technical', 'Design, build, and program autonomous robots.', 120, 'Dr. Amit Singh', 'Simran Gupta', 'Dr. Amit Singh (Faculty)', '+91 98765 10002', 'amit.singh@heritage.edu.in', 'Tuesdays and Thursdays', '4:00 PM', 'Robotics Workshop', 'Robot Building,Annual Tech Fest,Arduino Workshop');

INSERT INTO clubs (club_id, club_name, category, description, member_count, faculty_name, head_name, mentor_name, mentor_phone, mentor_email, meeting_days, meeting_time, meeting_room, activities)
VALUES (3, 'AI/ML Research Group', 'technical', 'Explore cutting-edge algorithms in AI and ML.', 85, 'Prof. Deepa Roy', 'Arjun Das', 'Prof. Deepa Roy (Faculty)', '+91 98765 10003', 'deepa.roy@heritage.edu.in', 'Every Monday', '5:30 PM', 'CSE Seminar Hall', 'Research Presentations,Deep Learning,TensorFlow Workshops');

-- Insert Sample Join Requests (PENDING - for admin to review)
INSERT INTO join_requests (user_id, club_id, reason, status)
VALUES (2, 3, 'Very interested in neural networks and AI applications.', 'pending');

INSERT INTO join_requests (user_id, club_id, reason, status)
VALUES (3, 1, 'Want to participate in competitive programming contests.', 'pending');

-- Insert Sample User Club Memberships
INSERT INTO user_clubs (user_id, club_id, join_date)
VALUES (2, 1, NOW());

INSERT INTO user_clubs (user_id, club_id, join_date)
VALUES (2, 2, NOW());

-- ============================================================================
-- CREATE INDEXES FOR PERFORMANCE
-- ============================================================================
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_join_requests_status ON join_requests(status);
CREATE INDEX idx_join_requests_user ON join_requests(user_id);
CREATE INDEX idx_user_clubs_user ON user_clubs(user_id);
CREATE INDEX idx_contact_messages_status ON contact_messages(status);

-- ============================================================================
-- SUCCESS MESSAGE
-- ============================================================================
-- Database and tables created successfully!
-- You can now use the Heritage Club Portal with persistent data storage.
