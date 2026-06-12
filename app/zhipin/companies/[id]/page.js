import Link from 'next/link';
import { notFound } from 'next/navigation';
import JobCard from '@/components/job-card';
import { getCompany, getJobsByCompany } from '@/lib/data';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const company = getCompany(id);
  if (!company) return { title: 'Company not found — BOSS Zhipin' };
  return { title: `${company.name} — BOSS Zhipin` };
}

export default async function CompanyDetailPage({ params }) {
  const { id } = await params;
  const company = getCompany(id);
  if (!company) notFound();

  const jobs = getJobsByCompany(company.id);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-400 mb-4">
        <Link href="/zhipin/companies" className="hover:text-brand-dark">
          Companies
        </Link>{' '}
        / <span className="text-gray-600">{company.name}</span>
      </nav>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <span
            className={`${company.color} text-white font-bold w-16 h-16 rounded-xl flex items-center justify-center text-2xl shrink-0`}
          >
            {company.initials}
          </span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{company.name}</h1>
            <p className="text-sm text-gray-500 mt-1">
              {company.industry} · {company.city} · {company.stage} ·{' '}
              {company.size}
            </p>
          </div>
        </div>

        <p className="text-gray-700 leading-relaxed mt-5">{company.intro}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {company.perks.map((perk) => (
            <span
              key={perk}
              className="bg-brand-light text-brand-dark text-xs rounded px-2 py-1"
            >
              {perk}
            </span>
          ))}
        </div>
      </div>

      <h2 className="text-lg font-bold text-gray-900 mt-8 mb-4">
        Open Jobs ({jobs.length})
      </h2>
      {jobs.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No open positions right now.</p>
      )}
    </main>
  );
}
