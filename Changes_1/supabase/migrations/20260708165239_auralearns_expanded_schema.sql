/*
# AuraLearns Expanded Schema — Enquiries, Students, Batches, Payments, Attendance, Certificates, Activity Logs

## Purpose
Expands the existing AuraLearns schema to support a full Learning Management & Course Management Platform.

## New Tables
1. enquiries — Comprehensive student enquiry system with duplicate prevention
2. students — Complete student database with auto-generated student IDs
3. batches — Batch scheduling and management
4. payments — Fee payment tracking
5. attendance — Daily attendance records
6. certificates — Certificate issuance tracking
7. activity_logs — Admin activity audit trail

## Security
- All tables use RLS with role-based access (admin vs student vs public)
- Enquiries: public INSERT, admin-only SELECT/UPDATE/DELETE
- Students: admin CRUD + student self-read
- Batches: public SELECT, admin-only writes
- Payments/Attendance/Certificates: admin CRUD + student self-read
- Activity logs: admin-only

## Important Notes
- student_id auto-generated via generate_student_id() (AL-YYYY-NNNN format)
- Enquiry duplicate prevention via unique index on (lower(email), mobile) for active enquiries
- All policies use EXISTS subquery on profiles.role = 'admin' for admin access
*/

-- ============================================================================
-- ENQUIRIES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  mobile text NOT NULL,
  whatsapp text,
  email text NOT NULL,
  college text,
  qualification text,
  current_year text,
  course_interested text,
  preferred_mode text CHECK (preferred_mode IN ('online', 'offline')),
  preferred_batch_timing text,
  city text,
  state text,
  message text,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','interested','joined','not_interested','closed')),
  notes jsonb DEFAULT '[]'::jsonb,
  timeline jsonb DEFAULT '[]'::jsonb,
  ip_address text,
  source text DEFAULT 'website',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS enquiries_email_mobile_active_idx
  ON enquiries (lower(email), mobile)
  WHERE status NOT IN ('closed', 'not_interested');

CREATE INDEX IF NOT EXISTS enquiries_status_idx ON enquiries (status);
CREATE INDEX IF NOT EXISTS enquiries_course_idx ON enquiries (course_interested);
CREATE INDEX IF NOT EXISTS enquiries_created_idx ON enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_city_idx ON enquiries (city);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_insert_enquiries" ON enquiries;
CREATE POLICY "public_insert_enquiries" ON enquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_select_enquiries" ON enquiries;
CREATE POLICY "admin_select_enquiries" ON enquiries FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_update_enquiries" ON enquiries;
CREATE POLICY "admin_update_enquiries" ON enquiries FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_delete_enquiries" ON enquiries;
CREATE POLICY "admin_delete_enquiries" ON enquiries FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- ============================================================================
-- STUDENTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id text UNIQUE NOT NULL DEFAULT generate_student_id(),
  profile_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  full_name text NOT NULL,
  photo_url text,
  phone text NOT NULL,
  email text NOT NULL,
  address text,
  college text,
  qualification text,
  course_id text,
  course_name text,
  batch_id uuid,
  trainer_name text,
  joining_date date,
  fee numeric DEFAULT 0,
  fee_paid numeric DEFAULT 0,
  balance numeric GENERATED ALWAYS AS (fee - fee_paid) STORED,
  attendance_percentage numeric DEFAULT 0,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','completed','dropped','paused')),
  certificates jsonb DEFAULT '[]'::jsonb,
  documents jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS students_course_idx ON students (course_name);
CREATE INDEX IF NOT EXISTS students_status_idx ON students (status);
CREATE INDEX IF NOT EXISTS students_email_idx ON students (lower(email));

ALTER TABLE students ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_students" ON students;
CREATE POLICY "admin_select_students" ON students FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "student_select_own" ON students;
CREATE POLICY "student_select_own" ON students FOR SELECT
  TO authenticated
  USING (profile_id = auth.uid());

DROP POLICY IF EXISTS "admin_insert_students" ON students;
CREATE POLICY "admin_insert_students" ON students FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_update_students" ON students;
CREATE POLICY "admin_update_students" ON students FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_delete_students" ON students;
CREATE POLICY "admin_delete_students" ON students FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- ============================================================================
-- BATCHES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_name text NOT NULL,
  course_name text NOT NULL,
  trainer_name text,
  start_date date,
  end_date date,
  timing text,
  mode text NOT NULL DEFAULT 'online' CHECK (mode IN ('online','offline')),
  max_capacity integer DEFAULT 30,
  current_count integer DEFAULT 0,
  status text NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming','ongoing','completed','cancelled')),
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS batches_status_idx ON batches (status);
CREATE INDEX IF NOT EXISTS batches_course_idx ON batches (course_name);

