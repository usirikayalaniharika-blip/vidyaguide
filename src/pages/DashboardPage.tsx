import { AlertCircle, ArrowRight, RefreshCw } from 'lucide-react';
import { CAREER_MODULES } from '../../shared/types.ts';
import { Link } from '../lib/router.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { DashboardShell } from '../components/DashboardShell.tsx';

const EVIDENCE_ROWS = [
  { label: 'Resume Quality', source: 'Resume Intelligence Engine', state: 'Not assessed yet' },
  { label: 'Verified Skills', source: 'Skill Assessment Engine', state: 'No attempts yet' },
  { label: 'Career Alignment', source: 'Career Recommendation Engine', state: 'Pending evaluation' },
  { label: 'Roadmap Milestones', source: 'Learning Roadmap Generator', state: 'Not generated yet' },
  { label: 'Company Criteria Fit', source: 'Company Fit & Candidate Matching', state: 'Not evaluated yet' },
];

export function DashboardPage() {
  const { user, profile, profileLoading, profileError, profileErrorCode, refreshProfile } = useAuth();

  const firstName =
    profile?.full_name?.trim().split(/\s+/)[0] ||
    (user?.user_metadata?.full_name as string | undefined)?.split(/\s+/)[0] ||
    'Student';

  return (
    <DashboardShell title="Student Dashboard" breadcrumb="Overview">
      <div className="space-y-10">
        {/* Personalized Welcome */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172554] dark:text-white">
              Welcome, {firstName}
            </h2>
            <p className="text-sm sm:text-base text-[#334155] dark:text-slate-400">
              {profile
                ? `${profile.branch} · ${profile.academic_year} · ${profile.college}`
                : 'Your private VidyaGuide AI Phase 1 foundation workspace.'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/profile"
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-[#172554] dark:bg-[#6D5AE6] hover:bg-[#1E3A8A] dark:hover:bg-[#5B48D6] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Edit Profile
            </Link>
            <Link
              to="/diagnostics"
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#172554] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Test Connectivity
            </Link>
          </div>
        </section>

        {/* Honest Profile Load / Error Notice */}
        {profileError && (
          <div
            role="alert"
            className="p-4 rounded-xl border border-amber-300 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 text-sm text-amber-950 dark:text-amber-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold">
                  {profileErrorCode === 'SCHEMA_NOT_READY'
                    ? 'Database table setup required (PGRST205)'
                    : 'Profile could not be loaded'}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed">{profileError}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => void refreshProfile()}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-amber-400 dark:border-amber-600 text-xs font-semibold text-amber-950 dark:text-amber-200 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Retry
              </button>
              <Link
                to={profileErrorCode === 'SCHEMA_NOT_READY' ? '/diagnostics' : '/profile'}
                className="inline-flex items-center min-h-[36px] px-3 rounded-lg bg-[#172554] text-white text-xs font-semibold whitespace-nowrap"
              >
                {profileErrorCode === 'SCHEMA_NOT_READY' ? 'Open Diagnostics' : 'Complete Profile'}
              </Link>
            </div>
          </div>
        )}

        {/* Honest Placeholder Metrics Row (NO fabricated scores!) */}
        <section aria-label="Readiness summaries" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] space-y-2">
            <p className="text-xs font-medium text-[#334155] dark:text-slate-400">
              Resume Quality Score
            </p>
            <p className="font-mono text-xl font-semibold text-[#172554] dark:text-white tabular-nums">
              — / 100
            </p>
            <p className="text-xs text-[#334155] dark:text-slate-400">
              Unassessed · Available in Phase 2
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] space-y-2">
            <p className="text-xs font-medium text-[#334155] dark:text-slate-400">
              Career Alignment Score
            </p>
            <p className="font-mono text-xl font-semibold text-[#172554] dark:text-white tabular-nums">
              — / 100
            </p>
            <p className="text-xs text-[#334155] dark:text-slate-400">
              Unassessed · Available in Phase 4
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] space-y-2">
            <p className="text-xs font-medium text-[#334155] dark:text-slate-400">
              Skill Assessments
            </p>
            <p className="font-mono text-xl font-semibold text-[#172554] dark:text-white tabular-nums">
              0 completed
            </p>
            <p className="text-xs text-[#334155] dark:text-slate-400">
              No attempts · Available in Phase 3
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] space-y-2">
            <p className="text-xs font-medium text-[#334155] dark:text-slate-400">
              Learning Roadmap
            </p>
            <p className="font-mono text-xl font-semibold text-[#172554] dark:text-white tabular-nums">
              Not started
            </p>
            <p className="text-xs text-[#334155] dark:text-slate-400">
              Generated after skill diagnostics
            </p>
          </div>
        </section>

        {/* Student Profile Summary + Career Recommendations */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#172554] dark:text-white">
                Student Profile
              </h3>
              <Link
                to="/profile"
                className="text-xs font-semibold text-[#6D5AE6] dark:text-[#A598FF] hover:underline"
              >
                Update
              </Link>
            </div>

            {profileLoading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
              </div>
            ) : (
              <dl className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#334155] dark:text-slate-400">Full name</dt>
                  <dd className="font-medium text-[#172554] dark:text-white text-right">
                    {profile?.full_name ?? '—'}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#334155] dark:text-slate-400">Email</dt>
                  <dd className="font-medium text-[#172554] dark:text-white text-right truncate">
                    {profile?.email ?? user?.email ?? '—'}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#334155] dark:text-slate-400">College</dt>
                  <dd className="font-medium text-[#172554] dark:text-white text-right">
                    {profile?.college ?? '—'}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#334155] dark:text-slate-400">Branch</dt>
                  <dd className="font-medium text-[#172554] dark:text-white text-right">
                    {profile?.branch ?? '—'}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#334155] dark:text-slate-400">Academic year</dt>
                  <dd className="font-medium text-[#172554] dark:text-white text-right">
                    {profile?.academic_year ?? '—'}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#334155] dark:text-slate-400">Career interest</dt>
                  <dd className="font-medium text-[#172554] dark:text-white text-right">
                    {profile?.career_interest ?? '—'}
                  </dd>
                </div>
              </dl>
            )}
          </div>

          <div className="lg:col-span-7 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#172554] dark:text-white">
                  Career Recommendations
                </h3>
                <span className="text-xs font-medium text-[#B45309] dark:text-[#FBBF24]">
                  Phase 4 · Coming Soon
                </span>
              </div>
              <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed max-w-xl">
                No career recommendations are displayed yet. To avoid fabricated guidance, recommendations will only populate after your resume is parsed and diagnostic assessments produce verified evidence.
              </p>
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#172554] dark:text-white">
                  Interactive AI Mentor
                </p>
                <p className="text-xs text-[#334155] dark:text-slate-400 leading-relaxed">
                  Coming soon in Phase 6. Guided study and interview coaching grounded in your saved evidence.
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#172554] dark:text-white">
                  Company Fit &amp; Job Matching
                </p>
                <p className="text-xs text-[#334155] dark:text-slate-400 leading-relaxed">
                  Coming soon in Phase 7. No fabricated employers or vacancies are listed before verified matching ships.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Career Readiness Evidence Tracker */}
        <section className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#172554] dark:text-white">
                Career Readiness Evidence Tracker
              </h3>
              <p className="text-sm text-[#334155] dark:text-slate-400">
                Tracks verified artifacts behind every score or recommendation.
              </p>
            </div>
            <span className="text-xs font-mono text-[#334155] dark:text-slate-400 tabular-nums">
              0 of 5 verified
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-[#334155] dark:text-slate-400">
                  <th className="py-3 pr-4">Dimension</th>
                  <th className="py-3 pr-4">Source Module</th>
                  <th className="py-3 text-right">Current Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {EVIDENCE_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 pr-4 font-medium text-[#172554] dark:text-white whitespace-nowrap">
                      {row.label}
                    </td>
                    <td className="py-3.5 pr-4 text-[#334155] dark:text-slate-400 whitespace-nowrap">
                      {row.source}
                    </td>
                    <td className="py-3.5 text-right font-mono text-xs text-[#334155] dark:text-slate-400 whitespace-nowrap">
                      {row.state}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Six Modules Roadmap Cards (Honest Coming Soon) */}
        <section className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#172554] dark:text-white">
            Platform Modules
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAREER_MODULES.map((mod) => (
              <div
                key={mod.id}
                className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#334155] dark:text-slate-400 tabular-nums">
                      Module {mod.number}
                    </span>
                    <span className="font-medium text-[#B45309] dark:text-[#FBBF24]">
                      Coming Soon
                    </span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-[#172554] dark:text-white">
                    {mod.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#334155] dark:text-slate-400">
                    {mod.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-[#334155] dark:text-slate-400">
                  <span>{mod.deliverable}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-40 shrink-0" aria-hidden="true" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
