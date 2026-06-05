import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard, Inbox, Calculator, Users, Send, Bell, Phone, Mail,
  MessageSquare, MapPin, TrendingUp, TrendingDown, Clock, ChevronRight,
  Search, Filter, Plus, Home, CheckCircle2, Flame, Award, Zap, FileText
} from 'lucide-react';

const leads = [
  { id: 1, name: 'Margaret Holloway', address: '4218 Cypress Lane', city: 'Tampa, FL', source: 'PropStream', status: 'hot', stage: 'Negotiating', lastContact: '2h ago', nextAction: 'Call back at 4pm', motivation: 92, offerSent: 145000, asking: 175000, rep: 'Marcus', phone: '(813) 555-0142', beds: 3, baths: 2, sqft: 1840, equity: 78 },
  { id: 2, name: 'Robert Chen', address: '912 Oakridge Dr', city: 'Brandon, FL', source: 'DealMachine', status: 'warm', stage: 'Offer Sent', lastContact: '1d ago', nextAction: 'Follow up tomorrow', motivation: 68, offerSent: 89000, asking: 120000, rep: 'Marcus', phone: '(813) 555-0188', beds: 2, baths: 1, sqft: 1120, equity: 100 },
  { id: 3, name: 'Estate of J. Wilkins', address: '67 Magnolia St', city: 'Plant City, FL', source: 'County Data', status: 'hot', stage: 'Appointment Set', lastContact: '5h ago', nextAction: 'Walk property Thursday', motivation: 88, offerSent: null, asking: null, rep: 'Tasha', phone: '(813) 555-0201', beds: 4, baths: 2, sqft: 2100, equity: 100 },
  { id: 4, name: 'Diane Petrov', address: '1455 Sunset Blvd', city: 'Tampa, FL', source: 'PropStream', status: 'cold', stage: 'No Contact', lastContact: '12d ago', nextAction: 'SMS drip — day 14', motivation: 22, offerSent: null, asking: null, rep: 'VA-Karen', phone: '(813) 555-0156', beds: 3, baths: 2, sqft: 1620, equity: 45 },
  { id: 5, name: 'Tony Marsh', address: '88 Riverside Way', city: 'Riverview, FL', source: 'DealMachine', status: 'warm', stage: 'Contacted', lastContact: '3d ago', nextAction: 'Call attempt #3', motivation: 55, offerSent: null, asking: null, rep: 'Tasha', phone: '(813) 555-0177', beds: 3, baths: 2, sqft: 1450, equity: 62 },
  { id: 6, name: 'Carla Mendoza', address: '2310 Hibiscus Ct', city: 'Tampa, FL', source: 'County Data', status: 'hot', stage: 'Contract Signed', lastContact: '1h ago', nextAction: 'Send to dispo', motivation: 100, offerSent: 112000, asking: 115000, rep: 'Marcus', phone: '(813) 555-0119', beds: 3, baths: 2, sqft: 1780, equity: 92 },
];

const buyers = [
  { id: 1, name: 'Apex Holdings LLC', type: 'Cash', zips: ['33602', '33603', '33604'], priceMax: 200000, rehabAppetite: 'Heavy', closeRate: 78, avgDays: 12, lastBuy: '11d ago', deals: 14 },
  { id: 2, name: 'Sunshine REI', type: 'Cash', zips: ['33510', '33511', '33567'], priceMax: 150000, rehabAppetite: 'Medium', closeRate: 65, avgDays: 18, lastBuy: '4d ago', deals: 9 },
  { id: 3, name: 'Marco Delgado', type: 'Hard Money', zips: ['33602', '33610'], priceMax: 130000, rehabAppetite: 'Light', closeRate: 42, avgDays: 24, lastBuy: '32d ago', deals: 5 },
  { id: 4, name: 'Bay Area Flippers', type: 'Cash', zips: ['33602', '33603', '33611', '33612'], priceMax: 250000, rehabAppetite: 'Heavy', closeRate: 88, avgDays: 9, lastBuy: '2d ago', deals: 22 },
  { id: 5, name: 'J. Patel (Buy-Hold)', type: 'Financed', zips: ['33567', '33510'], priceMax: 110000, rehabAppetite: 'Light', closeRate: 35, avgDays: 38, lastBuy: '68d ago', deals: 3 },
];

