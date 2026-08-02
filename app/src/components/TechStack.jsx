import React, { useState, useRef, useEffect } from 'react';
import { Terminal, FileCode, Folder, ChevronDown, ChevronRight, Play, Cpu, Server, Laptop } from 'lucide-react';

const files = [
  {
    name: 'React.jsx',
    path: 'frontend/React.jsx',
    lang: 'javascript',
    icon: <Laptop size={14} className="text-cyan-400" />,
    code: `import React, { useState, useEffect } from 'react';

// Akash's Frontend Engine Hook
export function useSystemsState(initial = {}) {
  const [state, setState] = useState(initial);
  
  useEffect(() => {
    console.log("akash.dev: UI engine rendered successfully.");
  }, [state]);

  return [state, setState];
}`
  },
  {
    name: 'Express.js',
    path: 'backend/Express.js',
    lang: 'javascript',
    icon: <Server size={14} className="text-emerald-400" />,
    code: `import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Real-Time Request Security Gateway
router.use((req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: "Access Denied" });

  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(403).json({ error: "Invalid Token Signature" });
  }
});`
  },
  {
    name: 'Algorithm.cpp',
    path: 'systems/Algorithm.cpp',
    lang: 'cpp',
    icon: <Cpu size={14} className="text-purple-400" />,
    code: `#include <iostream>
#include <vector>

using namespace std;

// Akash's High-Performance Core Search
template <typename T>
int binarySearch(const vector<T>& arr, T target) {
    int low = 0, high = arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`
  }
];

