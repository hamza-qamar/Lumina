export type Priority = "High" | "Medium" | "Low";
export type Status = "To Do" | "In Progress" | "Done";

export interface LinkedNote {
  id: string;
  title: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  dueDate: string; // YYYY-MM-DD
  dueTime: string; // HH:MM
  linkedNotes: LinkedNote[]; // Changed to Array
  createdAt: string;
}