type CareerCluster = {
  id: number;
  /** The name of the career cluster. */
  name: string;
  created_at: string;
  updated_at: string;
};

type CareerFair = {
  id: number;
  /** The name of the career fair. */
  name: string;
  start_date_time: string;
  end_date_time: string;
  location: string;
  address_line_one: string;
  address_line_two: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  state: string;
  zipcode: string;
  /** The type of location, e.g., "in-person" or "virtual". */
  location_type: string;
  /** The status of the career fair, e.g., "published" or "draft". */
  status: string;
  /** The type of host, e.g., "School" or "Employer". */
  host_type: string;
  /** The medium of the career fair, e.g., "virtual" or "in-person". */
  medium: string;
  /** Whether the career fair is public. */
  public: boolean;
  responsible_contact_first_name: string;
  responsible_contact_last_name: string;
  responsible_contact_email: string;
  career_center_id: number;
  career_center: string;
  student_registration_start_date_time: string;
  student_registration_end_date_time: string;
  employer_registration_start_date_time: string;
  employer_registration_end_date_time: string;
  survey_id: number;
  created_at: string;
  updated_at: string;
};

type CareerFairAttendance = {
  student_id: number;
  career_fair_session_id: number;
  /** Whether the student is registered for the career fair session. */
  is_registered: boolean;
  registered_at_date_time: string;
  /** Whether the student has checked in to the career fair session. */
  is_checked_in: boolean;
  checked_in_at_date_time: string;
  created_at: string;
  updated_at: string;
};

type CareerFairEmployerEngagement = {
  career_fair_id: number;
  employer_id: number;
  employer_division: string;
  responsible_contact_first_name: string;
  responsible_contact_last_name: string;
  responsible_contact_email: string;
  /** The registration status for the employer, e.g., "approved", "cancelled", "declined", or "pending". */
  registration_status: string;
  /** The payment status for the employer's registration, e.g., "unpaid", "paid", or "invoiced". */
  payment_status: string;
  created_at: string;
  updated_at: string;
};

type CareerFairSession = {
  id: number;
  /** The name of the career fair session. */
  name: string;
  /** A unique identifier for the career fair session. */
  identifier: string;
  start_date_time: string;
  end_date_time: string;
  career_fair_id: number;
  created_at: string;
  updated_at: string;
};

export {
    CareerCluster,
    CareerFair,
    CareerFairAttendance,
    CareerFairEmployerEngagement,
    CareerFairSession,
};
