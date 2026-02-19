export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const STEP_LABELS = [
  'Student Info',
  'Transcript',
  'Courses',
  'Goals',
  'Review & AI',
];

export const ACCEPTED_FILE_TYPES = ['.pdf'];
export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export const YEAR_OPTIONS = ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Grad'];

export const ENDPOINTS = {
  uploadTranscript: '/api/upload-transcript',
  suggestCourses: '/api/suggest-courses',
  submit: '/api/submit',
  searchCourses: '/api/courses/search',
};
