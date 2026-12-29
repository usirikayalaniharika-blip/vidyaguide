export const ACADEMIC_YEARS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  '5th Year',
  'Postgraduate',
  'Recent Graduate',
] as const;

export type AcademicYear = (typeof ACADEMIC_YEARS)[number];

export interface StudentProfile {
  id: string;
  full_name: string;
  email: string;
  college: string;
  branch: string;
  academic_year: AcademicYear;
  career_interest: string;
  created_at: string;
  updated_at: string;
}

export interface StudentProfileInput {
  full_name: string;
  college: string;
  branch: string;
  academic_year: AcademicYear;
  career_interest: string;
}

export interface PublicRuntimeConfig {
  supabaseConfigured: boolean;
  supabaseUrl: string | null;
  supabaseAnonKey: string | null;
  geminiConfigured: boolean;
  geminiModel: string;
  appUrl: string | null;
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, string>;
  };
}

export interface GeminiTestResult {
  ok: boolean;
  model: string;
  latencyMs: number;
  responseText: string;
  attempts: number;
  timestamp: string;
}

export interface HealthStatus {
  status: 'ok';
  timestamp: string;
  environment: string;
  services: {
    geminiApiKeyConfigured: boolean;
    geminiModel: string;
    supabaseUrlConfigured: boolean;
    supabaseAnonKeyConfigured: boolean;
    supabaseServiceRoleConfigured: boolean;
    appUrlConfigured: boolean;
  };
}

export const RESUME_MAX_FILE_BYTES = 10 * 1024 * 1024;
export const RESUME_ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
] as const;

export type ResumeMimeType = (typeof RESUME_ALLOWED_MIME_TYPES)[number];

export interface ResumeVersion {
  id: string;
  resume_id: string;
  version_number: number;
  original_filename: string;
  file_type: ResumeMimeType;
  file_size: number;
  file_hash: string;
  created_at: string;
}

export interface ResumeSummary {
  id: string;
  student_id: string;
  title: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  version_count: number;
  latest_version: ResumeVersion | null;
}

export interface ResumeDetail {
  id: string;
  student_id: string;
  title: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  versions: ResumeVersion[];
}

export interface DeleteResumeResult {
  deleted: true;
  id: string;
  deleted_files: number;
}

export type ResumeAnalysisStatus = 'pending' | 'processing' | 'completed' | 'failed';
export type EvidenceClassification = 'claimed' | 'demonstrated' | 'verified';

export interface SkillEvidenceItem {
  skill: string;
  classification: EvidenceClassification;
  evidence_snippet: string | null;
  note: string;
}

export interface ScoreCriterionItem {
  criterion: string;
  status: 'strong' | 'partial' | 'missing';
  explanation: string;
  evidence_snippet: string | null;
}

export interface ResumeScoreSummary {
  score: number;
  explanation: string;
  criteria: ScoreCriterionItem[];
}

export interface ResumeEducationItem {
  institution: string;
  degree: string;
  field_of_study: string | null;
  timeframe: string | null;
  details: string | null;
}

export interface ResumeProjectItem {
  title: string;
  description: string;
  technologies: string[];
  evidence_snippet: string | null;
}

export interface ResumeExperienceItem {
  role: string;
  organization: string;
  timeframe: string | null;
  highlights: string[];
  kind: 'experience' | 'internship';
}

export interface ResumeExtractedData {
  summary?: string;
  quality_assessment?: ResumeScoreSummary;
  alignment_assessment?: ResumeScoreSummary & {
    target_role: string;
    disclaimer: string;
  };
  education?: ResumeEducationItem[];
  technical_skills?: SkillEvidenceItem[];
  soft_skills?: SkillEvidenceItem[];
  projects?: ResumeProjectItem[];
  experience?: ResumeExperienceItem[];
  internships?: ResumeExperienceItem[];
  certifications?: string[];
  achievements?: string[];
  relevant_activities?: string[];
  strengths?: string[];
  missing_sections?: string[];
  missing_role_skills?: string[];
  evidence_policy_note?: string;
  prompt_injection_flagged?: boolean;
  extraction_meta?: {
    source_type: 'pdf' | 'docx';
    extracted_chars: number;
    truncated: boolean;
    page_count?: number;
  };
  model?: string;
}

