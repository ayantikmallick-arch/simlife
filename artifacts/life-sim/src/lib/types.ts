export interface GameState {
  character: {
    name: string;
    age: number;
    gender: 'male' | 'female';
    gpa: number; // 0.0 - 4.0
    health: number; // 0-100
    happiness: number; // 0-100
    money: number;
    isAlive: boolean;
    causeOfDeath?: string;
  };
  education: {
    stage: 'none' | 'elementary' | 'middle' | 'high' | 'university' | 'graduated';
    subject?: string;
    yearsCompleted: number;
    loan?: { amount: number; interestRate: number; };
    gpaHistory: number[];
    studiedThisYear?: boolean;
    lastExamScore?: number; // 0-5 correct answers from last exam
    lastExamPassed?: boolean;
  };
  career: {
    currentJob?: Job;
    jobHistory: Job[];
    yearsAtJob: number;
  };
  relationships: {
    parents: FamilyMember[];
    siblings: FamilyMember[];
    partner?: RomanticPartner;
    children: Child[];
    pets: Pet[];
  };
  assets: Asset[];
  events: LifeEvent[];
  yearSummary: LifeEvent[]; // events that happened this year (for the modal)
  showYearSummary: boolean;
  mcqState?: {
    questions: MCQQuestion[];
    currentQuestionIndex: number;
    correctAnswers: number;
    isActive: boolean;
  };
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: 'father' | 'mother' | 'brother' | 'sister' | 'cousin';
  age: number;
  isAlive: boolean;
  causeOfDeath?: string;
  relationship: number;
  timeSpentThisYear: number;
}

export interface RomanticPartner {
  id: string;
  name: string;
  gender: 'male' | 'female';
  age: number;
  qualities: string[];
  relationship: number;
  status: 'dating' | 'engaged' | 'married';
  timeSpentThisYear: number;
  ringBought?: boolean;
  proposalAccepted?: boolean;
  honeymoonLocation?: string;
  marriageType?: string;
}

export interface Child {
  id: string;
  name: string;
  age: number;
  isAdopted: boolean;
  isAlive: boolean;
  relationship: number;
}

export interface Pet {
  id: string;
  name: string;
  species: string;
  age: number;
  isAlive: boolean;
}

export interface Job {
  id: string;
  title: string;
  salary: number;
  requiredEducation: string;
  yearsRequired?: number;
  icon: string;
}

export interface Asset {
  id: string;
  type: 'house' | 'car' | 'investment' | 'business';
  name: string;
  value: number;
  purchaseYear: number;
}

export interface LifeEvent {
  id: string;
  year: number;
  age: number;
  description: string;
  category: 'education' | 'career' | 'relationship' | 'health' | 'family' | 'finance' | 'life';
  icon: string;
}

export interface MCQQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}
