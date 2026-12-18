import { BarChart3, FileText, IndianRupee, LayoutGrid, Users } from 'lucide-react';
import AppShell, { Avatar, Card, Stat } from './AppShell';

// Sample data for a design preview. None of these are real records.
const FUNNEL = [['Enquiry', 64, 100], ['Applied', 41, 64], ['Verified', 29, 45], ['Enrolled', 22, 34]];
const CHIP = {
  Enrolled: 'bg-teal/15 text-tealText',
  Verified: 'bg-brand/10 text-brandText',
  Applied: 'bg-warm text-ink border border-line',
};
const APPLICANTS = [['Aarav Sharma', 'Science, XI', 'Enrolled'], ['Diya Patel', 'Commerce, XII', 'Verified'], ['Kabir Singh', 'Foundation', 'Applied'], ['Meera Nair', 'Science, XII', 'Enrolled'], ['Ishaan Rao', 'Commerce, XI', 'Applied']];
const DUE = [['Diya Patel', '₹6,000', '3 days'], ['Kabir Singh', '₹2,500', '5 days'], ['Ishaan Rao', '₹4,000', '9 days']];

function Applicants({ rows }) {
  return (
    <ul className="divide-y divide-line">
      {rows.map(([name, course, status]) => (
        <li key={name} className="flex items-center gap-2.5 py-1.5">
          <Avatar name={name} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[0.72rem] font-semibold text-ink">{name}</span>
            <span className="block truncate text-[0.62rem]">{course}</span>
          </span>
          <span className={`rounded-md px-1.5 py-0.5 text-[0.62rem] font-semibold ${CHIP[status]}`}>{status}</span>
        </li>
      ))}
    </ul>
  );
}

const views = {
  Overview: (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Enquiries" value="64" note="This month" />
        <Stat label="Enrolled" value="22" note="+5 this week" />
        <Stat label="Fees due" value="₹48k" note="3 students" noteClass="text-brandText" />
      </div>
      <div className="app-cols app-cols-list grid gap-2">
        <Card title="Admission funnel">
          <ul className="space-y-2">
            {FUNNEL.map(([stage, n, pct]) => (
              <li key={stage}>
                <p className="mb-1 flex justify-between text-[0.62rem]"><span>{stage}</span><span className="font-semibold text-ink">{n}</span></p>
                <div className="h-2 rounded-full bg-wash"><div className="h-2 rounded-full bg-gradient-to-r from-brand to-cyan" style={{ width: `${pct}%` }} /></div>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Recent applicants" className="app-extra"><Applicants rows={APPLICANTS.slice(0, 3)} /></Card>
      </div>
    </div>
  ),
  Students: <Card title="All applicants"><Applicants rows={APPLICANTS} /></Card>,
  Fees: (
    <div className="app-cols grid gap-2">
      <Card title="Collected this term" className="app-extra flex flex-col items-center justify-center">
        <svg viewBox="0 0 120 120" className="h-28 w-28" role="img" aria-label="Sample chart: 72 percent of fees collected">
          <circle cx="60" cy="60" r="48" fill="none" strokeWidth="14" className="stroke-wash" />
          <circle cx="60" cy="60" r="48" fill="none" strokeWidth="14" strokeLinecap="round" className="stroke-brand" strokeDasharray="217 302" transform="rotate(-90 60 60)" />
          <text x="60" y="66" textAnchor="middle" className="fill-ink font-display text-[22px] font-bold">72%</text>
        </svg>
      </Card>
      <Card title="Due soon">
        <ul className="divide-y divide-line">
          {DUE.map(([name, amount, when]) => (
            <li key={name} className="flex items-center gap-2.5 py-2">
              <Avatar name={name} />
              <span className="min-w-0 flex-1 truncate text-[0.72rem] font-semibold text-ink">{name}</span>
              <span className="text-right">
                <span className="block text-[0.72rem] font-bold text-ink">{amount}</span>
                <span className="block text-[0.6rem]">in {when}</span>
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  ),
};

export default function AdmissionMock({ className = '' }) {
  return (
    <AppShell
      title="ANJORYX Admission"
      heading="Admissions"
      accent="blue"
      icons={[LayoutGrid, Users, FileText, IndianRupee, BarChart3]}
      views={views}
      className={className}
    />
  );
}
