import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard, Inbox, Calculator, Users, Send, Bell, Phone, Mail,
  MessageSquare, MapPin, TrendingUp, TrendingDown, Clock, ChevronRight,
  Search, Filter, Plus, Home, CheckCircle2, Flame, Award, Zap, FileText,
  Database, X, Trash2, Edit2, RefreshCw, Target, Tag
} from 'lucide-react';

// ============ DEMO DATA ============
const DEMO_COMPS = [
  { id: 1, address: '4156 Cypress Ln', city: 'Tampa', zip: '33602', soldPrice: 192000, sqft: 1820, beds: 3, baths: 2, soldDate: '2026-05-13', condition: 'Light Rehab', source: 'MLS', notes: 'Updated kitchen and bath. Good neighborhood comp.', usedInDeals: 2 },
  { id: 2, address: '4310 Birch Way', city: 'Tampa', zip: '33602', soldPrice: 201500, sqft: 1890, beds: 3, baths: 2, soldDate: '2026-04-19', condition: 'Turn-key', source: 'MLS', notes: 'Fully renovated. Adjust down for condition.', usedInDeals: 1 },
  { id: 3, address: '88 Magnolia Dr', city: 'Tampa', zip: '33602', soldPrice: 188000, sqft: 1760, beds: 3, baths: 2, soldDate: '2026-05-24', condition: 'Heavy Rehab', source: 'PropStream', notes: 'Foundation issue, knocked $8k off. Similar to most distressed properties in area.', usedInDeals: 3 },
  { id: 4, address: '2201 Cedar Ct', city: 'Tampa', zip: '33602', soldPrice: 197200, sqft: 1850, beds: 3, baths: 2, soldDate: '2026-04-05', condition: 'Light Rehab', source: 'PropStream', notes: '', usedInDeals: 0 },
  { id: 5, address: '912 Oakridge Dr', city: 'Brandon', zip: '33511', soldPrice: 118000, sqft: 1120, beds: 2, baths: 1, soldDate: '2026-03-08', condition: 'Turn-key', source: 'MLS', notes: 'Smaller home, good benchmark for 2bd 1ba in Brandon.', usedInDeals: 1 },
  { id: 6, address: '4485 Hibiscus St', city: 'Tampa', zip: '33602', soldPrice: 175000, sqft: 1640, beds: 3, baths: 2, soldDate: '2026-05-30', condition: 'Heavy Rehab', source: 'DealMachine', notes: 'Driving for dollars find. Major rehab — needed full kitchen + roof.', usedInDeals: 0 },
];

const leads = [
  { id: 1, name: 'Margaret Holloway', address: '4218 Cypress Lane', city: 'Tampa, FL', source: 'PropStream', status: 'hot', stage: 'Negotiating', nextAction: 'Call back at 4pm', motivation: 92, offerSent: 145000, asking: 175000, rep: 'Marcus', beds: 3, baths: 2, sqft: 1840, equity: 78 },
  { id: 2, name: 'Robert Chen', address: '912 Oakridge Dr', city: 'Brandon, FL', source: 'DealMachine', status: 'warm', stage: 'Offer Sent', nextAction: 'Follow up tomorrow', motivation: 68, offerSent: 89000, asking: 120000, rep: 'Marcus' },
  { id: 3, name: 'Estate of J. Wilkins', address: '67 Magnolia St', city: 'Plant City, FL', source: 'County Data', status: 'hot', stage: 'Appointment Set', nextAction: 'Walk property Thursday', motivation: 88, rep: 'Tasha' },
  { id: 4, name: 'Diane Petrov', address: '1455 Sunset Blvd', city: 'Tampa, FL', source: 'PropStream', status: 'cold', stage: 'No Contact', nextAction: 'SMS drip — day 14', motivation: 22, rep: 'VA-Karen' },
  { id: 5, name: 'Tony Marsh', address: '88 Riverside Way', city: 'Riverview, FL', source: 'DealMachine', status: 'warm', stage: 'Contacted', nextAction: 'Call attempt #3', motivation: 55, rep: 'Tasha' },
  { id: 6, name: 'Carla Mendoza', address: '2310 Hibiscus Ct', city: 'Tampa, FL', source: 'County Data', status: 'hot', stage: 'Contract Signed', nextAction: 'Send to dispo', motivation: 100, offerSent: 112000, asking: 115000, rep: 'Marcus' },
];

