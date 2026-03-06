import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { toast } from 'sonner';
import { Sparkles, AlertTriangle, CheckCircle, Coffee, BookOpen, GraduationCap, XCircle, Loader2, Send } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

// ─── Raw API shape (from Python backend) ─────────────────────────────────────
interface RawDayPlanEntry {
    time_slot: string;
    activity_name: string;
    activity_type: string;          // e.g. 'College Lecture', 'Self-Learning', 'Break'
    is_lecture_skipped: boolean;
    reasoning_for_slot?: string | null;
}

// ─── Internal display shape (after normalisation) ─────────────────────────────
interface DayPlanEntry {
    time_slot: string;
    activity: string;
    type: 'college_lecture' | 'self_learning' | 'break' | 'skip';
    skipped: boolean;
    reason?: string | null;
}

// attendance_warnings arrives as a plain string array from the API
type AttendanceWarning = string;

// Raw response shape from POST /timetable
interface TimetableResponse {
    agent_response: string;
    unified_day_plan: RawDayPlanEntry[];
    attendance_warnings: string[];
}

// Processed, display-ready timetable stored in final_timetable
interface FormattedTimetable {
    agentExplanation: string;           // human-readable summary from agent
    dayPlan: DayPlanEntry[];            // ordered list of normalised time-slot entries
    warnings: string[];                 // plain warning strings from the API
    stats: {
        totalLectures: number;
        totalSelfLearning: number;
        totalBreaks: number;
        totalSkipped: number;
        warningCount: number;
    };
    generatedAt: string;                // ISO timestamp of generation
}



// ─── Style helpers ────────────────────────────────────────────────────────────

const typeConfig = {
    college_lecture: {
        label: 'College Lecture',
        bg: 'rgba(74, 155, 127, 0.12)',
        border: '#4A9B7F',
        color: '#4A9B7F',
        icon: GraduationCap,
        emoji: '🎓',
    },
    self_learning: {
        label: 'Self Learning',
        bg: 'rgba(212, 168, 67, 0.12)',
        border: '#D4A843',
        color: '#D4A843',
        icon: BookOpen,
        emoji: '📖',
    },
    break: {
        label: 'Break',
        bg: 'rgba(139, 186, 179, 0.18)',
        border: '#8BBAB3',
        color: '#8BBAB3',
        icon: Coffee,
        emoji: '☕',
    },
    skip: {
        label: 'Skipped',
        bg: 'rgba(212, 90, 69, 0.1)',
        border: '#D45A45',
        color: '#D45A45',
        icon: XCircle,
        emoji: '⏭️',
    },
};

// ─── Mock response (hardcoded — no backend required) ─────────────────────────
const MOCK_RESPONSE: TimetableResponse = {
    agent_response:
        "I have created a timetable that prioritizes attending all critical classes while allocating self-study time for Web Development (priority 1) to resolve learning debt. Software Engineering attendance is dangerously close to the 75% threshold, so I've mandated attendance to avoid warnings. Since Web Development is incomplete, DSA practice is deferred until Web Development is fully caught up.",
    unified_day_plan: [
        { time_slot: '08:30 - 09:30', activity_name: 'Mathematics IV', activity_type: 'College Lecture', is_lecture_skipped: false, reasoning_for_slot: 'Attendance is 76.5% which is above 75.5% but no learning debt detected' },
        { time_slot: '09:30 - 10:30', activity_name: 'Operating Systems', activity_type: 'College Lecture', is_lecture_skipped: false, reasoning_for_slot: '82% attendance with no learning debt' },
        { time_slot: '10:30 - 11:30', activity_name: 'Theory of Computation', activity_type: 'College Lecture', is_lecture_skipped: false, reasoning_for_slot: '89% attendance with no learning debt detected' },
        { time_slot: '11:30 - 12:30', activity_name: 'Software Engineering', activity_type: 'College Lecture', is_lecture_skipped: false, reasoning_for_slot: '74.5% attendance is below 75.5% threshold' },
        { time_slot: '12:30 - 13:30', activity_name: 'LUNCH BREAK', activity_type: 'Break', is_lecture_skipped: false, reasoning_for_slot: 'Scheduled break period' },
        { time_slot: '13:30 - 14:30', activity_name: 'Computer Networks', activity_type: 'College Lecture', is_lecture_skipped: false, reasoning_for_slot: '80.5% attendance with no learning debt' },
        { time_slot: '14:30 - 15:30', activity_name: 'Professional Ethics', activity_type: 'College Lecture', is_lecture_skipped: false, reasoning_for_slot: '95% attendance with no issues' },
        { time_slot: '15:30 - 17:00', activity_name: 'Web Development', activity_type: 'Self-Learning', is_lecture_skipped: false, reasoning_for_slot: 'Priority 1 task to resolve learning debt before starting DSA' },
    ],
    attendance_warnings: [
        'Software Engineering (74.5%) is below the 75% safety threshold. Regular attendance is required.',
    ],
};