const team = [
  { name: 'Marcus', role: 'Acquisitions', leads: 47, contacted: 38, offers: 12, contracts: 4, calls: 142 },
  { name: 'Tasha', role: 'Acquisitions', leads: 41, contacted: 35, offers: 9, contracts: 2, calls: 128 },
  { name: 'Devon', role: 'Disposition', leads: 0, contacted: 0, offers: 0, contracts: 0, calls: 67 },
  { name: 'VA-Karen', role: 'Lead Mgr', leads: 230, contacted: 89, offers: 0, contracts: 0, calls: 45 },
];

const NAV = [
  { id: 'dashboard', label: 'Pulse', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads', icon: Inbox },
  { id: 'detail', label: 'Lead View', icon: Home },
  { id: 'comp', label: 'Comp / MAO', icon: Calculator },
  { id: 'dispo', label: 'Disposition', icon: Send },
  { id: 'buyers', label: 'Buyers', icon: Users },
];

const statusColor = (s) => ({
  hot: { bg: 'bg-orange-500/15', text: 'text-orange-400', ring: 'ring-orange-500/30', dot: 'bg-orange-500' },
  warm: { bg: 'bg-amber-500/15', text: 'text-amber-400', ring: 'ring-amber-500/30', dot: 'bg-amber-500' },
  cold: { bg: 'bg-slate-500/15', text: 'text-slate-400', ring: 'ring-slate-500/30', dot: 'bg-slate-500' },
}[s]);

const sourceBadge = (s) => ({
  'PropStream': 'bg-violet-500/10 text-violet-300 ring-violet-500/30',
  'DealMachine': 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30',
  'County Data': 'bg-sky-500/10 text-sky-300 ring-sky-500/30',
}[s]);

const Dashboard = ({ go }) => (
  <div className="space-y-6">
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500/20 via-amber-500/10 to-transparent ring-1 ring-orange-500/20 p-6">
      <div className="absolute right-6 top-6 opacity-20">
        <Flame size={120} className="text-orange-500" />
      </div>
      <div className="text-xs uppercase tracking-[0.2em] text-orange-400 font-mono">This Week's Pulse</div>
      <div className="mt-2 text-4xl font-black text-white tracking-tight">$47,200 <span className="text-lg text-zinc-400 font-medium">projected assignment fees</span></div>
      <div className="mt-1 text-sm text-zinc-400">3 deals under contract • 12 offers out • 47 active conversations</div>
    </div>

    <div className="grid grid-cols-4 gap-4">
      {[
        { label: 'New Leads', value: '318', delta: '+12%', trend: 'up', icon: Inbox },
        { label: 'Contact Rate', value: '54%', delta: '+3pt', trend: 'up', icon: Phone },
        { label: 'Offer → Contract', value: '23%', delta: '-2pt', trend: 'down', icon: FileText },
        { label: 'Avg Days to Close', value: '14', delta: '-1d', trend: 'up', icon: Clock },
      ].map((k) => (
        <div key={k.label} className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-4 hover:ring-zinc-700 transition">
          <div className="flex items-start justify-between">
            <k.icon size={18} className="text-zinc-500" />
            <span className={`text-xs font-mono flex items-center gap-1 ${k.trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
              {k.trend === 'up' ? <TrendingUp size={12}/> : <TrendingDown size={12}/>}{k.delta}
            </span>
          </div>
          <div className="mt-3 text-3xl font-bold text-white tracking-tight">{k.value}</div>
          <div className="text-xs text-zinc-500 mt-1">{k.label}</div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-2 bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold text-white">Pipeline Funnel</div>
          <span className="text-xs text-zinc-500 font-mono">last 30 days</span>
        </div>
        <div className="space-y-2">
          {[
            { label: 'Leads In', val: 318, color: 'bg-sky-500' },
            { label: 'Contacted', val: 172, color: 'bg-violet-500' },
            { label: 'Appointments', val: 64, color: 'bg-amber-500' },
            { label: 'Offers Sent', val: 38, color: 'bg-orange-500' },
            { label: 'Contracts', val: 9, color: 'bg-emerald-500' },
            { label: 'Closed', val: 4, color: 'bg-pink-500' },
          ].map((s, i, arr) => {
            const pct = (s.val / arr[0].val) * 100;
            return (
              <div key={s.label} className="flex items-center gap-3">
                <div className="w-28 text-xs text-zinc-400">{s.label}</div>
                <div className="flex-1 h-7 bg-zinc-800/50 rounded-md overflow-hidden relative">
                  <div className={`h-full ${s.color} rounded-md transition-all`} style={{ width: `${pct}%` }} />
                  <div className="absolute inset-0 flex items-center px-3 text-xs font-mono text-white font-semibold">{s.val}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-5">
        <div className="text-sm font-semibold text-white mb-4">Today's Hot Queue</div>
        <div className="space-y-3">
          {leads.filter(l => l.status === 'hot').slice(0, 3).map(l => (
            <button key={l.id} onClick={() => go('detail')} className="w-full text-left p-3 rounded-lg bg-zinc-800/40 hover:bg-zinc-800 ring-1 ring-transparent hover:ring-orange-500/30 transition group">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-semibold text-white">{l.name}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">{l.nextAction}</div>
                </div>
                <ChevronRight size={16} className="text-zinc-600 group-hover:text-orange-400 transition" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>

    <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-semibold text-white">Team Scoreboard <span className="text-zinc-500 font-normal">— this week</span></div>
        <span className="text-xs text-zinc-500 font-mono">resets Monday 12:00am</span>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {team.map((t) => (
          <div key={t.name} className="bg-zinc-950/50 rounded-lg p-4 ring-1 ring-zinc-800/50">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">{t.role}</div>
              </div>
              {t.role === 'Acquisitions' && t.contracts >= 3 && <Award size={16} className="text-amber-400" />}
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between"><span className="text-zinc-500">Calls</span><span className="text-zinc-300 font-mono">{t.calls}</span></div>
              {t.role !== 'Disposition' && <div className="flex justify-between"><span className="text-zinc-500">Contacted</span><span className="text-zinc-300 font-mono">{t.contacted}</span></div>}
              {t.role === 'Acquisitions' && <>
                <div className="flex justify-between"><span className="text-zinc-500">Offers</span><span className="text-zinc-300 font-mono">{t.offers}</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Contracts</span><span className="text-emerald-400 font-mono font-bold">{t.contracts}</span></div>
              </>}
              {t.role === 'Disposition' && <div className="flex justify-between"><span className="text-zinc-500">Active</span><span className="text-emerald-400 font-mono font-bold">6 deals</span></div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Leads = ({ go }) => {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? leads : leads.filter(l => l.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Lead Pipeline</h2>
          <p className="text-sm text-zinc-500 mt-1">318 active across all sources • 47 need follow-up today</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 bg-zinc-900 rounded-lg ring-1 ring-zinc-800 hover:ring-zinc-700 text-sm text-zinc-300 flex items-center gap-2">
            <Filter size={14} /> Filter
          </button>
          <button className="px-3 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg text-sm text-white font-semibold flex items-center gap-2 transition">
            <Plus size={14} /> Import Leads
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        {['all', 'hot', 'warm', 'cold'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-md text-xs uppercase tracking-wider font-mono ring-1 transition ${filter === f ? 'bg-white text-zinc-900 ring-white' : 'bg-zinc-900 text-zinc-400 ring-zinc-800 hover:ring-zinc-700'}`}>
            {f}{f !== 'all' && ` (${leads.filter(l => l.status === f).length})`}
          </button>
        ))}
      </div>

      <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 overflow-hidden">
        {filtered.map(l => {
          const sc = statusColor(l.status);
          return (
            <button key={l.id} onClick={() => go('detail')} className="w-full text-left grid grid-cols-12 gap-3 px-5 py-4 border-b border-zinc-800/50 hover:bg-zinc-800/30 transition items-center group">
              <div className="col-span-3 flex items-center gap-3">
                <div className={`w-1.5 h-10 rounded-full ${sc.dot}`} />
                <div>
                  <div className="text-sm font-semibold text-white">{l.name}</div>
                  <div className="text-xs text-zinc-500">{l.address} • {l.city}</div>
                </div>
              </div>
              <div className="col-span-1">
                <span className={`text-[10px] px-2 py-0.5 rounded ring-1 font-mono uppercase ${sourceBadge(l.source)}`}>{l.source.split(' ')[0]}</span>
              </div>
              <div className="col-span-2 text-xs text-zinc-300">{l.stage}</div>
              <div className="col-span-2">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className={`h-full ${l.motivation > 75 ? 'bg-orange-500' : l.motivation > 50 ? 'bg-amber-500' : 'bg-slate-500'}`} style={{ width: `${l.motivation}%` }} />
                  </div>
                  <span className="text-xs font-mono text-zinc-400 w-8">{l.motivation}</span>
                </div>
              </div>
              <div className="col-span-2 text-xs text-zinc-400">{l.nextAction}</div>
              <div className="col-span-1 text-xs text-zinc-500">{l.rep}</div>
              <div className="col-span-1 text-right">
                <ChevronRight size={16} className="text-zinc-600 group-hover:text-white transition inline" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const LeadDetail = ({ go }) => {
  const l = leads[0];
  const sc = statusColor(l.status);
  const cadence = [
    { day: 'Day 0', action: 'Initial SMS', channel: 'sms', status: 'done', when: '12 days ago' },
    { day: 'Day 1', action: 'Call attempt #1', channel: 'call', status: 'done', when: '11 days ago' },
    { day: 'Day 3', action: 'Voicemail + SMS', channel: 'sms', status: 'done', when: '9 days ago' },
    { day: 'Day 7', action: 'Email w/ offer details', channel: 'email', status: 'done', when: '5 days ago' },
    { day: 'Day 12', action: 'Call back — negotiating', channel: 'call', status: 'active', when: 'Today, 4:00pm' },
    { day: 'Day 14', action: 'Send revised offer', channel: 'email', status: 'pending', when: 'in 2 days' },
    { day: 'Day 21', action: 'Final follow-up', channel: 'sms', status: 'pending', when: 'in 9 days' },
  ];

  return (
    <div className="space-y-4">
      <button onClick={() => go('leads')} className="text-xs text-zinc-500 hover:text-white flex items-center gap-1">← Back to leads</button>

      <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl ${sc.bg} ${sc.ring} ring-1 flex items-center justify-center`}>
              <Flame size={20} className={sc.text} />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-white tracking-tight">{l.name}</h2>
                <span className={`text-[10px] px-2 py-0.5 rounded ring-1 font-mono uppercase ${sc.bg} ${sc.text} ${sc.ring}`}>{l.status}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded ring-1 font-mono uppercase ${sourceBadge(l.source)}`}>{l.source}</span>
              </div>
              <div className="text-sm text-zinc-400 mt-1 flex items-center gap-2"><MapPin size={12}/> {l.address}, {l.city}</div>
              <div className="text-xs text-zinc-500 mt-1 font-mono">{l.beds}bd / {l.baths}ba • {l.sqft.toLocaleString()} sqft • {l.equity}% equity</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300 transition"><Phone size={16}/></button>
            <button className="p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300 transition"><MessageSquare size={16}/></button>
            <button className="p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300 transition"><Mail size={16}/></button>
            <button className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 rounded-lg text-sm font-semibold text-white transition flex items-center gap-2">
              <Zap size={14}/> Send to Dispo
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-800">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Motivation</div>
            <div className="text-2xl font-bold text-orange-400 mt-1">{l.motivation}<span className="text-sm text-zinc-500">/100</span></div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Last Offer</div>
            <div className="text-2xl font-bold text-white mt-1">${l.offerSent?.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Seller Asking</div>
            <div className="text-2xl font-bold text-white mt-1">${l.asking?.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Gap</div>
            <div className="text-2xl font-bold text-amber-400 mt-1">${(l.asking - l.offerSent).toLocaleString()}</div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm font-semibold text-white">Follow-up Cadence</div>
            <div className="text-xs text-zinc-500">Auto-assigned: "Warm Seller — Negotiating" sequence</div>
          </div>
        </div>
        <div className="space-y-2.5">
          {cadence.map((c, i) => {
            const Icon = c.channel === 'call' ? Phone : c.channel === 'sms' ? MessageSquare : Mail;
            const statusStyle = c.status === 'done' ? 'opacity-50' : c.status === 'active' ? 'ring-2 ring-orange-500/50 bg-orange-500/5' : '';
            return (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-lg bg-zinc-950/40 ring-1 ring-zinc-800/50 ${statusStyle}`}>
                <div className="w-16 text-[10px] uppercase tracking-wider text-zinc-500 font-mono">{c.day}</div>
                <Icon size={14} className={c.status === 'done' ? 'text-zinc-600' : c.status === 'active' ? 'text-orange-400' : 'text-zinc-500'} />
                <div className="flex-1">
                  <div className={`text-sm ${c.status === 'done' ? 'text-zinc-500 line-through' : 'text-white'}`}>{c.action}</div>
                  <div className="text-[10px] text-zinc-600 font-mono">{c.when}</div>
                </div>
                {c.status === 'done' && <CheckCircle2 size={14} className="text-emerald-500"/>}
                {c.status === 'active' && <span className="text-[10px] px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 font-mono uppercase">Now</span>}
                {c.status === 'pending' && <Clock size={14} className="text-zinc-600"/>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const Comp = () => {
  const [arv, setArv] = useState(195000);
  const [repairs, setRepairs] = useState(22000);
  const [fee, setFee] = useState(12000);
  const [margin, setMargin] = useState(25);

  const mao = useMemo(() => Math.round((arv * (1 - margin / 100)) - repairs - fee), [arv, repairs, fee, margin]);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Comp & Offer Calculator</h2>
        <p className="text-sm text-zinc-500 mt-1">Slide the inputs to recalculate the maximum offer</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-6">
          <div className="text-sm font-semibold text-white mb-4">Inputs</div>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-mono">ARV: ${arv.toLocaleString()}</label>
              <input type="range" min="100000" max="350000" step="1000" value={arv} onChange={e => setArv(Number(e.target.value))} className="w-full mt-2 accent-orange-500" />
            </div>
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Repairs: ${repairs.toLocaleString()}</label>
              <input type="range" min="0" max="80000" step="500" value={repairs} onChange={e => setRepairs(Number(e.target.value))} className="w-full mt-2 accent-orange-500" />
            </div>
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Your Fee: ${fee.toLocaleString()}</label>
              <input type="range" min="3000" max="30000" step="500" value={fee} onChange={e => setFee(Number(e.target.value))} className="w-full mt-2 accent-orange-500" />
            </div>
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Buyer Margin: {margin}%</label>
              <input type="range" min="15" max="40" value={margin} onChange={e => setMargin(Number(e.target.value))} className="w-full mt-2 accent-orange-500" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/5 rounded-xl ring-1 ring-orange-500/30 p-6">
          <div className="text-xs uppercase tracking-[0.2em] text-orange-400 font-mono">Maximum Allowable Offer</div>
          <div className="mt-4 text-6xl font-black text-white tracking-tight">${mao.toLocaleString()}</div>
          <div className="mt-3 text-sm text-zinc-400">(ARV × {100 - margin}%) − Repairs − Your Fee</div>
          <div className="mt-6 pt-6 border-t border-orange-500/20 grid grid-cols-3 gap-3 text-xs">
            <div><div className="text-zinc-500 font-mono uppercase text-[10px]">Buyer pays</div><div className="text-white font-bold mt-1">${(mao + fee).toLocaleString()}</div></div>
            <div><div className="text-zinc-500 font-mono uppercase text-[10px]">You make</div><div className="text-emerald-400 font-bold mt-1">${fee.toLocaleString()}</div></div>
            <div><div className="text-zinc-500 font-mono uppercase text-[10px]">Buyer profit</div><div className="text-white font-bold mt-1">${Math.round(arv * margin / 100).toLocaleString()}</div></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Disposition = () => {
  const matched = buyers.filter(b => b.zips.includes('33602') && b.priceMax >= 124000).sort((a, b) => b.closeRate - a.closeRate);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Disposition — Match & Blast</h2>
        <p className="text-sm text-zinc-500 mt-1">New contract just signed. Auto-matched to your buyer criteria.</p>
      </div>

      <div className="bg-gradient-to-br from-emerald-500/10 to-transparent rounded-xl ring-1 ring-emerald-500/30 p-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-emerald-400 font-mono">Under Contract</div>
            <div className="mt-1 text-xl font-bold text-white">2310 Hibiscus Ct, Tampa FL</div>
            <div className="text-xs text-zinc-400 mt-1 font-mono">3bd / 2ba • 1,780 sqft • ZIP 33602</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-zinc-500 font-mono uppercase">Asking</div>
            <div className="text-3xl font-black text-white">$124,000</div>
            <div className="text-xs text-emerald-400 font-mono mt-1">+$12,000 assignment fee</div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm font-semibold text-white">Matched Buyers <span className="text-emerald-400">({matched.length})</span></div>
            <div className="text-xs text-zinc-500">Ranked by close rate × recency × zip match</div>
          </div>
          <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm font-semibold text-white transition flex items-center gap-2">
            <Send size={14}/> Blast to all matched
          </button>
        </div>

        <div className="space-y-2">
          {matched.map((b, i) => (
            <div key={b.id} className="grid grid-cols-12 gap-3 items-center p-3 rounded-lg bg-zinc-950/40 ring-1 ring-zinc-800/50 hover:ring-emerald-500/30 transition">
              <div className="col-span-1 text-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-amber-500 text-zinc-900' : 'bg-zinc-800 text-zinc-400'}`}>{i + 1}</div>
              </div>
              <div className="col-span-3">
                <div className="text-sm font-semibold text-white">{b.name}</div>
                <div className="text-[10px] text-zinc-500 font-mono uppercase">{b.type} • {b.rehabAppetite} rehab</div>
              </div>
              <div className="col-span-2">
                <div className="text-[10px] text-zinc-500 uppercase font-mono">Close Rate</div>
                <div className="text-sm font-bold text-emerald-400">{b.closeRate}%</div>
              </div>
              <div className="col-span-2">
                <div className="text-[10px] text-zinc-500 uppercase font-mono">Avg Days</div>
                <div className="text-sm text-white font-mono">{b.avgDays}d</div>
              </div>
              <div className="col-span-2">
                <div className="text-[10px] text-zinc-500 uppercase font-mono">Last Buy</div>
                <div className="text-sm text-white font-mono">{b.lastBuy}</div>
              </div>
              <div className="col-span-2 flex justify-end gap-1">
                <button className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-300"><MessageSquare size={14}/></button>
                <button className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-300"><Mail size={14}/></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Buyers = () => (
  <div className="space-y-4">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Buyers List</h2>
        <p className="text-sm text-zinc-500 mt-1">{buyers.length} active • ranked by performance, not by hype</p>
      </div>
      <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg text-sm font-semibold text-white flex items-center gap-2 transition">
        <Plus size={14}/> Add Buyer
      </button>
    </div>

    <div className="grid grid-cols-2 gap-3">
      {buyers.map(b => {
        const tier = b.closeRate >= 75 ? 'A' : b.closeRate >= 50 ? 'B' : 'C';
        const tierColor = tier === 'A' ? 'from-emerald-500/20 ring-emerald-500/40 text-emerald-400' : tier === 'B' ? 'from-amber-500/20 ring-amber-500/40 text-amber-400' : 'from-zinc-700/20 ring-zinc-700/40 text-zinc-400';
        return (
          <div key={b.id} className={`bg-gradient-to-br ${tierColor.split(' ')[0]} to-transparent rounded-xl ring-1 ${tierColor.split(' ')[1]} p-5`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-base font-bold text-white">{b.name}</div>
                <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono mt-0.5">{b.type} • {b.rehabAppetite} rehab</div>
              </div>
              <div className={`w-10 h-10 rounded-lg bg-zinc-950/60 ring-1 ${tierColor.split(' ')[1]} flex items-center justify-center font-black text-lg ${tierColor.split(' ')[2]}`}>{tier}</div>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-3">
              <div>
                <div className="text-[10px] text-zinc-500 uppercase font-mono">Close Rate</div>
                <div className="text-lg font-bold text-white">{b.closeRate}%</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase font-mono">Deals</div>
                <div className="text-lg font-bold text-white">{b.deals}</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase font-mono">Max Price</div>
                <div className="text-lg font-bold text-white">${(b.priceMax/1000).toFixed(0)}k</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 pt-3 border-t border-zinc-800/50">
              {b.zips.map(z => <span key={z} className="text-[10px] px-1.5 py-0.5 bg-zinc-950/60 rounded font-mono text-zinc-400">{z}</span>)}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default function App() {
  const [view, setView] = useState('dashboard');
  const go = (v) => setView(v);

  const views = {
    dashboard: <Dashboard go={go} />,
    leads: <Leads go={go} />,
    detail: <LeadDetail go={go} />,
    comp: <Comp />,
    dispo: <Disposition />,
    buyers: <Buyers />,
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur sticky top-0 z-10">
        <div className="max-w-[1400px] mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-500 rounded-md flex items-center justify-center">
              <Flame size={16} className="text-zinc-950" />
            </div>
            <div>
              <div className="text-sm font-black text-white tracking-tight">DEALFLOW</div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-zinc-500 font-mono -mt-0.5">wholesale ops</div>
            </div>
          </div>
          <div className="flex-1 max-w-md mx-8 relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"/>
            <input placeholder="Search leads, addresses, buyers..." className="w-full bg-zinc-900 ring-1 ring-zinc-800 focus:ring-orange-500/50 rounded-lg pl-9 pr-3 py-2 text-sm text-white outline-none transition"/>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-zinc-900 rounded-lg">
              <Bell size={16} className="text-zinc-400"/>
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-orange-500 rounded-full"/>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white">X</div>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto flex">
        <aside className="w-52 border-r border-zinc-800/80 min-h-[calc(100vh-57px)] py-6">
          <nav className="space-y-0.5 px-3">
            {NAV.map(n => (
              <button key={n.id} onClick={() => go(n.id)} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${view === n.id ? 'bg-zinc-900 text-white ring-1 ring-zinc-800' : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'}`}>
                <n.icon size={15}/> {n.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-6">
          {views[view]}
        </main>
      </div>
    </div>
  );
}