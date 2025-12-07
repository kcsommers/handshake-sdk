type CareerCluster = {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
};

type CareerFair = {
  id: number;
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
  location_type: string;
  status: string;
  host_type: string;
  medium: string;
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
  is_registered: boolean;
  registered_at_date_time: string;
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
  registration_status: string;
  payment_status: string;
  created_at: string;
  updated_at: string;
};

type CareerFairSession = {
  id: number;
  name: string;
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
