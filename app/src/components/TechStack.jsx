import React, { useState, useRef, useEffect } from 'react';
import { Terminal, FileCode } from 'lucide-react';

const skillTabs = [
  {
    name: 'Frontend',
    filename: 'Frontend.json',
    language: 'JSON',
    items: ['React JS', 'JavaScript', 'HTML & CSS'],
  },
  {
    name: 'Backend & APIs',
    filename: 'Backend.js',
    language: 'JS',
    items: ['Node JS', 'Express JS', 'REST API', 'WebSocket', 'Mongoose', 'Redis'],
  },
  {
    name: 'Systems & Logic',
    filename: 'Systems.cpp',
    language: 'C++',
    items: ['C++', 'Python', 'Socket Programming', 'OOPs Concepts'],
  },
];

export default function TechStack() {
  const [activeTab, setActiveTab] = useState(0);
  const [terminalMode, setTerminalMode] = useState('code'); // 'code' or 'shell'
  const currentTab = skillTabs[activeTab];

  // Shell history state
  const [shellHistory, setShellHistory] = useState([
    { type: 'output', text: "Welcome to Akash's Interactive Shell v1.0.0." },
    { type: 'output', text: 'Type "help" to view list of available core commands.' },
  ]);
  const [shellInput, setShellInput] = useState('');
  const shellEndRef = useRef(null);

  useEffect(() => {
    if (shellEndRef.current) {
      shellEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [shellHistory]);

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const command = shellInput.trim();
    if (!command) return;

    const lowerCmd = command.toLowerCase();
    const parts = lowerCmd.split(' ');
    const mainCommand = parts[0];
    const arg = parts[1];

    let responseLines = [];

    switch (mainCommand) {
      case 'help':
        responseLines = [
          'Available commands:',
          '  ls               List files in workspace',
          '  cat [file]       Print contents of a workspace file',
          '  contact          Display professional contact links',
          '  clear            Clear terminal screen history',
          '  help             Display this help summary'
        ];
        break;
      case 'ls':
        responseLines = ['Frontend.json    Backend.js    Systems.cpp'];
        break;
      case 'cat':
        if (!arg) {
          responseLines = ['Usage: cat [filename] (e.g. cat Frontend.json)'];
        } else if (arg === 'frontend.json') {
          responseLines = [
            '{',
            '  "FrontendStack": [',
            '    "React JS",',
            '    "JavaScript",',
            '    "HTML & CSS"',
            '  ]',
            '}'
          ];
        } else if (arg === 'backend.js') {
          responseLines = [
            'const backendStack = [',
            '  "Node JS",',
            '  "Express JS",',
            '  "REST API",',
            '  "WebSocket",',
            '  "Mongoose",',
            '  "Redis"',
            '];'
          ];
        } else if (arg === 'systems.cpp') {
          responseLines = [
            '#include <iostream>',
            'using namespace std;',
            '',
            'const string systemsStack[] = {',
            '  "C++",',
            '  "Python",',
            '  "Socket Programming",',
            '  "OOPs Concepts"',
            '};'
          ];
        } else {
          responseLines = [`cat: ${arg}: No such file in workspace. Try "ls"`];
        }
        break;
      case 'contact':
        responseLines = [
          'Email: akashroy73826@gmail.com',
          'LinkedIn: linkedin.com/in/akash-roy-961348389',
          'Instagram: instagram.com/_akash__roy_143',
          'Side Startup: giftalchemy.com'
        ];
        break;
      case 'clear':
        setShellHistory([]);
        setShellInput('');
        return;
      default:
        responseLines = [`bash: command not found: ${command}. Type "help" for options.`];
        break;
    }

    setShellHistory((prev) => [
      ...prev,
      { type: 'input', text: command },
      ...responseLines.map((line) => ({ type: 'output', text: line })),
    ]);
    setShellInput('');
  };

  const selectFile = (idx) => {
    setActiveTab(idx);
    setTerminalMode('code');
  };

  return (
    <section id="tech" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Background ambient orbs */}
      <div className="absolute top-[30%] right-[5%] w-72 h-72 rounded-full bg-cyan-950/10 blur-[100px] pointer-events-none animate-float-1" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest block mb-3 font-mono">02 / Skills</span>
          <h2 className="font-heading font-black text-4xl md:text-6xl text-white tracking-normal leading-normal">
            My Tech Stack
          </h2>
          <div className="w-16 h-1 bg-cyan-500 rounded mt-5 mx-auto" />
        </div>

        {/* Interactive Terminal Component - Removed override borders */}
        <div className="w-full rounded-3xl overflow-hidden font-mono text-base leading-relaxed glass-card shadow-2xl">
          
          {/* Terminal Window Top Bar */}
          <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-900 bg-slate-900/40">
            {/* Window buttons */}
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3.5 h-3.5 rounded-full bg-green-500/80 inline-block" />
            </div>
            
            {/* Terminal Title */}
            <div className="flex items-center gap-2 text-zinc-550 text-xs md:text-sm">
              <Terminal size={16} className="text-cyan-500/80" />
              <span>bash - akash@iitg-core</span>
            </div>

            <div className="w-16" />
          </div>

          <div className="flex flex-col md:flex-row min-h-[400px]">
            {/* Sidebar Workspace */}
            <div className="w-full md:w-[260px] bg-slate-950/40 border-r border-slate-900/60 p-6 space-y-2 shrink-0">
              <p className="text-[11px] font-bold tracking-widest text-zinc-650 uppercase px-3.5 mb-4 font-mono">
                Workspace Files
              </p>
              
              <div className="space-y-1.5">
                {skillTabs.map((tab, idx) => (
                  <button
                    key={tab.name}
                    onClick={() => selectFile(idx)}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all text-left text-sm font-semibold cursor-pointer ${
                      activeTab === idx && terminalMode === 'code'
                        ? 'bg-cyan-600/10 text-cyan-400 border-l-2 border-cyan-500'
                        : 'text-zinc-550 hover:bg-slate-900/20 hover:text-zinc-300'
                    }`}
                  >
                    <FileCode size={16} className={activeTab === idx && terminalMode === 'code' ? 'text-cyan-400' : 'text-zinc-555'} />
                    {tab.filename}
                  </button>
                ))}
              </div>

              {/* Shell Trigger in Sidebar */}
              <div className="pt-4 border-t border-slate-900/60 mt-4">
                <button
                  onClick={() => setTerminalMode('shell')}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all text-left text-sm font-semibold cursor-pointer ${
                    terminalMode === 'shell'
                      ? 'bg-cyan-600/10 text-cyan-400 border-l-2 border-cyan-500'
                      : 'text-zinc-550 hover:bg-slate-900/20 hover:text-zinc-300'
                  }`}
                >
                  <Terminal size={16} className={terminalMode === 'shell' ? 'text-cyan-400' : 'text-zinc-550'} />
                  <span>Interactive Shell</span>
                </button>
              </div>
            </div>

            {/* Main Window Area */}
            <div className="flex-1 p-8 md:p-10 relative flex flex-col justify-between h-[420px] md:h-auto overflow-hidden">
              
              {/* Header Mode Tabs */}
              <div className="absolute top-5 right-6 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-zinc-600 font-mono">
                <button
                  onClick={() => setTerminalMode('code')}
                  className={`hover:text-cyan-400 cursor-pointer ${terminalMode === 'code' ? 'text-cyan-400 font-bold border-b border-cyan-500 pb-0.5' : ''}`}
                >
                  Source Code
                </button>
                <button
                  onClick={() => setTerminalMode('shell')}
                  className={`hover:text-cyan-400 cursor-pointer ${terminalMode === 'shell' ? 'text-cyan-400 font-bold border-b border-cyan-500 pb-0.5' : ''}`}
                >
                  Interactive Shell
                </button>
              </div>

              {terminalMode === 'code' ? (
                /* CODE PRINT MODE */
                <div className="space-y-6 text-sm md:text-base lg:text-lg flex-1">
                  <div>
                    <span className="text-zinc-500">const</span>{' '}
                    <span className="text-cyan-400">{currentTab.name.toLowerCase().replace(/[^a-z]/g, '')}Stack</span>{' '}
                    <span className="text-zinc-550">=</span>{' '}
                    <span className="text-zinc-400">[</span>
                  </div>

                  <div className="pl-8 space-y-3.5">
                    {currentTab.items.map((item, index) => (
                      <div key={item} className="flex items-center gap-3.5 max-w-md group">
                        <span className="text-zinc-650 select-none text-xs md:text-sm w-5 font-mono">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-cyan-300 font-semibold">"{item}"</span>
                        {index < currentTab.items.length - 1 && (
                          <span className="text-zinc-550">,</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div>
                    <span className="text-zinc-400">];</span>
                  </div>
                </div>
              ) : (
                /* INTERACTIVE SHELL MODE */
                <div className="flex-1 flex flex-col justify-between h-full overflow-hidden pt-8">
                  {/* Shell Output Log */}
                  <div className="flex-1 overflow-y-auto space-y-2.5 pr-2 font-mono text-xs md:text-sm text-slate-350 select-text">
                    {shellHistory.map((line, idx) => (
                      <div key={idx}>
                        {line.type === 'input' ? (
                          <div className="flex items-center gap-2">
                            <span className="text-slate-500 font-bold">akash@iitg:~$</span>
                            <span className="text-white font-semibold">{line.text}</span>
                          </div>
                        ) : (
                          <div className="text-cyan-400/80 whitespace-pre-wrap leading-relaxed">{line.text}</div>
                        )}
                      </div>
                    ))}
                    <div ref={shellEndRef} />
                  </div>

                  {/* Shell Prompt Form */}
                  <form onSubmit={handleCommandSubmit} className="flex items-center gap-2.5 pt-4 border-t border-slate-900/60 mt-4 shrink-0 font-mono text-xs md:text-sm">
                    <span className="text-slate-500 font-bold shrink-0">akash@iitg:~$</span>
                    <input
                      type="text"
                      value={shellInput}
                      onChange={(e) => setShellInput(e.target.value)}
                      placeholder="Type a command (e.g. 'help', 'ls', 'contact')..."
                      className="flex-1 bg-transparent border-none outline-none text-cyan-300 caret-cyan-400 font-bold placeholder-zinc-700"
                      autoFocus
                    />
                  </form>
                </div>
              )}

              {/* Console Logs Footer (only shows in code mode) */}
              {terminalMode === 'code' && (
                <div className="mt-12 pt-6 border-t border-slate-905/60 flex items-center justify-between text-xs md:text-sm shrink-0">
                  <div className="flex items-center gap-2.5 text-cyan-500/80">
                    <span className="animate-pulse font-bold">&gt;</span>
                    <span>Compilation success. Stack initialized.</span>
                  </div>
                  <span className="text-zinc-650 font-mono">UTF-8</span>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