ALTER TABLE batches ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_batches" ON batches;
CREATE POLICY "public_select_batches" ON batches FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_batches" ON batches;
CREATE POLICY "admin_insert_batches" ON batches FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_update_batches" ON batches;
CREATE POLICY "admin_update_batches" ON batches FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_delete_batches" ON batches;
CREATE POLICY "admin_delete_batches" ON batches FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- ============================================================================
-- PAYMENTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  student_name text,
  course_name text,
  amount numeric NOT NULL DEFAULT 0,
  payment_mode text CHECK (payment_mode IN ('cash','upi','card','netbanking','cheque')),
  transaction_id text,
  status text NOT NULL DEFAULT 'paid' CHECK (status IN ('paid','pending','failed','refunded')),
  payment_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS payments_student_idx ON payments (student_id);
CREATE INDEX IF NOT EXISTS payments_date_idx ON payments (payment_date DESC);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_payments" ON payments;
CREATE POLICY "admin_select_payments" ON payments FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "student_select_own_payments" ON payments;
CREATE POLICY "student_select_own_payments" ON payments FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM students WHERE students.id = payments.student_id AND students.profile_id = auth.uid()));

DROP POLICY IF EXISTS "admin_insert_payments" ON payments;
CREATE POLICY "admin_insert_payments" ON payments FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_update_payments" ON payments;
CREATE POLICY "admin_update_payments" ON payments FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_delete_payments" ON payments;
CREATE POLICY "admin_delete_payments" ON payments FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- ============================================================================
-- ATTENDANCE TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS attendance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  batch_id uuid REFERENCES batches(id) ON DELETE CASCADE,
  attendance_date date NOT NULL,
  status text NOT NULL DEFAULT 'present' CHECK (status IN ('present','absent','late')),
  remarks text,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS attendance_student_idx ON attendance (student_id);
CREATE INDEX IF NOT EXISTS attendance_date_idx ON attendance (attendance_date DESC);
CREATE UNIQUE INDEX IF NOT EXISTS attendance_student_date_idx ON attendance (student_id, attendance_date);

ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_attendance" ON attendance;
CREATE POLICY "admin_select_attendance" ON attendance FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "student_select_own_attendance" ON attendance;
CREATE POLICY "student_select_own_attendance" ON attendance FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM students WHERE students.id = attendance.student_id AND students.profile_id = auth.uid()));

DROP POLICY IF EXISTS "admin_insert_attendance" ON attendance;
CREATE POLICY "admin_insert_attendance" ON attendance FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_update_attendance" ON attendance;
CREATE POLICY "admin_update_attendance" ON attendance FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_delete_attendance" ON attendance;
CREATE POLICY "admin_delete_attendance" ON attendance FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- ============================================================================
-- CERTIFICATES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  student_name text,
  course_name text,
  certificate_number text UNIQUE NOT NULL,
  issue_date date DEFAULT CURRENT_DATE,
  status text NOT NULL DEFAULT 'issued' CHECK (status IN ('issued','revoked','pending')),
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS certificates_student_idx ON certificates (student_id);

ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_certificates" ON certificates;
CREATE POLICY "admin_select_certificates" ON certificates FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "student_select_own_certificates" ON certificates;
CREATE POLICY "student_select_own_certificates" ON certificates FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM students WHERE students.id = certificates.student_id AND students.profile_id = auth.uid()));

DROP POLICY IF EXISTS "admin_insert_certificates" ON certificates;
CREATE POLICY "admin_insert_certificates" ON certificates FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_update_certificates" ON certificates;
CREATE POLICY "admin_update_certificates" ON certificates FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_delete_certificates" ON certificates;
CREATE POLICY "admin_delete_certificates" ON certificates FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- ============================================================================
-- ACTIVITY_LOGS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text,
  entity_id text,
  details jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS activity_logs_admin_idx ON activity_logs (admin_id);
CREATE INDEX IF NOT EXISTS activity_logs_created_idx ON activity_logs (created_at DESC);

ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_activity_logs" ON activity_logs;
CREATE POLICY "admin_select_activity_logs" ON activity_logs FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "admin_insert_activity_logs" ON activity_logs;
CREATE POLICY "admin_insert_activity_logs" ON activity_logs FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));