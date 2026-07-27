"use client";
import { useState } from "react";
import type { FormEvent } from "react";
import { analyzeJD, parseResumeFile, type AnalysisResult } from "../lib/api";
import FullResumeRewrite from "./FullResumeRewrite";

const Items = ({ values }: { values: string[] }) => values.length ? <ul>{values.map((v, i) => <li key={i}>{v}</li>)}</ul> : <p className="muted">暂无相关信息。</p>;

export default function Home() {
  const [jd, setJd] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    if (!jd.trim() || !file) { setError("请输入岗位 JD，并上传简历文件。"); return; }
    setLoading(true); setResult(null);
    try { setResult(await analyzeJD(jd, file)); } catch (err) { setError(err instanceof Error ? err.message : "分析失败，请稍后重试。"); } finally { setLoading(false); }
  }
  async function onFile(next: File | null) { setFile(next); if (next) { try { await parseResumeFile(next); } catch (err) { setError(err instanceof Error ? err.message : "简历解析失败，请检查文件格式。"); } } }
  return <main className="page"><section className="hero"><div className="pill">AI 模拟 HR 招聘筛选系统</div><h1>JD Recruitment Analysis</h1><p className="subtitle">上传岗位 JD 和简历，生成结构化招聘分析报告。</p></section><section className="app-shell"><form className="input-panel" onSubmit={submit}><label className="field"><span className="field-title">岗位 JD</span><textarea value={jd} onChange={e => setJd(e.target.value)} rows={10} placeholder="粘贴岗位职责、任职要求等内容" /></label><label className="upload-button">上传 PDF / Word 简历<input className="sr-only" type="file" accept=".pdf,.docx" onChange={e => onFile(e.target.files?.[0] ?? null)} /></label>{file && <p className="file-name">已选择：{file.name}</p>}{error && <p className="error">{error}</p>}<button className="analyze-button" disabled={loading}>{loading ? "分析中…" : "开始分析"}</button></form><section className="preview-panel">{result ? <Report result={result} /> : <p>分析报告将在这里显示。</p>}</section></section></main>;
}

function Report({ result }: { result: AnalysisResult }) { const p = result.job_profile; const s = result.hr_scan; const e = result.hr_evaluation; return <div className="result-dashboard"><AdvancedModules result={result} /><FullResumeRewrite data={result.full_resume_rewrite} /><header className="score-hero"><h2>{p.job_title}</h2><div className="score-meter"><span>{e.overall_score}</span></div></header><article className="analysis-card"><h3>01 岗位真实画像</h3><p>{p.real_goal}</p><Items values={p.ideal_candidate} /><Items values={p.core_priorities} /></article><article className="analysis-card"><h3>02 隐藏入职门槛</h3>{result.hidden_requirements.map((x, i) => <div key={i}><h4>{x.requirement}（可信度 {x.confidence}%）</h4><p>{x.reason}</p><p>JD 依据：{x.jd_quote || x.evidence}</p></div>)}</article><article className="analysis-card"><h3>03 HR 7 秒扫描报告</h3><p>第一关注：{s.first_focus}</p><p>简历印象：{s.visible_identity}</p><p>最强信号：{s.strongest_signal}</p><p>筛选判断：{s.initial_decision}</p><Items values={s.matched_keywords} /><Items values={s.rejection_risk} /></article><article className="analysis-card"><h3>04 HR 模拟评分</h3><h2>{e.overall_score} 分</h2><p>{e.score_reason}</p><p>进入面试概率：{e.interview_probability}%</p><Items values={e.strengths} /><Items values={e.deductions} /><Items values={e.risks} /></article><article className="analysis-card"><h3>05 分段简历诊断</h3>{result.resume_diagnosis.map(d => { const r = result.resume_rewrites.find(x => x.id === d.id); return <div className="rewrite-meta-card" key={d.id}><h4>{d.section}</h4><p><b>原始内容</b></p><p>{d.original_text}</p><p><b>当前问题</b></p><Items values={d.current_problem} />{r ? <><p><b>AI 重写内容</b></p><p>{r.optimized_text}</p><p><b>修改原因</b></p><Items values={r.rewrite_reason} /><p><b>建议补充数据</b></p><Items values={r.data_placeholders} /></> : <p>该段暂未生成重写内容。</p>}</div>; })}</article></div>; }

function AdvancedModules({ result }: { result: AnalysisResult }) {
  const m = result.hr_mind_simulation;
  const a = result.ai_match_score;
  const h = result.hidden_job_analysis;
  const k = result.ats_keyword_booster;
  return <>
    <article className="analysis-card"><h3>高级分析 · 隐藏岗位分析</h3><p>JD 标题：{h.jd_title}</p><p>真实岗位方向：{h.real_position.join(" / ")}</p><p>真实目标：{h.real_goal}</p><p>团队类型：{h.team_type}</p><p>发展方向：{h.future_growth}</p></article>
    <article className="analysis-card"><h3>高级分析 · HR 心理预测</h3><p>HR 第一关注</p><Items values={m.top_attention} /><p>HR 内心问题</p><Items values={m.hidden_questions} /><p>加分信号</p><Items values={m.positive_signals} /><p>顾虑点</p><Items values={m.concerns} /><p>判断路径</p><Items values={m.decision_path} /></article>
    <article className="analysis-card"><h3>高级分析 · AI Match Score</h3><h2>{a.score} 分</h2><p>{a.interview_probability} · AI 预测，仅供参考</p><p>{a.confidence}</p><p>{a.summary}</p></article>
    <article className="analysis-card"><h3>高级分析 · ATS 关键词增强</h3><p>已匹配关键词</p><Items values={k.matched_keywords} /><p>缺失关键词</p><Items values={k.missing_keywords} /><p>建议关键词（仅限真实经历）</p><Items values={k.recommended_keywords} /><p>建议添加位置</p><Items values={k.where_to_add} /></article>
  </>;
}

