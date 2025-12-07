type InterviewSchedule = {
  id: number;
  /** A unique identifier for the interview schedule. */
  identifier: string;
  employer_id: number;
  /** A list of contact IDs associated with the interview schedule. */
  contacts_ids: number[];
  /** A list of interview slot IDs associated with the interview schedule. */
  interview_slot_ids: number[];
  /** The status of the interview schedule, e.g., "published" or "draft". */
  status: string;
  /** The type of interview schedule. */
  type: string;
  /** A list of dates for the interview schedule. */
  schedule_dates: string[];
  job_ids: number[];
  career_center: string;
  career_center_id: number;
  created_at: string;
  updated_at: string;
};

type InterviewScheduleSlot = {
  id: number;
  student_id: number;
  /** Whether the student has checked in for their interview. */
  checked_in: boolean;
  checked_in_at_date_time: string;
  interviewer_name: string;
  interviewer_user_id: number;
  application_id: number;
  job_id: number;
  start_date_time: string;
  end_date_time: string;
  /** Whether the interview slot is unavailable. */
  unavailable: boolean;
  created_at: string;
  updated_at: string;
};

export type { InterviewSchedule, InterviewScheduleSlot };
