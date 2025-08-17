import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Student = {
  id: string
  student_id: string
  first_name: string
  last_name: string
  email: string
  phone?: string
  department: string
  year_level: number
  section?: string
  enrollment_date: string
  status: 'active' | 'inactive' | 'graduated' | 'dropped'
  created_at: string
  updated_at: string
}

export type Course = {
  id: string
  course_code: string
  course_name: string
  department: string
  credits: number
  semester: string
  academic_year: string
  instructor_name?: string
  created_at: string
}

export type Absence = {
  id: string
  student_id: string
  course_id: string
  absence_type_id: string
  absence_date: string
  start_time?: string
  end_time?: string
  reason?: string
  is_excused: boolean
  documentation_url?: string
  approved_by?: string
  approved_at?: string
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  updated_at: string
}

export type AbsenceType = {
  id: string
  name: string
  description?: string
  is_excused: boolean
  max_allowed_per_semester: number
  created_at: string
}

export type StudentAbsenceSummary = {
  id: string
  student_id: string
  first_name: string
  last_name: string
  department: string
  year_level: number
  total_absences: number
  excused_absences: number
  unexcused_absences: number
  recent_absences: number
}

export type DepartmentAbsenceStats = {
  department: string
  total_students: number
  total_absences: number
  avg_absences_per_student: number
  unexcused_absences: number
}

export type UserProfile = {
  id: string
  email: string
  first_name?: string
  last_name?: string
  avatar_url?: string
  role: 'student' | 'admin' | 'instructor'
  student_id?: string
  created_at: string
  updated_at: string
}

export type AuthUser = {
  id: string
  email: string
  role: 'student' | 'admin' | 'instructor'
  profile?: UserProfile
}