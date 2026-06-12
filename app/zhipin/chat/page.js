import ChatClient from '@/components/chat-client';
import { getBoss, getJob, getCompany, formatSalary } from '@/lib/data';

export const metadata = {
  title: 'Chat — BOSS Zhipin',
};

function buildContact(boss, job) {
  const company = getCompany(boss.companyId);
  return {
    bossId: boss.id,
    name: boss.name,
    title: boss.title,
    company: company.name,
    active: boss.active,
    jobId: job?.id ?? null,
    jobTitle: job?.title ?? null,
    jobSalary: job ? formatSalary(job) : null,
  };
}

export default async function ChatPage({ searchParams }) {
  const { boss: bossId, job: jobId } = await searchParams;
  const boss = bossId ? getBoss(bossId) : null;
  const job = jobId ? getJob(jobId) : null;

  // Pre-seeded conversations so the inbox never looks empty.
  const seeded = [
    {
      contact: buildContact(getBoss(4), getJob(6)),
      messages: [
        {
          from: 'boss',
          text: 'Hi! I saw your profile and think you could be a great fit for our Payments Core team. Are you open to a chat?',
        },
        {
          from: 'me',
          text: 'Hi Zhang Wei, thanks for reaching out! Yes, I would love to hear more.',
        },
        {
          from: 'boss',
          text: 'Great! Could you tell me about your experience with distributed transactions?',
        },
      ],
    },
    {
      contact: buildContact(getBoss(9), getJob(16)),
      messages: [
        {
          from: 'boss',
          text: 'Hello! We are a small startup in Chengdu looking for our founding frontend engineer. Equity is generous 🙂',
        },
      ],
    },
  ];

  const openContact = boss ? buildContact(boss, job) : null;

  return <ChatClient seeded={seeded} openContact={openContact} />;
}
