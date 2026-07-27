export type AnalysisResult = {
  job_profile: { job_title: string; surface_requirements: string[]; real_goal: string; ideal_candidate: string[]; core_priorities: string[]; expected_results: string[] };
  hidden_requirements: { requirement: string; evidence: string; jd_quote: string; reason: string; confidence: number }[];
  hr_scan: { first_focus: string; visible_identity: string; strongest_signal: string; main_concern: string; matched_keywords: string[]; missing_keywords: string[]; evidence_found: string[]; evidence_missing: string[]; continue_reading: boolean; initial_decision: string; decision_reason: string; interview_trigger: string[]; rejection_risk: string[]; next_7_seconds_action: string };
  hr_evaluation: { overall_score: number; interview_probability: number; dimension_scores: Record<string, number>; strengths: string[]; deductions: string[]; risks: string[]; score_reason: string };
  resume_diagnosis: { id: string; section: string; original_text: string; current_problem: string[]; job_relationship: string; hr_focus: string[]; highlight_direction: string[]; suggested_additions: string[] }[];
  resume_rewrites: { id: string; section: string; original_text: string; optimized_text: string; rewrite_reason: string[]; related_jd_requirements: string[]; hr_value: string[]; data_placeholders: string[] }[];
  hr_mind_simulation: { top_attention: string[]; hidden_questions: string[]; positive_signals: string[]; concerns: string[]; decision_path: string[] };
  ai_match_score: { score: number; interview_probability: string; confidence: string; summary: string };
  hr_version_resume: { original: string; hr_version: string; rewrite_reason: string[]; missing_data: string[] }[];
  ats_keyword_booster: { matched_keywords: string[]; missing_keywords: string[]; recommended_keywords: string[]; where_to_add: string[] };
  hidden_job_analysis: { jd_title: string; real_position: string[]; real_goal: string; team_type: string; future_growth: string };
  full_resume_rewrite: { target_position: string; professional_summary: string; work_experience: Record<string, unknown>[]; project_experience: Record<string, unknown>[]; campus_experience: Record<string, unknown>[]; education: Record<string, unknown>[]; skills: string[]; additional_sections: Record<string, unknown>[]; complete_resume_text: string; missing_information: string[]; rewrite_notes: string[] };
};
export type ResumeParseResult = { text: string; file_type: string; unit_count: number; char_count: number };
export function validateFullResumeRewrite(result: AnalysisResult["full_resume_rewrite"]): void {
  const missing: string[] = [];
  if (!result || typeof result !== "object") missing.push("full_resume_rewrite");
  if (!result?.complete_resume_text?.trim()) missing.push("full_resume_rewrite.complete_resume_text");
  if (!result?.professional_summary?.trim()) missing.push("full_resume_rewrite.professional_summary");
  if (!result?.work_experience?.length && !result?.project_experience?.length && !result?.campus_experience?.length) missing.push("full_resume_rewrite.experience");
  if (missing.length) throw new Error(`完整简历重写未生成完整：缺少 ${missing.join("、")}`);
}
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8001";
async function fail(response: Response): Promise<never> { const body = await response.json().catch(() => null); throw new Error(body?.detail ?? `Request failed: ${response.status}`); }
export async function analyzeJD(jdText: string, resumeFile: File): Promise<AnalysisResult> { const form = new FormData(); form.append("jd_text", jdText); form.append("resume_pdf", resumeFile); const response = await fetch(`${API_BASE_URL}/api/analyze`, { method: "POST", body: form }); if (!response.ok) return fail(response); const result = await response.json() as AnalysisResult; validateFullResumeRewrite(result.full_resume_rewrite); return result; }
export async function parseResumeFile(resumeFile: File): Promise<ResumeParseResult> { const form = new FormData(); form.append("resume_pdf", resumeFile); const response = await fetch(`${API_BASE_URL}/api/parse-resume`, { method: "POST", body: form }); if (!response.ok) return fail(response); return response.json(); }
