import { BarChart3, CalendarCheck, Dumbbell, IndianRupee, Users } from 'lucide-react';
import AppShell, { Avatar, Card, Stat } from './AppShell';

// Sample data for a design preview. None of these are real records.
const TONE = 'bg-teal/15 text-tealText';
const RENEWALS = [['Rohan Gupta', 'Quarterly', 2], ['Sneha Iyer', 'Monthly', 4], ['Arjun Das', 'Annual', 6]];
const MEMBERS = [['Rohan Gupta', 'Quarterly', 92], ['Sneha Iyer', 'Monthly', 78], ['Arjun Das', 'Annual', 41], ['Pooja Menon', 'Quarterly', 23]];
const MONTHS = [['Jul', 48], ['Aug', 56], ['Sep', 52], ['Oct', 68], ['Nov', 74], ['Dec', 88]];
const PAYMENTS = [['Pooja Menon', '₹3,500', 'Paid'], ['Arjun Das', '₹11,000', 'Paid'], ['Sneha Iyer', '₹1,200', 'Due']];
// Check-ins from 6 am to 9 pm, as an SVG area chart
const LINE = 'M0 62 C14 30 26 14 40 18 S66 62 90 68 S132 74 160 70 S198 40 218 20 S252 8 264 24 S288 56 300 62';

const views = {
  Today: (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Check-ins" value="86" note="+12 vs Monday" />
        <Stat label="Members" value="312" note="18 new" />
        <Stat label="Renewals due" value="9" note="This week" noteClass="text-brandText" />
      </div>
      <div className="app-cols grid gap-2">
        <Card title="Check-ins by hour" className="flex flex-col">
          <svg viewBox="0 0 300 80" preserveAspectRatio="none" className="min-h-[5rem] w-full flex-1" role="img" aria-label="Sample chart: busiest in the early morning and evening">
            <defs>
              <linearGradient id="gym-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#14B8A6" stopOpacity="0.4" />
                <stop offset="1" stopColor="#14B8A6" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 40, 60].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} className="stroke-line" strokeDasharray="3 4" />)}
            <path d={`${LINE} L300 80 L0 80 Z`} fill="url(#gym-area)" />
            <path d={LINE} fill="none" stroke="#14B8A6" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <p className="mt-1 flex justify-between text-[0.6rem]"><span>6 am</span><span>12 pm</span><span>6 pm</span><span>9 pm</span></p>
        </Card>
        <Card title="Renewals coming up" className="app-extra">
          <ul className="divide-y divide-line">
            {RENEWALS.map(([name, plan, days]) => (
              <li key={name} className="flex items-center gap-2.5 py-1.5">
                <Avatar name={name} tone={TONE} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.72rem] font-semibold text-ink">{name}</span>
                  <span className="block text-[0.62rem]">{plan}</span>
                </span>
                <span className="text-[0.62rem] font-semibold text-brandText">{days} days</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  ),
  Members: (
    <Card title="Membership used">
      <ul className="divide-y divide-line">
        {MEMBERS.map(([name, plan, used]) => (
          <li key={name} className="flex items-center gap-2.5 py-2">
            <Avatar name={name} tone={TONE} />
            <span className="w-24 shrink-0">
              <span className="block truncate text-[0.72rem] font-semibold text-ink">{name}</span>
              <span className="block text-[0.62rem]">{plan}</span>
            </span>
            <span className="h-1.5 min-w-0 flex-1 rounded-full bg-wash">
              <span className={`block h-1.5 rounded-full ${used > 75 ? 'bg-brand' : 'bg-teal'}`} style={{ width: `${used}%` }} />
            </span>
            <span className="w-8 text-right text-[0.62rem] font-semibold text-ink">{used}%</span>
          </li>
        ))}
      </ul>
    </Card>
  ),
  Payments: (
    <div className="app-cols grid gap-2">
      <Card title="Collected by month" className="flex flex-col">
        <div className="flex min-h-[7rem] flex-1 items-end gap-2" role="img" aria-label="Sample chart: collections rising from July to December">
          {MONTHS.map(([m, v], i) => (
            <div key={m} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <div className={`w-full rounded-t ${i === MONTHS.length - 1 ? 'bg-teal' : 'bg-teal/30'}`} style={{ height: `${v}%` }} />
              <span className="text-[0.6rem]">{m}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Recent payments" className="app-extra">
        <ul className="divide-y divide-line">
          {PAYMENTS.map(([name, amount, status]) => (
            <li key={name} className="flex items-center gap-2.5 py-2">
              <Avatar name={name} tone={TONE} />
              <span className="min-w-0 flex-1 truncate text-[0.72rem] font-semibold text-ink">{name}</span>
              <span className="text-right">
                <span className="block text-[0.72rem] font-bold text-ink">{amount}</span>
                <span className={`block text-[0.6rem] font-semibold ${status === 'Paid' ? 'text-tealText' : 'text-brandText'}`}>{status}</span>
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  ),
};

export default function GymOSMock({ className = '' }) {
  return (
    <AppShell
      title="GymOS"
      heading="Front desk"
      accent="teal"
      icons={[CalendarCheck, Users, Dumbbell, IndianRupee, BarChart3]}
      views={views}
      className={className}
    />
  );
}
