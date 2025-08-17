-- Student Absence Management System Schema for Supabase
-- Students table
CREATE TABLE students (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    student_id VARCHAR(20) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    department VARCHAR(100) NOT NULL,
    year_level INTEGER CHECK (year_level BETWEEN 1 AND 4),
    section VARCHAR(10),
    enrollment_date DATE DEFAULT CURRENT_DATE,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'graduated', 'dropped')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Courses table
CREATE TABLE courses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    course_code VARCHAR(20) UNIQUE NOT NULL,
    course_name VARCHAR(200) NOT NULL,
    department VARCHAR(100) NOT NULL,
    credits INTEGER DEFAULT 3,
    semester VARCHAR(20) NOT NULL,
    academic_year VARCHAR(10) NOT NULL,
    instructor_name VARCHAR(200),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Student enrollments
CREATE TABLE enrollments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    enrollment_date DATE DEFAULT CURRENT_DATE,
    status VARCHAR(20) DEFAULT 'enrolled' CHECK (status IN ('enrolled', 'dropped', 'completed')),
    UNIQUE(student_id, course_id)
);

-- Absence types
CREATE TABLE absence_types (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    is_excused BOOLEAN DEFAULT false,
    max_allowed_per_semester INTEGER DEFAULT 10,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default absence types
INSERT INTO absence_types (name, description, is_excused, max_allowed_per_semester) VALUES
('Sick Leave', 'Medical absence with doctor note', true, 15),
('Family Emergency', 'Family emergency or bereavement', true, 10),
('Unexcused', 'Absence without valid reason', false, 5),
('School Activity', 'Official school events or competitions', true, 20),
('Personal Leave', 'Personal matters with prior approval', true, 8);

-- Absences table
CREATE TABLE absences (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    absence_type_id UUID REFERENCES absence_types(id),
    absence_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    reason TEXT,
    is_excused BOOLEAN DEFAULT false,
    documentation_url TEXT,
    approved_by VARCHAR(200),
    approved_at TIMESTAMP WITH TIME ZONE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Attendance records for daily tracking
CREATE TABLE attendance_records (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    attendance_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'present' CHECK (status IN ('present', 'absent', 'late', 'excused')),
    check_in_time TIMESTAMP WITH TIME ZONE,
    notes TEXT,
    recorded_by VARCHAR(200),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(student_id, course_id, attendance_date)
);

-- Create indexes for better performance
CREATE INDEX idx_students_department ON students(department);
CREATE INDEX idx_students_year_level ON students(year_level);
CREATE INDEX idx_absences_student_date ON absences(student_id, absence_date);
CREATE INDEX idx_absences_course_date ON absences(course_id, absence_date);
CREATE INDEX idx_attendance_student_date ON attendance_records(student_id, attendance_date);
CREATE INDEX idx_attendance_course_date ON attendance_records(course_id, attendance_date);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON students
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_absences_updated_at BEFORE UPDATE ON absences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Views for dashboard analytics
CREATE VIEW student_absence_summary AS
SELECT 
    s.id,
    s.student_id,
    s.first_name,
    s.last_name,
    s.department,
    s.year_level,
    COUNT(a.id) as total_absences,
    COUNT(CASE WHEN a.is_excused = true THEN 1 END) as excused_absences,
    COUNT(CASE WHEN a.is_excused = false THEN 1 END) as unexcused_absences,
    COUNT(CASE WHEN a.absence_date >= CURRENT_DATE - INTERVAL '30 days' THEN 1 END) as recent_absences
FROM students s
LEFT JOIN absences a ON s.id = a.student_id
WHERE s.status = 'active'
GROUP BY s.id, s.student_id, s.first_name, s.last_name, s.department, s.year_level;

CREATE VIEW department_absence_stats AS
SELECT 
    s.department,
    COUNT(DISTINCT s.id) as total_students,
    COUNT(a.id) as total_absences,
    ROUND(COUNT(a.id)::numeric / COUNT(DISTINCT s.id), 2) as avg_absences_per_student,
    COUNT(CASE WHEN a.is_excused = false THEN 1 END) as unexcused_absences
FROM students s
LEFT JOIN absences a ON s.id = a.student_id
WHERE s.status = 'active'
GROUP BY s.department;

-- Authentication and user roles
CREATE TABLE user_roles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'admin', 'instructor')),
    student_id UUID REFERENCES students(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id)
);

