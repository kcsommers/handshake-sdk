type Student = {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  middle_name: string;
  preferred_name: string;
  is_archived: boolean;
  institution_email: string;
  ethnicity: string;
  gender: string;
  is_activated: boolean;
  status: string;
  colleges: string[];
  majors: string[];
  minors: string[];
  school_year: string;
  card_id: string;
  is_profile_completed: boolean;
  profile_completion_date: string;
  primary_education_level: string;
  primary_cumulative_gpa: number;
  education_ids: number[];
  created_at: string;
  updated_at: string;
};

type StudentInterest = {
  student_id: number;
  graduate_program_goals: string[];
  personal_goals: string[];
  post_graduation_goals: string[];
  job_types: string[];
  job_role_groups: string[];
  job_functions: string[];
  industries: number[];
  career_clusters: number[];
  updated_at: string;
};

type StudentLabel = {
  student_id: number;
  labels: string[];
  updated_at: string;
};

type StudentSkill = {
  id: number;
  student_id: number;
  skill_name: string;
  created_at: string;
  updated_at: string;
};

export { Student, StudentInterest, StudentLabel, StudentSkill };
