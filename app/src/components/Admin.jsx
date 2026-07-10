import React, { useState, useEffect } from 'react';
import { Lock, Eye, Trash2, LogOut, ArrowLeft, RefreshCw, Mail, AlertCircle, CheckCircle } from 'lucide-react';

export default function Admin() {
  const [passphrase, setPassphrase] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

  // Attempt login via JWT + Bcrypt endpoint
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!passphrase.trim()) return;

    setLoading(true);
    setErrorMsg('');

    try {
      // 1. Post to login endpoint
      const response = await fetch(`${apiBase}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ passphrase })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Access failed. Invalid credentials.');
      }

      const token = data.token;
      sessionStorage.setItem('adminToken', token);

      // 2. Fetch messages using JWT token
      const msgResponse = await fetch(`${apiBase}/api/contact/messages`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!msgResponse.ok) {
        throw new Error('Authorized access rejected by security headers.');
      }

      const msgData = await msgResponse.json();
      setMessages(msgData);
      setIsAuthenticated(true);
    } catch (err) {
      setErrorMsg(err.message || 'Access failed.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch messages if token already exists in session on mount
  useEffect(() => {
    const savedToken = sessionStorage.getItem('adminToken');
    if (savedToken) {
      const autoLogin = async () => {
        try {
          const response = await fetch(`${apiBase}/api/contact/messages`, {
            headers: {
              'Authorization': `Bearer ${savedToken}`
            }
          });
          if (response.ok) {
            const data = await response.json();
            setMessages(data);
            setIsAuthenticated(true);
          } else {
            sessionStorage.removeItem('adminToken');
          }
        } catch (e) {
          sessionStorage.removeItem('adminToken');
        }
      };
      autoLogin();
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    setMessages([]);
    setPassphrase('');
    setSuccessMsg('');
    setErrorMsg('');
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const token = sessionStorage.getItem('adminToken');
      const response = await fetch(`${apiBase}/api/contact/messages/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete message.');
      }

      setMessages((prev) => prev.filter((m) => m._id !== id));
      setSuccessMsg('Message deleted successfully.');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="bg-slate-955 text-slate-100 min-h-screen relative overflow-hidden font-sans">
      {/* Background glow orb */}
      <div className="absolute top-[10%] left-[10%] w-96 h-96 rounded-full bg-blue-900/10 blur-[130px] pointer-events-none animate-float-1" />
      <div className="absolute bottom-[10%] right-[10%] w-[450px] h-[450px] rounded-full bg-cyan-900/10 blur-[150px] pointer-events-none animate-float-2" />

      {/* Symmetrical Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-12 relative z-10">
        
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-16">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-404 hover:text-cyan-400 transition-colors uppercase tracking-wider font-mono"
          >
            <ArrowLeft size={16} />
            Back to Site
          </a>
          
          <h2 className="font-heading font-black text-xl tracking-widest text-white">
            ADMIN PORTAL
          </h2>

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500 hover:text-white border border-red-500/20 text-red-405 text-xs font-bold transition-all uppercase tracking-wider cursor-pointer"
            >
              <LogOut size={14} />
              Logout
            </button>
          ) : (
            <div className="w-24" />
          )}
        </div>

        {/* LOGIN GATE SCREEN */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto mt-20">
            <div className="p-8 md:p-10 rounded-3xl glass-card relative">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-500" />
              
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Lock size={32} />
                </div>
              </div>
              
              <h3 className="font-heading font-bold text-2xl text-white text-center mb-2">Restricted Access</h3>
              <p className="font-sans text-xs md:text-sm text-slate-405 text-center mb-8 font-light">
                Please enter your administrator passphrase to fetch contact messages.
              </p>

              <form onSubmit={handleLoginSubmit} className="space-y-6">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-550 uppercase tracking-widest mb-2.5 font-mono">Passphrase</label>
                  <input
                    type="password"
                    placeholder="Enter passphrase"
                    value={passphrase}
                    onChange={(e) => setPassphrase(e.target.value)}
                    required
                    className="w-full px-4 py-3.5 bg-slate-900/50 rounded-xl border border-slate-800 outline-none text-white text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all placeholder-zinc-650"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4.5 rounded-xl font-bold text-white bg-cyan-600 hover:bg-cyan-550 transition-all shadow-[0_0_30px_rgba(6,182,212,0.25)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 cursor-pointer uppercase tracking-wider text-sm font-mono"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="animate-spin" size={16} />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      <Eye size={16} />
                      Access Logs
                    </>
                  )}
                </button>

                {errorMsg && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center gap-2.5 mt-4">
                    <AlertCircle size={16} />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        ) : (
          /* ADMIN DASHBOARD WORKSPACE */
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-black text-3xl text-white">Contact Form Messages</h3>
                <p className="font-sans text-sm text-slate-400 font-light mt-1">
                  Manage inquiries and contact requests sent from the portfolio.
                </p>
              </div>
              <div className="px-4 py-2 rounded-xl bg-cyan-600/10 border border-cyan-600/20 text-xs font-semibold text-cyan-400 font-mono flex items-center gap-2">
                <Mail size={14} />
                {messages.length} Message(s) Logged
              </div>
            </div>

            {/* Notification alert states */}
            {successMsg && (
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold flex items-center gap-2.5">
                <CheckCircle size={16} />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center gap-2.5">
                <AlertCircle size={16} />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Message Table */}
            <div className="rounded-3xl overflow-hidden glass-card shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-900 bg-slate-900/20 text-zinc-500 text-xs font-bold uppercase tracking-wider font-mono">
                      <th className="px-8 py-5">Sender</th>
                      <th className="px-8 py-5">Email Address</th>
                      <th className="px-8 py-5">Message Log</th>
                      <th className="px-8 py-5">Received At</th>
                      <th className="px-8 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900/60 font-sans text-sm text-slate-300">
                    {messages.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="px-8 py-16 text-center text-zinc-600 font-light">
                          No messages logged in database yet.
                        </td>
                      </tr>
                    ) : (
                      messages.map((msg) => (
                        <tr key={msg._id} className="hover:bg-slate-900/10 transition-colors">
                          <td className="px-8 py-6 font-bold text-white whitespace-nowrap">{msg.name}</td>
                          <td className="px-8 py-6 font-mono text-cyan-400/80">{msg.email}</td>
                          <td className="px-8 py-6 max-w-sm break-words leading-relaxed font-light text-slate-355">{msg.message}</td>
                          <td className="px-8 py-6 whitespace-nowrap text-zinc-500 font-mono text-xs">
                            {new Date(msg.createdAt).toLocaleString()}
                          </td>
                          <td className="px-8 py-6 text-right whitespace-nowrap">
                            <button
                              onClick={() => handleDeleteMessage(msg._id)}
                              className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500 hover:text-white border border-red-500/20 text-red-400 transition-all cursor-pointer inline-flex items-center justify-center"
                              title="Delete Message"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
