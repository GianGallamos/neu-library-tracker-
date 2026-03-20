export type User = {
  id: string; // NEU ID
  name: string;
  email: string;
  college: string;
  isBlocked: boolean;
  avatarUrl: string;
  password?: string;
};

export const visitPurposes = ['Reading books', 'Research', 'Computer use', 'Assignments', 'Group study'] as const;
export type VisitPurpose = typeof visitPurposes[number];


export type VisitLog = {
  id: string;
  userId: string;
  userName: string;
  userCollege: string;
  timestamp: Date;
  purpose: VisitPurpose;
};
