-- Add additional_info column to project_inputs table
ALTER TABLE project_inputs
ADD COLUMN additional_info TEXT;

-- Add comment for documentation
COMMENT ON COLUMN project_inputs.additional_info IS 'Optional field for users to provide extra context about their business idea';
