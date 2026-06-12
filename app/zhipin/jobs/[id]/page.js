import Link from 'next/link';
import { notFound } from 'next/navigation';
import JobCard from '@/components/job-card';
import {
  getJob,
  getBoss,
  getCompany,
  getJobsByCompany,
  formatSalary,
  formatPosted,
  JOBS,
} from '@/lib/data';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const job = getJob(id);
  if (!job) return { title: 'Job not found — BOSS Zhipin' };
  const company = getCompany(job.companyId);
  return { title: `${job.title} at ${company.name} — BOSS Zhipin` };
}

export default async function JobDetailPage({ params }) {
  const { id } = await params;
  const job = getJob(id);
  if (!job) notFound();

  const boss = getBoss(job.bossId);
  const company = getCompany(job.companyId);
  const similar = JOBS.filter(
    (j) => j.id !== job.id && (j.city === job.city || j.companyId === job.companyId)
  ).slice(0, 3);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-400 mb-4">
        <Link href="/zhipin/jobs" className="hover:text-brand-dark">
          Jobs
        </Link>{' '}
        / <span className="text-gray-600">{job.title}</span>
      </nav>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                <p className="text-sm text-gray-500 mt-1">
                  {job.city} · {job.district} · {job.experience} · {job.education}
                </p>
              </div>
              <div className="text-right">
                <p className="text-salary text-2xl font-bold">
                  {formatSalary(job)}
                </p>
                <p className="text-xs text-gray-400">
                  × {job.salaryMonths} salaries/year
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-600 text-xs rounded px-2 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-xs text-gray-400 mt-4">
              {formatPosted(job.postedDaysAgo)}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900 mb-3">Job Description</h2>
            <p className="text-gray-700 leading-relaxed">{job.description}</p>

            <h2 className="font-bold text-gray-900 mt-6 mb-3">Requirements</h2>
            <ul className="space-y-2">
              {job.requirements.map((req) => (
                <li key={req} className="flex gap-2 text-gray-700">
                  <span className="text-brand mt-0.5">✓</span>
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {similar.length > 0 && (
            <div>
              <h2 className="font-bold text-gray-900 mb-3">Similar Jobs</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {similar.map((j) => (
                  <JobCard key={j.id} job={j} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4 lg:sticky lg:top-20">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-full bg-brand-light text-brand-dark font-bold text-lg flex items-center justify-center shrink-0">
                {boss.name[0]}
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-gray-900 truncate">{boss.name}</p>
                <p className="text-sm text-gray-500 truncate">
                  {boss.title} · {company.name}
                </p>
                <p className="text-xs text-brand-dark mt-0.5">● {boss.active}</p>
              </div>
            </div>
            <Link
              href={`/zhipin/chat?boss=${boss.id}&job=${job.id}`}
              className="block mt-4 bg-brand hover:bg-brand-dark text-white text-center font-semibold rounded-lg py-2.5 transition-colors"
            >
              Chat Now
            </Link>
            <p className="text-xs text-gray-400 text-center mt-2">
              Usually replies within 1 hour
            </p>
          </div>

          <Link
            href={`/zhipin/companies/${company.id}`}
            className="block bg-white rounded-xl border border-gray-200 hover:border-brand transition-colors p-5"
          >
            <div className="flex items-center gap-3">
              <span
                className={`${company.color} text-white font-bold w-11 h-11 rounded-lg flex items-center justify-center shrink-0`}
              >
                {company.initials}
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-gray-900 truncate">
                  {company.name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {company.stage} · {company.size}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-3 line-clamp-2">
              {company.intro}
            </p>
            <p className="text-sm text-brand-dark mt-2">
              {getJobsByCompany(company.id).length} open jobs →
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