-- User profiles
CREATE TABLE user_profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    avatar_url TEXT,
    role VARCHAR(20) DEFAULT 'student',
    student_id UUID REFERENCES students(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security Policies
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE absences ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- Policies for students (can only see their own data)
CREATE POLICY "Students can view own profile" ON user_profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Students can update own profile" ON user_profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Students can view own student record" ON students
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.id = auth.uid() 
            AND user_profiles.student_id = students.id
        )
    );

CREATE POLICY "Students can view own absences" ON absences
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.id = auth.uid() 
            AND user_profiles.student_id = absences.student_id
        )
    );

CREATE POLICY "Students can insert own absences" ON absences
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.id = auth.uid() 
            AND user_profiles.student_id = absences.student_id
        )
    );

-- Policies for admins (can see everything)
CREATE POLICY "Admins can view all profiles" ON user_profiles
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.id = auth.uid() 
            AND user_profiles.role = 'admin'
        )
    );

CREATE POLICY "Admins can manage students" ON students
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.id = auth.uid() 
            AND user_profiles.role = 'admin'
        )
    );

CREATE POLICY "Admins can manage absences" ON absences
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.id = auth.uid() 
            AND user_profiles.role = 'admin'
        )
    );

CREATE POLICY "Admins can manage attendance" ON attendance_records
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.id = auth.uid() 
            AND user_profiles.role = 'admin'
        )
    );

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.user_profiles (id, email, first_name, last_name, role)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'role', 'student')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Sample data for testing
INSERT INTO students (student_id, first_name, last_name, email, department, year_level, section) VALUES
('2024001', 'John', 'Doe', 'john.doe@college.edu', 'Computer Science', 3, 'A'),
('2024002', 'Jane', 'Smith', 'jane.smith@college.edu', 'Mechanical Engineering', 2, 'B'),
('2024003', 'Mike', 'Johnson', 'mike.johnson@college.edu', 'Electrical Engineering', 4, 'A'),
('2024004', 'Sarah', 'Williams', 'sarah.williams@college.edu', 'Computer Science', 1, 'C'),
('2024005', 'David', 'Brown', 'david.brown@college.edu', 'Civil Engineering', 3, 'A');

INSERT INTO courses (course_code, course_name, department, semester, academic_year, instructor_name) VALUES
('CS301', 'Database Systems', 'Computer Science', 'Fall', '2024-2025', 'Dr. Anderson'),
('ME201', 'Thermodynamics', 'Mechanical Engineering', 'Fall', '2024-2025', 'Prof. Wilson'),
('EE401', 'Digital Signal Processing', 'Electrical Engineering', 'Fall', '2024-2025', 'Dr. Taylor'),
('CS101', 'Programming Fundamentals', 'Computer Science', 'Fall', '2024-2025', 'Prof. Davis');

-- Insert sample user profiles for demo accounts
-- Note: These will be created automatically when users sign up through the auth system
-- This is just for reference of the expected data structure

-- Sample admin user (will be created when admin@college.edu signs up)
-- INSERT INTO user_profiles (id, email, first_name, last_name, role) VALUES
-- ('admin-uuid-here', 'admin@college.edu', 'Admin', 'User', 'admin');

-- Sample student user (will be created when student@college.edu signs up)  
-- INSERT INTO user_profiles (id, email, first_name, last_name, role, student_id) VALUES
-- ('student-uuid-here', 'student@college.edu', 'John', 'Doe', 'student', (SELECT id FROM students WHERE student_id = '2024001'));

-- Link existing students to user accounts (update after users are created)
-- UPDATE user_profiles SET student_id = (SELECT id FROM students WHERE student_id = '2024001') 
-- WHERE email = 'john.doe@college.edu';

-- Additional sample enrollments
INSERT INTO enrollments (student_id, course_id) 
SELECT s.id, c.id 
FROM students s, courses c 
WHERE s.student_id = '2024001' AND c.course_code IN ('CS301', 'CS302');

INSERT INTO enrollments (student_id, course_id) 
SELECT s.id, c.id 
FROM students s, courses c 
WHERE s.student_id = '2024002' AND c.course_code IN ('ME201', 'CS301');

INSERT INTO enrollments (student_id, course_id) 
SELECT s.id, c.id 
FROM students s, courses c 
WHERE s.student_id = '2024003' AND c.course_code IN ('EE401', 'CS301');

