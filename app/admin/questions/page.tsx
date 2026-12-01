"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  X,
  Pencil,
  Trash2,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  ListChecks,
  Cpu,
  Briefcase,
  CheckSquare,
} from "lucide-react";
import { useBrand, tint, onColor } from "@/components/dashboard/brand";
import { Card, Button, Pill, Skeleton, EmptyState, StatCard } from "@/components/dashboard/ui";

type Option = {
  id?: string;
  option_text: string;
  option_value?: string;
  technical_score: number;
  non_technical_score: number;
};
type Question = {
  id: string;
  question_key: string;
  section_id: string;
  question_text: string;
  is_multi_select: boolean;
  is_active: boolean;
  order_index: number;
  options: Option[];
};
type Section = {
  id: string;
  key: string;
  title: string;
  description: string | null;
  questions: Question[];
};

type Draft = {
  id?: string;
  section_id: string;
  question_text: string;
  is_multi_select: boolean;
  is_active: boolean;
  options: Option[];
};

const blankOption = (): Option => ({ option_text: "", technical_score: 0, non_technical_score: 0 });

/** Most points one question can add to each track. */
function maxPoints(q: Question) {
  const pick = (k: "technical_score" | "non_technical_score") =>
    q.is_multi_select
      ? q.options.reduce((sum, o) => sum + (o[k] || 0), 0)
      : Math.max(0, ...q.options.map((o) => o[k] || 0));
  return { tech: pick("technical_score"), non: pick("non_technical_score") };
}

const inputCls =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4";

