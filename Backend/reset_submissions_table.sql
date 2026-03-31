-- Clean fix for submissions table
-- This drops the old submissions table and lets Hibernate recreate it with the correct schema

-- Drop the submissions table (this will delete any existing data)
DROP TABLE IF EXISTS submissions CASCADE;

-- Restart the backend application after running this script
-- Hibernate will automatically recreate the table with the correct schema

-- Verify the table was dropped
SELECT 
    CASE 
        WHEN EXISTS (
            SELECT 1 
            FROM information_schema.tables 
            WHERE table_name = 'submissions'
        ) 
        THEN 'Table still exists'
        ELSE 'Table successfully dropped - restart the backend to recreate'
    END as status;
