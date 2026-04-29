-- Fix submissions table to add missing assignment_id and student_id columns
-- This script adds the required foreign key columns to the submissions table

-- First, check if the column already exists (this prevents errors if run multiple times)
DO $$ 
BEGIN
    -- Add student_id column if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'submissions' 
        AND column_name = 'student_id'
    ) THEN
        ALTER TABLE submissions 
        ADD COLUMN student_id VARCHAR(255) NOT NULL DEFAULT 'UNKNOWN';
        
        RAISE NOTICE 'Added student_id column to submissions table';
    ELSE
        RAISE NOTICE 'Column student_id already exists in submissions table';
    END IF;
    
    -- Add assignment_id column if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'submissions' 
        AND column_name = 'assignment_id'
    ) THEN
        -- First, get a valid assignment_id (the first assignment in the table)
        DECLARE
            valid_assignment_id BIGINT;
        BEGIN
            SELECT id INTO valid_assignment_id FROM assignments ORDER BY id LIMIT 1;
            
            -- If there are no assignments, we can't add the foreign key
            IF valid_assignment_id IS NULL THEN
                RAISE EXCEPTION 'No assignments found in database. Please create at least one assignment first.';
            END IF;
            
            -- Add the assignment_id column with a valid default
            EXECUTE format('ALTER TABLE submissions ADD COLUMN assignment_id BIGINT NOT NULL DEFAULT %s', valid_assignment_id);
            
            RAISE NOTICE 'Added assignment_id column to submissions table with default %', valid_assignment_id;
            
            -- Now add the foreign key constraint
            ALTER TABLE submissions
            ADD CONSTRAINT fk_submissions_assignment
            FOREIGN KEY (assignment_id) REFERENCES assignments(id)
            ON DELETE CASCADE;
            
            RAISE NOTICE 'Added foreign key constraint for assignment_id';
            
            -- Optionally, you might want to delete the test records with default values
            -- DELETE FROM submissions WHERE student_id = 'UNKNOWN';
        END;
    ELSE
        RAISE NOTICE 'Column assignment_id already exists in submissions table';
    END IF;
END $$;

-- Display the updated table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'submissions'
ORDER BY ordinal_position;
