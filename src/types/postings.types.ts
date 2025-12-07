type Posting = {
  id: number;
  status: string;
  requested_on_date_time: string;
  responded_on_date_time: string;
  expiration_date_time: string;
  auto_approved: boolean;
  apply_start_date_time: string;
  decline_comment: string;
  decline_reasons: string[];
  posted_by_alum: boolean;
  has_attached_interview_schedule: boolean;
  job_id: number;
  created_at: string;
  updated_at: string;
};

export { Posting };