const buyers = [
  { id: 1, name: 'Apex Holdings LLC', type: 'Cash', zips: ['33602', '33603'], priceMax: 200000, rehabAppetite: 'Heavy', closeRate: 78, avgDays: 12, lastBuy: '11d ago', deals: 14 },
  { id: 2, name: 'Sunshine REI', type: 'Cash', zips: ['33510', '33511'], priceMax: 150000, rehabAppetite: 'Medium', closeRate: 65, avgDays: 18, lastBuy: '4d ago', deals: 9 },
  { id: 3, name: 'Marco Delgado', type: 'Hard Money', zips: ['33602'], priceMax: 130000, rehabAppetite: 'Light', closeRate: 42, avgDays: 24, lastBuy: '32d ago', deals: 5 },
  { id: 4, name: 'Bay Area Flippers', type: 'Cash', zips: ['33602', '33611'], priceMax: 250000, rehabAppetite: 'Heavy', closeRate: 88, avgDays: 9, lastBuy: '2d ago', deals: 22 },
];

const team = [
  { name: 'Marcus', role: 'Acquisitions', calls: 142, contacted: 38, offers: 12, contracts: 4 },
  { name: 'Tasha', role: 'Acquisitions', calls: 128, contacted: 35, offers: 9, contracts: 2 },
  { name: 'Devon', role: 'Disposition', calls: 67 },
  { name: 'VA-Karen', role: 'Lead Mgr', calls: 45, contacted: 89 },
];

const NAV = [
  { id: 'dashboard', label: 'Pulse', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads', icon: Inbox },
  { id: 'detail', label: 'Lead View', icon: Home },
  { id: 'comps', label: 'Comp Library', icon: Database },
  { id: 'mao', label: 'MAO Calc', icon: Calculator },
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
  'MLS': 'bg-blue-500/10 text-blue-300 ring-blue-500/30',
  'Driving': 'bg-pink-500/10 text-pink-300 ring-pink-500/30',
}[s]);

const daysAgo = (dateStr) => {
  const d = new Date(dateStr);
  const diff = Math.floor((new Date() - d) / (1000 * 60 * 60 * 24));
  return diff < 1 ? 'today' : diff === 1 ? '1d ago' : `${diff}d ago`;
};

