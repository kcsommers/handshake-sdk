type InterviewSchedule = {
  id: number;
  identifier: string;
  employer_id: number;
  contacts_ids: number[];
  interview_slot_ids: number[];
  status: string;
  type: string;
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
  checked_in: boolean;
  checked_in_at_date_time: string;
  interviewer_name: string;
  interviewer_user_id: number;
  application_id: number;
  job_id: number;
  start_date_time: string;
  end_date_time: string;
  unavailable: boolean;
  created_at: string;
  updated_at: string;
};

export { InterviewSchedule, InterviewScheduleSlot };
