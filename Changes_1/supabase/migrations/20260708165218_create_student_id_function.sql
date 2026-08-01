/*
# Create student_id generation function

Creates the generate_student_id() function and its sequence BEFORE the students table is created,
since the students table uses it as a column DEFAULT.

1. Creates student_id_seq sequence
2. Creates generate_student_id() plpgsql function returning AL-YYYY-NNNN format
*/

CREATE SEQUENCE IF NOT EXISTS student_id_seq START 1;

CREATE OR REPLACE FUNCTION generate_student_id()
RETURNS text AS $$
DECLARE
  next_val integer;
  year_text text;
BEGIN
  next_val := nextval('student_id_seq');
  year_text := EXTRACT(YEAR FROM now())::text;
  RETURN 'AL-' || year_text || '-' || lpad(next_val::text, 4, '0');
END;
$$ LANGUAGE plpgsql;