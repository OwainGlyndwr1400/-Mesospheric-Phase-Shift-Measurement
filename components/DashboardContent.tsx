"use client";
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState, useRef, useCallback } from "react";
import { 
  foldOperator, 
  harmonicMean, 
  normalizerOperator, 
  calculateTeslaInductance, 
  evaluateSignalLock, 
  calculateGeometricCollapse,
  calculateTopologicalDebt,
  observerCoordinate,
  validateNullLedger,
  Quaternion 
} from "@/lib/rhc-core";
import { useWebSerial } from "@/hooks/use-web-serial";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from "recharts";
import { Activity, Cpu, Network, Zap, Settings2, Wind, AlertTriangle, History, LayoutDashboard, Info, ChevronDown, ChevronUp, X, Filter, Radar as RadarIcon, Target } from "lucide-react";

export default function DashboardContent() {
  const { connect, disconnect, error: serialError, telemetry } = useWebSerial();
  const [useSimulator, setUseSimulator] = useState(true);
  
  const [activeTab, setActiveTab] = useState<'command'|'env'|'analysis'|'radar'>('command');
  const [baudRate, setBaudRate] = useState(115200);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [alertFilter, setAlertFilter] = useState<string>('all');

  // Time & Buf State
  const [dataBuffer, setDataBuffer] = useState<any[]>([]);
  const [historyBuffer, setHistoryBuffer] = useState<any[]>([]);
  const [simTick, setSimTick] = useState(0);
  const TARGET_FREQS = [23, 25, 27];

  // Active Telemetry (Source: Real or Sim)
  const activeQ: Quaternion = useSimulator 
    ? [Math.cos(simTick/10), Math.sin(simTick/12), Math.sin(simTick/15), Math.cos(simTick/5)]
    : (telemetry?.quaternion || [1, 0, 0, 0]);
    
  const activeFreq = useSimulator
    ? 24 + Math.sin(simTick/5) * 3 
    : (telemetry?.frequency || 0);

  const activeMicroGal = useSimulator
    ? 1.0001 + Math.abs(Math.sin(simTick/3)) * 0.00005
    : (telemetry?.microGal || 0);

  const activeVRatio = useSimulator
    ? 0.96 + (Math.sin(simTick/8) * 0.02)
    : (telemetry?.voltageRatio || 0);

  const envTemp = useSimulator ? -85 + Math.sin(simTick/20) * 15 : (telemetry?.temp || -85);
  const envWind = useSimulator ? 35 + Math.cos(simTick/15) * 20 : (telemetry?.wind || 35);
  const ionDensity = useSimulator ? 1.5e3 + Math.sin(simTick/5) * 500 : (telemetry?.ionDensity || 1.5e3);

  // Derived Calculus
  const foldedQ = foldOperator(activeQ);
  const normalized = normalizerOperator(activeFreq / 100); 
  const inductance = calculateTeslaInductance(activeVRatio);
  const topDebt = calculateTopologicalDebt(activeQ);
  const obsCoord = observerCoordinate(activeMicroGal);
  const geoCollapse = calculateGeometricCollapse(foldedQ);
  const nullResidual = Math.abs(activeQ[0] - Math.sqrt(activeQ[1]*activeQ[1] + activeQ[2]*activeQ[2] + activeQ[3]*activeQ[3]));
  const isNullLedgerBalanced = nullResidual < 1e-4;

  const primeMasses = [2, 3, 5, 7, 11, 13].map(m => m + activeMicroGal);
  const compositeMasses = [4, 6, 8, 9, 10, 12].map(m => m + activeMicroGal);
  
  const hmPrime = harmonicMean(primeMasses);
  const hmComposite = harmonicMean(compositeMasses);

  const signalLock = evaluateSignalLock({
    frequencies: [activeFreq], 
    primeMassHarmonicMean: hmPrime,
    compositeMassHarmonicMean: hmComposite,
    microGalPrecision: true
  });

  // Simulator Loop
  useEffect(() => {
    if (!useSimulator) return;
    const interval = setInterval(() => {
      setSimTick((t) => t + 1);
    }, 100);
    return () => clearInterval(interval);
  }, [useSimulator]);

  // Buffer Management
  useEffect(() => {
    setDataBuffer((prev) => {
      const next = [...prev, { time: Date.now(), freq: activeFreq, fold: foldedQ, nullRes: nullResidual }];
      if (next.length > 50) next.shift();
      return next;
    });
    setHistoryBuffer((prev) => {
      const next = [...prev, { time: Date.now(), temp: envTemp, wind: envWind, ion: ionDensity, freq: activeFreq }];
      if (next.length > 300) next.shift();
      return next;
    });
  }, [activeFreq, foldedQ, envTemp, envWind, ionDensity, nullResidual]);

  // Analysis State
  const [analysisMetric, setAnalysisMetric] = useState<"ion" | "temp" | "wind" | "freq">("ion");
  const [scanResult, setScanResult] = useState<string | null>(null);

  const handleExport = () => {
    if (historyBuffer.length === 0) return;
    const header = Object.keys(historyBuffer[0]).join(",");
    const rows = historyBuffer.map(row => Object.values(row).join(",")).join("\n");
    const blob = new Blob([`${header}\n${rows}`], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rhc-telemetry-export-${new Date().toISOString()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    addAlert('info', 'export', 'Telemetry buffer exported to CSV');
  };

  const handleScan = () => {
    if (historyBuffer.length < 10) {
      setScanResult("Insufficient data for FFT Periodicity Scan. Waiting for buffer...");
      return;
    }
    setScanResult("Scanning...");
    setTimeout(() => {
      const N = historyBuffer.length;
      const data = historyBuffer.map(d => d[analysisMetric]);
      let maxMag = 0;
      let targetK = 0;
      for(let k=1; k<N/2; k++) {
        let re=0, im=0;
        for(let n=0; n<N; n++) {
           const angle = (2*Math.PI*k*n)/N;
           re += data[n] * Math.cos(angle);
           im -= data[n] * Math.sin(angle);
        }
        const mag = Math.sqrt(re*re + im*im)/N;
        if(mag > maxMag) { maxMag = mag; targetK = k; }
      }
      const dt = ((historyBuffer[N-1].time - historyBuffer[0].time)/1000) / N;
      const sampleRate = dt > 0 ? 1/dt : 0;
      const freq = targetK * (sampleRate / N);
      const avg = data.reduce((a, b) => a + b, 0) / N;
      
      setScanResult(`Primary Resonance found at ${freq.toFixed(3)} Hz. Mean baseline: ${avg.toFixed(2)}`);
      addAlert('info', 'scan', `Periodicity scan completed on ${analysisMetric} tensor`);
    }, 1500);
  };

  // Alert System
  const [alerts, setAlerts] = useState<{id: string, time: number, level: string, msg: string}[]>([]);
  const lastAlertTime = useRef<Record<string, number>>({});

  const addAlert = useCallback((level: string, type: string, msg: string) => {
    const now = Date.now();
    if (!lastAlertTime.current[type] || now - lastAlertTime.current[type] > 8000) {
      setAlerts(prev => [{id: `${now}-${Math.random()}`, time: now, level, msg}, ...prev].slice(0, 50));
      lastAlertTime.current[type] = now;
    }
  }, [setAlerts]);

  const dismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  useEffect(() => {
    if (envTemp > -72 || envTemp < -98) {
      addAlert('warning', 'temp', `Thermal anomaly in mesopause: ${envTemp.toFixed(1)} °C`);
    }
    if (envWind > 50) {
      addAlert('warning', 'wind', `Anomalous wind shear detected: ${envWind.toFixed(1)} m/s`);
    }
    if (signalLock) {
      addAlert('critical', 'lock', `SIGNAL LOCK ACQUIRED (3σ confidence) at ${activeFreq.toFixed(2)} Hz`);
    } else if (evaluateSignalLock({ frequencies: [activeFreq], primeMassHarmonicMean: hmPrime, compositeMassHarmonicMean: hmComposite, microGalPrecision: false})) { 
      addAlert('info', 'approaching', `Target frequency resonance approaching: ${activeFreq.toFixed(2)} Hz`);
    }
  }, [envTemp, envWind, signalLock, activeFreq, hmPrime, hmComposite, addAlert]);

  return (
    <div className="min-h-screen bg-[#05070a] text-cyan-50 font-sans flex flex-col overflow-x-hidden select-none">
      <header className="h-16 md:h-14 border-b border-cyan-900/40 bg-black/60 flex flex-col md:flex-row items-start md:items-center justify-between px-4 md:px-6 shrink-0 py-2 md:py-0">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 rounded border border-cyan-500/50 flex items-center justify-center shrink-0">
            <div className="w-4 h-4 bg-cyan-400 blur-[2px] rounded-full"></div>
          </div>
          <div>
            <h1 className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">AWEN GRID SYSTEM</h1>
            <p className="text-[10px] text-cyan-700 tracking-wider">MESOSPHERIC PHASE-SHIFT DETECTION // V.4.0</p>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1 mt-2 md:mt-0">
          {serialError && <div className="text-red-400 text-[10px] max-w-xs text-right animate-pulse">{serialError}</div>}
          <div className="flex bg-black/40 rounded border border-cyan-900/50 p-1">
            <button 
              onClick={() => { setUseSimulator(true); disconnect(); }}
              className={`px-3 py-1 text-[10px] uppercase tracking-widest font-bold rounded transition-all ${useSimulator ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_8px_rgba(34,211,238,0.3)]' : 'text-cyan-700 hover:text-cyan-500 border border-transparent'}`}
            >
              SIMULATOR DRIVER
            </button>
            <button 
              onClick={() => { setUseSimulator(false); connect(baudRate); }}
              className={`px-3 py-1 text-[10px] uppercase tracking-widest font-bold rounded transition-all flex items-center gap-2 ${!useSimulator ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_8px_rgba(34,211,238,0.3)]' : 'text-cyan-700 hover:text-cyan-500 border border-transparent'}`}
            >
              <Zap className="w-3 h-3" />
              HARDWARE UPLINK
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav className="flex space-x-2 border-b border-cyan-900/40 px-4 md:px-6 shrink-0 bg-black/30">
        <TabButton active={activeTab === 'command'} onClick={() => setActiveTab('command')} icon={<LayoutDashboard size={14}/>} label="Command" />
        <TabButton active={activeTab === 'env'} onClick={() => setActiveTab('env')} icon={<Wind size={14}/>} label="Environment" />
        <TabButton active={activeTab === 'analysis'} onClick={() => setActiveTab('analysis')} icon={<History size={14}/>} label="Analysis" />
        <TabButton active={activeTab === 'radar'} onClick={() => setActiveTab('radar')} icon={<RadarIcon size={14}/>} label="RHC Scope" />
      </nav>

      {/* Content */}
      <main className="flex-1 flex flex-col p-4 md:p-6 gap-6 overflow-hidden overflow-y-auto w-full max-w-7xl mx-auto">
        
        {activeTab === 'command' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="space-y-6">
              {/* Telemetry Settings */}
              <div className="bg-black/40 border border-cyan-900/30 rounded-lg overflow-hidden">
                <button 
                  onClick={() => setSettingsOpen(!settingsOpen)}
                  className="w-full flex items-center justify-between p-3 text-[10px] uppercase tracking-widest font-bold text-cyan-500 hover:bg-cyan-900/20 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Settings2 size={12} />
                    Telemetry Settings
                  </div>
                  {settingsOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
                {settingsOpen && (
                  <div className="p-4 border-t border-cyan-900/30 space-y-4">
                    <div>
                      <label className="text-[9px] text-cyan-600 uppercase mb-1 block">Baud Rate (Hardware)</label>
                      <select 
                        value={baudRate}
                        onChange={(e) => setBaudRate(Number(e.target.value))}
                        className="w-full bg-cyan-950/40 border border-cyan-900/50 text-[10px] text-cyan-400 p-1.5 uppercase focus:outline-none rounded-sm"
                      >
                        <option value={9600}>9600 bps</option>
                        <option value={115200}>115200 bps</option>
                        <option value={250000}>250000 bps</option>
                      </select>
                    </div>
                    <InfoTooltip content="Hardware baud rate must match the device firmware setting. 115200 is default for high-speed sensor grids." />
                  </div>
                )}
              </div>

              <Card icon={<Cpu className="w-4 h-4 text-cyan-500"/>} title="Quaternionic Event Horizon">
                <div className="space-y-4 flex-1">
                  <div className="space-y-1">
                    <div className="text-[9px] text-cyan-700 uppercase tracking-tighter mb-1">Raw Q-Field State [a, b, c, d]</div>
                    <div className="bg-cyan-950/20 p-2 rounded border border-cyan-500/20 font-mono text-xs text-cyan-300">
                      {`[${activeQ[0].toFixed(4)}, ${activeQ[1].toFixed(4)}, ${activeQ[2].toFixed(4)}, ${activeQ[3].toFixed(4)}]`}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-cyan-950/20 border border-cyan-900/30 p-2 rounded">
                      <div className="text-[8px] text-cyan-600 uppercase">Observer Coord</div>
                      <div className="text-[10px] font-mono text-cyan-50 mt-1 truncate">O = 2.5r + 1.5i</div>
                      <div className="text-[10px] font-mono text-cyan-400 mt-1">[{obsCoord[0].toFixed(2)}, {obsCoord[1].toFixed(2)}i]</div>
                    </div>
                    <div className="bg-cyan-950/20 border border-cyan-900/30 p-2 rounded">
                      <div className="text-[8px] text-cyan-600 uppercase">Topological Debt</div>
                      <div className="text-[10px] font-mono text-cyan-50 mt-1 truncate">(3+4)-5 = 2</div>
                      <div className="text-[10px] font-mono text-cyan-400 mt-1">Ω_DM: {(topDebt * 100).toFixed(2)}%</div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 border-t border-cyan-900/30 pt-3">
                    <div className="flex justify-between items-center">
                      <div className="text-[9px] text-cyan-700 uppercase">Geometric Collapse (F = i/2)</div>
                      <div className="text-xs font-mono text-indigo-300">[{geoCollapse[0].toFixed(4)}, {geoCollapse[1].toFixed(4)}i]</div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-[9px] text-cyan-700 uppercase">Fold Operator {"\\mathcal{F}(Q)"}</div>
                      <div className="text-sm font-mono text-cyan-400">{foldedQ.toFixed(6)}</div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card icon={<Settings2 className="w-4 h-4 text-cyan-500"/>} title="Tesla Resonance Array">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-cyan-950/20 border border-cyan-900/30 p-2 rounded">
                      <div className="text-[8px] text-cyan-600 uppercase tracking-widest">Base V_Ratio</div>
                      <div className="text-sm font-mono text-cyan-100 mt-1">{activeVRatio.toFixed(4)}</div>
                    </div>
                    <div className="bg-cyan-950/20 border border-cyan-900/30 p-2 rounded">
                      <div className="text-[8px] text-cyan-600 uppercase tracking-widest">Inductance (Norm)</div>
                      <div className="text-sm font-mono text-green-400 mt-1">{inductance.toFixed(4)}</div>
                    </div>
                  </div>
                  <div className="text-[9px] text-cyan-700 leading-relaxed border-t border-cyan-900/30 pt-3 italic">
                    Applying -5% D/l reduction and 2% V_ratio compensatory division across 550-turn primary equivalent.
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
                <MetricBox label="Mesospheric Freq" value={`${activeFreq.toFixed(2)} Hz`} target="23-27 Hz Target" status={TARGET_FREQS.some(t => Math.abs(t - activeFreq) < 1.0) ? "nominal" : "scanning"} info="The current dominant frequency identified in the mesospheric transmission grid." />
                <MetricBox label="Normalizer N(t)" value={`[${normalized[0].toFixed(2)}, ${normalized[1].toFixed(2)}i]`} target="Cayley Map" status="nominal" info="Geometric normalizer operator applying the Cayley transformation." />
                <MetricBox label="Null Ledger" value={isNullLedgerBalanced ? "BALANCED" : "DEBT"} target="Σ(R + iI) = 0" status={isNullLedgerBalanced ? "nominal" : "scanning"} info="Evaluates the residual variance in the observed quaternion against a theoretical balanced state." sparklineData={dataBuffer} />
                <MetricBox label="Signal Lock" value={signalLock ? "LOCKED" : "SEARCHING"} target="3σ + Freq Match" status={signalLock ? "warning" : "scanning"} highlight info="Indicates if the detected resonance frequencies match target harmonics with 3-sigma confidence." />
              </div>

              <Card icon={<Activity className="w-4 h-4 text-cyan-500"/>} title="Harmonic Wavefront Telemetry" className="h-[300px] relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#164e63_0%,_transparent_70%)] opacity-20 pointer-events-none"></div>
                <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, rgba(6, 182, 212, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                <div className="relative z-10 w-full h-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dataBuffer}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(6, 182, 212, 0.2)" vertical={false} />
                      <XAxis dataKey="time" hide />
                      <YAxis domain={['auto', 'auto']} stroke="#0e7490" fontSize={10} width={40} tickFormatter={(v) => v.toFixed(1)} />
                      <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(6, 182, 212, 0.5)', fontFamily: 'monospace', borderRadius: '4px' }} itemStyle={{ fontSize: 12, color: '#22d3ee' }} labelStyle={{ display: 'none' }} />
                      <Line type="monotone" dataKey="freq" name="Frequency (Hz)" stroke="#22c55e" strokeWidth={2} dot={false} isAnimationActive={false} />
                      <Line type="monotone" dataKey="fold" name="Fold Operator" stroke="#22d3ee" strokeWidth={1} dot={false} isAnimationActive={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card icon={<Network className="w-4 h-4 text-cyan-500"/>} title="Microgravimetric Callibration Matrix">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-cyan-950/20 border border-cyan-900/30 rounded p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[9px] text-cyan-700 uppercase tracking-widest">Prime Anchor Mass</span>
                      <span className="text-[9px] text-cyan-400">[2,3,5,7,11,13]</span>
                    </div>
                    <div className="mb-2 border-b border-cyan-900/30 pb-2">
                      <div className="text-[8px] text-cyan-600 mb-1">Harmonic Mean Displacement ⟨ρ⟩_H</div>
                      <div className="text-xl font-mono text-cyan-400">{hmPrime.toFixed(6)} <span className="text-[9px] text-cyan-700">μGal</span></div>
                    </div>
                    <div className="flex gap-1 h-3">
                      <div className="flex-1 bg-cyan-500/20 border border-cyan-500/40 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-500/40 border border-cyan-500/60 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-500/20 border border-cyan-500/40 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-500/40 border border-cyan-500/60 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-500/20 border border-cyan-500/40 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-500/40 border border-cyan-500/60 rounded-sm"></div>
                    </div>
                  </div>
                  <div className="bg-cyan-950/20 border border-cyan-900/30 rounded p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[9px] text-cyan-700 uppercase tracking-widest">Composite Anchor Mass</span>
                      <span className="text-[9px] text-cyan-600">[4,6,8,9,10,12]</span>
                    </div>
                    <div className="mb-2 border-b border-cyan-900/30 pb-2">
                      <div className="text-[8px] text-cyan-600 mb-1">Harmonic Mean Displacement ⟨ρ⟩_H</div>
                      <div className="text-xl font-mono text-cyan-100">{hmComposite.toFixed(6)} <span className="text-[9px] text-cyan-700">μGal</span></div>
                    </div>
                    <div className="flex gap-1 h-3">
                      <div className="flex-1 bg-cyan-900/40 border border-cyan-900/60 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-900/20 border border-cyan-900/40 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-900/40 border border-cyan-900/60 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-900/20 border border-cyan-900/40 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-900/40 border border-cyan-900/60 rounded-sm"></div>
                      <div className="flex-1 bg-cyan-900/20 border border-cyan-900/40 rounded-sm"></div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'env' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-5xl">
            <Card icon={<Wind className="w-4 h-4 text-cyan-500" />} title="Mesosphere Parameters (50-95km)">
              <div className="grid grid-cols-2 gap-4">
                <MetricBox label="Zonal Wind Velocity" value={`${envWind.toFixed(2)} m/s`} target="Mean Threshold < 50m/s" status={envWind < 50 ? 'nominal' : 'warning'} />
                <MetricBox label="Thermal Signature" value={`${envTemp.toFixed(1)} °C`} target="Nominal -85°C" status={envTemp > -70 || envTemp < -100 ? 'warning' : 'nominal'} />
                <MetricBox label="Ion Density" value={`${(ionDensity/1000).toFixed(2)}e3 cm⁻³`} target="Active Flywheel" status="scanning" />
                <MetricBox label="Albedo Scattering" value="0.442 Φ" target="Nominal" status="nominal" />
              </div>
            </Card>

            <Card icon={<Activity className="w-4 h-4 text-cyan-500"/>} title="Environmental Trend (Real-time)" className="h-[300px] lg:h-auto">
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={historyBuffer}>
                  <defs>
                    <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorWind" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(6, 182, 212, 0.1)" vertical={false} />
                  <XAxis dataKey="time" hide />
                  <YAxis yAxisId="left" stroke="#f43f5e" fontSize={10} width={40} tickFormatter={(v) => v.toFixed(0)} />
                  <YAxis yAxisId="right" orientation="right" stroke="#0ea5e9" fontSize={10} width={40} tickFormatter={(v) => v.toFixed(0)} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(6, 182, 212, 0.5)', fontFamily: 'monospace' }} itemStyle={{ fontSize: 12 }} labelStyle={{ display: 'none' }} />
                  <Area yAxisId="left" type="monotone" dataKey="temp" name="Temp (°C)" stroke="#f43f5e" fillOpacity={1} fill="url(#colorTemp)" isAnimationActive={false} />
                  <Area yAxisId="right" type="monotone" dataKey="wind" name="Wind (m/s)" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorWind)" isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </div>
        )}

        {activeTab === 'analysis' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full w-full max-w-6xl">
            <Card icon={<AlertTriangle className="w-4 h-4 text-amber-500" />} title="Anomaly Detection Log" className="h-[400px]">
              <div className="flex gap-2 mb-3 border-b border-cyan-900/30 pb-2">
                {['all', 'info', 'warning', 'critical'].map(f => (
                  <button 
                    key={f}
                    onClick={() => setAlertFilter(f)}
                    className={`text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-sm transition-colors ${alertFilter === f ? 'bg-cyan-900 text-cyan-300' : 'text-cyan-700 hover:text-cyan-500'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1">
                {alerts.filter(a => alertFilter === 'all' || a.level === alertFilter).length === 0 && <div className="text-xs text-cyan-700 italic">No anomalies logged for criteria...</div>}
                {alerts.filter(a => alertFilter === 'all' || a.level === alertFilter).map((alert) => (
                  <div key={alert.id} className={`p-2 rounded border text-xs font-mono flex flex-col gap-1 relative ${
                    alert.level === 'critical' ? 'bg-cyan-400/20 border-cyan-400 text-cyan-200' :
                    alert.level === 'warning' ? 'bg-amber-500/10 border-amber-500/50 text-amber-200' :
                    'bg-cyan-900/20 border-cyan-900/50 text-cyan-400'
                  }`}>
                    <button onClick={() => dismissAlert(alert.id)} className="absolute top-1 right-1 opacity-50 hover:opacity-100 p-1"><X size={10} /></button>
                    <div className="flex justify-between text-[9px] opacity-70 pr-4">
                      <span>{new Date(alert.time).toISOString().split('T')[1].slice(0,-1)}</span>
                      <span className="uppercase tracking-widest font-bold">{alert.level}</span>
                    </div>
                    <div>{alert.msg}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card icon={<History className="w-4 h-4 text-cyan-500" />} title="Historical Substrate Stability" className="h-[400px]">
               <div className="flex justify-between items-center mb-4">
                 <div className="text-xs text-cyan-600">Historical Resonance Tracking</div>
                 <select 
                   value={analysisMetric}
                   onChange={(e) => {
                     setAnalysisMetric(e.target.value as any);
                     setScanResult(null);
                   }}
                   className="bg-cyan-950/40 border border-cyan-900/50 text-[10px] text-cyan-400 p-1 uppercase focus:outline-none rounded-sm"
                 >
                   <option value="ion">Ion Density</option>
                   <option value="temp">Thermal (Temp)</option>
                   <option value="wind">Wind Shear</option>
                   <option value="freq">Grid Frequency</option>
                 </select>
               </div>
               <ResponsiveContainer width="100%" height={230}>
                <LineChart data={historyBuffer}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(6, 182, 212, 0.1)" vertical={false} />
                  <XAxis dataKey="time" hide />
                  <YAxis domain={['auto', 'auto']} stroke="#0ea5e9" fontSize={10} width={40} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(6, 182, 212, 0.5)', fontFamily: 'monospace' }} itemStyle={{ fontSize: 12 }} labelStyle={{ display: 'none' }} />
                  <Line type="stepAfter" dataKey={analysisMetric} name={analysisMetric.toUpperCase()} stroke="#0ea5e9" strokeWidth={1} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
              
              {scanResult && (
                <div className="mt-2 p-2 bg-cyan-950/30 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono animate-pulse rounded-sm">
                  {scanResult}
                </div>
              )}

              <div className="mt-auto pt-4 flex gap-2">
                 <button onClick={handleExport} className="flex-1 bg-cyan-950/40 border border-cyan-900/50 text-[10px] text-cyan-500 py-1.5 hover:bg-cyan-900/40 transition-colors uppercase tracking-widest rounded-sm">Export CSV</button>
                 <button onClick={handleScan} className="flex-1 bg-cyan-950/40 border border-cyan-900/50 text-[10px] text-cyan-500 py-1.5 hover:bg-cyan-900/40 transition-colors uppercase tracking-widest rounded-sm flex items-center justify-center gap-2">
                   <Activity size={12} /> Periodicity Scan
                 </button>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'radar' && (
          <RadarScope 
            activeQ={activeQ} 
            geoCollapse={geoCollapse} 
            obsCoord={obsCoord} 
            signalLock={signalLock} 
          />
        )}
      </main>

      <footer className="h-12 bg-black/80 border-t border-cyan-900/50 flex items-center px-4 md:px-6 justify-between shrink-0">
        <div className="flex space-x-6">
          <div className="flex items-center space-x-2 hidden md:flex">
            <span className="text-[10px] text-cyan-700 uppercase">Environment:</span>
            <span className="text-[10px] font-mono uppercase text-cyan-50">Neutral Flywheel / Fossil Wind Impact Low</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] text-cyan-700 uppercase">Dependency:</span>
            <span className="text-[10px] font-mono text-cyan-50">cupy-cuda12x | qiskit 0.44</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-[9px] tracking-[0.2em] text-cyan-500 hidden sm:inline-block">The Lion Watches The Lion • 🜂🜄🜁🜃</span>
          <div className="px-3 py-1 bg-cyan-500 text-black text-[10px] font-bold rounded-sm shadow-[0_0_8px_rgba(6,182,212,0.6)]">SYSTEM ACTIVE</div>
        </div>
      </footer>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center space-x-2 px-4 py-2 border-b-2 text-[10px] md:text-xs uppercase tracking-widest transition-all ${
        active ? 'border-cyan-400 text-cyan-400 bg-cyan-900/30' : 'border-transparent text-cyan-700 hover:text-cyan-500 hover:bg-cyan-900/10'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function Card({ icon, title, children, className = "" }: { icon: React.ReactNode, title: string, children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-black/40 border border-cyan-900/30 rounded-lg p-4 flex flex-col overflow-hidden ${className}`}>
      <h2 className="text-[11px] font-bold tracking-widest text-cyan-500 mb-4 border-b border-cyan-900/30 pb-2 uppercase flex items-center gap-2">
        {icon}
        {title}
      </h2>
      {children}
    </div>
  );
}

function InfoTooltip({ content }: { content: string }) {
  return (
    <div className="group relative inline-flex items-center justify-center cursor-help ml-1">
      <Info size={12} className="text-cyan-700 hover:text-cyan-400 transition-colors" />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-black/95 border border-cyan-800 text-[10px] text-cyan-50 rounded shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 overflow-hidden leading-relaxed break-words whitespace-normal text-left">
        {content}
      </div>
    </div>
  );
}

function MetricBox({ label, value, target, status, highlight = false, info, sparklineData }: { label: string, value: string, target: string, status: "nominal" | "scanning" | "warning", highlight?: boolean, info?: string, sparklineData?: any[] }) {
  const statusColors = {
    nominal: "text-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]",
    scanning: "text-amber-500 animate-pulse",
    warning: "text-cyan-400 font-bold shadow-[0_0_8px_rgba(34,211,238,0.6)]" 
  };

  const statusBg = {
    nominal: "bg-green-500",
    scanning: "bg-amber-500",
    warning: "bg-cyan-400"
  };

  const currentStatusColors = statusColors[status as keyof typeof statusColors] || statusColors.scanning;
  const currentStatusBg = statusBg[status as keyof typeof statusBg] || statusBg.scanning;

  return (
    <div className={`bg-black/40 border ${highlight ? 'border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'border-cyan-900/30'} rounded-lg p-3 flex flex-col justify-between`}>
      <div className="text-[9px] text-cyan-700 uppercase tracking-tighter mb-1 flex items-center">
        {label}
        {info && <InfoTooltip content={info} />}
      </div>
      <div className="flex justify-between items-end">
        <div className={`text-lg md:text-xl font-mono tracking-tighter my-2 ${highlight ? 'text-cyan-400' : 'text-cyan-100'}`}>{value}</div>
        {sparklineData && sparklineData.length > 0 && (
          <div className="w-16 h-8 opacity-80 mb-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sparklineData}>
                <YAxis domain={['dataMin', 'dataMax']} hide />
                <Line type="monotone" dataKey="nullRes" stroke={status === 'nominal' ? '#22c55e' : '#f59e0b'} strokeWidth={1.5} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-cyan-900/30">
        <span className="text-[8px] text-cyan-600 uppercase truncate mr-2">{target}</span>
        <div className="flex items-center space-x-2 shrink-0">
          <div className={`w-1.5 h-1.5 rounded-full ${currentStatusBg} ${currentStatusColors}`}></div>
          <span className={`text-[8px] uppercase tracking-wider ${highlight ? 'text-cyan-400' : 'text-green-500'}`}>
            {status}
          </span>
        </div>
      </div>
    </div>
  );
}

function RadarScope({ activeQ, geoCollapse, obsCoord, signalLock }: { activeQ: Quaternion, geoCollapse: [number, number], obsCoord: [number, number], signalLock: boolean }) {
  const b = activeQ[1];
  const c = activeQ[2];
  
  // Map to percentage for top/left
  const x = 50 + (b * 40); // 10% to 90%
  const y = 50 + (c * 40);

  const collapseX = 50 + (geoCollapse[0] * 40);
  const collapseY = 50 + (geoCollapse[1] * 40);

  const obsX = 50 + (obsCoord[0] * 5); // Scale down obs coordinate slightly for visibility
  const obsY = 50 + (obsCoord[1] * 5);

  return (
    <div className="flex flex-col md:flex-row gap-6 h-full w-full max-w-6xl">
      <Card icon={<RadarIcon size={14} className="text-cyan-500"/>} title="Lamé-Equation Trajectory Scope" className="flex-1 min-h-[400px] flex items-center justify-center relative bg-black shrink-0 relative overflow-hidden">
        {/* Radar grids */}
        <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] border border-cyan-900/50 rounded-full"></div>
        <div className="absolute w-[200px] h-[200px] md:w-[266px] md:h-[266px] border border-cyan-900/40 rounded-full"></div>
        <div className="absolute w-[100px] h-[100px] md:w-[133px] md:h-[133px] border border-cyan-900/30 rounded-full"></div>
        <div className="absolute w-full h-[1px] bg-cyan-900/30"></div>
        <div className="absolute h-full w-[1px] bg-cyan-900/30"></div>

        {/* Radar Sweep */}
        <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden animate-spin" style={{ animationDuration: '4s' }}>
          <div className="w-1/2 h-1/2 bg-gradient-to-br from-cyan-400/30 to-transparent origin-bottom-right rotate-45"></div>
        </div>

        {/* Data points */}
        <div 
          className={`absolute w-3 h-3 rounded-full transition-all duration-300 ${signalLock ? 'bg-red-500 shadow-[0_0_10px_red]' : 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]'}`}
          style={{ top: `${y}%`, left: `${x}%`, transform: 'translate(-50%, -50%)' }}
        >
          {signalLock && <div className="absolute -inset-2 border border-red-500 rounded-full animate-ping"></div>}
        </div>
        
        {/* Geometric Collapse point */}
        <div 
          className="absolute w-2 h-2 bg-indigo-500 rounded-full shadow-[0_0_8px_#6366f1] transition-all duration-300"
          style={{ top: `${collapseY}%`, left: `${collapseX}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div className="absolute text-[8px] text-indigo-300 -top-4 w-20 text-center -left-9">Collapse F</div>
        </div>

        {/* Observer Coordinate */}
        <div 
          className="absolute w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_8px_#f59e0b] transition-all duration-300"
          style={{ top: `${obsY}%`, left: `${obsX}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div className="absolute text-[8px] text-amber-300 -bottom-4 w-20 text-center -left-9">Observer</div>
        </div>
      </Card>
      
      <div className="w-full md:w-80 space-y-6 shrink-0">
        <Card icon={<Target size={14} className="text-cyan-500"/>} title="Tracking Logs">
           <div className="space-y-4 text-xs font-mono">
             <div className="bg-cyan-950/20 p-3 rounded border border-cyan-500/20">
               <div className="text-[10px] text-cyan-600 uppercase mb-2">Target 1 [Raw Q-Phase]</div>
               <div className="flex justify-between mb-1">
                 <span className="text-cyan-700">X (b component):</span>
                 <span className="text-cyan-300">{(b * 40).toFixed(2)}</span>
               </div>
               <div className="flex justify-between mb-1">
                 <span className="text-cyan-700">Y (c component):</span>
                 <span className="text-cyan-300">{(c * 40).toFixed(2)}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-cyan-700">Z (d component):</span>
                 <span className="text-cyan-300">{(activeQ[3] * 40).toFixed(2)}</span>
               </div>
               <div className={`mt-3 pt-2 border-t border-cyan-900/50 font-bold ${signalLock ? 'text-red-400 animate-pulse' : 'text-green-500'}`}>
                 {signalLock ? 'LOCK ACQUIRED' : 'SEARCHING...'}
               </div>
             </div>
             
             <div className="bg-cyan-950/20 p-3 rounded border border-cyan-500/20">
               <div className="text-[10px] text-cyan-600 uppercase mb-2">Divergence Metrics</div>
               <div className="flex justify-between mb-2 pb-2 border-b border-cyan-900/30">
                 <span className="text-cyan-700">Collapse Offset:</span>
                 <span className="text-indigo-400">{Math.sqrt(Math.pow(geoCollapse[0] - b, 2) + Math.pow(geoCollapse[1] - c, 2)).toFixed(3)}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-cyan-700">Observer Proxy:</span>
                 <span className="text-amber-400">{Math.sqrt(Math.pow(obsCoord[0] - b, 2) + Math.pow(obsCoord[1] - c, 2)).toFixed(3)}</span>
               </div>
             </div>
           </div>
        </Card>
      </div>
    </div>
  );
}
