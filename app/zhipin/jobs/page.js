import Link from 'next/link';
import Form from 'next/form';
import JobCard from '@/components/job-card';
import {
  searchJobs,
  CITIES,
  EXPERIENCE_LEVELS,
  SALARY_RANGES,
} from '@/lib/data';

export const metadata = {
  title: 'Jobs — BOSS Zhipin',
};

function filterHref(params, key, value) {
  const next = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v) next.set(k, v);
  }
  if (value) {
    next.set(key, value);
  } else {
    next.delete(key);
  }
  const qs = next.toString();
  return qs ? `/zhipin/jobs?${qs}` : '/zhipin/jobs';
}

function FilterRow({ label, options, params, paramKey }) {
  const current = params[paramKey] || '';
  return (
    <div className="flex flex-wrap items-baseline gap-x-1 gap-y-1 text-sm">
      <span className="text-gray-400 w-20 shrink-0">{label}</span>
      <Link
        href={filterHref(params, paramKey, '')}
        className={`px-2.5 py-1 rounded ${
          !current
            ? 'bg-brand-light text-brand-dark font-semibold'
            : 'text-gray-600 hover:text-brand-dark'
        }`}
      >
        All
      </Link>
      {options.map((opt) => {
        const value = typeof opt === 'string' ? opt : opt.value;
        const text = typeof opt === 'string' ? opt : opt.label;
        return (
          <Link
            key={value}
            href={filterHref(params, paramKey, value)}
            className={`px-2.5 py-1 rounded ${
              current === value
                ? 'bg-brand-light text-brand-dark font-semibold'
                : 'text-gray-600 hover:text-brand-dark'
            }`}
          >
            {text}
          </Link>
        );
      })}
    </div>
  );
}

export default async function JobsPage({ searchParams }) {
  const { q = '', city = '', exp = '', salary = '' } = await searchParams;
  const params = { q, city, exp, salary };
  const jobs = searchJobs(params);
  const hasFilters = q || city || exp || salary;

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Search */}
      <Form
        action="/zhipin/jobs"
        className="flex bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm max-w-2xl"
      >
        <input
          name="q"
          defaultValue={q}
          placeholder="Search job title, company, or skill..."
          className="flex-1 px-4 py-2.5 outline-none"
        />
        {city && <input type="hidden" name="city" value={city} />}
        {exp && <input type="hidden" name="exp" value={exp} />}
        {salary && <input type="hidden" name="salary" value={salary} />}
        <button
          type="submit"
          className="bg-brand hover:bg-brand-dark text-white font-semibold px-6 transition-colors"
        >
          Search
        </button>
      </Form>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mt-4 space-y-2">
        <FilterRow label="City" options={CITIES} params={params} paramKey="city" />
        <FilterRow
          label="Experience"
          options={EXPERIENCE_LEVELS}
          params={params}
          paramKey="exp"
        />
        <FilterRow
          label="Salary"
          options={SALARY_RANGES}
          params={params}
          paramKey="salary"
        />
      </div>

      {/* Results */}
      <div className="flex items-baseline justify-between mt-6 mb-4">
        <h1 className="text-lg font-bold text-gray-900">
          {jobs.length} job{jobs.length === 1 ? '' : 's'} found
          {q && <span className="font-normal text-gray-500"> for “{q}”</span>}
        </h1>
        {hasFilters && (
          <Link href="/zhipin/jobs" className="text-sm text-gray-400 hover:text-gray-600">
            Clear all filters
          </Link>
        )}
      </div>

      {jobs.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 py-16 text-center text-gray-400">
          <p className="text-lg">No jobs match your filters.</p>
          <p className="text-sm mt-1">
            Try a different keyword or{' '}
            <Link href="/zhipin/jobs" className="text-brand-dark hover:underline">
              clear the filters
            </Link>
            .
          </p>
        </div>
      )}
    </main>
  );
}
