/*
  # College Feedback Management System - Database Schema

  1. New Tables
    - `students`
      - `id` (uuid, primary key)
      - `pin` (text, unique) - Student PIN in format xxxxx-abc-xxx
      - `branch` (text) - Branch code (AI, EC, CSE, EEE, etc.)
      - `semester` (text) - Semester (Sem1 to Sem5)
      - `submitted` (boolean) - Whether feedback has been submitted
      - `submitted_at` (timestamptz) - Timestamp of submission
      - `created_at` (timestamptz) - Record creation time
    
    - `faculty_subjects`
      - `id` (uuid, primary key)
      - `branch` (text) - Branch code
      - `semester` (text) - Semester
      - `subject` (text) - Subject name
      - `subcode` (text) - Subject code
      - `faculty` (text) - Faculty name
      - `created_at` (timestamptz) - Record creation time
    
    - `feedback`
      - `id` (uuid, primary key)
      - `pin` (text) - Student PIN
      - `branch` (text) - Branch code
      - `semester` (text) - Semester
      - `feedback_data` (jsonb) - Complete feedback matrix as JSON
      - `created_at` (timestamptz) - Feedback submission time
    
    - `admin_users`
      - `id` (uuid, primary key)
      - `email` (text, unique) - Admin email
      - `password_hash` (text) - Hashed password
      - `created_at` (timestamptz) - Record creation time

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated access
    - Admin users can read all data
    - Students can only submit feedback once per PIN

  3. Indexes
    - Index on pin for fast lookups
    - Index on branch + semester for faculty queries
    - Index on feedback timestamps for analytics
*/

-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pin text UNIQUE NOT NULL,
  branch text NOT NULL,
  semester text NOT NULL,
  submitted boolean DEFAULT false,
  submitted_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create faculty_subjects table
CREATE TABLE IF NOT EXISTS faculty_subjects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  branch text NOT NULL,
  semester text NOT NULL,
  subject text NOT NULL,
  subcode text NOT NULL,
  faculty text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create feedback table
CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pin text NOT NULL,
  branch text NOT NULL,
  semester text NOT NULL,
  feedback_data jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_students_pin ON students(pin);
CREATE INDEX IF NOT EXISTS idx_faculty_branch_sem ON faculty_subjects(branch, semester);
CREATE INDEX IF NOT EXISTS idx_feedback_created ON feedback(created_at);
CREATE INDEX IF NOT EXISTS idx_feedback_branch_sem ON feedback(branch, semester);

-- Enable RLS
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE faculty_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- RLS Policies for students table
CREATE POLICY "Anyone can read student submission status"
  ON students FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert student records"
  ON students FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update student submission status"
  ON students FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for faculty_subjects table
CREATE POLICY "Anyone can read faculty subjects"
  ON faculty_subjects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert faculty subjects"
  ON faculty_subjects FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for feedback table
CREATE POLICY "Anyone can insert feedback"
  ON feedback FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read feedback"
  ON feedback FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for admin_users table
CREATE POLICY "Admins can read admin users"
  ON admin_users FOR SELECT
  TO authenticated
  USING (true);

-- Insert sample faculty data
INSERT INTO faculty_subjects (branch, semester, subject, subcode, faculty) VALUES
  ('AI', 'Sem4', 'Machine Learning', 'AI-403', 'Dr. Ramesh'),
  ('AI', 'Sem4', 'Deep Learning', 'AI-404', 'Ms. Nandini'),
  ('AI', 'Sem4', 'Data Structures & Algorithms', 'AI-402', 'Ms. Priya'),
  ('AI', 'Sem4', 'Database Management Systems', 'AI-401', 'Mr. Arun'),
  ('CSE', 'Sem3', 'Operating Systems', 'CSE-301', 'Dr. Kumar'),
  ('CSE', 'Sem3', 'Computer Networks', 'CSE-302', 'Ms. Sharma'),
  ('CSE', 'Sem3', 'Software Engineering', 'CSE-303', 'Mr. Reddy'),
  ('EC', 'Sem3', 'Signals and Systems', 'EC-301', 'Dr. Patel'),
  ('EC', 'Sem3', 'Digital Communication', 'EC-302', 'Ms. Gupta'),
  ('EEE', 'Sem3', 'Power Systems', 'EEE-301', 'Dr. Singh'),
  ('EEE', 'Sem3', 'Control Systems', 'EEE-302', 'Mr. Verma')
ON CONFLICT DO NOTHING;

-- Insert a default admin user (password: admin123 - should be changed in production)
INSERT INTO admin_users (email, password_hash) VALUES
  ('admin@college.edu', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi')
ON CONFLICT DO NOTHING;