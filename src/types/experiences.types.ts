type Experience = {
  id: number;
  student_id: number;
  employer_id: number;
  job_id: number;
  employer_name: string;
  job_title: string;
  industry_name: string;
  /** The academic term associated with the experience. */
  term_name: string;
  created_at: string;
  updated_at: string;
};

export type { Experience };
