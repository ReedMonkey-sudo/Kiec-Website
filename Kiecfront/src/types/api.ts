export type UserRole = 'ADMIN' | 'STAFF';

export interface User {
  id: number;
  email: string;
  role: UserRole;
  firstName?: string | null;
  lastName?: string | null;
  active?: boolean;
}

export interface AdminAccount {
  id: number;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminLoginResponse {
  token: string;
  user: AdminAccount;
}

export interface StaffAccount {
  id: number;
  staffCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  alternativePhone?: string | null;
  gender?: string | null;
  dateOfBirth?: string | null;
  address?: string | null;
  city?: string | null;
  country?: string | null;
  profilePhoto?: string | null;
  role?: string | null;
  accountStatus?: boolean;
  isEmailVerified?: boolean;
  designation?: string | null;
  department?: string | null;
  employmentStatus?: string | null;
  employmentType?: string | null;
  joiningDate?: string | null;
  leavingDate?: string | null;
  managerId?: number | null;
  specialization?: string | null;
  assignedCountries?: string | null;
  languages?: string | null;
  notes?: string | null;
  experienceYears?: number | null;
  emergencyContactName?: string | null;
  emergencyContactPhone?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface StaffLoginResponse {
  token: string;
  staff: StaffAccount;
}

export interface Student {
  id: number;
  username: string;
  email: string;
  phone: string;
  dateOfBirth?: string | null;
  gender?: string | null;
  nationality?: string | null;
  location?: string | null;
  country?: string | null;
  city?: string | null;
  address?: string | null;
  photo?: string | null;
  legalPhoto?: string | null;
  fatherName?: string | null;
  fatherOccupation?: string | null;
  fatherContact?: string | null;
  motherName?: string | null;
  motherOccupation?: string | null;
  motherContact?: string | null;
  guardianName?: string | null;
  guardianOccupation?: string | null;
  guardianContact?: string | null;
  maritalStatus?: string | null;
  annualFamilyIncome?: number | string | null;
  incomeCurrency?: string | null;
  sponsorName?: string | null;
  sponsorRelationship?: string | null;
  sponsorOccupation?: string | null;
  sponsorAnnualIncome?: number | string | null;
  estimatedBudget?: number | string | null;
  budgetCurrency?: string | null;
  highestEducation?: string | null;
  institutionName?: string | null;
  educationBoard?: string | null;
  graduationYear?: number | null;
  academicPercentage?: number | string | null;
  academicGpa?: number | string | null;
  firstChoiceCountry?: string | null;
  secondChoiceCountry?: string | null;
  thirdChoiceCountry?: string | null;
  preferredCourse?: string | null;
  secondPreferredCourse?: string | null;
  preferredStudyLevel?: string | null;
  preferredIntake?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export type StudentCreateInput = Pick<Student, 'username' | 'email' | 'phone'> &
  Partial<Omit<Student, 'id' | 'username' | 'email' | 'phone' | 'createdAt' | 'updatedAt'>>;

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  totalItems: number;
  totalPages: number;
}

export interface StudentDocument {
  id: number;
  studentId: number;
  title: string;
  description?: string | null;
  fileName: string;
  fileUrl: string;
  mimeType: string;
  fileSize: number;
  createdAt?: string;
  updatedAt?: string;
}

export type FieldType =
  | 'TEXT'
  | 'TEXTAREA'
  | 'NUMBER'
  | 'EMAIL'
  | 'PHONE'
  | 'DATE'
  | 'SELECT'
  | 'RADIO'
  | 'CHECKBOX'
  | 'BOOLEAN'
  | 'IMAGE'
  | 'FILE';

export interface DynamicField {
  id: string;
  name: string;
  key: string;
  type: FieldType;
  label?: string;
  required: boolean;
  active: boolean;
  studentEditable?: boolean;
  groupId?: string | null;
  displayOrder?: number;
  options?: Array<{ label: string; value: string } | string>;
  validation?: Record<string, unknown>;
  description?: string | null;
}

export interface FieldGroup {
  id: string;
  name: string;
  description?: string | null;
  displayOrder?: number;
}

export interface Application {
  id: string;
  studentId: string;
  country: string;
  university?: string | null;
  course?: string | null;
  intake?: string | null;
  status?: string;
  remarks?: string | null;
  assignedStaffId?: string | null;
}
