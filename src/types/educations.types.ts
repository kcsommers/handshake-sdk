type Education = {
  id: number;
  student_id: number;
  /** The education level of the student, e.g., "Bachelors". */
  education_level: string;
  cumulative_gpa: number;
  /** Whether this is the student's primary education record. */
  is_primary: boolean;
  description: string;
  school_name: string;
  /** A list of colleges associated with this education record. */
  colleges: string[];
  /** A list of majors associated with this education record. */
  majors: string[];
  /** A list of minors associated with this education record. */
  minors: string[];
  created_at: string;
  updated_at: string;
};

export type { Education };
