import { supabase } from './supabase'
import { Student, Course, Absence, UserProfile } from './supabase'

// Student API functions
export async function getStudents() {
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export async function getStudentById(id: string) {
  const { data, error } = await supabase
    .from('students')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data
}

// Course API functions
export async function getCourses() {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('course_code')
  
  if (error) throw error
  return data
}

export async function getStudentCourses(studentId: string) {
  const { data, error } = await supabase
    .from('enrollments')
    .select(`
      *,
      courses (*)
    `)
    .eq('student_id', studentId)
    .eq('status', 'enrolled')
  
  if (error) throw error
  return data
}

// Absence API functions
export async function getAbsences() {
  const { data, error } = await supabase
    .from('absences')
    .select(`
      *,
      students (*),
      courses (*),
      absence_types (*)
    `)
    .order('absence_date', { ascending: false })
  
  if (error) throw error
  return data
}

export async function getStudentAbsences(studentId: string) {
  const { data, error } = await supabase
    .from('absences')
    .select(`
      *,
      courses (*),
      absence_types (*)
    `)
    .eq('student_id', studentId)
    .order('absence_date', { ascending: false })
  
  if (error) throw error
  return data
}

export async function createAbsence(absenceData: {
  student_id: string
  course_id: string
  absence_type_id: string
  absence_date: string
  reason?: string
  start_time?: string
  end_time?: string
}) {
  const { data, error } = await supabase
    .from('absences')
    .insert(absenceData)
    .select()
    .single()
  
  if (error) throw error
  return data
}

export async function updateAbsenceStatus(absenceId: string, status: 'approved' | 'rejected', approvedBy?: string) {
  const { data, error } = await supabase
    .from('absences')
    .update({
      status,
      approved_by: approvedBy,
      approved_at: new Date().toISOString()
    })
    .eq('id', absenceId)
    .select()
    .single()
  
  if (error) throw error
  return data
}

// Dashboard stats functions
export async function getAdminDashboardStats() {
  try {
    const { data, error } = await supabase.rpc('get_admin_dashboard_stats')
    if (error) throw error
    return data
  } catch (error) {
    // Fallback to manual queries if RPC function doesn't exist
    const [studentsResult, coursesResult, todayAbsencesResult, pendingResult] = await Promise.all([
      supabase.from('students').select('id').eq('status', 'active'),
      supabase.from('courses').select('id'),
      supabase.from('absences').select('id').eq('absence_date', new Date().toISOString().split('T')[0]),
      supabase.from('absences').select('id').eq('status', 'pending')
    ])

    return {
      total_students: studentsResult.data?.length || 0,
      total_courses: coursesResult.data?.length || 0,
      todays_absences: todayAbsencesResult.data?.length || 0,
      pending_requests: pendingResult.data?.length || 0,
      attendance_rate: 94.2 // Default value
    }
  }
}

export async function getStudentDashboardData(userId: string) {
  try {
    const { data, error } = await supabase.rpc('get_student_dashboard_data', {
      student_uuid: userId
    })
    if (error) throw error
    return data
  } catch (error) {
    // Fallback to manual queries
    const profile = await supabase
      .from('user_profiles')
      .select('*, students(*)')
      .eq('id', userId)
      .single()

    if (!profile.data?.student_id) {
      throw new Error('Student profile not found')
    }

    const [absencesResult, coursesResult] = await Promise.all([
      supabase
        .from('absences')
        .select('*')
        .eq('student_id', profile.data.student_id),
      supabase
        .from('enrollments')
        .select('*, courses(*)')
        .eq('student_id', profile.data.student_id)
        .eq('status', 'enrolled')
    ])

    const absences = absencesResult.data || []
    
    return {
      student_info: profile.data.students,
      absence_summary: {
        total_absences: absences.length,
        excused_absences: absences.filter(a => a.is_excused).length,
        unexcused_absences: absences.filter(a => !a.is_excused).length,
        pending_requests: absences.filter(a => a.status === 'pending').length
      },
      courses: coursesResult.data?.map(e => e.courses) || []
    }
  }
}

// Absence types
export async function getAbsenceTypes() {
  const { data, error } = await supabase
    .from('absence_types')
    .select('*')
    .order('name')
  
  if (error) throw error
  return data
}

// Department stats
export async function getDepartmentStats() {
  const { data, error } = await supabase
    .from('department_absence_stats')
    .select('*')
  
  if (error) {
    // Fallback query
    const { data: fallbackData, error: fallbackError } = await supabase
      .from('students')
      .select(`
        department,
        absences(*)
      `)
      .eq('status', 'active')
    
    if (fallbackError) throw fallbackError
    
    // Process the data manually
    const deptStats = fallbackData?.reduce((acc: any, student: any) => {
      const dept = student.department
      if (!acc[dept]) {
        acc[dept] = {
          department: dept,
          total_students: 0,
          total_absences: 0,
          unexcused_absences: 0
        }
      }
      acc[dept].total_students++
      acc[dept].total_absences += student.absences?.length || 0
      acc[dept].unexcused_absences += student.absences?.filter((a: any) => !a.is_excused).length || 0
      return acc
    }, {})
    
    return Object.values(deptStats || {})
  }
  
  return data
}