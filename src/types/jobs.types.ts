type Job = {
  id: number;
  title: string;
  employer_id: number;
  start_date_time: string;
  /** The type of employment, e.g., "Full-Time", "Part-Time", "Internship". */
  employment_type: string;
  /** The type of job, e.g., "Job", "Internship". */
  type: string;
  /** The rate of pay for the job. */
  pay_rate: string;
  /** Whether the job is remote. */
  remote: boolean;
  external_url: string;
  /** Whether the job is on-site. */
  on_site: boolean;
  /** Whether the job is hybrid. */
  hybrid: boolean;
  archived: boolean;
  /** The duration of the job. */
  duration: string;
  /** The type of salary, e.g., "Annual", "Hourly". */
  salary_type: string;
  min_salary: number;
  max_salary: number;
  salary_has_upper_bound: boolean;
  /** The format of the salary display, e.g., "range" or "exact". */
  salary_format: string;
  salary_currency: string;
  /** The pay schedule, e.g., "Annual Salary", "Hourly Wage". */
  pay_schedule: string;
  is_salary_disclosed: boolean;
  created_at: string;
  updated_at: string;
};

type JobLabel = {
  job_id: number;
  /** A list of labels associated with the job. */
  labels: string[];
  updated_at: string;
};

type JobStudentQualification = {
  id: number;
  job_id: number;
  posting_id: number;
  /** Whether the job accepts OPT/CPT candidates. */
  accepts_opt_cpt_candidates: boolean;
  cumulative_gpa: number;
  cumulative_gpa_required: boolean;
  earliest_graduation_date: string;
  latest_graduation_date: string;
  /** Whether the job requires the student to be located in the US. */
  located_in_us: boolean;
  /** Whether the employer is willing to sponsor a candidate. */
  willing_to_sponsor_candidate: boolean;
  /** A list of school years that are qualified for the job. */
  school_years: string[];
  /** A list of colleges that are qualified for the job. */
  colleges: string[];
  /** A list of major groups that are qualified for the job. */
  major_groups: string[];
  /** A list of majors that are qualified for the job. */
  majors: string[];
  created_at: string;
  updated_at: string;
};

type JobLocation = {
  id: number;
  job_id: number;
  location: string;
  address_line_one: string;
  address_line_two: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  state: string;
  zipcode: string;
  /** The region of the job location. */
  region: string;
  created_at: string;
  updated_at: string;
};

type JobRoleGroup = {
  job_id: number;
  job_role_group_id: number;
  job_role_group_name: string;
  created_at: string;
  updated_at: string;
};

export type {
  Job,
  JobLabel,
  JobStudentQualification,
  JobLocation,
  JobRoleGroup,
};
