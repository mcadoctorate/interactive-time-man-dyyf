-- Create a function to verify passwords using PostgreSQL's crypt function
-- This function should be added to your Supabase database

CREATE OR REPLACE FUNCTION verify_password(student_id uuid, password_input text)
RETURNS boolean AS $$
DECLARE
  stored_hash text;
BEGIN
  -- Get the stored password hash for the student
  SELECT password_hash INTO stored_hash
  FROM students
  WHERE id = student_id AND is_active = true;
  
  -- If no student found, return false
  IF stored_hash IS NULL THEN
    RETURN false;
  END IF;
  
  -- Verify the password using crypt function
  -- crypt(password_input, stored_hash) should equal stored_hash if password is correct
  RETURN crypt(password_input, stored_hash) = stored_hash;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION verify_password(uuid, text) TO authenticated;
GRANT EXECUTE ON FUNCTION verify_password(uuid, text) TO anon;

