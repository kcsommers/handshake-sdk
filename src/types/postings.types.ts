type Posting = {
  id: number;
  /** The status of the posting, e.g., "approved", "pending", "declined". */
  status: string;
  requested_on_date_time: string;
  responded_on_date_time: string;
  expiration_date_time: string;
  /** Whether the posting was auto-approved. */
  auto_approved: boolean;
  apply_start_date_time: string;
  decline_comment: string;
  /** A list of reasons why the posting was declined. */
  decline_reasons: string[];
  /** Whether the posting was made by an alumnus. */
  posted_by_alum: boolean;
  has_attached_interview_schedule: boolean;
  job_id: number;
  created_at: string;
  updated_at: string;
};

export type { Posting };
