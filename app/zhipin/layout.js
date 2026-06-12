import SiteHeader from '@/components/site-header';

export const metadata = {
  title: 'BOSS Zhipin — Chat with the Boss, Get Hired',
  description:
    'Find your next job by chatting directly with hiring managers and founders. The English web version of the Boss Zhipin direct-recruitment experience.',
};

export default function ZhipinLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f6fa] text-gray-900">
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <footer className="bg-gray-900 text-gray-400 text-sm mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            <span className="font-semibold text-white">BOSS Zhipin</span> — Chat
            with the Boss, get hired faster.
          </p>
          <p>Demo project. All companies and people are fictional.</p>
        </div>
      </footer>
    </div>
  );
}
