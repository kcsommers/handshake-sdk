type Job = {
  id: number;
  title: string;
  employer_id: number;
  start_date_time: string;
  employment_type: string;
  type: string;
  pay_rate: string;
  remote: boolean;
  external_url: string;
  on_site: boolean;
  hybrid: boolean;
  archived: boolean;
  duration: string;
  salary_type: string;
  min_salary: number;
  max_salary: number;
  salary_has_upper_bound: boolean;
  salary_format: string;
  salary_currency: string;
  pay_schedule: string;
  is_salary_disclosed: boolean;
  created_at: string;
  updated_at: string;
};

type JobLabel = {
  job_id: number;
  labels: string[];
  updated_at: string;
};

type JobStudentQualification = {
  id: number;
  job_id: number;
  posting_id: number;
  accepts_opt_cpt_candidates: boolean;
  cumulative_gpa: number;
  cumulative_gpa_required: boolean;
  earliest_graduation_date: string;
  latest_graduation_date: string;
  located_in_us: boolean;
  willing_to_sponsor_candidate: boolean;
  school_years: string[];
  colleges: string[];
  major_groups: string[];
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

export { Job, JobLabel, JobStudentQualification, JobLocation, JobRoleGroup };
