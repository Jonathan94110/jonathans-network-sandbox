import { useState } from 'react';
import { Wifi, Clock, Shield, Globe, Eye } from 'lucide-react';

export default function CaptivePortal() {
  const [preview, setPreview] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Captive Portal</h1>
        <p className="text-sm text-brand-muted mt-1">Guest WiFi landing page — CORP-Guest (VLAN 30)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portal settings */}
        <div className="space-y-4">
          <div className="bg-brand-card border border-brand-border rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Portal Configuration</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-brand-muted mb-1 block">Portal Title</label>
                <input defaultValue="Welcome to CORP Guest WiFi" className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none" />
              </div>
              <div>
                <label className="text-xs text-brand-muted mb-1 block">Welcome Message</label>
                <textarea defaultValue="Connect to our guest network for internet access. Please accept the terms of use to continue." rows={3} className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-brand-muted mb-1 block">Session Timeout</label>
                  <select defaultValue="8" className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
                    <option value="4">4 hours</option><option value="8">8 hours</option><option value="12">12 hours</option><option value="24">24 hours</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-brand-muted mb-1 block">Bandwidth Cap</label>
                  <select defaultValue="25" className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
                    <option value="10">10 Mbps</option><option value="25">25 Mbps</option><option value="50">50 Mbps</option><option value="100">100 Mbps</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-brand-muted mb-1 block">Authentication</label>
                <select defaultValue="accept" className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-sm text-white focus:border-brand-yellow outline-none">
                  <option value="accept">Accept Terms Only</option><option value="password">Password Required</option><option value="email">Email Registration</option><option value="social">Social Login</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-brand-card border border-brand-border rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Portal Statistics</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/[0.03] rounded-lg p-3 text-center">
                <div className="text-xl font-bold text-brand-yellow">23</div>
                <div className="text-[10px] text-brand-muted">Active Sessions</div>
              </div>
              <div className="bg-white/[0.03] rounded-lg p-3 text-center">
                <div className="text-xl font-bold text-white">142</div>
                <div className="text-[10px] text-brand-muted">Today's Logins</div>
              </div>
              <div className="bg-white/[0.03] rounded-lg p-3 text-center">
                <div className="text-xl font-bold text-white">8h</div>
                <div className="text-[10px] text-brand-muted">Session Limit</div>
              </div>
              <div className="bg-white/[0.03] rounded-lg p-3 text-center">
                <div className="text-xl font-bold text-white">25 Mbps</div>
                <div className="text-[10px] text-brand-muted">Bandwidth Cap</div>
              </div>
            </div>
          </div>
        </div>

        {/* Portal preview */}
        <div className="bg-brand-card border border-brand-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2"><Eye size={14} className="text-brand-yellow" /> Portal Preview</h3>
          </div>
          <div className="bg-gradient-to-b from-[#1a1a2e] to-[#0a0a0a] border border-brand-border rounded-xl p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-brand-yellow/20 flex items-center justify-center mx-auto mb-4">
              <Wifi size={28} className="text-brand-yellow" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Welcome to CORP Guest WiFi</h2>
            <p className="text-sm text-brand-muted mb-6 max-w-xs mx-auto">Connect to our guest network for internet access. Please accept the terms of use to continue.</p>
            <div className="space-y-3 max-w-xs mx-auto">
              <div className="flex items-center gap-2 text-xs text-brand-muted bg-white/5 rounded-lg p-3">
                <Clock size={14} className="text-brand-yellow shrink-0" />
                <span>Session expires after 8 hours</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-brand-muted bg-white/5 rounded-lg p-3">
                <Shield size={14} className="text-brand-yellow shrink-0" />
                <span>Internet access only — corporate network isolated</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-brand-muted bg-white/5 rounded-lg p-3">
                <Globe size={14} className="text-brand-yellow shrink-0" />
                <span>Bandwidth limited to 25 Mbps</span>
              </div>
              <label className="flex items-center gap-2 text-xs text-brand-muted mt-4">
                <input type="checkbox" className="accent-[#FFD600]" />
                I accept the Terms of Use and Privacy Policy
              </label>
              <button className="w-full py-3 bg-brand-yellow text-brand-black font-bold rounded-lg text-sm hover:bg-brand-yellow-light transition-colors cursor-pointer">
                Connect to WiFi
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