export default function QuestionBankPage() {
  const brand = useBrand();
  const ring = { ["--tw-ring-color" as any]: tint(brand.primary, 0.15) };

  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tab, setTab] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<Question | null>(null);
  const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(null);

  const flash = (text: string, error = false) => {
    setToast({ text, error });
    setTimeout(() => setToast(null), 3500);
  };

  const load = async () => {
    try {
      const res = await fetch("/api/admin/questions", { cache: "no-store" });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Couldn't load questions");
      setSections(j.sections || []);
      setLoadError(null);
    } catch (e: any) {
      setLoadError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Totals across visible (active) questions
  const totals = useMemo(() => {
    let active = 0;
    let hidden = 0;
    let tech = 0;
    let non = 0;
    for (const s of sections)
      for (const q of s.questions) {
        if (!q.is_active) {
          hidden++;
          continue;
        }
        active++;
        const m = maxPoints(q);
        tech += m.tech;
        non += m.non;
      }
    return { active, hidden, tech, non };
  }, [sections]);

  const visibleSections = useMemo(() => {
    const term = search.trim().toLowerCase();
    return sections
      .filter((s) => tab === "all" || s.id === tab)
      .map((s) => ({
        ...s,
        questions: term
          ? s.questions.filter(
              (q) =>
                q.question_text.toLowerCase().includes(term) ||
                q.options.some((o) => o.option_text.toLowerCase().includes(term))
            )
          : s.questions,
      }));
  }, [sections, tab, search]);

  const openNew = (sectionId?: string) =>
    setDraft({
      section_id: sectionId || (tab !== "all" ? tab : sections[0]?.id) || "",
      question_text: "",
      is_multi_select: false,
      is_active: true,
      options: [blankOption(), blankOption()],
    });

  const openEdit = (q: Question) =>
    setDraft({
      id: q.id,
      section_id: q.section_id,
      question_text: q.question_text,
      is_multi_select: q.is_multi_select,
      is_active: q.is_active,
      options: q.options.map((o) => ({ ...o })),
    });

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      const res = await fetch(draft.id ? `/api/admin/questions/${draft.id}` : "/api/admin/questions", {
        method: draft.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Save failed");
      setDraft(null);
      flash(draft.id ? "Question saved" : "Question added");
      await load();
    } catch (e: any) {
      flash(e.message, true);
    } finally {
      setSaving(false);
    }
  };

  const patch = async (q: Question, body: object, ok?: string) => {
    setBusyId(q.id);
    try {
      const res = await fetch(`/api/admin/questions/${q.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Update failed");
      await load();
      if (ok) flash(ok);
    } catch (e: any) {
      flash(e.message, true);
    } finally {
      setBusyId(null);
    }
  };

  const remove = async () => {
    if (!toDelete) return;
    setBusyId(toDelete.id);
    try {
      const res = await fetch(`/api/admin/questions/${toDelete.id}`, { method: "DELETE" });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Delete failed");
      setToDelete(null);
      flash("Question deleted");
      await load();
    } catch (e: any) {
      flash(e.message, true);
    } finally {
      setBusyId(null);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-36 rounded-3xl" />
          ))}
        </div>
        <Skeleton className="h-16 rounded-3xl" />
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-44 rounded-3xl" />
        ))}
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="max-w-5xl mx-auto">
        <Card className="p-6">
          <EmptyState
            emoji="🧩"
            title="Couldn't load the question bank"
            body={loadError}
            action={<Button onClick={() => { setLoading(true); load(); }}>Try again</Button>}
          />
        </Card>
      </div>
    );
  }

  let shownCount = 0;
  visibleSections.forEach((s) => (shownCount += s.questions.length));

  return (
    <div className="max-w-5xl mx-auto space-y-6 dash-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="dash-display text-3xl font-extrabold text-slate-900 tracking-tight">Question bank</h1>
          <p className="text-slate-500 mt-1">
            What students answer in the assessment. Changes go live straight away.
          </p>
        </div>
        <Button onClick={() => openNew()} disabled={!sections.length}>
          <Plus className="h-4 w-4" /> Add question
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Live questions" value={totals.active} icon={ListChecks} tone="mint" />
        <StatCard label="Hidden" value={totals.hidden} icon={EyeOff} tone="sun" muted={!totals.hidden} />
        <StatCard
          label="Max technical points"
          value={totals.tech}
          hint="SOC Analyst"
          icon={Cpu}
          tone="sky"
        />
        <StatCard
          label="Max non-technical points"
          value={totals.non}
          hint="GRC Specialist"
          icon={Briefcase}
          tone="peach"
        />
      </div>

      {/* Toolbar */}
      <Card className="p-3 sm:p-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
          <div className="flex gap-1 overflow-x-auto rounded-2xl bg-slate-100 p-1">
            {[{ id: "all", title: "All", count: sections.reduce((n, s) => n + s.questions.length, 0) }, ...sections.map((s) => ({ id: s.id, title: s.title.replace(/ Assessment$/, ""), count: s.questions.length }))].map(
              (t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-all ${
                      active ? "shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                    style={active ? { background: brand.primary, color: onColor(brand.primary) } : undefined}
                  >
                    {t.title}
                    <span className={`rounded-full px-1.5 text-[11px] ${active ? "bg-white/25" : "bg-white text-slate-500"}`}>
                      {t.count}
                    </span>
                  </button>
                );
              }
            )}
          </div>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions or answers…"
              className="h-11 w-full rounded-2xl bg-slate-50 border border-transparent pl-11 pr-10 text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-4 transition"
              style={ring}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </Card>

      {/* Sections */}
      {!sections.length ? (
        <Card className="p-6">
          <EmptyState emoji="🧩" title="No sections yet" body="Run the question bank migration to load the assessment questions." />
        </Card>
      ) : search && !shownCount ? (
        <Card className="p-6">
          <EmptyState emoji="🔍" title="No matches" body={`Nothing matches “${search}”.`} />
        </Card>
      ) : (
        visibleSections.map((s) =>
          search && !s.questions.length ? null : (
            <section key={s.id} className="space-y-3">
              <div className="flex items-end justify-between gap-3 px-1">
                <div className="min-w-0">
                  <h2 className="dash-display text-xl font-bold text-slate-900">{s.title}</h2>
                  {s.description && <p className="text-sm text-slate-500 truncate">{s.description}</p>}
                </div>
                <Button variant="soft" size="sm" onClick={() => openNew(s.id)}>
                  <Plus className="h-4 w-4" /> Add
                </Button>
              </div>

              {!s.questions.length ? (
                <Card className="p-6 text-center text-sm text-slate-500">No questions in this section yet.</Card>
              ) : (
                s.questions.map((q, i) => (
                  <QuestionCard
                    key={q.id}
                    q={q}
                    n={i + 1}
                    first={i === 0}
                    last={i === s.questions.length - 1}
                    canMove={!search}
                    busy={busyId === q.id}
                    onEdit={() => openEdit(q)}
                    onDelete={() => setToDelete(q)}
                    onMove={(dir) => patch(q, { move: dir })}
                    onToggle={() =>
                      patch(q, { is_active: !q.is_active }, q.is_active ? "Hidden from the assessment" : "Shown in the assessment")
                    }
                  />
                ))
              )}
            </section>
          )
        )
      )}

      {/* Editor */}
      {draft && (
        <Editor
          draft={draft}
          setDraft={setDraft}
          sections={sections}
          saving={saving}
          onSave={save}
          onClose={() => !saving && setDraft(null)}
          ring={ring}
        />
      )}

      {/* Delete confirm */}
      {toDelete && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => !busyId && setToDelete(null)} />
          <div className="relative w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl animate-[dash-pop_0.3s_ease-out]">
            <h3 className="dash-display text-xl font-bold text-slate-900">Delete this question?</h3>
            <p className="mt-2 text-sm text-slate-600">“{toDelete.question_text}”</p>
            <p className="mt-3 text-sm text-slate-500">
              Students won't see it any more. Results already saved aren't affected. If you might want it back, hide it
              instead.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <Button variant="ghost" onClick={() => setToDelete(null)} disabled={!!busyId}>
                Cancel
              </Button>
              {toDelete.is_active && (
                <Button
                  variant="soft"
                  disabled={!!busyId}
                  onClick={() => {
                    const q = toDelete;
                    setToDelete(null);
                    patch(q, { is_active: false }, "Hidden from the assessment");
                  }}
                >
                  <EyeOff className="h-4 w-4" /> Hide instead
                </Button>
              )}
              <button
                onClick={remove}
                disabled={!!busyId}
                className="inline-flex h-11 items-center gap-2 rounded-2xl bg-rose-600 px-5 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
              >
                {busyId ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed right-4 top-4 z-[60] animate-[dash-pop_0.3s_ease-out]">
          <div
            className={`rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${
              toast.error ? "bg-rose-600" : "bg-slate-900"
            }`}
          >
            {toast.text}
          </div>
        </div>
      )}
    </div>
  );
}

function PointChip({ value, kind }: { value: number; kind: "tech" | "non" }) {
  if (!value) return null;
  const tone = kind === "tech" ? { bg: "#E0F2FE", fg: "#0369A1" } : { bg: "#FFEDD5", fg: "#C2410C" };
  return (
    <span
      className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums whitespace-nowrap"
      style={{ background: tone.bg, color: tone.fg }}
      title={kind === "tech" ? "Technical points (SOC Analyst)" : "Non-technical points (GRC Specialist)"}
    >
      +{value} {kind === "tech" ? "Tech" : "Non-tech"}
    </span>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`grid h-9 w-9 place-items-center rounded-xl text-slate-500 transition disabled:opacity-30 disabled:pointer-events-none ${
        danger ? "hover:bg-rose-50 hover:text-rose-600" : "hover:bg-slate-100 hover:text-slate-900"
      }`}
    >
      {children}
    </button>
  );
}

function QuestionCard({
  q,
  n,
  first,
  last,
  canMove,
  busy,
  onEdit,
  onDelete,
  onMove,
  onToggle,
}: {
  q: Question;
  n: number;
  first: boolean;
  last: boolean;
  canMove: boolean;
  busy: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onMove: (dir: "up" | "down") => void;
  onToggle: () => void;
}) {
  const brand = useBrand();
  return (
    <Card className={`p-4 sm:p-5 transition-opacity ${q.is_active ? "" : "opacity-60"} ${busy ? "animate-pulse" : ""}`}>
      <div className="flex items-start gap-3 sm:gap-4">
        <span
          className="dash-display grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold"
          style={{ background: tint(brand.primary, 0.08), color: brand.primary }}
        >
          {n}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {q.is_multi_select && (
              <Pill tone="lilac">
                <CheckSquare className="h-3 w-3" /> Select all that apply
              </Pill>
            )}
            {!q.is_active && (
              <Pill tone="sun">
                <EyeOff className="h-3 w-3" /> Hidden
              </Pill>
            )}
          </div>
          <p className="mt-1 font-semibold text-slate-900 leading-snug">{q.question_text}</p>

          <ul className="mt-3 grid gap-1.5">
            {q.options.map((o, i) => (
              <li
                key={o.id ?? i}
                className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2 text-sm"
              >
                <span className="text-slate-700">{o.option_text}</span>
                <span className="flex shrink-0 flex-wrap justify-end gap-1">
                  <PointChip value={o.technical_score} kind="tech" />
                  <PointChip value={o.non_technical_score} kind="non" />
                  {!o.technical_score && !o.non_technical_score && (
                    <span className="text-[11px] font-semibold text-slate-400 py-0.5">0 pts</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex shrink-0 flex-col sm:flex-row items-center gap-0.5">
          {canMove && (
            <>
              <IconButton label="Move up" onClick={() => onMove("up")} disabled={first || busy}>
                <ChevronUp className="h-4 w-4" />
              </IconButton>
              <IconButton label="Move down" onClick={() => onMove("down")} disabled={last || busy}>
                <ChevronDown className="h-4 w-4" />
              </IconButton>
            </>
          )}
          <IconButton label={q.is_active ? "Hide from assessment" : "Show in assessment"} onClick={onToggle} disabled={busy}>
            {q.is_active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </IconButton>
          <IconButton label="Edit" onClick={onEdit} disabled={busy}>
            <Pencil className="h-4 w-4" />
          </IconButton>
          <IconButton label="Delete" onClick={onDelete} disabled={busy} danger>
            <Trash2 className="h-4 w-4" />
          </IconButton>
        </div>
      </div>
    </Card>
  );
}

function Stepper({
  value,
  onChange,
  label,
  tone,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  tone: { bg: string; fg: string };
}) {
  const clamp = (n: number) => Math.max(0, Math.min(10, Math.round(n) || 0));
  return (
    <div className="flex items-center rounded-xl ring-1 ring-slate-200 bg-white overflow-hidden" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(clamp(value - 1))}
        className="h-9 w-8 text-slate-500 hover:bg-slate-50"
        aria-label={`Fewer ${label}`}
      >
        −
      </button>
      <input
        type="number"
        min={0}
        max={10}
        value={value}
        onChange={(e) => onChange(clamp(Number(e.target.value)))}
        className="h-9 w-10 text-center text-sm font-bold tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        style={value ? { background: tone.bg, color: tone.fg } : undefined}
        aria-label={label}
      />
      <button
        type="button"
        onClick={() => onChange(clamp(value + 1))}
        className="h-9 w-8 text-slate-500 hover:bg-slate-50"
        aria-label={`More ${label}`}
      >
        +
      </button>
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  title,
  body,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  title: string;
  body: string;
}) {
  const brand = useBrand();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-start gap-3 rounded-2xl bg-slate-50 p-3 text-left hover:bg-slate-100 transition"
    >
      <span
        className="relative mt-0.5 h-6 w-10 shrink-0 rounded-full transition-colors"
        style={{ background: checked ? brand.primary : "#CBD5E1" }}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-[18px]" : "left-0.5"}`}
        />
      </span>
      <span>
        <span className="block text-sm font-semibold text-slate-900">{title}</span>
        <span className="block text-xs text-slate-500">{body}</span>
      </span>
    </button>
  );
}

const TECH_TONE = { bg: "#E0F2FE", fg: "#0369A1" };
const NON_TONE = { bg: "#FFEDD5", fg: "#C2410C" };

function Editor({
  draft,
  setDraft,
  sections,
  saving,
  onSave,
  onClose,
  ring,
}: {
  draft: Draft;
  setDraft: (d: Draft) => void;
  sections: Section[];
  saving: boolean;
  onSave: () => void;
  onClose: () => void;
  ring: React.CSSProperties;
}) {
  const set = (patch: Partial<Draft>) => setDraft({ ...draft, ...patch });
  const setOpt = (i: number, patch: Partial<Option>) =>
    set({ options: draft.options.map((o, j) => (j === i ? { ...o, ...patch } : o)) });
  const moveOpt = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= draft.options.length) return;
    const next = [...draft.options];
    [next[i], next[j]] = [next[j], next[i]];
    set({ options: next });
  };

  const filled = draft.options.filter((o) => o.option_text.trim()).length;
  const canSave = !!draft.question_text.trim() && filled >= 2 && !!draft.section_id && !saving;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col rounded-t-[2rem] sm:rounded-[2rem] bg-white shadow-2xl animate-[dash-pop_0.3s_ease-out]">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
          <h3 className="dash-display text-xl font-bold text-slate-900">{draft.id ? "Edit question" : "New question"}</h3>
          <button onClick={onClose} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-700">Section</span>
            <select
              value={draft.section_id}
              onChange={(e) => set({ section_id: e.target.value })}
              disabled={!!draft.id}
              className={inputCls + " h-11 disabled:bg-slate-50 disabled:text-slate-500"}
              style={ring}
            >
              {sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
            {draft.id && (
              <span className="mt-1.5 block text-xs text-slate-500">
                Saved results are grouped by section, so a question can't move to another one.
              </span>
            )}
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-700">Question</span>
            <textarea
              value={draft.question_text}
              onChange={(e) => set({ question_text: e.target.value })}
              rows={2}
              placeholder="e.g. When solving problems, I prefer to:"
              className={inputCls + " py-3 resize-none"}
              style={ring}
              autoFocus={!draft.id}
            />
          </label>

          <div className="grid sm:grid-cols-2 gap-2">
            <Toggle
              checked={draft.is_multi_select}
              onChange={(v) => set({ is_multi_select: v })}
              title="Select all that apply"
              body="Students can pick more than one answer"
            />
            <Toggle
              checked={draft.is_active}
              onChange={(v) => set({ is_active: v })}
              title="Show in assessment"
              body="Turn off to hide without deleting"
            />
          </div>

          <div>
            <div className="mb-2 flex items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-700">Answers</p>
                <p className="text-xs text-slate-500">
                  Points add up per track. The higher total picks the role: technical → SOC Analyst, non-technical → GRC
                  Specialist.
                </p>
              </div>
            </div>

            <div className="hidden sm:grid grid-cols-[1fr_7rem_7rem_4.5rem] gap-2 px-1 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <span>Answer</span>
              <span className="text-center">Technical</span>
              <span className="text-center">Non-technical</span>
              <span />
            </div>

            <ul className="space-y-2">
              {draft.options.map((o, i) => (
                <li
                  key={i}
                  className="grid grid-cols-2 sm:grid-cols-[1fr_7rem_7rem_4.5rem] items-center gap-2 rounded-2xl bg-slate-50 p-2"
                >
                  <input
                    value={o.option_text}
                    onChange={(e) => setOpt(i, { option_text: e.target.value })}
                    placeholder={`Answer ${i + 1}`}
                    className={inputCls + " h-9 col-span-2 sm:col-span-1 rounded-xl"}
                    style={ring}
                  />
                  <div className="flex items-center gap-2 sm:justify-center">
                    <span className="sm:hidden text-xs font-semibold text-slate-500 w-10">Tech</span>
                    <Stepper
                      value={o.technical_score}
                      onChange={(n) => setOpt(i, { technical_score: n })}
                      label="technical points"
                      tone={TECH_TONE}
                    />
                  </div>
                  <div className="flex items-center gap-2 sm:justify-center">
                    <span className="sm:hidden text-xs font-semibold text-slate-500 w-10">Non</span>
                    <Stepper
                      value={o.non_technical_score}
                      onChange={(n) => setOpt(i, { non_technical_score: n })}
                      label="non-technical points"
                      tone={NON_TONE}
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1 flex justify-end gap-0.5">
                    <IconButton label="Move answer up" onClick={() => moveOpt(i, -1)} disabled={i === 0}>
                      <ChevronUp className="h-4 w-4" />
                    </IconButton>
                    <IconButton
                      label="Remove answer"
                      onClick={() => set({ options: draft.options.filter((_, j) => j !== i) })}
                      disabled={draft.options.length <= 2}
                      danger
                    >
                      <X className="h-4 w-4" />
                    </IconButton>
                  </div>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => set({ options: [...draft.options, blankOption()] })}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-slate-200 py-2.5 text-sm font-semibold text-slate-500 hover:border-slate-300 hover:text-slate-800 transition"
            >
              <Plus className="h-4 w-4" /> Add answer
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-6 py-4">
          <p className="text-xs text-slate-500">{filled < 2 ? "Needs at least two answers" : "Changes go live on save"}</p>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button onClick={onSave} disabled={!canSave}>
              {saving && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
              {saving ? "Saving…" : draft.id ? "Save changes" : "Add question"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
