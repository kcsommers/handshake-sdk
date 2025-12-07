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
  /** Whether the student's account is activated. */
  is_activated: boolean;
  /** The student's account status. */
  status: string;
  /** A list of colleges the student is associated with. */
  colleges: string[];
  /** A list of majors the student is pursuing. */
  majors: string[];
  /** A list of minors the student is pursuing. */
  minors: string[];
  /** The student's school year. */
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
  /** A list of the student's graduate program goals. */
  graduate_program_goals: string[];
  /** A list of the student's personal goals. */
  personal_goals: string[];
  /** A list of the student's post-graduation goals. */
  post_graduation_goals: string[];
  /** A list of job types the student is interested in. */
  job_types: string[];
  /** A list of job role groups the student is interested in. */
  job_role_groups: string[];
  /** A list of job functions the student is interested in. */
  job_functions: string[];
  /** A list of industry IDs the student is interested in. */
  industries: number[];
  /** A list of career cluster IDs the student is interested in. */
  career_clusters: number[];
  updated_at: string;
};

type StudentLabel = {
  student_id: number;
  /** A list of labels associated with the student. */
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

export type { Student, StudentInterest, StudentLabel, StudentSkill };