export interface ResumeSuggestionItem {
  category: 'quality' | 'alignment' | 'skills' | 'projects' | 'experience' | 'formatting';
  priority: 'high' | 'medium' | 'low';
  title: string;
  action: string;
  evidence_gap: string | null;
}

export interface ResumeAnalysisRecord {
  id: string;
  resume_version_id: string;
  version_number: number | null;
  original_filename: string | null;
  analysis_number: number;
  career_role: string;
  status: ResumeAnalysisStatus;
  quality_score: number | null;
  alignment_score: number | null;
  extracted_data: ResumeExtractedData;
  suggestions: ResumeSuggestionItem[];
  error_code: string | null;
  created_at: string;
  completed_at: string | null;
}

export interface AnalyzeResumeRequest {
  career_role: string;
  version_id?: string;
}

export const ASSESSMENT_SKILL_IDS = [
  'sql-databases',
  'data-structures-algorithms',
  'rest-apis-backend',
  'javascript-typescript',
  'git-software-engineering',
] as const;

export type AssessmentSkillId = (typeof ASSESSMENT_SKILL_IDS)[number];
export type AssessmentDifficulty = 'easy' | 'medium' | 'hard' | 'advanced';
export type AssessmentQuestionType = 'mcq' | 'descriptive';
export type AssessmentStatus = 'in_progress' | 'evaluating' | 'completed' | 'failed';
export type ProficiencyBand = 'Beginner' | 'Developing' | 'Intermediate' | 'Strong';
export type AssessmentEvaluationSource = 'deterministic_mcq' | 'gemini_rubric';

export interface AssessmentSkillRecord {
  id: string;
  name: string;
  category: string;
  description: string;
  display_order: number;
  attempts_count: number;
  completed_count: number;
  best_score: number | null;
  latest_attempt_status: AssessmentStatus | null;
  latest_attempt_id: string | null;
}

export interface AssessmentMcqOption {
  id: string;
  text: string;
}

export interface AssessmentCriterionScore {
  criterion: string;
  max_points: number;
  points_awarded: number;
  rationale: string;
}

/**
 * Student-facing question snapshot. Intentionally omits correct_option_id,
 * rubric_criteria, and reference_answer.
 */
export interface AssessmentQuestionPublic {
  id: string;
  question_number: number;
  difficulty: AssessmentDifficulty;
  question_type: AssessmentQuestionType;
  prompt: string;
  options: AssessmentMcqOption[] | null;
  max_marks: number;
}

export interface AssessmentAnswerPublic {
  id: string;
  question_id: string;
  selected_option_id: string | null;
  response_text: string | null;
  marks_awarded: number | null;
  evaluation_source: AssessmentEvaluationSource | null;
  criterion_scores: AssessmentCriterionScore[];
  feedback: string | null;
  submitted_at: string;
  evaluated_at: string | null;
}

export interface AssessmentDifficultyBreakdown {
  difficulty: AssessmentDifficulty;
  questions: number;
  score: number;
  max_score: number;
}

export interface AssessmentResultSummary {
  assessment_type?: 'internal_diagnostic';
  disclaimer?: string;
  mcq_correct_count?: number;
  mcq_total_count?: number;
  descriptive_total_count?: number;
  difficulty_breakdown?: AssessmentDifficultyBreakdown[];
  strengths?: string[];
  areas_for_improvement?: string[];
  model?: string;
  prompt_injection_flagged?: boolean;
}

export interface SkillAssessmentSummary {
  id: string;
  student_id: string;
  skill_id: string;
  skill_name?: string;
  attempt_number: number;
  question_bank_version: string;
  assessment_type: 'internal_diagnostic';
  status: AssessmentStatus;
  total_questions: number;
  max_score: number;
  mcq_score: number | null;
  descriptive_score: number | null;
  total_score: number | null;
  proficiency_band: ProficiencyBand | null;
  result_summary: AssessmentResultSummary;
  error_code: string | null;
  retry_count: number;
  created_at: string;
  submitted_at: string | null;
  last_failed_at: string | null;
  completed_at: string | null;
}

export interface AssessmentCompletedReviewItem {
  question_id: string;
  correct_option_id: string | null;
  reference_answer: string | null;
}

