export type UserRole = 'admin' | 'student' | 'trainer';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  whatsapp?: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  duration: string;
  description: string;
  features: string[];
  fee: number;
  fee_display: string;
  image_url: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  trainer_id?: string;
  batch_timings?: string[];
  is_active: boolean;
  created_at: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  status: 'pending' | 'approved' | 'rejected';
  college_name?: string;
  degree?: string;
  passing_year?: string;
  preferred_batch?: string;
  skill_level?: string;
  created_at: string;
  course?: Course;
}

export interface ContactLead {
  id: string;
  full_name: string;
  email: string;
  mobile: string;
  whatsapp?: string;
  course_interested?: string;
  message: string;
  status: 'new' | 'contacted' | 'converted';
  created_at: string;
}

export type EnquiryStatus = 'new' | 'contacted' | 'interested' | 'joined' | 'not_interested' | 'closed';

export interface EnquiryNote {
  id: string;
  text: string;
  author: string;
  created_at: string;
}

export interface EnquiryTimelineEvent {
  id: string;
  action: string;
  description: string;
  timestamp: string;
}

export interface Enquiry {
  id: string;
  full_name: string;
  mobile: string;
  whatsapp?: string;
  email: string;
  college?: string;
  qualification?: string;
  current_year?: string;
  course_interested?: string;
  preferred_mode?: 'online' | 'offline';
  preferred_batch_timing?: string;
  city?: string;
  state?: string;
  message?: string;
  status: EnquiryStatus;
  notes: EnquiryNote[];
  timeline: EnquiryTimelineEvent[];
  ip_address?: string;
  source?: string;
  created_at: string;
  updated_at: string;
}

export type StudentStatus = 'active' | 'completed' | 'dropped' | 'paused';

export interface Student {
  id: string;
  student_id: string;
  profile_id?: string;
  full_name: string;
  photo_url?: string;
  phone: string;
  email: string;
  address?: string;
  college?: string;
  qualification?: string;
  course_id?: string;
  course_name?: string;
  batch_id?: string;
  trainer_name?: string;
  joining_date?: string;
  fee: number;
  fee_paid: number;
  balance: number;
  attendance_percentage: number;
  status: StudentStatus;
  certificates: Record<string, unknown>[];
  documents: Record<string, unknown>[];
  created_at: string;
  updated_at: string;
}

export type BatchStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

export interface Batch {
  id: string;
  batch_name: string;
  course_name: string;
  trainer_name?: string;
  start_date?: string;
  end_date?: string;
  timing?: string;
  mode: 'online' | 'offline';
  max_capacity: number;
  current_count: number;
  status: BatchStatus;
  created_at: string;
}

export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded';
export type PaymentMode = 'cash' | 'upi' | 'card' | 'netbanking' | 'cheque';

export interface Payment {
  id: string;
  student_id?: string;
  student_name?: string;
  course_name?: string;
  amount: number;
  payment_mode?: PaymentMode;
  transaction_id?: string;
  status: PaymentStatus;
  payment_date: string;
  created_at: string;
}

export interface AttendanceRecord {
  id: string;
  student_id?: string;
  batch_id?: string;
  attendance_date: string;
  status: 'present' | 'absent' | 'late';
  remarks?: string;
  created_at: string;
}

export interface Certificate {
  id: string;
  student_id?: string;
  student_name?: string;
  course_name?: string;
  certificate_number: string;
  issue_date: string;
  status: 'issued' | 'revoked' | 'pending';
  created_at: string;
}

export interface ActivityLog {
  id: string;
  admin_id?: string;
  action: string;
  entity_type?: string;
  entity_id?: string;
  details?: Record<string, unknown>;
  created_at: string;
}

export interface Trainer {
  id: string;
  name: string;
  designation: string;
  experience: string;
  bio: string;
  photo_url?: string;
  skills: string[];
  certifications: string[];
  linkedin_url?: string;
  courses: string[];
}

export interface Testimonial {
  id: string;
  student_name: string;
  student_photo?: string;
  course_name: string;
  review: string;
  rating: number;
  company_placed?: string;
  is_active: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author_id: string;
  image_url?: string;
  tags: string[];
  is_published: boolean;
  created_at: string;
  author?: Profile;
}

export interface PlacedStudent {
  id: string;
  name: string;
  photo_url?: string;
  company: string;
  package: string;
  course: string;
  year: number;
}