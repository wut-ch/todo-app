import Link from 'next/link';
import { COMPANIES, getJobsByCompany } from '@/lib/data';

export const metadata = {
  title: 'Companies — BOSS Zhipin',
};

export default function CompaniesPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Companies Hiring</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {COMPANIES.map((company) => {
          const jobs = getJobsByCompany(company.id);
          return (
            <Link
              key={company.id}
              href={`/zhipin/companies/${company.id}`}
              className="bg-white rounded-xl border border-gray-200 hover:border-brand hover:shadow-md transition-all p-5 flex gap-4"
            >
              <span
                className={`${company.color} text-white font-bold w-14 h-14 rounded-lg flex items-center justify-center text-xl shrink-0`}
              >
                {company.initials}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold text-gray-900">{company.name}</h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  {company.industry} · {company.city}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {company.stage} · {company.size}
                </p>
                <p className="text-sm text-brand-dark mt-2 font-medium">
                  {jobs.length} open job{jobs.length === 1 ? '' : 's'}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
