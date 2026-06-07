export interface FacultySubject {
  subject: string;
  subcode: string;
  faculty: string;
}

export interface FeedbackQuestion {
  id: string;
  text: string;
}

export interface FeedbackRating {
  subcode: string;
  questionId: string;
  rating: number;
}

export interface FeedbackComment {
  subcode: string;
  comment: string;
}

export interface FeedbackData {
  ratings: FeedbackRating[];
  comments: FeedbackComment[];
}

export interface StudentInfo {
  pin: string;
  branch: string;
  semester: string;
  batch: string;
}

export const FEEDBACK_QUESTIONS: FeedbackQuestion[] = [
  { id: 'q1', text: 'How the Teacher covered entire Syllabus as prescribed by University/College/Board?' },
  { id: 'q2', text: 'How the Teacher covered relevant topics beyond syllabus?' },
  { id: 'q3', text: 'Effectiveness of Teacher in terms of Technical Content / Course Material' },
  { id: 'q4', text: 'Effectiveness of Teacher in terms of Communication and Presentation Skills' },
  { id: 'q5', text: 'Effectiveness of Teacher in terms of use of Technology' },
  { id: 'q6', text: 'Pace on which contents were covered' },
  { id: 'q7', text: 'Motivation and Inspiration for students to learn' },
  { id: 'q8', text: 'Support for the development of Students skill in terms of Practical Demonstration' },
  { id: 'q9', text: 'Support for the development of Students skill in terms of Hands on Training' },
  { id: 'q10', text: 'Clarity of expectations of students' },
  { id: 'q11', text: 'Willingness to offer help and advice to Students' },
];

export const BRANCHES = ['AI-C24', 'ECE-C24', 'AI-C21', 'ECE-C21'];
export const SEMESTERS = ['1', '2', '3', '4', '5'];
