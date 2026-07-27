"use client";

import { useState } from "react";
import type { AnalysisResult } from "../lib/api";

type Props = { data: AnalysisResult["full_resume_rewrite"] };
const Items = ({ values }: { values: string[] }) => values.length ? <ul>{values.map((v, i) => <li key={`${i}-${v}`}>{v}</li>)}</ul> : <p className="muted">暂无相关信息。</p>;

export default function FullResumeRewrite({ data }: Props) {
  const [tab, setTab] = useState("complete");
  const [copied, setCopied] = useState(false);
  async function copyResume() { await navigator.clipboard.writeText(data.complete_resume_text); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
  const tabs = [["complete", "完整版本"], ["summary", "个人简介"], ["work", "工作经历"], ["projects", "项目经历"], ["campus", "校园经历"], ["education", "教育经历"], ["skills", "技能"]];
  return <article className="analysis-card full-resume-rewrite" id="full-resume-rewrite"><div className="section-heading"><div><span className="eyebrow">FINAL RESUME OPTIMIZATION</span><h3>最终简历优化</h3></div><span className="status-badge">可直接复制</span></div><p className="muted">目标岗位：{data.target_position || "未明确"}</p><nav className="resume-tabs" aria-label="简历内容视图">{tabs.map(([key, label]) => <button key={key} type="button" className={tab === key ? "active" : ""} onClick={() => setTab(key)}>{label}</button>)}</nav>{tab === "complete" && <><textarea className="complete-resume-text" aria-label="完整重写简历" readOnly rows={24} value={data.complete_resume_text} /><button type="button" className="copy-resume-button" onClick={copyResume}>{copied ? "完整简历已复制" : "复制完整简历"}</button></>}{tab === "summary" && <div className="resume-section-preview">{data.professional_summary}</div>}{tab === "work" && <EntryList entries={data.work_experience} />}{tab === "projects" && <EntryList entries={data.project_experience} />}{tab === "campus" && <EntryList entries={data.campus_experience} />}{tab === "education" && <EntryList entries={data.education} />}{tab === "skills" && <Items values={data.skills} />}<details className="resume-details"><summary>待补充数据</summary><Items values={data.missing_information} /></details><details className="resume-details"><summary>重写说明</summary><Items values={data.rewrite_notes} /></details></article>;
}

function EntryList({ entries }: { entries: Record<string, unknown>[] }) { if (!entries.length) return <p className="muted">原简历未提供该模块。</p>; return <div className="resume-entry-list">{entries.map((entry, index) => <div key={index} className="resume-entry"><h4>{String(entry.company || entry.project_name || entry.organization || entry.school || entry.title || "经历")}</h4><p>{String(entry.position || entry.role || entry.major || "")}</p><Items values={Array.isArray(entry.bullets) ? entry.bullets.map(String) : Array.isArray(entry.details) ? entry.details.map(String) : Array.isArray(entry.items) ? entry.items.map(String) : []} /></div>)}</div>; }