export interface SkillAssessmentDetail extends SkillAssessmentSummary {
  questions: AssessmentQuestionPublic[];
  answers: AssessmentAnswerPublic[];
  review: AssessmentCompletedReviewItem[] | null;
}

export interface CreateAssessmentRequest {
  skill_id: AssessmentSkillId;
}

export interface SubmitAssessmentAnswerInput {
  question_id: string;
  selected_option_id?: string | null;
  response_text?: string | null;
}

export interface SubmitAssessmentRequest {
  answers: SubmitAssessmentAnswerInput[];
}

// =============================================================================
// Phase B Step 5: Career Recommendation Engine Types
// =============================================================================

export const CAREER_ROLE_IDS = [
  'ai-engineer',
  'machine-learning-engineer',
  'data-analyst',
  'data-scientist',
  'software-developer',
  'frontend-developer',
  'backend-developer',
  'full-stack-developer',
  'cloud-engineer',
  'cybersecurity-analyst',
] as const;

export type CareerRoleId = (typeof CAREER_ROLE_IDS)[number];

export const CAREER_DOMAINS = [
  'AI & Machine Learning',
  'Data & Analytics',
  'Software Engineering',
  'Cloud & Infrastructure',
  'Security',
] as const;

export type CareerDomain = (typeof CAREER_DOMAINS)[number];
export type CareerSkillImportance = 'core' | 'supporting';
export type CareerSkillEvidenceStatus = 'demonstrated' | 'claimed' | 'not_yet_assessed';
export type CareerConfidenceLevel = 'low' | 'medium' | 'high';
export type CareerRecommendationRunStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface CareerRoleRequiredSkill {
  name: string;
  category: string;
  importance: CareerSkillImportance;
  mapped_assessment_skill_id: string | null;
  aliases?: string[];
}

export interface CareerRoleRecord {
  id: string;
  title: string;
  domain: string;
  overview: string;
  required_skills: CareerRoleRequiredSkill[];
  typical_responsibilities: string[];
  related_assessment_skill_ids: string[];
  roadmap_slug: string;
  display_order: number;
}

export interface StudentCareerPreferences {
  student_id: string;
  career_interests: string[];
  preferred_domains: string[];
  target_role_ids: string[];
  updated_at: string | null;
}

export interface UpdateCareerPreferencesRequest {
  career_interests: string[];
  preferred_domains: string[];
  target_role_ids: string[];
}

export interface CareerResumeEvidenceSummary {
  analysis_id: string;
  resume_version_id: string;
  career_role: string;
  quality_score: number;
  alignment_score: number;
  completed_at: string;
  demonstrated_skills: string[];
  claimed_skills: string[];
  project_count: number;
  internship_count: number;
  experience_count: number;
  prompt_injection_flagged: boolean;
}

export interface CareerAssessmentEvidenceSummary {
  assessment_id: string;
  skill_id: string;
  skill_name: string;
  attempt_number: number;
  total_score: number;
  proficiency_band: ProficiencyBand;
  assessment_type: 'internal_diagnostic';
  completed_at: string;
  strengths: string[];
  areas_for_improvement: string[];
}

export interface CareerEvidenceSnapshot {
  profile_available: boolean;
  branch: string | null;
  academic_year: string | null;
  primary_career_interest: string | null;
  preferences: {
    career_interests: string[];
    preferred_domains: string[];
    target_role_ids: string[];
  };
  resume_analysis: CareerResumeEvidenceSummary | null;
  completed_assessments: CareerAssessmentEvidenceSummary[];
  missing_evidence: string[];
  generated_from_completed_only: true;
}

export interface CareerProfileResponse {
  profile: StudentProfile | null;
  preferences: StudentCareerPreferences;
  evidence: CareerEvidenceSnapshot;
  scoring_version: string;
  disclaimer: string;
}

export interface CareerMatchedSkillItem {
  skill: string;
  evidence_status: 'demonstrated' | 'claimed';
  source: 'skill_assessment' | 'resume_analysis' | 'resume_project';
  evidence_note: string;
}

export interface CareerMissingSkillItem {
  skill: string;
  importance: CareerSkillImportance;
  assessment_available: boolean;
  mapped_assessment_skill_id: string | null;
}

