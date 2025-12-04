export type QuestionType = "short" | "paragraph" | "multiple_choice" | "checkbox" | "dropdown" | "linear_scale" | "date" | "time";

export interface Question {
  id: string;
  type: QuestionType;
  label: string;
  required: boolean;
  options?: string[];
  scale?: { min: number; max: number; minLabel: string; maxLabel: string };
}

export interface Section {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface Form {
  id: string;
  title: string;
  description: string;
  sections: Section[];
}

export interface Response {
  formId: string;
  answers: { [questionId: string]: string | string[] | number | Date };
}