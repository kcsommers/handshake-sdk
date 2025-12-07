type FirstDestinationResponse = {
  id: number;
  first_destination_survey_id: number;
  student_id: number;
  survey_response_id: number;
  seeking_option: string;
  response_type: string;
  recipient_campus: string;
  recipient_primary_major: string;
  not_seeking_option: string;
  pay_schedule: string;
  primary_major: string;
  military_rank: string;
  military_branch: string;
  email: string;
  employer_id: number;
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
  required: boolean;
  description: string;
  finished: boolean;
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

export { FirstDestinationResponse, Survey, SurveyResponse };
