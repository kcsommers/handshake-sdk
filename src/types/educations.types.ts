type Education = {
  id: number;
  student_id: number;
  education_level: string;
  cumulative_gpa: number;
  is_primary: boolean;
  description: string;
  school_name: string;
  colleges: string[];
  majors: string[];
  minors: string[];
  created_at: string;
  updated_at: string;
};

export { Education };
