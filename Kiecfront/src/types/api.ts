export type UserRole = 'ADMIN' | 'STAFF' | 'STUDENT';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  firstName?: string | null;
  lastName?: string | null;
  active?: boolean;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface Student {
  id: string;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  email: string;
  phone?: string | null;
  course?: string | null;
  status?: string | null;
  assignedStaffId?: string | null;
  customValues?: Record<string, unknown>;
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
