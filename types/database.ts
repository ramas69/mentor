export type CompetencyLevel = 'RED' | 'YELLOW' | 'LIGHT_GREEN' | 'DARK_GREEN';
export type SessionStatus = 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';
export type UserRole = 'user' | 'assistant';

export interface Profile {
    id: string;
    full_name: string | null;
    total_autonomy_score: number;
    created_at: string;
}

export interface Subject {
    id: string;
    name: string;
    icon: string | null;
    created_at: string;
    competencies?: Competency[];
}

export interface Competency {
    id: string;
    subject_id: string;
    name: string;
    status: CompetencyLevel;
    updated_at: string;
}

export interface LearningSession {
    id: string;
    profile_id: string;
    competency_id: string;
    autonomy_score: number;
    status: SessionStatus;
    created_at: string;
    end_time: string | null;
}

export interface Message {
    id: string;
    session_id: string;
    role: UserRole;
    content: string;
    hints_used: number;
    logic_tags: string[];
    created_at: string;
}
