import Link from 'next/link';
import { getBoss, getCompany, formatSalary } from '@/lib/data';

export default function JobCard({ job }) {
  const boss = getBoss(job.bossId);
  const company = getCompany(job.companyId);

  return (
    <Link
      href={`/zhipin/jobs/${job.id}`}
      className="block bg-white rounded-xl border border-gray-200 hover:border-brand hover:shadow-md transition-all overflow-hidden"
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 truncate">
            {job.title}
            {job.hot && (
              <span className="ml-2 text-[10px] font-bold text-salary border border-salary/60 rounded px-1 py-0.5 align-middle">
                HOT
              </span>
            )}
          </h3>
          <span className="text-salary font-semibold whitespace-nowrap">
            {formatSalary(job)}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3 text-xs text-gray-500">
          <span className="bg-gray-100 rounded px-2 py-1">
            {job.city} · {job.district}
          </span>
          <span className="bg-gray-100 rounded px-2 py-1">{job.experience}</span>
          <span className="bg-gray-100 rounded px-2 py-1">{job.education}</span>
        </div>

        <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
          <span className="w-6 h-6 rounded-full bg-brand-light text-brand-dark text-xs font-semibold flex items-center justify-center shrink-0">
            {boss.name[0]}
          </span>
          <span className="truncate">
            {boss.name} · {boss.title}
          </span>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span className="truncate">
          <span className="font-medium text-gray-700">{company.name}</span> ·{' '}
          {company.stage}
        </span>
        <span className="truncate pl-2">{job.tags.slice(0, 3).join(' / ')}</span>
      </div>
    </Link>
  );
}