// ============ DASHBOARD ============
const Dashboard = ({ go }) => (
  <div className="space-y-6">
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500/20 via-amber-500/10 to-transparent ring-1 ring-orange-500/20 p-6">
      <div className="absolute right-6 top-6 opacity-20"><Flame size={120} className="text-orange-500" /></div>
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
        <div className="text-sm font-semibold text-white mb-4">Pipeline Funnel <span className="text-zinc-500 font-normal">— last 30 days</span></div>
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
      <div className="text-sm font-semibold text-white mb-4">Team Scoreboard <span className="text-zinc-500 font-normal">— this week</span></div>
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
              {t.contacted && <div className="flex justify-between"><span className="text-zinc-500">Contacted</span><span className="text-zinc-300 font-mono">{t.contacted}</span></div>}
              {t.offers && <div className="flex justify-between"><span className="text-zinc-500">Offers</span><span className="text-zinc-300 font-mono">{t.offers}</span></div>}
              {t.contracts !== undefined && <div className="flex justify-between"><span className="text-zinc-500">Contracts</span><span className="text-emerald-400 font-mono font-bold">{t.contracts}</span></div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ============ LEADS LIST ============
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
        <button className="px-3 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg text-sm text-white font-semibold flex items-center gap-2 transition">
          <Plus size={14} /> Import Leads
        </button>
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

// ============ LEAD DETAIL ============
const LeadDetail = ({ go }) => {
  const l = leads[0];
  const sc = statusColor(l.status);
  const cadence = [
    { day: 'Day 0', action: 'Initial SMS', channel: 'sms', status: 'done', when: '12 days ago' },
    { day: 'Day 3', action: 'Voicemail + SMS', channel: 'sms', status: 'done', when: '9 days ago' },
    { day: 'Day 7', action: 'Email w/ offer details', channel: 'email', status: 'done', when: '5 days ago' },
    { day: 'Day 12', action: 'Call back — negotiating', channel: 'call', status: 'active', when: 'Today, 4:00pm' },
    { day: 'Day 14', action: 'Send revised offer', channel: 'email', status: 'pending', when: 'in 2 days' },
    { day: 'Day 21', action: 'Final follow-up', channel: 'sms', status: 'pending', when: 'in 9 days' },
  ];

  return (
    <div className="space-y-4">
      <button onClick={() => go('leads')} className="text-xs text-zinc-500 hover:text-white">← Back to leads</button>
      <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{l.name}</h2>
            <div className="text-sm text-zinc-400 mt-1 flex items-center gap-2"><MapPin size={12}/> {l.address}, {l.city}</div>
            <div className="text-xs text-zinc-500 mt-1 font-mono">{l.beds}bd / {l.baths}ba • {l.sqft?.toLocaleString()} sqft • {l.equity}% equity</div>
          </div>
          <div className="flex gap-2">
            <button className="p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300"><Phone size={16}/></button>
            <button className="p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300"><MessageSquare size={16}/></button>
            <button className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 rounded-lg text-sm font-semibold text-white flex items-center gap-2">
              <Zap size={14}/> Send to Dispo
            </button>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-800">
          <div><div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Motivation</div><div className="text-2xl font-bold text-orange-400 mt-1">{l.motivation}/100</div></div>
          <div><div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Last Offer</div><div className="text-2xl font-bold text-white mt-1">${l.offerSent?.toLocaleString()}</div></div>
          <div><div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Seller Asking</div><div className="text-2xl font-bold text-white mt-1">${l.asking?.toLocaleString()}</div></div>
          <div><div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Gap</div><div className="text-2xl font-bold text-amber-400 mt-1">${(l.asking - l.offerSent).toLocaleString()}</div></div>
        </div>
      </div>

      <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-5">
        <div className="text-sm font-semibold text-white mb-3">Follow-up Cadence <span className="font-normal text-zinc-500 text-xs">— Warm Seller — Negotiating</span></div>
        <div className="space-y-2">
          {cadence.map((c, i) => {
            const Icon = c.channel === 'call' ? Phone : c.channel === 'sms' ? MessageSquare : Mail;
            const style = c.status === 'done' ? 'opacity-50' : c.status === 'active' ? 'ring-2 ring-orange-500/50 bg-orange-500/5' : '';
            return (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-lg bg-zinc-950/40 ring-1 ring-zinc-800/50 ${style}`}>
                <div className="w-16 text-[10px] uppercase tracking-wider text-zinc-500 font-mono">{c.day}</div>
                <Icon size={14} className={c.status === 'active' ? 'text-orange-400' : 'text-zinc-500'} />
                <div className="flex-1">
                  <div className={`text-sm ${c.status === 'done' ? 'line-through text-zinc-500' : 'text-white'}`}>{c.action}</div>
                  <div className="text-[10px] text-zinc-600">{c.when}</div>
                </div>
                {c.status === 'done' && <CheckCircle2 size={14} className="text-emerald-500"/>}
                {c.status === 'active' && <span className="text-[10px] px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 font-mono">NOW</span>}
                {c.status === 'pending' && <Clock size={14} className="text-zinc-600"/>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============ COMP LIBRARY ============
const CompLibrary = ({ comps, setComps, selectedForMao, setSelectedForMao, go }) => {
  const [search, setSearch] = useState('');
  const [zipFilter, setZipFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const allZips = useMemo(() => [...new Set(comps.map(c => c.zip))].sort(), [comps]);

  const filtered = useMemo(() => {
    return comps.filter(c => {
      const matchSearch = !search || c.address.toLowerCase().includes(search.toLowerCase()) || c.zip.includes(search) || c.city.toLowerCase().includes(search.toLowerCase());
      const matchZip = zipFilter === 'all' || c.zip === zipFilter;
      return matchSearch && matchZip;
    }).sort((a, b) => new Date(b.soldDate) - new Date(a.soldDate));
  }, [comps, search, zipFilter]);

  const stats = useMemo(() => {
    const recent = comps.filter(c => (new Date() - new Date(c.soldDate)) / (1000*60*60*24) <= 30).length;
    const avgPpsf = comps.length ? Math.round(comps.reduce((s, c) => s + (c.soldPrice / c.sqft), 0) / comps.length) : 0;
    const zipCount = {};
    comps.forEach(c => { zipCount[c.zip] = (zipCount[c.zip] || 0) + 1; });
    const topZip = Object.entries(zipCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';
    return { total: comps.length, recent, avgPpsf, topZip };
  }, [comps]);

  const handleSave = (comp) => {
    if (editing) {
      setComps(comps.map(c => c.id === editing.id ? { ...comp, id: editing.id, usedInDeals: editing.usedInDeals } : c));
    } else {
      setComps([...comps, { ...comp, id: Date.now(), usedInDeals: 0 }]);
    }
    setShowForm(false);
    setEditing(null);
  };

  const handleDelete = (id) => {
    if (confirm('Delete this comp?')) {
      setComps(comps.filter(c => c.id !== id));
    }
  };

  const toggleMaoSelect = (comp) => {
    if (selectedForMao.find(c => c.id === comp.id)) {
      setSelectedForMao(selectedForMao.filter(c => c.id !== comp.id));
    } else {
      setSelectedForMao([...selectedForMao, comp]);
      setComps(comps.map(c => c.id === comp.id ? { ...c, usedInDeals: (c.usedInDeals || 0) + 1 } : c));
    }
  };

  const resetDemo = () => {
    if (confirm('Reset to demo data? This deletes all your saved comps.')) {
      setComps(DEMO_COMPS);
      setSelectedForMao([]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Comp Library</h2>
          <p className="text-sm text-zinc-500 mt-1">{stats.total} comps saved • {selectedForMao.length} selected for current MAO calc</p>
        </div>
        <div className="flex gap-2">
          <button onClick={resetDemo} className="px-3 py-2 bg-zinc-900 rounded-lg ring-1 ring-zinc-800 hover:ring-zinc-700 text-sm text-zinc-400 flex items-center gap-2">
            <RefreshCw size={14} /> Reset demo
          </button>
          {selectedForMao.length > 0 && (
            <button onClick={() => go('mao')} className="px-3 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm text-white font-semibold flex items-center gap-2">
              <Target size={14} /> Use {selectedForMao.length} in MAO →
            </button>
          )}
          <button onClick={() => { setEditing(null); setShowForm(true); }} className="px-3 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg text-sm text-white font-semibold flex items-center gap-2">
            <Plus size={14} /> Add Comp
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-4">
          <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Total Comps</div>
          <div className="text-2xl font-bold text-white mt-1">{stats.total}</div>
        </div>
        <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-4">
          <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Last 30 days</div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{stats.recent}</div>
        </div>
        <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-4">
          <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Avg $/sqft</div>
          <div className="text-2xl font-bold text-white mt-1">${stats.avgPpsf}</div>
        </div>
        <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-4">
          <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Top ZIP</div>
          <div className="text-2xl font-bold text-white mt-1">{stats.topZip}</div>
        </div>
      </div>

      <div className="flex gap-2 items-center">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search address, city, or ZIP..."
            className="w-full bg-zinc-900 ring-1 ring-zinc-800 focus:ring-orange-500/50 rounded-lg pl-9 pr-3 py-2 text-sm text-white outline-none"
          />
        </div>
        <select value={zipFilter} onChange={e => setZipFilter(e.target.value)} className="bg-zinc-900 ring-1 ring-zinc-800 rounded-lg px-3 py-2 text-sm text-white outline-none">
          <option value="all">All ZIPs</option>
          {allZips.map(z => <option key={z} value={z}>{z}</option>)}
        </select>
      </div>

      <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-zinc-500">
            <Database size={32} className="mx-auto mb-3 text-zinc-700" />
            <div className="text-sm">No comps yet. Add one to get started.</div>
          </div>
        ) : filtered.map(c => {
          const ppsf = Math.round(c.soldPrice / c.sqft);
          const isSelected = selectedForMao.find(s => s.id === c.id);
          const isRecent = (new Date() - new Date(c.soldDate)) / (1000*60*60*24) <= 30;
          return (
            <div key={c.id} className={`grid grid-cols-12 gap-3 px-5 py-4 border-b border-zinc-800/50 hover:bg-zinc-800/30 items-center ${isSelected ? 'bg-emerald-500/5' : ''}`}>
              <div className="col-span-3">
                <div className="text-sm font-semibold text-white flex items-center gap-2">
                  {c.address}
                  {isSelected && <CheckCircle2 size={14} className="text-emerald-500" />}
                </div>
                <div className="text-xs text-zinc-500">{c.city}, FL {c.zip}</div>
              </div>
              <div className="col-span-2 text-xs text-zinc-400">
                {c.beds}bd/{c.baths}ba • {c.sqft.toLocaleString()} sqft
              </div>
              <div className="col-span-2">
                <div className="text-sm font-bold text-white">${c.soldPrice.toLocaleString()}</div>
                <div className="text-[10px] text-zinc-500 font-mono">${ppsf}/sqft</div>
              </div>
              <div className="col-span-2">
                <div className="flex flex-wrap gap-1">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ring-1 font-mono ${sourceBadge(c.source)}`}>{c.source}</span>
                  {isRecent && <span className="text-[10px] px-1.5 py-0.5 rounded bg-pink-500/10 text-pink-300 ring-1 ring-pink-500/30 font-mono">RECENT</span>}
                </div>
                <div className="text-[10px] text-zinc-500 mt-1">{daysAgo(c.soldDate)} • {c.condition}</div>
              </div>
              <div className="col-span-1 text-center">
                {c.usedInDeals > 0 ? (
                  <div className="text-xs text-amber-400 font-mono">Used {c.usedInDeals}×</div>
                ) : (
                  <div className="text-xs text-zinc-600">—</div>
                )}
              </div>
              <div className="col-span-2 flex justify-end gap-1">
                <button
                  onClick={() => toggleMaoSelect(c)}
                  className={`px-2 py-1.5 rounded text-xs font-semibold transition ${isSelected ? 'bg-emerald-500 text-white' : 'bg-zinc-800 hover:bg-emerald-500 text-zinc-300 hover:text-white'}`}
                  title={isSelected ? 'Remove from MAO' : 'Add to MAO'}
                >
                  <Target size={12} />
                </button>
                <button onClick={() => { setEditing(c); setShowForm(true); }} className="p-1.5 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-400">
                  <Edit2 size={12} />
                </button>
                <button onClick={() => handleDelete(c.id)} className="p-1.5 bg-zinc-800 hover:bg-red-500/20 rounded text-zinc-400 hover:text-red-400">
                  <Trash2 size={12} />
                </button>
              </div>
              {c.notes && (
                <div className="col-span-12 text-xs text-zinc-500 italic pt-2 border-t border-zinc-800/50 mt-2">
                  💭 {c.notes}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showForm && (
        <CompForm
          initial={editing}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}
    </div>
  );
};

// ============ COMP FORM (Modal) ============
const CompForm = ({ initial, onSave, onCancel }) => {
  const [form, setForm] = useState(initial || {
    address: '', city: '', zip: '', soldPrice: '', sqft: '', beds: 3, baths: 2,
    soldDate: new Date().toISOString().split('T')[0], condition: 'Light Rehab', source: 'MLS', notes: ''
  });

  const update = (k, v) => setForm({ ...form, [k]: v });

  const submit = () => {
    if (!form.address || !form.soldPrice || !form.sqft) {
      alert('Address, sold price, and sqft are required.');
      return;
    }
    onSave({
      ...form,
      soldPrice: Number(form.soldPrice),
      sqft: Number(form.sqft),
      beds: Number(form.beds),
      baths: Number(form.baths),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onCancel}>
      <div className="bg-zinc-900 ring-1 ring-zinc-800 rounded-2xl p-6 w-full max-w-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-white">{initial ? 'Edit Comp' : 'Add New Comp'}</h3>
          <button onClick={onCancel} className="text-zinc-500 hover:text-white"><X size={18}/></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Address *</label>
            <input value={form.address} onChange={e => update('address', e.target.value)} placeholder="123 Main St" className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 focus:ring-orange-500/50 rounded-lg px-3 py-2 text-white outline-none" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">City</label>
              <input value={form.city} onChange={e => update('city', e.target.value)} className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 focus:ring-orange-500/50 rounded-lg px-3 py-2 text-white outline-none" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">ZIP</label>
              <input value={form.zip} onChange={e => update('zip', e.target.value)} className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 focus:ring-orange-500/50 rounded-lg px-3 py-2 text-white outline-none" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Sold Date</label>
              <input type="date" value={form.soldDate} onChange={e => update('soldDate', e.target.value)} className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 rounded-lg px-3 py-2 text-white outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Sold Price *</label>
              <input type="number" value={form.soldPrice} onChange={e => update('soldPrice', e.target.value)} placeholder="195000" className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 focus:ring-orange-500/50 rounded-lg px-3 py-2 text-white outline-none" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Sqft *</label>
              <input type="number" value={form.sqft} onChange={e => update('sqft', e.target.value)} placeholder="1850" className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 focus:ring-orange-500/50 rounded-lg px-3 py-2 text-white outline-none" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Beds</label>
              <input type="number" value={form.beds} onChange={e => update('beds', e.target.value)} className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 rounded-lg px-3 py-2 text-white outline-none" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Baths</label>
              <input type="number" step="0.5" value={form.baths} onChange={e => update('baths', e.target.value)} className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 rounded-lg px-3 py-2 text-white outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Condition</label>
              <select value={form.condition} onChange={e => update('condition', e.target.value)} className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 rounded-lg px-3 py-2 text-white outline-none">
                <option>Turn-key</option>
                <option>Light Rehab</option>
                <option>Heavy Rehab</option>
                <option>Distressed</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Source</label>
              <select value={form.source} onChange={e => update('source', e.target.value)} className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 rounded-lg px-3 py-2 text-white outline-none">
                <option>MLS</option>
                <option>PropStream</option>
                <option>DealMachine</option>
                <option>County Data</option>
                <option>Driving</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Notes</label>
            <textarea value={form.notes} onChange={e => update('notes', e.target.value)} placeholder="Why you chose this comp, adjustments, condition details..." rows={3} className="w-full mt-1 bg-zinc-950 ring-1 ring-zinc-800 focus:ring-orange-500/50 rounded-lg px-3 py-2 text-white outline-none resize-none" />
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <button onClick={onCancel} className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm text-zinc-300">Cancel</button>
          <button onClick={submit} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg text-sm text-white font-semibold">
            {initial ? 'Save changes' : 'Add comp'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============ MAO CALCULATOR (with comps integration) ============
const MaoCalc = ({ selectedForMao, setSelectedForMao, go }) => {
  const [repairs, setRepairs] = useState(22000);
  const [fee, setFee] = useState(12000);
  const [margin, setMargin] = useState(25);
  const [subjectSqft, setSubjectSqft] = useState(1840);

  const compStats = useMemo(() => {
    if (selectedForMao.length === 0) return null;
    const ppsfs = selectedForMao.map(c => c.soldPrice / c.sqft);
    const median = ppsfs.sort((a, b) => a - b)[Math.floor(ppsfs.length / 2)];
    const avg = ppsfs.reduce((s, p) => s + p, 0) / ppsfs.length;
    return { median: Math.round(median), avg: Math.round(avg), count: selectedForMao.length };
  }, [selectedForMao]);

  const arv = compStats ? Math.round(compStats.median * subjectSqft) : 195000;
  const mao = Math.max(0, Math.round((arv * (1 - margin / 100)) - repairs - fee));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">MAO Calculator</h2>
          <p className="text-sm text-zinc-500 mt-1">
            {selectedForMao.length === 0 ? 'No comps selected — pick from your library for accurate ARV' : `Using ${selectedForMao.length} comps from your library`}
          </p>
        </div>
        <button onClick={() => go('comps')} className="px-3 py-2 bg-zinc-900 rounded-lg ring-1 ring-zinc-800 hover:ring-zinc-700 text-sm text-zinc-300 flex items-center gap-2">
          <Database size={14} /> Pick comps →
        </button>
      </div>

      {selectedForMao.length > 0 && (
        <div className="bg-emerald-500/5 ring-1 ring-emerald-500/30 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-emerald-400">Selected Comps</div>
            <button onClick={() => setSelectedForMao([])} className="text-xs text-zinc-500 hover:text-white">Clear all</button>
          </div>
          <div className="space-y-2">
            {selectedForMao.map(c => (
              <div key={c.id} className="flex items-center justify-between text-xs bg-zinc-950/40 rounded-lg p-2">
                <div className="text-zinc-300">{c.address}, {c.zip}</div>
                <div className="flex items-center gap-3 text-zinc-500">
                  <span>${Math.round(c.soldPrice / c.sqft)}/sqft</span>
                  <button onClick={() => setSelectedForMao(selectedForMao.filter(s => s.id !== c.id))} className="hover:text-red-400">
                    <X size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-emerald-500/20 grid grid-cols-3 gap-3 text-xs">
            <div><div className="text-zinc-500">Median $/sqft</div><div className="text-emerald-400 font-bold text-base">${compStats.median}</div></div>
            <div><div className="text-zinc-500">Avg $/sqft</div><div className="text-white font-bold text-base">${compStats.avg}</div></div>
            <div><div className="text-zinc-500">Calculated ARV</div><div className="text-white font-bold text-base">${arv.toLocaleString()}</div></div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-6">
          <div className="text-sm font-semibold text-white mb-4">Inputs</div>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Subject Sqft: {subjectSqft.toLocaleString()}</label>
              <input type="range" min="500" max="5000" step="10" value={subjectSqft} onChange={e => setSubjectSqft(Number(e.target.value))} className="w-full mt-2 accent-orange-500" />
            </div>
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-mono">ARV: ${arv.toLocaleString()} {compStats && <span className="text-emerald-400">(from comps)</span>}</label>
              <div className="text-xs text-zinc-600 mt-2">{compStats ? `Auto-calculated: $${compStats.median} × ${subjectSqft.toLocaleString()} sqft` : 'Default value — select comps for accurate ARV'}</div>
            </div>
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Repairs: ${repairs.toLocaleString()}</label>
              <input type="range" min="0" max="100000" step="500" value={repairs} onChange={e => setRepairs(Number(e.target.value))} className="w-full mt-2 accent-orange-500" />
            </div>
            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider font-mono">Your Fee: ${fee.toLocaleString()}</label>
              <input type="range" min="3000" max="40000" step="500" value={fee} onChange={e => setFee(Number(e.target.value))} className="w-full mt-2 accent-orange-500" />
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

// ============ DISPOSITION ============
const Disposition = () => {
  const matched = buyers.filter(b => b.zips.includes('33602') && b.priceMax >= 124000).sort((a, b) => b.closeRate - a.closeRate);
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Disposition</h2>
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
            <div className="text-xs text-emerald-400 font-mono mt-1">+$12,000 fee</div>
          </div>
        </div>
      </div>
      <div className="bg-zinc-900/60 rounded-xl ring-1 ring-zinc-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold text-white">Matched Buyers ({matched.length})</div>
          <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm font-semibold text-white flex items-center gap-2">
            <Send size={14}/> Blast to all
          </button>
        </div>
        <div className="space-y-2">
          {matched.map((b, i) => (
            <div key={b.id} className="grid grid-cols-12 gap-3 items-center p-3 rounded-lg bg-zinc-950/40 ring-1 ring-zinc-800/50">
              <div className="col-span-1 text-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-amber-500 text-zinc-900' : 'bg-zinc-800 text-zinc-400'}`}>{i + 1}</div>
              </div>
              <div className="col-span-4">
                <div className="text-sm font-semibold text-white">{b.name}</div>
                <div className="text-[10px] text-zinc-500 font-mono uppercase">{b.type} • {b.rehabAppetite}</div>
              </div>
              <div className="col-span-2"><div className="text-[10px] text-zinc-500">Close</div><div className="text-sm font-bold text-emerald-400">{b.closeRate}%</div></div>
              <div className="col-span-2"><div className="text-[10px] text-zinc-500">Avg Days</div><div className="text-sm text-white">{b.avgDays}d</div></div>
              <div className="col-span-3 text-right text-xs text-zinc-500">Last buy {b.lastBuy}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============ BUYERS ============
const Buyers = () => (
  <div className="space-y-4">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Buyers List</h2>
        <p className="text-sm text-zinc-500 mt-1">{buyers.length} active • ranked by performance</p>
      </div>
      <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg text-sm font-semibold text-white flex items-center gap-2">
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
              <div><div className="text-[10px] text-zinc-500">Close</div><div className="text-lg font-bold text-white">{b.closeRate}%</div></div>
              <div><div className="text-[10px] text-zinc-500">Deals</div><div className="text-lg font-bold text-white">{b.deals}</div></div>
              <div><div className="text-[10px] text-zinc-500">Max</div><div className="text-lg font-bold text-white">${(b.priceMax/1000).toFixed(0)}k</div></div>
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

// ============ APP ============
export default function App() {
  const [view, setView] = useState('dashboard');
  const [comps, setComps] = useState(() => {
    const saved = localStorage.getItem('wholesale-comps');
    return saved ? JSON.parse(saved) : DEMO_COMPS;
  });
  const [selectedForMao, setSelectedForMao] = useState([]);

  useEffect(() => {
    localStorage.setItem('wholesale-comps', JSON.stringify(comps));
  }, [comps]);

  const go = (v) => setView(v);

  const views = {
    dashboard: <Dashboard go={go} />,
    leads: <Leads go={go} />,
    detail: <LeadDetail go={go} />,
    comps: <CompLibrary comps={comps} setComps={setComps} selectedForMao={selectedForMao} setSelectedForMao={setSelectedForMao} go={go} />,
    mao: <MaoCalc selectedForMao={selectedForMao} setSelectedForMao={setSelectedForMao} go={go} />,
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