// ─── Component ────────────────────────────────────────────────────────────────

// ─── Helper: build FormattedTimetable from raw API response ──────────────────
// Map activity_type string → internal typeConfig key
function mapActivityType(raw: string): 'college_lecture' | 'self_learning' | 'break' | 'skip' {
    const t = raw.toLowerCase().replace(/[^a-z]/g, '');
    if (t.includes('selfl') || t.includes('selflearn') || t === 'selflearning') return 'self_learning';
    if (t.includes('break') || t.includes('lunch')) return 'break';
    if (t.includes('skip')) return 'skip';
    return 'college_lecture'; // default
}

function buildFinalTimetable(agent_result: TimetableResponse): FormattedTimetable {
    // Normalise raw API entries → internal DayPlanEntry shape
    const dayPlan: DayPlanEntry[] = agent_result.unified_day_plan.map((raw) => ({
        time_slot: raw.time_slot,
        activity: raw.activity_name,
        type: mapActivityType(raw.activity_type),
        skipped: raw.is_lecture_skipped,
        reason: raw.reasoning_for_slot ?? null,
    }));

    const warnings = agent_result.attendance_warnings;

    const final_timetable: FormattedTimetable = {
        agentExplanation: agent_result.agent_response,
        dayPlan,
        warnings,
        stats: {
            totalLectures: dayPlan.filter((e) => e.type === 'college_lecture').length,
            totalSelfLearning: dayPlan.filter((e) => e.type === 'self_learning').length,
            totalBreaks: dayPlan.filter((e) => e.type === 'break').length,
            totalSkipped: dayPlan.filter((e) => e.skipped).length,
            warningCount: warnings.length,
        },
        generatedAt: new Date().toISOString(),
    };

    return final_timetable;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function AITimetablePage() {
    const [, setLocation] = useLocation();
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);

    // timetable_result → raw response (mock or future API)
    const [timetable_result, setTimetableResult] = useState<TimetableResponse | null>(null);
    // final_timetable  → processed, display-ready version built from timetable_result
    const [final_timetable, setFinalTimetable] = useState<FormattedTimetable | null>(null);

    // Auth guard
    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (!userData) setLocation('/');
    }, [setLocation]);

    // Auto-load the mock timetable on mount so it's visible immediately
    useEffect(() => {
        const built = buildFinalTimetable(MOCK_RESPONSE);
        setTimetableResult(MOCK_RESPONSE);
        setFinalTimetable(built);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setLocation('/');
    };

    // Generate — loads the mock response (simulates an AI call)
    const handleGenerate = () => {
        if (!query.trim()) {
            toast.error('Please enter your timetable preferences first');
            return;
        }

        setLoading(true);
        setTimetableResult(null);
        setFinalTimetable(null);

        // Simulate a brief "thinking" delay for UX realism
        setTimeout(() => {
            // ── Step 1: Use the hardcoded mock response as timetable_result ──
            const timetable_result: TimetableResponse = MOCK_RESPONSE;
            setTimetableResult(timetable_result);

            // ── Step 2: Build final_timetable from timetable_result ───────────
            const final_timetable: FormattedTimetable = buildFinalTimetable(timetable_result);
            setFinalTimetable(final_timetable);

            toast.success(
                `Timetable ready! ${final_timetable.stats.totalLectures} lectures · ` +
                `${final_timetable.stats.totalSelfLearning} study blocks · ` +
                `${final_timetable.stats.warningCount} warning(s) 🎉`
            );
            setLoading(false);
        }, 1200);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleGenerate();
        }
    };

    // ── Render ──────────────────────────────────────────────────────────────────
    return (
        <DashboardLayout currentPage="ai-timetable" onLogout={handleLogout}>
            {/* Page Header */}
            <div className="mb-8 animate-slideUp">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <div
                        className="w-12 h-12 flex items-center justify-center rounded-2xl text-2xl"
                        style={{ background: 'linear-gradient(135deg, #C17B5A 0%, #D4A843 100%)', border: '2px solid var(--foreground)', boxShadow: '3px 3px 0px var(--foreground)' }}
                    >
                        ✨
                    </div>
                    <div>
                        <h1
                            style={{
                                fontFamily: 'Nunito, sans-serif',
                                fontWeight: 900,
                                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                                textTransform: 'uppercase',
                                color: 'var(--foreground)',
                                lineHeight: 1,
                            }}
                        >
                            AI Timetable Planner
                        </h1>
                        <p style={{ color: 'var(--primary)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '3px' }}>
                            Powered by LangChain + Groq (Qwen)
                        </p>
                    </div>

                    {/* Mock Mode Badge */}
                    <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-full"
                        style={{ border: '2px solid var(--border)', background: '#D4A84318' }}>
                        <div className="w-2 h-2 rounded-full" style={{ background: '#D4A843' }} />
                        <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.75rem', color: '#D4A843' }}>
                            Mock Mode
                        </span>
                    </div>
                </div>
            </div>



            {/* Query Input Card */}
            <div
                className="rounded-2xl p-6 mb-6"
                style={{ background: 'var(--card)', border: '2px solid var(--foreground)', boxShadow: '6px 6px 0px var(--foreground)' }}
            >
                <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={20} style={{ color: 'var(--primary)' }} />
                    <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.1rem', textTransform: 'uppercase', color: 'var(--foreground)' }}>
                        What's Your Plan Today?
                    </h2>
                </div>

                <textarea
                    id="ai-timetable-query"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={`e.g. "I want to focus on WebDev today and make sure I don't miss any lectures"\nor "Prioritize DSA practice and give me a balanced schedule"\nor "Focus more on WebDev and avoid skipping lectures"`}
                    rows={3}
                    className="w-full input-base resize-none"
                    style={{ marginBottom: '16px', fontSize: '0.95rem' }}
                    disabled={loading}
                />

                <div className="flex gap-3 flex-wrap">
                    <button
                        id="generate-timetable-btn"
                        onClick={handleGenerate}
                        disabled={loading}
                        className="button-primary h-11 px-6 text-sm flex items-center gap-2"
                        style={{ opacity: loading ? 0.65 : 1 }}
                    >
                        {loading ? (
                            <><Loader2 size={18} className="animate-spin" /> Generating…</>
                        ) : (
                            <><Send size={18} /> Generate Timetable</>
                        )}
                    </button>
                </div>

                {/* Quick suggestion pills */}
                <div className="flex flex-wrap gap-2 mt-4">
                    {[
                        'Focus on WebDev today',
                        'Balance all subjects',
                        'Prioritize attendance recovery',
                        'Light schedule with breaks',
                    ].map((suggestion) => (
                        <button
                            key={suggestion}
                            onClick={() => setQuery(suggestion)}
                            className="px-3 py-1 rounded-full text-xs transition-all duration-200"
                            style={{
                                border: '1.5px solid var(--border)',
                                background: 'var(--background)',
                                fontFamily: 'Nunito, sans-serif',
                                fontWeight: 700,
                                color: 'var(--muted-foreground)',
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted-foreground)'; }}
                        >
                            {suggestion}
                        </button>
                    ))}
                </div>
            </div>

            {/* Loading Skeleton */}
            {loading && (
                <div className="rounded-2xl p-8 text-center mb-6"
                    style={{ background: 'var(--card)', border: '2px solid var(--foreground)', boxShadow: '4px 4px 0px var(--foreground)' }}>
                    <div className="flex flex-col items-center gap-4">
                        <div className="text-4xl animate-bounce">🤖</div>
                        <div>
                            <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: 'var(--foreground)', marginBottom: 4 }}>
                                AI Agent is Working…
                            </p>
                            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
                                Fetching your data from MongoDB and consulting the Qwen model
                            </p>
                        </div>
                        <div className="flex gap-2">
                            {['Fetching self-learning data', 'Loading college timetable', 'Running AI agent', 'Building your plan'].map((step, i) => (
                                <div key={i} className="px-3 py-1 rounded-full text-xs"
                                    style={{ background: '#C17B5A15', border: '1px solid #C17B5A40', color: 'var(--primary)', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>
                                    {step}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ── Result (rendered from final_timetable) ─────────────────────── */}
            {final_timetable && !loading && (
                <>
                    {/* Generated-at badge + debug link — commented out for now
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                        <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                            ✅ Generated at {new Date(final_timetable.generatedAt).toLocaleTimeString()}
                        </span>
                        {agent_result && (
                            <button
                                onClick={() => {
                                    console.log('agent_result (raw):', agent_result);
                                    console.log('final_timetable (processed):', final_timetable);
                                    toast.success('Logged agent_result & final_timetable to console 🖥️');
                                }}
                                style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.72rem', color: 'var(--muted-foreground)', textDecoration: 'underline', cursor: 'pointer', background: 'none', border: 'none' }}
                            >
                                Log to console
                            </button>
                        )}
                    </div>
                    */}

                    {/* Agent Explanation */}
                    <div className="rounded-2xl p-5 mb-6"
                        style={{ background: 'linear-gradient(135deg, #C17B5A12 0%, #D4A84310 100%)', border: '2px solid var(--primary)', boxShadow: '4px 4px 0px var(--primary)' }}>
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                                style={{ background: 'var(--primary)', border: '2px solid var(--foreground)' }}>
                                🤖
                            </div>
                            <div>
                                <h3 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--foreground)', marginBottom: 8 }}>
                                    AI Agent Explanation
                                </h3>
                                <p style={{ color: 'var(--foreground)', lineHeight: 1.7, fontSize: '0.9rem', fontFamily: 'Nunito Sans, sans-serif', whiteSpace: 'pre-wrap' }}>
                                    {final_timetable.agentExplanation}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Attendance Warnings — plain string messages from the API */}
                    {final_timetable.warnings.length > 0 && (
                        <div className="mb-6">
                            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.1rem', textTransform: 'uppercase', color: '#D45A45', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <AlertTriangle size={18} /> Attendance Warnings
                            </h2>
                            <div className="flex flex-col gap-3">
                                {final_timetable.warnings.map((msg, i) => (
                                    <div key={i} className="rounded-xl p-4 flex items-start gap-3"
                                        style={{ background: '#D45A4510', border: '2px solid #D45A45', boxShadow: '3px 3px 0px #D45A45' }}>
                                        <AlertTriangle size={18} style={{ color: '#D45A45', flexShrink: 0, marginTop: 2 }} />
                                        <p style={{ fontFamily: 'Nunito Sans, sans-serif', fontSize: '0.88rem', color: '#D45A45', fontWeight: 700, lineHeight: 1.5 }}>
                                            {msg}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}


                    {final_timetable.dayPlan.length > 0 && (
                        <div className="mb-6">
                            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.1rem', textTransform: 'uppercase', color: 'var(--foreground)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                                📅 Unified Day Plan
                            </h2>

                            {/* Legend */}
                            <div className="flex flex-wrap gap-3 mb-4">
                                {Object.entries(typeConfig).map(([key, cfg]) => (
                                    <div key={key} className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
                                        style={{ background: cfg.bg, border: `1.5px solid ${cfg.border}`, color: cfg.color, fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>
                                        <span>{cfg.emoji}</span>
                                        <span>{cfg.label}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="rounded-2xl overflow-auto"
                                style={{ background: 'var(--card)', border: '2px solid var(--foreground)', boxShadow: '4px 4px 0px var(--foreground)' }}>
                                {/* Table Header */}
                                <div className="grid" style={{
                                    gridTemplateColumns: '130px 1fr 160px 80px 1fr',
                                    background: '#F5EDE3',
                                    borderBottom: '2px solid var(--foreground)',
                                    minWidth: '700px',
                                }}>
                                    {['TIME SLOT', 'ACTIVITY', 'TYPE', 'STATUS', 'REASON'].map((h, i) => (
                                        <div key={h} style={{
                                            padding: '12px 14px',
                                            fontFamily: 'Nunito, sans-serif',
                                            fontWeight: 800,
                                            fontSize: '0.7rem',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.08em',
                                            color: 'var(--foreground)',
                                            borderRight: i < 4 ? '1px solid var(--border)' : 'none',
                                        }}>
                                            {h}
                                        </div>
                                    ))}
                                </div>

                                {/* Table Rows — iterated from final_timetable.dayPlan */}
                                {final_timetable.dayPlan.map((entry, idx) => {
                                    const cfg = typeConfig[entry.type] || typeConfig.break;
                                    return (
                                        <div
                                            key={idx}
                                            className="grid transition-colors"
                                            style={{
                                                gridTemplateColumns: '130px 1fr 160px 80px 1fr',
                                                borderBottom: idx < final_timetable.dayPlan.length - 1 ? '1px solid var(--border)' : 'none',
                                                background: entry.skipped ? '#D45A4508' : idx % 2 === 0 ? 'var(--card)' : 'var(--secondary)',
                                                minWidth: '700px',
                                                opacity: entry.skipped ? 0.75 : 1,
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.background = cfg.bg; }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = entry.skipped ? '#D45A4508' : idx % 2 === 0 ? 'var(--card)' : 'var(--secondary)';
                                            }}
                                        >
                                            <div style={{ padding: '13px 14px', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: '0.82rem', color: 'var(--primary)', borderRight: '1px solid var(--border)' }}>
                                                {entry.time_slot}
                                            </div>
                                            <div style={{ padding: '13px 14px', fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: 'var(--foreground)', borderRight: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 6 }}>
                                                <span>{cfg.emoji}</span>
                                                <span style={{ textDecoration: entry.skipped ? 'line-through' : 'none', opacity: entry.skipped ? 0.6 : 1 }}>
                                                    {entry.activity}
                                                </span>
                                            </div>
                                            <div style={{ padding: '13px 14px', borderRight: '1px solid var(--border)', display: 'flex', alignItems: 'center' }}>
                                                <span className="px-2 py-0.5 rounded-full text-xs"
                                                    style={{ background: cfg.bg, border: `1.5px solid ${cfg.border}`, color: cfg.color, fontFamily: 'Nunito, sans-serif', fontWeight: 700, whiteSpace: 'nowrap' }}>
                                                    {cfg.label}
                                                </span>
                                            </div>
                                            <div style={{ padding: '13px 14px', borderRight: '1px solid var(--border)', display: 'flex', alignItems: 'center' }}>
                                                {entry.skipped
                                                    ? <XCircle size={16} style={{ color: '#D45A45' }} />
                                                    : <CheckCircle size={16} style={{ color: '#4A9B7F' }} />
                                                }
                                            </div>
                                            <div style={{ padding: '13px 14px', fontSize: '0.82rem', color: 'var(--muted-foreground)', fontFamily: 'Nunito Sans, sans-serif' }}>
                                                {entry.reason || '—'}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Summary Stats — from final_timetable.stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        {[
                            { label: 'College Lectures', count: final_timetable.stats.totalLectures, color: '#4A9B7F', emoji: '🎓' },
                            { label: 'Self Learning', count: final_timetable.stats.totalSelfLearning, color: '#D4A843', emoji: '📖' },
                            { label: 'Breaks', count: final_timetable.stats.totalBreaks, color: '#8BBAB3', emoji: '☕' },
                            { label: 'Alerts', count: final_timetable.stats.warningCount, color: '#D45A45', emoji: '⚠️' },
                        ].map((stat) => (
                            <div key={stat.label} className="rounded-xl p-4 text-center transition-all duration-200"
                                style={{ background: 'var(--card)', border: '2px solid var(--foreground)', boxShadow: '3px 3px 0px var(--foreground)' }}
                                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translate(-1px,-1px)'; e.currentTarget.style.boxShadow = '4px 4px 0px var(--foreground)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '3px 3px 0px var(--foreground)'; }}
                            >
                                <div style={{ fontSize: '1.5rem', marginBottom: 4 }}>{stat.emoji}</div>
                                <div style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.8rem', color: stat.color, lineHeight: 1 }}>{stat.count}</div>
                                <div style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted-foreground)', marginTop: 4 }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </>
            )}



            {/* Empty state */}
            {!final_timetable && !loading && (
                <div className="rounded-2xl p-12 text-center"
                    style={{ background: 'var(--card)', border: '2px dashed var(--border)' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>🧠</div>
                    <h3 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)', marginBottom: 8 }}>
                        Ready to Plan Your Day
                    </h3>
                    <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto', lineHeight: 1.6 }}>
                        Describe your study goals above. The AI agent will fetch your MongoDB data and build a personalized day plan — stored as <code style={{ fontFamily: 'monospace', fontSize: '0.82rem', background: 'var(--secondary)', padding: '1px 5px', borderRadius: 4 }}>final_timetable</code> for rendering.
                    </p>
                </div>
            )}
        </DashboardLayout>
    );
}
