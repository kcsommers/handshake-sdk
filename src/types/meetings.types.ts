type Meeting = {
  id: number;
  name: string;
  owner_first_name: string;
  owner_last_name: string;
  owner_institution_email_address: string;
  medium: string;
  session_type: string;
  filled: boolean;
  available: boolean;
  description: string;
  employer_participant_limit: number;
  student_participant_limit: number;
  start_date_time: string;
  end_date_time: string;
  cancelled_date_time: string;
  employer_id: number;
  career_fair_session_id: number;
  created_at: string;
  updated_at: string;
};

export { Meeting };