export interface CareerNotAssessedSkillItem {
  skill: string;
  reason: string;
  mapped_assessment_skill_id: string | null;
}

export interface CareerDevelopmentPriority {
  priority: 'high' | 'medium' | 'low';
  title: string;
  action: string;
  linked_skill_id: string | null;
}

export interface CareerRecommendationItem {
  id: string;
  run_id: string;
  role_id: string;
  role_title?: string;
  role_domain?: string;
  role_overview?: string;
  required_skills?: CareerRoleRequiredSkill[];
  rank_order: number;
  suitability_score: number;
  evidence_score: number;
  interest_alignment_score: number;
  confidence_level: CareerConfidenceLevel;
  rationale: string;
  matching_skills: CareerMatchedSkillItem[];
  missing_skills: CareerMissingSkillItem[];
  not_yet_assessed_skills: CareerNotAssessedSkillItem[];
  development_priorities: CareerDevelopmentPriority[];
  recommended_next_steps: string[];
  roadmap_entry_key: string;
  created_at: string;
}

export interface CareerRecommendationRunSummary {
  id: string;
  student_id: string;
  run_number: number;
  status: CareerRecommendationRunStatus;
  expected_recommendations_count: number | null;
  scoring_version: string;
  model_name: string | null;
  disclaimer: string;
  prompt_injection_flagged: boolean;
  error_code: string | null;
  created_at: string;
  completed_at: string | null;
}

export interface CareerRecommendationRunDetail extends CareerRecommendationRunSummary {
  evidence_snapshot: CareerEvidenceSnapshot;
  recommendations: CareerRecommendationItem[];
}

export interface GenerateCareerRecommendationsRequest {
  max_recommendations?: number;
}


export interface CareerModuleInfo {
  number: string;
  id: string;
  title: string;
  summary: string;
  deliverable: string;
  phase: string;
  evidenceCategory: string;
}

export const CAREER_MODULES: CareerModuleInfo[] = [
  {
    number: '01',
    id: 'resume-intelligence',
    title: 'Resume Intelligence Engine',
    summary:
      'Parses student resumes into structured sections, surfaces missing technical evidence, and flags unsupported claims before applications.',
    deliverable: 'Structured audit & revision checklist',
    phase: 'Phase 2 · Coming Soon',
    evidenceCategory: 'Document Quality',
  },
  {
    number: '02',
    id: 'skill-assessment',
    title: 'Skill Assessment Engine',
    summary:
      'Measures role-relevant fundamentals through grounded diagnostic exercises rather than self-reported skill sliders.',
    deliverable: 'Topic-level proficiency breakdown',
    phase: 'Phase 3 · Coming Soon',
    evidenceCategory: 'Verified Skills',
  },
  {
    number: '03',
    id: 'career-recommendation',
    title: 'Career Recommendation Engine',
    summary:
      'Matches academic foundation, interests, and verified evidence against realistic engineering and analytics career tracks.',
    deliverable: 'Evidence-linked role shortlist',
    phase: 'Phase 4 · Coming Soon',
    evidenceCategory: 'Role Alignment',
  },
  {
    number: '04',
    id: 'learning-roadmap',
    title: 'Learning Roadmap Generator',
    summary:
      'Translates observed skill gaps into sequenced weekly milestones with concrete artifacts to build and verify.',
    deliverable: 'Milestone-based study plan',
    phase: 'Phase 5 · Coming Soon',
    evidenceCategory: 'Execution Progress',
  },
  {
    number: '05',
    id: 'ai-mentor',
    title: 'Interactive AI Mentor',
    summary:
      'Provides context-aware interview preparation, portfolio critique, and study guidance grounded strictly in the student’s profile.',
    deliverable: 'Guided coaching sessions',
    phase: 'Phase 6 · Coming Soon',
    evidenceCategory: 'Mentor Feedback',
  },
  {
    number: '06',
    id: 'company-fit',
    title: 'Company Fit & Candidate Matching Engine',
    summary:
      'Compares verified student readiness against real role descriptions without fabricating employer recommendations or vacancies.',
    deliverable: 'Criteria-by-criteria gap matrix',
    phase: 'Phase 7 · Coming Soon',
    evidenceCategory: 'Market Fit',
  },
];