export default function TechStack() {
  const [activeFileIdx, setActiveFileIdx] = useState(0);
  const [terminalMode, setTerminalMode] = useState('code'); // 'code' or 'shell'
  const currentFile = files[activeFileIdx];

  // Shell history state
  const [shellHistory, setShellHistory] = useState([
    { type: 'output', text: "Welcome to Akash's Interactive Shell v2.1.0." },
    { type: 'output', text: 'Type "help" to view core command registry.' },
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
        responseLines = ['React.jsx    Express.js    Algorithm.cpp'];
        break;
      case 'cat':
        if (!arg) {
          responseLines = ['Usage: cat [filename] (e.g. cat React.jsx)'];
        } else if (arg === 'react.jsx') {
          responseLines = files[0].code.split('\n');
        } else if (arg === 'express.js') {
          responseLines = files[1].code.split('\n');
        } else if (arg === 'algorithm.cpp') {
          responseLines = files[2].code.split('\n');
        } else {
          responseLines = [`cat: ${arg}: No such file in workspace. Try "ls"`];
        }
        break;
      case 'contact':
        responseLines = [
          'Email: akashroy73826@gmail.com',
          'LinkedIn: linkedin.com/in/akash-roy-961348389',
          'Instagram: instagram.com/_akash__roy_143',
          'Side Startup: ankasurprise.in'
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
    setActiveFileIdx(idx);
    setTerminalMode('code');
  };

  // Convert code block into array of lines for visual index rendering
  const codeLines = currentFile.code.split('\n');

  return (
    <section id="tech" className="py-32 bg-[#030014] relative overflow-hidden">
      {/* Background ambient orbs */}
      <div className="absolute top-[30%] right-[5%] w-72 h-72 rounded-full bg-cyan-950/10 blur-[100px] pointer-events-none animate-float-1" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest block mb-3 font-mono">02 / Workspace</span>
          <h2 className="font-heading font-black text-4xl md:text-6xl text-white tracking-normal leading-normal">
            Tech Workspace
          </h2>
          <div className="w-16 h-1 bg-cyan-500 rounded mt-5 mx-auto" />
        </div>

        {/* IDE Simulator Panel */}
        <div className="w-full rounded-2xl overflow-hidden font-mono text-xs md:text-sm leading-relaxed glass-card shadow-2xl">
          
          {/* Top IDE Window Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-slate-900/60 bg-slate-900/20">
            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/60 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/60 inline-block" />
            </div>
            
            {/* Title / Current open tab */}
            <div className="flex items-center gap-2 text-zinc-550 text-[11px] font-bold tracking-widest uppercase">
              <FileCode size={13} className="text-cyan-500/80" />
              <span>Workspace IDE - akash@iitg-core</span>
            </div>

            <div className="w-12" />
          </div>

          <div className="flex flex-col md:flex-row min-h-[420px]">
            
            {/* Left Folder File Tree Sidebar */}
            <div className="w-full md:w-[240px] bg-slate-950/20 border-r border-slate-900/60 p-5 space-y-3 shrink-0">
              
              <div className="flex items-center gap-1.5 text-zinc-550 text-[10px] font-bold uppercase tracking-widest px-2">
                <ChevronDown size={14} />
                <span>portfolio-project</span>
              </div>
              
              {/* File Tree List */}
              <div className="pl-3 space-y-1">
                {/* Frontend Folder */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 px-2 py-1 text-slate-400 font-semibold text-xs">
                    <Folder size={13} className="text-cyan-500/70" />
                    <span>frontend</span>
                  </div>
                  <div className="pl-4">
                    <button
                      onClick={() => selectFile(0)}
                      className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer ${
                        activeFileIdx === 0 && terminalMode === 'code'
                          ? 'bg-cyan-600/10 text-cyan-400 border-l border-cyan-500'
                          : 'text-zinc-500 hover:bg-slate-900/20 hover:text-zinc-300'
                      }`}
                    >
                      <FileCode size={12} />
                      React.jsx
                    </button>
                  </div>
                </div>

                {/* Backend Folder */}
                <div className="space-y-1 pt-1.5">
                  <div className="flex items-center gap-2 px-2 py-1 text-slate-400 font-semibold text-xs">
                    <Folder size={13} className="text-emerald-500/70" />
                    <span>backend</span>
                  </div>
                  <div className="pl-4">
                    <button
                      onClick={() => selectFile(1)}
                      className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer ${
                        activeFileIdx === 1 && terminalMode === 'code'
                          ? 'bg-cyan-600/10 text-cyan-400 border-l border-cyan-500'
                          : 'text-zinc-500 hover:bg-slate-900/20 hover:text-zinc-300'
                      }`}
                    >
                      <FileCode size={12} />
                      Express.js
                    </button>
                  </div>
                </div>

                {/* Systems Folder */}
                <div className="space-y-1 pt-1.5">
                  <div className="flex items-center gap-2 px-2 py-1 text-slate-400 font-semibold text-xs">
                    <Folder size={13} className="text-purple-500/70" />
                    <span>systems</span>
                  </div>
                  <div className="pl-4">
                    <button
                      onClick={() => selectFile(2)}
                      className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer ${
                        activeFileIdx === 2 && terminalMode === 'code'
                          ? 'bg-cyan-600/10 text-cyan-400 border-l border-cyan-500'
                          : 'text-zinc-500 hover:bg-slate-900/20 hover:text-zinc-300'
                      }`}
                    >
                      <FileCode size={12} />
                      Algorithm.cpp
                    </button>
                  </div>
                </div>

              </div>

              {/* Console Trigger Node */}
              <div className="pt-4 border-t border-slate-900/60 mt-4">
                <button
                  onClick={() => setTerminalMode('shell')}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-xs font-semibold transition-all cursor-pointer ${
                    terminalMode === 'shell'
                      ? 'bg-purple-600/10 text-purple-400 border-l border-purple-500'
                      : 'text-zinc-500 hover:bg-slate-900/20 hover:text-zinc-300'
                  }`}
                >
                  <Terminal size={13} className={terminalMode === 'shell' ? 'text-purple-400' : 'text-zinc-500'} />
                  <span>Interactive Shell</span>
                </button>
              </div>

            </div>

            {/* Code Workspace Editor Panel */}
            <div className="flex-1 p-6 md:p-8 relative flex flex-col justify-between h-[450px] md:h-auto overflow-hidden bg-[#040118]/45">
              
              {/* Top editor tabs */}
              <div className="absolute top-4 right-6 flex items-center gap-4 text-[10px] font-bold uppercase tracking-wider text-zinc-600 font-mono">
                <button
                  onClick={() => setTerminalMode('code')}
                  className={`hover:text-cyan-400 cursor-pointer ${terminalMode === 'code' ? 'text-cyan-400 border-b border-cyan-500 pb-0.5' : ''}`}
                >
                  file_editor
                </button>
                <button
                  onClick={() => setTerminalMode('shell')}
                  className={`hover:text-purple-400 cursor-pointer ${terminalMode === 'shell' ? 'text-purple-400 border-b border-purple-500 pb-0.5' : ''}`}
                >
                  terminal_shell
                </button>
              </div>

              {terminalMode === 'code' ? (
                /* SYNTAX HIGHLIGHTED CODE COMPONENT */
                <div className="flex-1 font-mono text-[11px] md:text-xs text-slate-350 pr-2 overflow-y-auto leading-relaxed select-text space-y-1 pt-6">
                  {codeLines.map((line, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      {/* Line Number index */}
                      <span className="text-zinc-650 select-none text-[10px] w-6 text-right font-mono pr-1.5 border-r border-slate-900">
                        {idx + 1}
                      </span>
                      
                      {/* Code string parsing block */}
                      <pre className="flex-1 whitespace-pre-wrap font-sans font-light">
                        {/* 
                          Basic custom syntax highlight stubs to render beautiful colors!
                        */}
                        {line.split(' ').map((word, wIdx) => {
                          let style = "text-slate-300";
                          if (word.startsWith('"') || word.startsWith('`') || word.startsWith("'")) style = "text-orange-300";
                          else if (['const', 'let', 'export', 'import', 'from', 'function', 'class', 'typename', 'template', 'return', 'if', 'else', 'while', 'using', 'namespace', 'struct'].includes(word.replace(/[^a-z]/gi, ''))) style = "text-purple-400 font-semibold";
                          else if (['useState', 'useEffect', 'console', 'log', 'binarySearch', 'connect', 'listen', 'use'].includes(word.replace(/[^a-z]/gi, ''))) style = "text-cyan-400";
                          else if (word.startsWith('//')) style = "text-zinc-550 italic";
                          else if (word.startsWith('#')) style = "text-emerald-500 font-semibold";
                          
                          return <span key={wIdx} className={`${style} mr-1`}>{word}</span>;
                        })}
                      </pre>
                    </div>
                  ))}
                </div>
              ) : (
                /* INTERACTIVE SHELL COMPONENT */
                <div className="flex-1 flex flex-col justify-between h-full overflow-hidden pt-6">
                  
                  {/* Console History list */}
                  <div className="flex-1 overflow-y-auto space-y-2.5 pr-2 font-mono text-[11px] md:text-xs text-slate-400 select-text">
                    {shellHistory.map((line, idx) => (
                      <div key={idx}>
                        {line.type === 'input' ? (
                          <div className="flex items-center gap-2">
                            <span className="text-slate-500 font-bold">akash@iitg:~$</span>
                            <span className="text-white font-semibold">{line.text}</span>
                          </div>
                        ) : (
                          <div className="text-cyan-400/90 whitespace-pre-wrap leading-relaxed">{line.text}</div>
                        )}
                      </div>
                    ))}
                    <div ref={shellEndRef} />
                  </div>

                  {/* Terminal input form */}
                  <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 pt-3 border-t border-slate-900/60 mt-3 shrink-0 font-mono text-[11px] md:text-xs">
                    <span className="text-slate-500 font-bold shrink-0">akash@iitg:~$</span>
                    <input
                      type="text"
                      value={shellInput}
                      onChange={(e) => setShellInput(e.target.value)}
                      placeholder="Type commands (e.g. 'help', 'ls', 'cat React.jsx')..."
                      className="flex-1 bg-transparent border-none outline-none text-cyan-300 caret-cyan-400 font-bold placeholder-zinc-750"
                      autoFocus
                    />
                  </form>
                </div>
              )}

              {/* IDE Console bottom status footer */}
              {terminalMode === 'code' && (
                <div className="mt-8 pt-4 border-t border-slate-900/60 flex items-center justify-between text-[10px] text-slate-550 shrink-0">
                  <div className="flex items-center gap-1.5 text-cyan-400/90">
                    <Play size={10} className="fill-cyan-400/80" />
                    <span>Compiling node: {currentFile.name} success</span>
                  </div>
                  <span>Line {codeLines.length}, Col 1 • UTF-8</span>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