-- Sample absence records
INSERT INTO absences (student_id, course_id, absence_type_id, absence_date, reason, is_excused, status)
SELECT 
    s.id,
    c.id,
    at.id,
    '2024-02-15',
    'Medical appointment with doctor',
    true,
    'approved'
FROM students s, courses c, absence_types at
WHERE s.student_id = '2024001' 
AND c.course_code = 'CS301' 
AND at.name = 'Sick Leave';

INSERT INTO absences (student_id, course_id, absence_type_id, absence_date, reason, is_excused, status)
SELECT 
    s.id,
    c.id,
    at.id,
    '2024-02-12',
    'Family emergency',
    true,
    'pending'
FROM students s, courses c, absence_types at
WHERE s.student_id = '2024001' 
AND c.course_code = 'CS302' 
AND at.name = 'Family Emergency';

-- Sample attendance records
INSERT INTO attendance_records (student_id, course_id, attendance_date, status, check_in_time)
SELECT 
    s.id,
    c.id,
    '2024-02-14',
    'present',
    '2024-02-14 08:30:00'
FROM students s, courses c
WHERE s.student_id = '2024001' AND c.course_code = 'CS301';

INSERT INTO attendance_records (student_id, course_id, attendance_date, status, check_in_time)
SELECT 
    s.id,
    c.id,
    '2024-02-14',
    'late',
    '2024-02-14 08:45:00'
FROM students s, courses c
WHERE s.student_id = '2024002' AND c.course_code = 'CS301';

INSERT INTO attendance_records (student_id, course_id, attendance_date, status)
SELECT 
    s.id,
    c.id,
    '2024-02-14',
    'absent'
FROM students s, courses c
WHERE s.student_id = '2024003' AND c.course_code = 'CS301';

-- Create indexes for better performance on common queries
CREATE INDEX IF NOT EXISTS idx_user_profiles_email ON user_profiles(email);
CREATE INDEX IF NOT EXISTS idx_user_profiles_role ON user_profiles(role);
CREATE INDEX IF NOT EXISTS idx_enrollments_student_course ON enrollments(student_id, course_id);
CREATE INDEX IF NOT EXISTS idx_absences_status ON absences(status);
CREATE INDEX IF NOT EXISTS idx_attendance_status ON attendance_records(status);

-- Function to get student dashboard data
CREATE OR REPLACE FUNCTION get_student_dashboard_data(student_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'student_info', (
            SELECT json_build_object(
                'id', s.id,
                'student_id', s.student_id,
                'first_name', s.first_name,
                'last_name', s.last_name,
                'department', s.department,
                'year_level', s.year_level
            )
            FROM students s
            JOIN user_profiles up ON up.student_id = s.id
            WHERE up.id = student_uuid
        ),
        'absence_summary', (
            SELECT json_build_object(
                'total_absences', COUNT(*),
                'excused_absences', COUNT(*) FILTER (WHERE is_excused = true),
                'unexcused_absences', COUNT(*) FILTER (WHERE is_excused = false),
                'pending_requests', COUNT(*) FILTER (WHERE status = 'pending')
            )
            FROM absences a
            JOIN students s ON s.id = a.student_id
            JOIN user_profiles up ON up.student_id = s.id
            WHERE up.id = student_uuid
        ),
        'courses', (
            SELECT json_agg(
                json_build_object(
                    'course_code', c.course_code,
                    'course_name', c.course_name,
                    'instructor_name', c.instructor_name,
                    'credits', c.credits
                )
            )
            FROM courses c
            JOIN enrollments e ON e.course_id = c.id
            JOIN students s ON s.id = e.student_id
            JOIN user_profiles up ON up.student_id = s.id
            WHERE up.id = student_uuid
        )
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get admin dashboard stats
CREATE OR REPLACE FUNCTION get_admin_dashboard_stats()
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_students', (SELECT COUNT(*) FROM students WHERE status = 'active'),
        'total_courses', (SELECT COUNT(*) FROM courses),
        'todays_absences', (
            SELECT COUNT(*) 
            FROM absences 
            WHERE absence_date = CURRENT_DATE
        ),
        'pending_requests', (
            SELECT COUNT(*) 
            FROM absences 
            WHERE status = 'pending'
        ),
        'attendance_rate', (
            SELECT ROUND(
                (COUNT(*) FILTER (WHERE status IN ('present', 'late'))::numeric / 
                 COUNT(*)::numeric) * 100, 2
            )
            FROM attendance_records 
            WHERE attendance_date >= CURRENT_DATE - INTERVAL '30 days'
        )
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;