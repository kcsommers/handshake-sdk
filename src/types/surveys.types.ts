type FirstDestinationResponse = {
  id: number;
  first_destination_survey_id: number;
  student_id: number;
  survey_response_id: number;
  /** The student's response to whether they are seeking employment or further education. */
  seeking_option: string;
  /** The type of response, e.g., "Working", "Continuing Education". */
  response_type: string;
  recipient_campus: string;
  recipient_primary_major: string;
  /** If the student is not seeking, this field contains their reason. */
  not_seeking_option: string;
  /** The pay schedule for the job, if applicable. */
  pay_schedule: string;
  primary_major: string;
  military_rank: string;
  military_branch: string;
  email: string;
  employer_id: number;
  /** The length of the graduate program in months, if applicable. */
  graduate_program_months: number;
  job_position: string;
  offer_date: string;
  start_date: string;
  created_at: string;
  updated_at: string;
};

type Survey = {
  id: number;
  title: string;
  start_date_time: string;
  end_date_time: string;
  /** Whether the survey is required. */
  required: boolean;
  description: string;
  /** Whether the survey is finished. */
  finished: boolean;
  /** The status of the survey, e.g., "published" or "draft". */
  status: string;
  created_at: string;
  updated_at: string;
};

type SurveyResponse = {
  id: number;
  survey_id: number;
  survey_title: string;
  question_id: number;
  question_text: string;
  question_response_text: string;
  responder_id: number;
  responder_username: string;
  responder_institution_email: string;
  responder_first_name: string;
  responder_last_name: string;
  created_at: string;
  updated_at: string;
};

export type { FirstDestinationResponse, Survey, SurveyResponse };
