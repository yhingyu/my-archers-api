-- Test script to assign archers to coaches for testing

-- Get coach1's user ID
-- First, let's see the users
SELECT id, email, role FROM users WHERE role IN ('COACH', 'ARCHER') ORDER BY role, email;

-- Update archer profiles to assign them to coach1
-- You'll need to replace 'COACH1_USER_ID' with the actual UUID of coach1@archeryclub.com

-- Example (you'll need to run the SELECT first and get the actual UUIDs):
-- UPDATE profiles 
-- SET coach_id = 'COACH1_USER_ID_HERE'  
-- WHERE user_id IN (
--     SELECT id FROM users 
--     WHERE email IN ('archer1@archeryclub.com', 'archer2@archeryclub.com', 'archer3@archeryclub.com')
-- );

-- Check the results
-- SELECT 
--     p.id as profile_id,
--     u.email as archer_email,
--     u.role,
--     p.coach_id,
--     c.email as coach_email
-- FROM profiles p
-- JOIN users u ON p.user_id = u.id
-- LEFT JOIN users c ON p.coach_id = c.id
-- WHERE u.role = 'ARCHER';