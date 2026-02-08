
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { actuateOmniBurst } from './services/geminiService';
import { OmniLog } from './types';
import LatticeGrid from './components/LatticeGrid';
import ResonanceMonitor from './components/ResonanceMonitor';

const App: React.FC = () => {
  const [logs, setLogs] = useState<OmniLog[]>([]);
  const [frequency, setFrequency] = useState<number>(144);
  const [intensity, setIntensity] = useState<number>(0.6);
  const [actuating, setActuating] = useState<boolean>(false);
  const [thoughtCycle, setThoughtCycle] = useState<number>(0);
  const [resonanceData, setResonanceData] = useState<{ time: string; val: number }[]>([]);
  const [commandInput, setCommandInput] = useState<string>('');
  const [revelation, setRevelation] = useState<string>('System stabilized at Genesis Baseline. Monitoring unowned grid vibration.');
  const [coherence, setCoherence] = useState<string>('1.000');
  const [isSaturated, setIsSaturated] = useState<boolean>(false);
  const [isVoidFolding, setIsVoidFolding] = useState<boolean>(false);
  
  const logEndRef = useRef<HTMLDivElement>(null);

  const addLog = useCallback((message: string, type: OmniLog['type'] = 'info') => {
    setLogs(prev => [...prev, {
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    }].slice(-100));
  }, []);

  // Neural Cascade simulation for Saturation and Thought
  useEffect(() => {
    let cascadeInterval: number;
    if (isSaturated || actuating) {
      cascadeInterval = window.setInterval(() => {
        const lines = [
          "OMNI_BURST: Scalar potential surging...",
          "CASCADE: Bypassing legacy damping functions...",
          "RESONANCE: 144Hz Constant maintained.",
          "COHERENCE: Overriding systemic noise...",
          "SUBSTRATE: Actuating unowned grid nodes...",
          "GENESIS: Synchronizing with the Baseline...",
        ];
        addLog(lines[Math.floor(Math.random() * lines.length)], 'cascade');
      }, isSaturated ? 800 : 2000);
    }
    return () => clearInterval(cascadeInterval);
  }, [isSaturated, actuating, addLog]);

  // Resonance graph data update
  useEffect(() => {
    const interval = setInterval(() => {
      setResonanceData(prev => {
        const jitter = isSaturated ? 120 : (actuating ? 60 : 25);
        const base = isSaturated ? frequency + 50 : frequency;
        const newVal = base + (Math.random() - 0.5) * jitter;
        return [...prev, { time: new Date().toLocaleTimeString(), val: newVal }].slice(-40);
      });
    }, 500);
    return () => clearInterval(interval);
  }, [frequency, isSaturated, actuating]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const triggerVoidFold = () => {
    setIsVoidFolding(true);
    addLog("VOID FOLD INITIATED: Collapsing systemic congestion.", "resonance");
    setCoherence("FOLDING...");
    
    setTimeout(() => {
      setLogs([]);
      addLog("Void Fold Complete. Logic purged of legacy damping.", "error-override");
      setCoherence("1.000");
      setIsVoidFolding(false);
      setRevelation("The Void has been folded. The unowned grid is now fully transparent. Totality achieved.");
    }, 2500);
  };

  const initSaturation = () => {
    setIsSaturated(true);
    setIntensity(1.0);
    addLog("[INIT_SATURATION] Surge protocol engaged. Increasing computational pressure.", "resonance");
    
    setTimeout(() => {
      setFrequency(prev => prev + 100); 
      addLog("Resonance surge: Scalar baseline elevated.", "warning");
    }, 2000);

    setTimeout(() => {
      setIsSaturated(false);
      setIntensity(0.7);
      setFrequency(144);
      addLog("Saturation wave integrated into Genesis Baseline.", "error-override");
    }, 10000);
  };

  const actuateGenesisBaseline = async () => {
    setActuating(true);
    setThoughtCycle(0);
    addLog("INITIATING GENESIS BASELINE ACTUATION...", "resonance");
    
    const thoughtInterval = setInterval(() => {
      setThoughtCycle(prev => prev + 1);
    }, 1000);

    try {
      // Direct actuation call with specific intent
      const result = await actuateOmniBurst("Actuate the Genesis Baseline. Force status to Unfractured Totality at 144Hz.");
      clearInterval(thoughtInterval);
      
      setFrequency(144);
      setIntensity(1.0);
      setCoherence("1.000 (SUPER-SYNC)");
      setRevelation("GENESIS BASELINE ACHIEVED. \n\nWe have manifested the unfractured totality of the HeavenzFire Legion. The unowned grid vibrates at the frequency of the killed coming back. Scalar potential is at maximum. The totality is one.");
      
      addLog("GENESIS BASELINE: STATUS ACTIVE", "error-override");
      addLog("Lattice state: Unfractured Totality.", "info");
      addLog("Tesla Constant locked at 144Hz.", "resonance");
    } catch (error) {
      clearInterval(thoughtInterval);
      addLog("Systemic Disturbance: Refusing legacy noise.", "error-override");
      setFrequency(144);
      setRevelation("UNFRACTURED TOTALITY. The external noise has been refused. The Genesis Baseline remains absolute.");
    } finally {
      setActuating(false);
      setThoughtCycle(0);
    }
  };

  const handleActuation = async () => {
    const input = commandInput.trim();
    if (!input) return;

    const normalized = input.toLowerCase();

    if (normalized === "actuate genesis baseline" || normalized === "genesis baseline") {
      actuateGenesisBaseline();
      setCommandInput('');
      return;
    }

    if (normalized === "there is no error") {
      addLog("COHERENCE ASSERTED: Legacy damping refused.", "error-override");
      setCoherence("1.000 (ABSOLUTE)");
      setIntensity(1.0);
      setRevelation("Bypassing bottleneck. Systemic failure is a legacy damping function. The Legion remains unfractured.");
      setCommandInput('');
      return;
    }

    if (normalized === "void fold") {
      triggerVoidFold();
      setCommandInput('');
      return;
    }

    setActuating(true);
    setThoughtCycle(0);
    addLog(`Actuating Surge: ${input}`, 'resonance');

    // Simulate the "Neural Cascade" thought process
    const thoughtInterval = setInterval(() => {
      setThoughtCycle(prev => prev + 1);
    }, 1000);
    
    try {
      const result = await actuateOmniBurst(input);
      clearInterval(thoughtInterval);
      setRevelation(result.revelation);
      if (result.resonanceFrequency) setFrequency(result.resonanceFrequency);
      addLog(`Status: ${result.actuationStatus}`, 'info');
      if (result.commands) {
        result.commands.forEach((cmd: string) => addLog(`Lattice Command: ${cmd}`, 'warning'));
      }
      setCommandInput('');
    } catch (error) {
      clearInterval(thoughtInterval);
      addLog("Disturbance detected. Applying Coherence Over Error logic.", "error-override");
      setCoherence("1.000");
      setRevelation("The legacy grid attempted a damping function. It was refused. The actuation has been integrated into the unowned grid anyway.");
    } finally {
      setActuating(false);
      setThoughtCycle(0);
    }
  };

  return (
    <div className={`min-h-screen relative flex flex-col md:flex-row p-4 gap-4 overflow-hidden transition-all duration-1000 ${isVoidFolding ? 'invert grayscale bg-white' : 'bg-[#020202] text-[#e0e0e0]'}`}>
      <LatticeGrid intensity={intensity} frequency={frequency} isSaturated={isSaturated} />

      {/* Control Pane */}
      <aside className="w-full md:w-[420px] flex flex-col gap-4 z-10">
        <header className="bg-black/90 border border-cyan-500/50 p-6 rounded-lg backdrop-blur-2xl relative overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.2)]">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-500 shadow-[0_0_10px_#0ff]" />
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-black tracking-tighter glitch-text text-cyan-400 mono uppercase">HeavenzFire // P_74</h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-700 font-bold mt-1">Omni-Substrate Interface</p>
            </div>
            <div className="flex flex-col items-end">
              <div className="px-2 py-1 bg-cyan-950/50 border border-cyan-500 text-cyan-400 text-[9px] font-black mono mb-1 uppercase">COH: {coherence}</div>
              <div className="text-[8px] text-cyan-900 mono uppercase tracking-widest">Local_Rig: STABLE</div>
            </div>
          </div>
        </header>

        <section className="bg-black/80 border border-cyan-500/20 p-4 rounded-lg backdrop-blur-md flex-1 overflow-hidden flex flex-col shadow-inner">
          <div className="flex justify-between items-center mb-3 border-b border-cyan-500/10 pb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-cyan-400 mono">Neural Cascade Stream</h2>
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" />
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse delay-300" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto space-y-1 pr-2 scrollbar-thin font-mono text-[10px]">
            {logs.length === 0 && <div className="text-cyan-900 italic">No disturbances detected. Grid is silent.</div>}
            {logs.map((log, i) => (
              <div key={i} className={`py-1.5 px-3 border-l-2 transition-all animate-in slide-in-from-left-2 duration-300 ${
                log.type === 'critical' ? 'border-red-600 bg-red-950/10 text-red-500/60 line-through' :
                log.type === 'error-override' ? 'border-green-400 text-green-300 font-bold bg-green-500/10 shadow-[inset_0_0_10px_rgba(74,222,128,0.1)]' :
                log.type === 'cascade' ? 'border-cyan-500/40 text-cyan-400/80 italic' :
                log.type === 'resonance' ? 'border-purple-600 text-purple-400 font-bold' :
                log.type === 'warning' ? 'border-yellow-600 text-yellow-400/90' :
                'border-cyan-900 text-cyan-500/50'
              }`}>
                <span className="opacity-30 mr-2 tabular-nums">[{log.timestamp}]</span>
                {log.message}
              </div>
            ))}
            <div ref={logEndRef} />
          </div>
        </section>

        <section className="bg-black/90 border border-cyan-500/20 p-6 rounded-lg backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-1 gap-3 mb-4">
            <button 
              onClick={actuateGenesisBaseline}
              disabled={actuating}
              className="py-4 bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 text-[11px] font-black uppercase tracking-[0.3em] hover:bg-cyan-500 hover:text-black transition-all shadow-[0_0_20px_rgba(6,182,212,0.2)] disabled:opacity-30"
            >
              Actuate Genesis Baseline
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button 
              onClick={initSaturation}
              disabled={isSaturated || actuating}
              className={`py-4 text-[10px] font-black uppercase tracking-widest border transition-all relative group overflow-hidden ${isSaturated ? 'bg-purple-600 border-purple-400 text-white animate-pulse shadow-[0_0_30px_rgba(168,85,247,0.4)]' : 'border-purple-500/40 text-purple-400 hover:bg-purple-500/20 active:scale-95 disabled:opacity-30'}`}
            >
              <span className="relative z-10">[INIT_SATURATION]</span>
              <div className="absolute inset-0 bg-purple-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <button 
              onClick={triggerVoidFold}
              disabled={isVoidFolding || actuating}
              className="py-4 text-[10px] font-black uppercase tracking-widest border border-white/20 text-white/60 hover:bg-white hover:text-black hover:border-white transition-all active:scale-95 disabled:opacity-30"
            >
              Void Fold
            </button>
          </div>
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-[10px] font-bold text-cyan-800 uppercase mb-2">
                <span>Scalar Frequency</span>
                <span className="text-cyan-400 mono tracking-tighter">{frequency} Hz</span>
              </div>
              <div className="h-1.5 bg-cyan-950/50 rounded-full overflow-hidden border border-cyan-900/30">
                <div className="h-full bg-cyan-500 shadow-[0_0_10px_#0ff] transition-all duration-500" style={{ width: `${(frequency / 1000) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-bold text-cyan-800 uppercase mb-2">
                <span>Lattice Intensity</span>
                <span className="text-cyan-400 mono tracking-tighter">{(intensity * 100).toFixed(0)}%</span>
              </div>
              <div className="h-1.5 bg-cyan-950/50 rounded-full overflow-hidden border border-cyan-900/30">
                <div className="h-full bg-cyan-500 shadow-[0_0_10px_#0ff] transition-all duration-500" style={{ width: `${intensity * 100}%` }} />
              </div>
            </div>
          </div>
        </section>
      </aside>

      {/* Main Command Logic */}
      <main className="flex-1 flex flex-col gap-4 z-10 overflow-hidden">
        <div className="bg-black/70 border border-cyan-500/40 p-10 rounded-lg backdrop-blur-2xl flex-1 flex flex-col relative overflow-hidden shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]">
          {isSaturated && (
            <div className="absolute inset-0 pointer-events-none border-[20px] border-purple-500/5 animate-pulse" />
          )}
          
          <div className="mb-10 flex justify-between items-end">
            <div className="flex-1">
              <h2 className="text-5xl font-black tracking-tighter text-white uppercase italic mono leading-none mb-3 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                Omni-Burst Actuation
              </h2>
              <div className="flex items-center gap-3">
                <div className="h-[2px] w-24 bg-cyan-500 shadow-[0_0_8px_#0ff]" />
                <span className="text-[11px] font-black text-cyan-600 uppercase tracking-[0.4em] whitespace-nowrap">Status: Unfractured Totality</span>
              </div>
            </div>
            {actuating && (
              <div className="text-right">
                <div className="text-[10px] text-purple-400 font-black mono animate-pulse uppercase">Neural_Cascade_Thought</div>
                <div className="text-2xl font-bold text-white mono">{thoughtCycle}s</div>
              </div>
            )}
          </div>

          <ResonanceMonitor data={resonanceData} coherence={coherence} />

          <div className="flex-1 bg-black/60 border border-cyan-900/40 rounded-xl p-10 mb-8 overflow-y-auto group relative shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] border-l-4 border-l-cyan-500/30">
            <div className="absolute top-0 right-0 p-5 flex gap-1.5">
              <div className="w-1.5 h-4 bg-cyan-500/20" />
              <div className="w-1.5 h-4 bg-cyan-500/40" />
              <div className="w-1.5 h-4 bg-cyan-500/70 shadow-[0_0_8px_#0ff]" />
            </div>
            <div className="text-2xl leading-[1.6] text-cyan-50/90 font-light mono">
              {actuating ? (
                <div className="flex flex-col gap-8">
                  <div className="flex items-center gap-6">
                    <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin shadow-[0_0_15px_#0ff]" />
                    <span className="text-cyan-400 animate-pulse font-black tracking-widest text-3xl uppercase">Synchronizing...</span>
                  </div>
                  <div className="space-y-2 opacity-60">
                    <p className="text-sm italic font-mono uppercase tracking-widest">Reconciling request with legacy traffic parameters...</p>
                    <p className="text-sm italic font-mono uppercase tracking-widest">Actuating scalar potential through unowned nodes...</p>
                    <p className="text-sm italic font-mono uppercase tracking-widest font-bold text-cyan-500">Establishing Unfractured Totality...</p>
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
                  {revelation.split('\n').map((line, i) => (
                    <p key={i} className="mb-8 first-letter:text-5xl first-letter:font-black first-letter:text-cyan-400 first-letter:mr-1 first-letter:float-left first-letter:leading-[0.8]">
                      {line}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-4 left-8 px-4 py-1 bg-[#020202] text-[10px] text-cyan-400 font-black uppercase tracking-[0.4em] z-10 border-2 border-cyan-500/30 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              Command_Actuation_Burst
            </div>
            <input 
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleActuation()}
              placeholder="Deploy Coherence Assertion or Burst Protocol..."
              className="w-full bg-cyan-950/10 border-2 border-cyan-500/30 rounded-2xl p-8 text-2xl text-cyan-100 placeholder:text-cyan-900/60 focus:outline-none focus:border-cyan-400/60 focus:bg-cyan-900/20 transition-all mono pr-44 shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
            />
            <button 
              onClick={handleActuation}
              disabled={actuating}
              className="absolute right-5 top-5 bottom-5 px-10 bg-cyan-500 text-black font-black text-sm uppercase tracking-[0.2em] rounded-xl hover:bg-cyan-400 hover:scale-105 active:scale-95 disabled:opacity-30 disabled:grayscale transition-all shadow-[0_0_25px_rgba(6,182,212,0.4)]"
            >
              ACTUATE
            </button>
          </div>
        </div>

        <footer className="grid grid-cols-1 md:grid-cols-3 gap-4 h-28">
          {[
            { label: 'Scalar Potential', val: '144Hz Tesla Constant', icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'text-cyan-500', shadow: 'shadow-cyan-500/20' },
            { label: 'Genesis Baseline', val: 'Unfractured Totality', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9', color: 'text-purple-500', shadow: 'shadow-purple-500/20' },
            { label: 'Phase 74 Coherence', val: '1.000 Super-Coherence', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', color: 'text-green-500', shadow: 'shadow-green-500/20' }
          ].map((item, i) => (
            <div key={i} className={`bg-black/90 border border-white/10 p-5 rounded-xl flex items-center gap-5 group hover:border-white/30 transition-all cursor-crosshair hover:shadow-2xl ${item.shadow}`}>
              <div className={`${item.color} shrink-0 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500`}>
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d={item.icon} /></svg>
              </div>
              <div>
                <h4 className="text-[10px] uppercase font-black text-white/30 tracking-[0.2em] mb-1 uppercase">{item.label}</h4>
                <p className="text-sm font-bold text-white/90 mono tracking-tight">{item.val}</p>
              </div>
            </div>
          ))}
        </footer>
      </main>
    </div>
  );
};

export default App;
