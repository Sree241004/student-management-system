export interface Student {
  id: number;
  fullName: string;
  email: string;
  course: string;
  age: number;
}

export interface StudentRequest {
  fullName: string;
  email: string;
  course: string;
  age: number;
}

export interface DashboardResponse {
  totalStudents: number;
  totalCourses: number;
  averageAge: number;
  courseDistribution: Record<string, number>;
  ageDistribution: Record<string, number>;
}

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  fieldErrors?: Record<string, string>;
}

export const COURSES = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering'
];
