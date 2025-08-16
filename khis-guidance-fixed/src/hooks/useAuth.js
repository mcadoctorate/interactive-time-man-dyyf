import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const signInWithPassword = async (loginId, password) => {
    try {
      setLoading(true)
      
      // First, find the student by login_id
      const { data: student, error: studentError } = await supabase
        .from('students')
        .select('id, password_hash')
        .eq('login_id', loginId)
        .single()

      if (studentError || !student) {
        throw new Error('Invalid login ID')
      }

      // Verify password using PostgreSQL's crypt function
      const { data: passwordCheck, error: passwordError } = await supabase
        .rpc('verify_password', {
          student_id: student.id,
          password_input: password
        })

      if (passwordError || !passwordCheck) {
        throw new Error('Invalid PIN')
      }

      // Update last login
      await supabase
        .from('students')
        .update({ last_login: new Date().toISOString() })
        .eq('id', student.id)

      // Create a custom session for the student
      setUser({ 
        id: student.id, 
        login_id: loginId,
        role: 'student'
      })

      return { user: { id: student.id, login_id: loginId, role: 'student' }, error: null }
    } catch (error) {
      return { user: null, error: error.message }
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    setUser(null)
    return { error: null }
  }

  return {
    user,
    loading,
    signInWithPassword,
    signOut
  }
}

