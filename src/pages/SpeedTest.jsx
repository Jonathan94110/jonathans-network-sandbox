import { useState, useEffect } from 'react';
import { Gauge, Play, ArrowDown, ArrowUp, Clock, AlertTriangle } from 'lucide-react';
import { speedTestResults } from '../data/extendedData';

export default function SpeedTest() {
  const [testing, setTesting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(speedTestResults);
  const [source, setSource] = useState('VLAN 10');
  const [dest, setDest] = useState('Internet');

  const runTest = () => {
    setTesting(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTesting(false);
          setResults([{
            id: results.length + 1,
            from: `${source} → ${dest}`,
            download: Math.floor(Math.random() * 500 + 700),
            upload: Math.floor(Math.random() * 400 + 600),
            latency: +(Math.random() * 5 + 1).toFixed(1),
            jitter: +(Math.random() * 2).toFixed(1),
            loss: 0,
            timestamp: new Date().toISOString(),
          }, ...results]);
          return 0;
        }
        return p + 2;
      });
    }, 60);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Bandwidth Speed Test</h1>
        <p className="text-sm text-brand-muted mt-1">Simulated iPerf3 throughput testing between VLANs</p>
      </div>

      {/* Test controls */}
      <div className="bg-brand-card border border-brand-border rounded-xl p-6">
        <div className="flex items-end gap-4 mb-6">
          <div className="flex-1">
            <label className="text-xs text-brand-muted mb-1 block">Source</label>
            <select value={source} onChange={e => setSource(e.target.value)} className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
              <option>VLAN 10</option><option>VLAN 20</option><option>VLAN 30</option><option>VLAN 40</option><option>AP-01</option><option>AP-02</option>
            </select>
          </div>
          <div className="text-brand-yellow text-2xl font-bold pb-1">→</div>
          <div className="flex-1">
            <label className="text-xs text-brand-muted mb-1 block">Destination</label>
            <select value={dest} onChange={e => setDest(e.target.value)} className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
              <option>Internet</option><option>VLAN 10</option><option>VLAN 20</option><option>AP-01</option><option>AP-02</option><option>AP-03</option>
            </select>
          </div>
          <button onClick={runTest} disabled={testing}
            className="flex items-center gap-2 px-6 py-2 bg-brand-yellow text-brand-black text-sm font-bold rounded-lg hover:bg-brand-yellow-light transition-colors cursor-pointer disabled:opacity-50">
            <Play size={16} /> {testing ? 'Testing...' : 'Run Test'}
          </button>
        </div>

        {testing && (
          <div className="mb-4">
            <div className="flex justify-between text-xs text-brand-muted mb-1">
              <span>Running speed test...</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-2 bg-brand-border rounded-full overflow-hidden">
              <div className="h-full bg-brand-yellow rounded-full transition-all duration-100" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        {/* Latest result display */}
        {results.length > 0 && !testing && (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white/[0.03] rounded-xl p-4 text-center">
              <ArrowDown size={16} className="mx-auto mb-2 text-status-online" />
              <div className="text-2xl font-bold text-white">{results[0].download}</div>
              <div className="text-xs text-brand-muted">Mbps Down</div>
            </div>
            <div className="bg-white/[0.03] rounded-xl p-4 text-center">
              <ArrowUp size={16} className="mx-auto mb-2 text-blue-400" />
              <div className="text-2xl font-bold text-white">{results[0].upload}</div>
              <div className="text-xs text-brand-muted">Mbps Up</div>
            </div>
            <div className="bg-white/[0.03] rounded-xl p-4 text-center">
              <Clock size={16} className="mx-auto mb-2 text-brand-yellow" />
              <div className="text-2xl font-bold text-white">{results[0].latency}</div>
              <div className="text-xs text-brand-muted">ms Latency</div>
            </div>
            <div className="bg-white/[0.03] rounded-xl p-4 text-center">
              <Gauge size={16} className="mx-auto mb-2 text-orange-400" />
              <div className="text-2xl font-bold text-white">{results[0].jitter}</div>
              <div className="text-xs text-brand-muted">ms Jitter</div>
            </div>
            <div className="bg-white/[0.03] rounded-xl p-4 text-center">
              <AlertTriangle size={16} className="mx-auto mb-2 text-brand-muted" />
              <div className="text-2xl font-bold text-white">{results[0].loss}%</div>
              <div className="text-xs text-brand-muted">Packet Loss</div>
            </div>
          </div>
        )}
      </div>

      {/* History */}
      <div className="bg-brand-card border border-brand-border rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-brand-border">
          <h3 className="text-sm font-semibold text-white">Test History</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-brand-border">
              <th className="text-left px-5 py-2 text-[10px] font-semibold text-brand-muted uppercase">Path</th>
              <th className="text-left px-5 py-2 text-[10px] font-semibold text-brand-muted uppercase">Download</th>
              <th className="text-left px-5 py-2 text-[10px] font-semibold text-brand-muted uppercase">Upload</th>
              <th className="text-left px-5 py-2 text-[10px] font-semibold text-brand-muted uppercase">Latency</th>
              <th className="text-left px-5 py-2 text-[10px] font-semibold text-brand-muted uppercase">Jitter</th>
              <th className="text-left px-5 py-2 text-[10px] font-semibold text-brand-muted uppercase">Time</th>
            </tr>
          </thead>
          <tbody>
            {results.map(r => (
              <tr key={r.id} className="border-b border-brand-border/30 hover:bg-white/[0.02]">
                <td className="px-5 py-2 text-xs text-white">{r.from}</td>
                <td className="px-5 py-2 text-xs text-status-online font-mono">{r.download} Mbps</td>
                <td className="px-5 py-2 text-xs text-blue-400 font-mono">{r.upload} Mbps</td>
                <td className="px-5 py-2 text-xs text-brand-yellow font-mono">{r.latency} ms</td>
                <td className="px-5 py-2 text-xs text-brand-muted font-mono">{r.jitter} ms</td>
                <td className="px-5 py-2 text-xs text-brand-muted">{new Date(r.timestamp).toLocaleTimeString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
