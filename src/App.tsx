import React, { useState, useEffect, useMemo } from 'react';
import {
  Activity,
  Network,
  ShieldCheck,
  ShieldAlert,
  Cpu,
  Sparkles,
  Wifi,
  ArrowUpRight,
  ArrowDownLeft,
  Compass,
  Globe,
  Plus,
  Edit2,
  RotateCw,
  Trash2,
  Search,
  Filter,
  Star,
  Play,
  CheckCircle2,
  Trophy,
  Award,
  Lock,
  BookOpen,
  Download,
  AlertTriangle,
  Send,
  X,
  ArrowLeftRight,
  CreditCard,
  Radio,
  Settings,
  HelpCircle,
  HardDrive,
  RefreshCw,
  Zap,
  Info,
  Calendar,
  LockKeyhole,
  Check,
  Smartphone,
  ChevronRight,
  Database,
  ExternalLink,
  Github,
  Moon,
  ChevronDown
} from 'lucide-react';
import { initialApps, initialUsageHistory, initialPackages, initialBadges, initialChallenges, kotlinCodeTemplates } from './data';
import { AppConsumption, InternetPackage, NetworkUsage, Badge, Challenge, ChatMessage, CodeTemplate, NetworkQuality } from './types';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'dashboard' | 'packages' | 'apps' | 'network' | 'assistant' | 'gamification' | 'security' | 'developer'>('dashboard');

  // Core Data State
  const [apps, setApps] = useState<AppConsumption[]>(initialApps);
  const [packages, setPackages] = useState<InternetPackage[]>(initialPackages);
  const [usageHistory, setUsageHistory] = useState<NetworkUsage[]>(initialUsageHistory);
  const [badges, setBadges] = useState<Badge[]>(initialBadges);
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);
  const [xp, setXp] = useState<number>(3760);
  const [level, setLevel] = useState<number>(14);

  // Simulation & Spikes Ticker
  const [simulatedUsageTodayGB, setSimulatedUsageTodayGB] = useState<number>(1.42);
  const [isSimulatingTraffic, setIsSimulatingTraffic] = useState<boolean>(false);
  const [pulseCount, setPulseCount] = useState<number>(0);

  // Search & Filter State
  const [appSearch, setAppSearch] = useState<string>('');
  const [selectedAppCategory, setSelectedAppCategory] = useState<string>('All');
  const [appSortingField, setAppSortingField] = useState<'total' | 'mobile' | 'background' | 'name'>('total');
  const [favoriteApps, setFavoriteApps] = useState<string[]>(['YouTube', 'Instagram']);
  const [groupAppsByCategory, setGroupAppsByCategory] = useState<boolean>(false);

  // Packages Operations
  const [isPackageModalOpen, setIsPackageModalOpen] = useState<boolean>(false);
  const [packageEditingId, setPackageEditingId] = useState<string | null>(null);
  const [pkgForm, setPkgForm] = useState({
    name: '',
    totalVolumeGB: 20,
    remainingVolumeGB: 20,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    autoRenewal: true,
    operatorName: 'T-Mobile eSIM',
    type: 'eSIM' as any,
    notes: ''
  });

  // Alerts Settings State
  const [alertConfig, setAlertConfig] = useState({
    alertAt25: true,
    alertAt10: true,
    highBackgroundUsage: true,
    consumptionSpikeDetect: true,
    dailyLimitMB: 1500,
    dailyLimitEnabled: true,
    silentAlerts: false
  });
  
  // Simulated Alert Feed / Notify List
  const [systemAlerts, setSystemAlerts] = useState<Array<{ id: string; title: string; desc: string; type: 'warning' | 'info' | 'success' }>>([
    { id: '1', title: 'Package Expiration Near', desc: 'Europe eSIM Travel Plan expires in 2 days.', type: 'warning' },
    { id: '2', title: 'Background Sync Spurt', desc: 'Google Play Services consumed 120MB in idle background sync.', type: 'info' }
  ]);

  // Network Analytics State
  const [networkQuality, setNetworkQuality] = useState<NetworkQuality>({
    currentType: '5G',
    signalStrengthDBm: -78,
    downloadSpeedMbps: 234.5,
    uploadSpeedMbps: 48.2,
    pingMs: 14,
    jitterMs: 3,
    packetLossPercent: 0.1,
    stabilityScore: 98
  });
  const [speedTestActive, setSpeedTestActive] = useState<boolean>(false);
  const [speedTestProgress, setSpeedTestProgress] = useState<number>(0); // 0 to 100
  const [speedTestResults, setSpeedTestResults] = useState<{ download: number; upload: number; ping: number } | null>(null);
  const [speedTestHistory, setSpeedTestHistory] = useState<Array<{ date: string; download: number; upload: number; ping: number }>>([
    { date: '2026-06-02 10:14', download: 182.4, upload: 33.1, ping: 18 },
    { date: '2026-06-01 16:42', download: 245.9, upload: 52.0, ping: 11 }
  ]);

  // AI Assistant Chat State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 'start', role: 'assistant', content: 'Greeting Operator, I am **Ripar AI**, your autonomous digital consumption intelligence companion. Ask me to audit your background apps, summarize current roaming costs, predict eSIM depletion rates, or draft a WorkManager background scheduler.', timestamp: '14:33' }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [chatIsLoading, setChatIsLoading] = useState<boolean>(false);

  // AI Insights State
  const [insightsLoading, setInsightsLoading] = useState<boolean>(false);
  const [aiInsights, setAiInsights] = useState<{
    abnormalDetected: boolean;
    anomalyMessage: string;
    expirationForecast: string;
    recommendations: string[];
  }>({
    abnormalDetected: true,
    anomalyMessage: 'Background sync consumption of Google Play Services grew by 35% over the past 24 hours while tethered.',
    expirationForecast: 'Your Europe eSIM with 2.15GB remaining will deplete in approximately 4 days based on your current 500MB roaming daily limits.',
    recommendations: [
      'De-register heavy background synchronization for Instagram and Spotify over cellular connections.',
      'Initialize Ripar Data-Saver Mode directly to apply strict packet throttling rules.',
      'Configure auto schedules in WorkManager to postpone heavy sync logs until connected to non-metered hotel Wi-Fi.'
    ]
  });

  // Privacy / Zero-Trust State
  const [biometricLocked, setBiometricLocked] = useState<boolean>(true);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [encryptionEnabled, setEncryptionEnabled] = useState<boolean>(true);
  const [gdprConsent, setGdprConsent] = useState<boolean>(true);
  const [backupActive, setBackupActive] = useState<boolean>(false);

  // Developer Code Hub Select State
  const [selectedKotlinTemplate, setSelectedKotlinTemplate] = useState<CodeTemplate>(kotlinCodeTemplates[0]);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Home Screen Widgets Material Theme State
  const [materialColorMode, setMaterialColorMode] = useState<'neon_cyan' | 'material_purple' | 'titanium_gray'>('neon_cyan');

  // Time Series Analytics Selected Scale
  const [analyticsScale, setAnalyticsScale] = useState<'Session' | 'Hourly' | 'Daily' | 'Weekly' | 'Monthly' | 'Yearly'>('Daily');

  // Trigger Live Simulation incremental spikes
  useEffect(() => {
    let interval: any = null;
    if (isSimulatingTraffic) {
      interval = setInterval(() => {
        setPulseCount(prev => prev + 1);
        
        // Randomize consumption delta in MB
        const mobileDelta = Math.random() > 0.4 ? Math.floor(Math.random() * 8) + 1 : 0;
        const wifiDelta = Math.random() > 0.2 ? Math.floor(Math.random() * 25) + 5 : 0;
        const backgroundDelta = Math.floor(Math.random() * 3) + 1;

        // Increment today's aggregate
        setSimulatedUsageTodayGB(prev => prev + (mobileDelta + wifiDelta) / 1024);

        // Update random app statistics in state
        setApps(prevApps => {
          return prevApps.map(app => {
            if (app.name === 'YouTube' || app.name === 'Instagram' || app.name === 'Spotify') {
              const appMobilePlus = Math.random() > 0.6 ? mobileDelta : 0;
              const appWifiPlus = Math.random() > 0.4 ? wifiDelta : 0;
              return {
                ...app,
                totalMB: app.totalMB + appMobilePlus + appWifiPlus,
                mobileMB: app.mobileMB + appMobilePlus,
                wifiMB: app.wifiMB + appWifiPlus,
                backgroundMB: app.backgroundMB + (Math.random() > 0.8 ? backgroundDelta : 0),
                foregroundMB: app.foregroundMB + appMobilePlus + appWifiPlus
              };
            }
            return app;
          });
        });

        // Trigger unusual spike warning randomly during simulation
        if (mobileDelta > 6 && Math.random() > 0.85) {
          const newAlert = {
            id: String(Date.now()),
            title: 'Unusually High Cellular Spike',
            desc: `Continuous cellular transfer exceeding 8MB/s registered over your Verizon carrier network.`,
            type: 'warning' as const
          };
          setSystemAlerts(prev => [newAlert, ...prev]);
        }
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isSimulatingTraffic]);

  // Real-time speedometer ticking simulator during test
  useEffect(() => {
    let speedInterval: any = null;
    if (speedTestActive) {
      speedInterval = setInterval(() => {
        setSpeedTestProgress(prev => {
          if (prev >= 100) {
            clearInterval(speedInterval);
            const finalDL = +(150 + Math.random() * 680).toFixed(1);
            const finalUL = +(20 + Math.random() * 80).toFixed(1);
            const finalPing = Math.floor(10 + Math.random() * 15);
            setSpeedTestResults({
              download: finalDL,
              upload: finalUL,
              ping: finalPing
            });
            setSpeedTestActive(false);
            setSpeedTestHistory(history => [
              { date: new Date().toISOString().replace('T', ' ').substring(0, 16), download: finalDL, upload: finalUL, ping: finalPing },
              ...history
            ]);
            // Unlock speedometer badge if speed exceeds 500
            if (finalDL > 500) {
              setBadges(curr => curr.map(b => b.id === 'b_3' ? { ...b, unlocked: true } : b));
            }
            return 100;
          }
          return prev + 5;
        });
      }, 150);
    }
    return () => clearInterval(speedInterval);
  }, [speedTestActive]);

  // Handlers
  const handleValidatePin = () => {
    if (pinInput === '2026' || pinInput === '1234') {
      setBiometricLocked(false);
      setPinError(null);
    } else {
      setPinError('Incorrect authorization code. Try "2026" or "1234" for preview access.');
    }
  };

  // Chat API Integration with Gemini
  const submitChatMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: String(Date.now()),
      role: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setChatIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage.content,
          chatHistory: chatMessages.slice(1).map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error('API server failed');
      }

      const data = await response.json();
      setChatMessages(prev => [...prev, {
        id: String(Date.now() + 1),
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (err: any) {
      // Local fallback in case server or key fails
      setChatMessages(prev => [...prev, {
        id: String(Date.now() + 2),
        role: 'assistant',
        content: `**[Demo Feedback / Offline Mode]** This simulation showcases Ripar AI Consumption analytics. Your prompt: *"${userMessage.content}"* would otherwise query our loaded model using the \`@google/genai\` SDK. For secure, high-precision results, please ensure a valid **GEMINI_API_KEY** is populated in your developer panel under Settings > Secrets.`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setChatIsLoading(false);
    }
  };

  // Run AI Insights analysis
  const requestDynamicAudit = async () => {
    setInsightsLoading(true);
    try {
      const response = await fetch('/api/gemini/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usageHistory: usageHistory,
          activePackages: packages
        })
      });
      if (response.ok) {
        const data = await response.json();
        setAiInsights({
          abnormalDetected: data.abnormalDetected ?? true,
          anomalyMessage: data.anomalyMessage ?? 'Nominal bandwidth levels logged over multi-carriers.',
          expirationForecast: data.expirationForecast ?? 'Remaining days stable.',
          recommendations: data.recommendations ?? ['Configure routine cache cleaners']
        });
      }
    } catch {
      // Keep mock insights as realistic robust state
    } finally {
      setInsightsLoading(false);
    }
  };

  // Copy code helper
  const handleCopyCode = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  // Toggle Favorite App
  const toggleFavorite = (appName: string) => {
    if (favoriteApps.includes(appName)) {
      setFavoriteApps(favoriteApps.filter(name => name !== appName));
    } else {
      setFavoriteApps([...favoriteApps, appName]);
    }
  };

  // Package CRUDS
  const handleSavePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (packageEditingId) {
      setPackages(packages.map(p => p.id === packageEditingId ? {
        ...p,
        ...pkgForm
      } : p));
      setPackageEditingId(null);
    } else {
      const newPkg: InternetPackage = {
        id: 'pkg_' + Date.now(),
        ...pkgForm,
        status: 'active'
      };
      setPackages([...packages, newPkg]);
    }
    setIsPackageModalOpen(false);
  };

  const handleEditPackageClick = (pkg: InternetPackage) => {
    setPackageEditingId(pkg.id);
    setPkgForm({
      name: pkg.name,
      totalVolumeGB: pkg.totalVolumeGB,
      remainingVolumeGB: pkg.remainingVolumeGB,
      startDate: pkg.startDate,
      endDate: pkg.endDate,
      autoRenewal: pkg.autoRenewal,
      operatorName: pkg.operatorName,
      type: pkg.type,
      notes: pkg.notes
    });
    setIsPackageModalOpen(true);
  };

  const handleDeletePackage = (id: string) => {
    setPackages(packages.filter(p => p.id !== id));
  };

  // Complete a Challenge manually for XP and level-ups
  const handleCompleteChallenge = (id: string) => {
    setChallenges(challenges.map(ch => {
      if (ch.id === id && !ch.completed) {
        const rewardXP = ch.xpReward;
        const totalXP = xp + rewardXP;
        const currentMilestone = level * 300;
        
        let targetXP = totalXP;
        let finalLevel = level;
        while (targetXP >= (finalLevel * 500)) {
          targetXP -= (finalLevel * 500);
          finalLevel++;
        }
        setXp(targetXP);
        setLevel(finalLevel);

        // Add visual success toast
        const completedAlert = {
          id: String(Date.now()),
          title: 'Challenge Acquired!',
          desc: `Completed "${ch.title}" for +${rewardXP} XP points. Level-up advanced!`,
          type: 'success' as const
        };
        setSystemAlerts(prev => [completedAlert, ...prev]);

        return { ...ch, progress: ch.total, completed: true };
      }
      return ch;
    }));
  };

  // Export report with actual client generation files
  const handleExportData = (format: 'PDF' | 'CSV' | 'Excel') => {
    let text = `App Name,Package Name,Category,Total (MB),Mobile (MB),WiFi (MB),Background (MB),Foreground (MB)\n`;
    apps.forEach(app => {
      text += `"${app.name}","${app.packageName}","${app.category}",${app.totalMB},${app.mobileMB},${app.wifiMB},${app.backgroundMB},${app.foregroundMB}\n`;
    });
    
    const blob = new Blob([text], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ripar_cellular_report_${new Date().toISOString().slice(0,10)}.${format === 'CSV' ? 'csv' : 'txt'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    const toast = {
      id: String(Date.now()),
      title: 'Report Compiled & Saved',
      desc: `Your telemetry analytics file has been exported as ${format} standard logs.`,
      type: 'success' as const
    };
    setSystemAlerts(prev => [toast, ...prev]);
  };

  // Sorting & Filtering of App usage metrics
  const sortedAndFilteredApps = useMemo(() => {
    let result = apps.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(appSearch.toLowerCase()) || 
                            app.packageName.toLowerCase().includes(appSearch.toLowerCase());
      const matchesCategory = selectedAppCategory === 'All' || app.category === selectedAppCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort matching field
    result.sort((a, b) => {
      if (appSortingField === 'total') return b.totalMB - a.totalMB;
      if (appSortingField === 'mobile') return b.mobileMB - a.mobileMB;
      if (appSortingField === 'background') return b.backgroundMB - a.backgroundMB;
      if (appSortingField === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

    return result;
  }, [apps, appSearch, selectedAppCategory, appSortingField]);

  return (
    <div className="w-full min-h-screen bg-[#050B18] text-white font-sans selection:bg-[#00D2FF]/20 overflow-x-hidden">
      
      {/* Dynamic Push Toast Notification Bar */}
      {systemAlerts.length > 0 && (
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full">
          {systemAlerts.slice(0, 3).map(alert => (
            <div
              key={alert.id}
              className={`p-4 rounded-xl shadow-xl flex gap-3 border transition-all animate-bounce ${
                alert.type === 'warning'
                  ? 'bg-[#1e1315] border-amber-500/30 text-amber-200'
                  : alert.type === 'success'
                  ? 'bg-[#0f1d15] border-emerald-500/30 text-emerald-100'
                  : 'bg-[#11192e] border-blue-500/30 text-blue-100'
              }`}
            >
              <div className="mt-0.5">
                {alert.type === 'warning' ? (
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                ) : alert.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <Info className="w-5 h-5 text-blue-400" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider">{alert.title}</h4>
                  <button
                    onClick={() => setSystemAlerts(systemAlerts.filter(a => a.id !== alert.id))}
                    className="p-0.5 rounded hover:bg-white/10"
                  >
                    <X className="w-3 h-3 text-slate-400" />
                  </button>
                </div>
                <p className="text-xs mt-1 text-slate-300 leading-normal">{alert.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Screen Biometric Gate Simulator (Privacy Shield) */}
      {biometricLocked && (
        <div className="fixed inset-0 z-50 bg-[#050b18]/95 flex items-center justify-center p-6 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#141C2C] rounded-[32px] p-8 border border-white/10 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 bg-gradient-to-tr from-[#00D2FF] to-[#9D50BB] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 mb-6">
                <Lock className="w-8 h-8 text-white" />
              </div>
              
              <h2 className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                PRIVACY GUARD ENFORCED
              </h2>
              <p className="text-xs font-semibold text-sky-400 mt-2 uppercase tracking-wide">
                Zero-Trust Android Encryption Active
              </p>
              <p className="text-sm text-slate-400 mt-4 leading-relaxed max-w-sm">
                Ripar secures consumption telemetry in SQLCipher local data-stores. Log in using biometric simulation or enter your security password to bypass.
              </p>

              <div className="mt-8 w-full max-w-xs space-y-4">
                <div>
                  <label className="block text-slate-500 text-[10px] uppercase font-bold tracking-widest text-left mb-2">
                    Enter passcode or Quick Bypass (1234 / 2026)
                  </label>
                  <input
                    type="password"
                    value={pinInput}
                    onChange={e => setPinInput(e.target.value)}
                    placeholder="••••"
                    className="w-full py-3.5 bg-black/40 rounded-xl border border-white/10 text-center text-xl font-bold text-white tracking-widest focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    onKeyDown={e => e.key === 'Enter' && handleValidatePin()}
                  />
                  {pinError && (
                    <p className="text-xs text-rose-400 mt-2 font-semibold">{pinError}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => {
                      setPinInput('2026');
                      setBiometricLocked(false);
                    }}
                    className="py-2.5 bg-white/5 rounded-xl text-xs font-semibold hover:bg-white/10 border border-white/5 transition-colors"
                  >
                    Auto-Fill 2026
                  </button>
                  <button
                    onClick={handleValidatePin}
                    className="py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-xs font-bold hover:brightness-110 active:scale-95 transition-all text-white flex items-center justify-center gap-1.5"
                  >
                    Unlock <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/5 w-full">
                <span className="text-[10px] text-slate-500 tracking-wider">
                  Ripar adheres to GDPR & fully encrypts packet monitors using AES-256 local-first structures.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Primary Top App Bar */}
      <header className="h-20 flex items-center justify-between px-8 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-[#00D2FF] to-[#9D50BB] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-xl font-bold italic tracking-tighter text-white">R</span>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              RIPAR
            </h1>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Intel Server v2.0</p>
          </div>
        </div>

        {/* Live status indicators */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#141C2C] rounded-full border border-white/10">
            <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></div>
            <span className="text-xs font-medium text-slate-300">AI AGENT PERSISTENT</span>
          </div>
          
          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <div className="text-right">
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Carrier Plan</p>
              <p className="text-sm font-semibold text-[#00FFF0]">5G • Verizon Business</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-sm font-bold bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 text-cyan-200">
              U
            </div>
          </div>
        </div>
      </header>

      {/* Primary Grid Layout */}
      <div className="flex">
        
        {/* Left Side Tab Navigation Rail */}
        <nav className="w-24 border-r border-white/5 flex flex-col items-center py-8 gap-6 shrink-0 min-h-[calc(100vh-80px)]">
          <button
            onClick={() => setActiveTab('dashboard')}
            title="Dashboard Overview"
            className={`p-3 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'dashboard'
                ? 'text-cyan-400 bg-cyan-500/10 border-cyan-400/20 shadow-md shadow-cyan-500/5'
                : 'text-slate-500 hover:text-white border-transparent'
            }`}
          >
            <Activity className="w-6 h-6" />
          </button>

          <button
            onClick={() => setActiveTab('packages')}
            title="Advanced Packages"
            className={`p-3 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'packages'
                ? 'text-cyan-400 bg-cyan-500/10 border-cyan-400/20 shadow-md shadow-cyan-500/5'
                : 'text-slate-500 hover:text-white border-transparent'
            }`}
          >
            <CreditCard className="w-6 h-6" />
          </button>

          <button
            onClick={() => setActiveTab('apps')}
            title="Application Details"
            className={`p-3 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'apps'
                ? 'text-cyan-400 bg-cyan-500/10 border-cyan-400/20 shadow-md shadow-cyan-500/5'
                : 'text-slate-500 hover:text-white border-transparent'
            }`}
          >
            <Smartphone className="w-6 h-6" />
          </button>

          <button
            onClick={() => setActiveTab('network')}
            title="Speed & Diagnostics"
            className={`p-3 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'network'
                ? 'text-cyan-400 bg-cyan-500/10 border-cyan-400/20 shadow-md shadow-cyan-500/5'
                : 'text-slate-500 hover:text-white border-transparent'
            }`}
          >
            <Wifi className="w-6 h-6" />
          </button>

          <button
            onClick={() => setActiveTab('assistant')}
            title="Ripar AI Assistant"
            className={`p-3 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'assistant'
                ? 'text-cyan-400 bg-cyan-500/10 border-cyan-400/20 shadow-md shadow-cyan-500/5'
                : 'text-slate-500 hover:text-white border-transparent'
            }`}
          >
            <Sparkles className="w-6 h-6" />
          </button>

          <button
            onClick={() => setActiveTab('gamification')}
            title="Gamification & Challenges"
            className={`p-3 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'gamification'
                ? 'text-cyan-400 bg-cyan-500/10 border-cyan-400/20 shadow-md shadow-cyan-500/5'
                : 'text-slate-500 hover:text-white border-transparent'
            }`}
          >
            <Trophy className="w-6 h-6" />
          </button>

          <button
            onClick={() => setActiveTab('security')}
            title="Privacy Guard Settings"
            className={`p-3 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'security'
                ? 'text-cyan-400 bg-cyan-500/10 border-cyan-400/20 shadow-md shadow-cyan-500/5'
                : 'text-slate-500 hover:text-white border-transparent'
            }`}
          >
            <ShieldCheck className="w-6 h-6" />
          </button>

          <button
            onClick={() => setActiveTab('developer')}
            title="Kotlin Code Hub"
            className={`p-3 rounded-2xl border transition-all cursor-pointer ${
              activeTab === 'developer'
                ? 'text-cyan-400 bg-cyan-500/10 border-cyan-400/20 shadow-md shadow-cyan-500/5'
                : 'text-slate-500 hover:text-white border-transparent'
            }`}
          >
            <BookOpen className="w-6 h-6" />
          </button>
        </nav>

        {/* Core Main App Interface Viewport Area */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full transition-all duration-300">
          
          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Header section with toggle simulator */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-3xl font-extrabold tracking-tight">Digital Traffic Intelligence</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Real-time monitoring network, active carrier profiles, and AI diagnostics.
                  </p>
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setIsSimulatingTraffic(!isSimulatingTraffic)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide flex items-center gap-2 border transition-all ${
                      isSimulatingTraffic
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-cyan-500/10 text-cyan-400 border-cyan-400/20 hover:bg-cyan-500/20'
                    }`}
                  >
                    <RefreshCw className={`w-4 h-4 ${isSimulatingTraffic ? 'animate-spin' : ''}`} />
                    {isSimulatingTraffic ? 'SPIKING TRAFFIC RUNNING...' : 'SIMULATE WEB TRAFFIC'}
                  </button>

                  <button
                    onClick={requestDynamicAudit}
                    disabled={insightsLoading}
                    className="px-4 py-2 bg-[#9D50BB]/20 hover:bg-[#9D50BB]/30 text-purple-300 border border-[#9D50BB]/30 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {insightsLoading ? 'AUDITING...' : 'RUN RIPAR AI AUDIT'}
                  </button>
                </div>
              </div>

              {/* Bento Grid Top Layer */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Hero Card: Primary Package Volume */}
                <div className="lg:col-span-8 bg-[#141C2C] rounded-[32px] p-8 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                  <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-center gap-4 pb-6">
                    <div>
                      <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest block mb-1">
                        Active Profile Priority Status
                      </span>
                      <h3 className="text-xl font-bold">Verizon Mobile Data Premium</h3>
                      <p className="text-[#00FFF0] text-xs font-semibold mt-1">Unlimited Monthly Plus Unlimited</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-2xl flex items-center gap-3 self-start md:self-auto">
                      <div className="h-2 w-2 rounded-full bg-[#00FFF0] animate-pulse"></div>
                      <div className="text-left">
                        <span className="text-[9px] text-slate-500 uppercase font-black block">Active eSIM 2</span>
                        <span className="text-xs font-bold">Orange Europe Roam</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/5">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-slate-400 block mb-1">Primary Left</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-extrabold tracking-tight">34.20</span>
                        <span className="text-lg font-light text-slate-500">GB</span>
                      </div>
                      <span className="text-[10px] text-slate-500 block">Out of 50 GB allowance</span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-slate-400 block mb-1">Today's Consumption</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-extrabold tracking-tight text-[#00FFF0]">
                          {simulatedUsageTodayGB.toFixed(2)}
                        </span>
                        <span className="text-lg font-light text-slate-500">GB</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-medium block">
                        Under daily budget limit
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-slate-400 block mb-1">Expiration Forecast</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-extrabold tracking-tight text-amber-400">12</span>
                        <span className="text-lg font-light text-slate-500">Days</span>
                      </div>
                      <span className="text-[10px] text-slate-500 block">Autorenew occurs June 14</span>
                    </div>
                  </div>

                  {/* Absolute positioning background glowing circle */}
                  <div className="absolute right-[-40px] bottom-[-40px] w-56 h-56 rounded-full border-[10px] border-[#00FFF0]/5 border-t-[#00FFF0]/30 rotate-[45deg] pointer-events-none hidden md:block"></div>
                </div>

                {/* Gamification Circle Progress Widget Card */}
                <div className="lg:col-span-4 bg-gradient-to-br from-[#9D50BB]/20 to-[#6E48AA]/5 rounded-[32px] p-6 border border-[#9D50BB]/10 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <div className="w-10 h-10 rounded-xl bg-[#9D50BB]/20 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-purple-300 animate-bounce" />
                    </div>
                    <span className="text-[#9D50BB] text-[10px] uppercase font-extrabold tracking-widest">
                      XP MILESTONES
                    </span>
                  </div>

                  <div className="py-2">
                    <span className="text-xs text-white/50 uppercase font-semibold">Current Badge Status</span>
                    <h4 className="text-3xl font-black mt-1">Level {level}</h4>
                    <p className="text-xs text-slate-300 mt-1">System Optimizer Rating</p>

                    <div className="w-full h-2 bg-white/10 rounded-full mt-4 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300" 
                        style={{ width: `${Math.min(100, (xp / (level * 500)) * 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-[10px] text-slate-400">XP Progress: {xp} XP</span>
                      <span className="text-[10px] text-[#00FFF0] font-bold">Goal: {level * 500} XP</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('gamification')}
                    className="text-xs font-semibold py-2 bg-white/5 hover:bg-white/10 text-slate-200 rounded-xl uppercase tracking-wider text-center mt-2 transition-colors border border-white/5"
                  >
                    View active Quests
                  </button>
                </div>
              </div>

              {/* Middle Section: Real-time graphs & AI Agent Insights info */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Network Traffic Scale & Charts */}
                <div className="lg:col-span-8 bg-[#141C2C] rounded-[32px] p-6 border border-white/5 flex flex-col justify-between">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg font-bold">Comprehensive Traffic Timeseries</h3>
                      <p className="text-xs text-slate-400 mt-0.5">Mobile Data, Hotspot tethering, and VPN tunnels comparison.</p>
                    </div>

                    <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl self-start sm:self-auto">
                      {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as const).map(scale => (
                        <button
                          key={scale}
                          onClick={() => setAnalyticsScale(scale)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all uppercase ${
                            analyticsScale === scale
                              ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-400/20'
                              : 'text-slate-400 hover:text-white border border-transparent'
                          }`}
                        >
                          {scale}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Beautiful Hand-Crafted Interactive SVG Area Chart */}
                  <div className="h-64 w-full relative pt-2">
                    <svg className="w-full h-full" viewBox="0 0 700 240" fill="none" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="cyanArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#00D2FF" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#00D2FF" stopOpacity="0.0" />
                        </linearGradient>
                        <linearGradient id="purpleArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#9D50BB" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#9D50BB" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Horizontal Gridlines */}
                      <line x1="0" y1="40" x2="700" y2="40" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                      <line x1="0" y1="100" x2="700" y2="100" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                      <line x1="0" y1="160" x2="700" y2="160" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                      
                      {/* Interactive dynamic path mapping */}
                      {/* Path 1: Wifi / General - Purple */}
                      <path
                        d="M0,180 Q100,110 200,160 T400,90 T600,130 T700,50 L700,220 L0,220 Z"
                        fill="url(#purpleArea)"
                        stroke="#9D50BB"
                        strokeWidth="2"
                        className="transition-all duration-1000"
                      />

                      {/* Path 2: Mobile Network Traffic - Hot glowing cyan area */}
                      <path
                        d="M0,200 Q100,150 200,120 T400,140 T580,70 T700,110 L700,220 L0,220 Z"
                        fill="url(#cyanArea)"
                        stroke="#00D2FF"
                        strokeWidth="3.5"
                        className="transition-all duration-1000"
                      />

                      {/* Highlight circles on peak hour */}
                      <circle cx="580" cy="70" r="6" fill="#00D2FF" />
                      <circle cx="580" cy="70" r="12" stroke="#00D2FF" strokeWidth="2" opacity="0.4" className="animate-ping" />
                    </svg>

                    <div className="absolute top-2 left-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5 text-xs text-slate-300">
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#00D2FF] mr-2"></span>
                      Carrier Data Peak: <span className="font-bold text-white">2.45 MB / Sec</span>
                    </div>

                    <div className="absolute top-2 right-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5 text-xs text-slate-300">
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#9D50BB] mr-2"></span>
                      Wi-Fi / Hotspot Peak: <span className="font-bold text-white">8.1 GB Total</span>
                    </div>
                  </div>

                  {/* Horizontal Labels */}
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-4">
                    <span>Morning (08:00)</span>
                    <span>Midday (13:00)</span>
                    <span>Sunset (18:00)</span>
                    <span>Night Shift (23:00)</span>
                  </div>
                </div>

                {/* AI Consumption Intelligence Card */}
                <div className="lg:col-span-4 bg-[#141C2C] rounded-[32px] p-6 border border-white/5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                        <Sparkles className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm">Ripar AI Intelligence</h4>
                        <span className="text-[9px] text-slate-500 uppercase font-black">Consumption Engine</span>
                      </div>
                    </div>

                    <div className="space-y-3.5 mt-4">
                      <div className="p-3.5 bg-blue-500/5 rounded-2xl border-l-4 border-blue-500">
                        <span className="text-[10px] text-blue-400 uppercase font-bold tracking-widest block mb-0.5">Anomaly System Diagnostic</span>
                        <p className="text-xs text-sky-100 leading-relaxed">
                          {aiInsights.anomalyMessage}
                        </p>
                      </div>

                      <div className="p-3.5 bg-amber-500/5 rounded-2xl border-l-4 border-amber-500">
                        <span className="text-[10px] text-amber-400 uppercase font-bold tracking-widest block mb-0.5">Deduction Forecast</span>
                        <p className="text-xs text-amber-100 leading-relaxed">
                          {aiInsights.expirationForecast}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('assistant')}
                    className="mt-6 w-full py-3.5 bg-[#1a253a] hover:bg-[#202d46] text-white border border-white/5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all"
                  >
                    View Ripar Assistant Advice
                  </button>
                </div>
              </div>

              {/* Bottom Layer: Top Consumers & Network Info widget rows */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Top 3 App Consumers Widget */}
                <div className="lg:col-span-6 bg-[#141C2C] rounded-[32px] p-6 border border-white/5">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Top Energy Consumers</h4>
                    <button onClick={() => setActiveTab('apps')} className="text-xs text-[#00FFF1] hover:underline flex items-center gap-1">
                      Full List <ChevronRight className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {apps.slice(0, 3).map((app, index) => (
                      <div key={app.name} className="flex items-center justify-between p-3.5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-transparent hover:border-white/5">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold text-slate-500 w-5">#{index + 1}</span>
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold ${
                            index === 0 ? 'bg-red-500/10 text-red-400' : index === 1 ? 'bg-pink-500/10 text-pink-400' : 'bg-green-500/10 text-green-400'
                          }`}>
                            {app.name.charAt(0)}
                          </div>
                          <div>
                            <span className="font-bold text-sm block">{app.name}</span>
                            <span className="text-[10px] text-slate-400 block">{app.category} • {app.lastActive}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-extrabold text-[#00FFF0] block">
                            {(app.totalMB / 1024).toFixed(2)} GB
                          </span>
                          <span className="text-[10px] text-slate-400 block">
                            {((app.mobileMB / app.totalMB) * 100).toFixed(0)}% cellular
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Network Quality Center Widget */}
                <div className="lg:col-span-6 bg-[#141C2C] rounded-[32px] p-6 border border-white/5 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Active Pipeline Stability</h4>
                      <span className="text-emerald-400 text-xs font-semibold px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                        QCI Priority Level 1
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-white/5 border border-white/5 p-4 rounded-2xl text-center">
                        <span className="text-[9px] text-slate-500 uppercase font-black block">Ping Rate</span>
                        <span className="text-xl font-bold block mt-1">{networkQuality.pingMs} ms</span>
                        <span className="text-[9px] text-slate-400 block mt-0.5">Ultra stability</span>
                      </div>

                      <div className="bg-white/5 border border-white/5 p-4 rounded-2xl text-center">
                        <span className="text-[9px] text-slate-500 uppercase font-black block">Signal Gain</span>
                        <span className="text-xl font-bold block mt-1 text-emerald-400">
                          {networkQuality.signalStrengthDBm} dBm
                        </span>
                        <span className="text-[9px] text-slate-400 block mt-0.5">Excellent cell</span>
                      </div>

                      <div className="bg-white/5 border border-white/5 p-4 rounded-2xl text-center">
                        <span className="text-[9px] text-slate-500 uppercase font-black block">Packet Loss</span>
                        <span className="text-xl font-bold block mt-1">{networkQuality.packetLossPercent}%</span>
                        <span className="text-[9px] text-slate-400 block mt-0.5">Jitter {networkQuality.jitterMs}ms</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                    <div className="text-left">
                      <span className="text-[10px] text-slate-500 uppercase font-bold block">Network Stability</span>
                      <p className="text-sm font-bold text-[#00FFF1]">98.4% Secure Rating</p>
                    </div>

                    <button
                      onClick={() => setActiveTab('network')}
                      className="px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-xl text-xs font-bold transition-colors border border-cyan-400/10"
                    >
                      Run Speed Diagnostics
                    </button>
                  </div>
                </div>

              </div>

              {/* Home Screen Widgets Preview Section */}
              <div className="bg-[#141C2C]/10 border border-white/5 rounded-[32px] p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-md font-bold uppercase tracking-widest text-[#00FFF0]">
                      Material You Home Screen Widget Canvas
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Render dynamic widgets on the active device using Android widgets framework.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Accent:</span>
                    <button
                      onClick={() => setMaterialColorMode('neon_cyan')}
                      className={`w-4 h-4 rounded-full bg-[#00FFF0] ${materialColorMode === 'neon_cyan' ? 'outline-2 outline-white scale-125' : ''}`}
                    ></button>
                    <button
                      onClick={() => setMaterialColorMode('material_purple')}
                      className={`w-4 h-4 rounded-full bg-[#9D50BB] ${materialColorMode === 'material_purple' ? 'outline-2 outline-white scale-125' : ''}`}
                    ></button>
                    <button
                      onClick={() => setMaterialColorMode('titanium_gray')}
                      className={`w-4 h-4 rounded-full bg-slate-500 ${materialColorMode === 'titanium_gray' ? 'outline-2 outline-white scale-125' : ''}`}
                    ></button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Small Widget */}
                  <div className="md:col-span-3 bg-[#111622] border border-white/5 rounded-[24px] p-4 flex flex-col justify-between h-40">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-black uppercase text-slate-400">Ripar Today</span>
                      <Activity className={`w-4 h-4 ${
                        materialColorMode === 'neon_cyan' ? 'text-[#00FFF0]' : materialColorMode === 'material_purple' ? 'text-purple-400' : 'text-slate-300'
                      }`} />
                    </div>
                    <div>
                      <span className="text-2xl font-extrabold">1.42 GB</span>
                      <p className="text-[9px] text-slate-500 mt-0.5">Cellular + Wi-Fi</p>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 w-2/3"></div>
                    </div>
                  </div>

                  {/* Medium Widget */}
                  <div className="md:col-span-4 bg-[#111622] border border-white/5 rounded-[24px] p-4 flex flex-col justify-between h-40">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-black uppercase text-slate-400">Packages remaining</span>
                      <div className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[8px] font-bold rounded">Active</div>
                    </div>
                    <div>
                      <span className="text-3xl font-extrabold text-[#00FFF0]">34.20 <span className="text-sm font-normal text-slate-400">GB Left</span></span>
                      <p className="text-[9px] text-slate-400 mt-1">Europe Travel Plan deplete in 4 days</p>
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-500 font-bold border-t border-white/5 pt-2">
                      <span>Total: 50.0 GB</span>
                      <span>12 Days Left</span>
                    </div>
                  </div>

                  {/* Large Widget */}
                  <div className="md:col-span-5 bg-[#111622] border border-white/5 rounded-[24px] p-4 flex flex-col justify-between h-40">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                      <span className="text-[9px] font-black uppercase text-slate-300">Ripar Global Dashboard Summary</span>
                      <span className="text-[9px] font-bold text-sky-400">5G Verizon</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 my-2 text-left">
                      <div>
                        <span className="text-[9px] text-slate-500 block">TODAY CONSUME</span>
                        <span className="text-lg font-extrabold text-white">1.42 GB</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-500 block">ROAMING TOTAL</span>
                        <span className="text-lg font-extrabold text-amber-400">7.85 GB</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[8px] text-slate-500 font-bold pt-2 border-t border-white/5">
                      <span>Last dynamic sync: 15 seconds ago</span>
                      <span className="text-emerald-400">Secure AES</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* TAB 2: PACKAGES HUB */}
          {activeTab === 'packages' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-3xl font-extrabold tracking-tight">Active Packages Engine</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Manage multiple cellular subscriptions, travel eSIM blocks, and temporary Wi-Fi vouchers.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setPackageEditingId(null);
                    setPkgForm({
                      name: '',
                      totalVolumeGB: 10,
                      remainingVolumeGB: 10,
                      startDate: new Date().toISOString().split('T')[0],
                      endDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
                      autoRenewal: true,
                      operatorName: 'Orange Carrier',
                      type: 'eSIM',
                      notes: ''
                    });
                    setIsPackageModalOpen(true);
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-xl text-xs font-bold hover:opacity-95 active:scale-95 transition-all text-white flex items-center gap-2 shadow-lg shadow-cyan-500/10"
                >
                  <Plus className="w-4 h-4" /> CREATE DATA PACKAGE
                </button>
              </div>

              {/* Package cards bento grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {packages.map(pkg => (
                  <div
                    key={pkg.id}
                    className="bg-[#141C2C] rounded-[24px] p-6 border border-white/5 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-[#00FFF0]/25 transition-all duration-300"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-4">
                        <span className="px-3 py-1 bg-white/5 border border-white/10 text-slate-300 text-[10px] uppercase font-bold rounded-full">
                          {pkg.type}
                        </span>

                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleEditPackageClick(pkg)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-400 border border-white/10"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeletePackage(pkg.id)}
                            className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold tracking-tight text-white mb-1">
                        {pkg.name || 'Custom Package'}
                      </h3>
                      <p className="text-xs text-sky-400 font-semibold">{pkg.operatorName}</p>

                      <div className="my-6">
                        <div className="flex justify-between items-baseline mb-2">
                          <div>
                            <span className="text-3xl font-extrabold text-white">
                              {pkg.remainingVolumeGB.toFixed(2)}
                            </span>
                            <span className="text-sm text-slate-500 ml-1">GB left</span>
                          </div>
                          <span className="text-xs text-slate-400">/ {pkg.totalVolumeGB} GB total</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              (pkg.remainingVolumeGB / pkg.totalVolumeGB) < 0.25
                                ? 'bg-rose-500'
                                : 'bg-gradient-to-r from-cyan-400 to-indigo-500'
                            }`}
                            style={{ width: `${Math.min(100, (pkg.remainingVolumeGB / pkg.totalVolumeGB) * 100)}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs text-slate-400 pt-3 border-t border-white/5 font-medium">
                        <div className="flex justify-between">
                          <span>Timeline:</span>
                          <span className="text-slate-300">
                            {pkg.startDate} to {pkg.endDate}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Auto Renewal:</span>
                          <span className={pkg.autoRenewal ? 'text-emerald-400' : 'text-slate-500'}>
                            {pkg.autoRenewal ? 'Enabled' : 'Disabled'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {pkg.notes && (
                      <p className="mt-4 text-[11px] text-slate-400 italic bg-black/20 p-2.5 rounded-xl border border-white/5">
                        {pkg.notes}
                      </p>
                    )}
                  </div>
                ))}

                {packages.length === 0 && (
                  <div className="col-span-full bg-white/5 border border-dashed border-white/10 p-12 rounded-3xl text-center">
                    <CreditCard className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                    <h3 className="text-lg font-bold">No active packages</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                      Create travel eSIM or carrier mobile data plans to begin tracking remaining balances.
                    </p>
                  </div>
                )}
              </div>

              {/* Add/Edit Modal */}
              {isPackageModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
                  <form
                    onSubmit={handleSavePackage}
                    className="bg-[#141C2C] rounded-[32px] p-8 border border-white/10 max-w-lg w-full space-y-6 shadow-2xl relative"
                  >
                    <div className="flex justify-between items-center pb-4 border-b border-white/5">
                      <h3 className="text-xl font-bold">
                        {packageEditingId ? 'Edit Data Package' : 'Create Custom Data Plan'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setIsPackageModalOpen(false)}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <label className="text-slate-400 text-xs font-bold block mb-2">Plan Alias / Title</label>
                        <input
                          type="text"
                          required
                          value={pkgForm.name}
                          onChange={e => setPkgForm({ ...pkgForm, name: e.target.value })}
                          placeholder="e.g. Roaming Plus High-Speed"
                          className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="text-slate-400 text-xs font-bold block mb-2">Category Type</label>
                        <select
                          value={pkgForm.type}
                          onChange={e => setPkgForm({ ...pkgForm, type: e.target.value as any })}
                          className="w-full bg-[#111622] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-400"
                        >
                          <option value="Mobile Data">Mobile Data Plan</option>
                          <option value="eSIM">eSIM Travel</option>
                          <option value="Roaming">Carrier Roaming</option>
                          <option value="Travel">Airport Wi-Fi</option>
                          <option value="Wi-Fi Custom">Wi-Fi Custom</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-slate-400 text-xs font-bold block mb-2">Carrier / Operator</label>
                        <input
                          type="text"
                          required
                          value={pkgForm.operatorName}
                          onChange={e => setPkgForm({ ...pkgForm, operatorName: e.target.value })}
                          placeholder="e.g. Verizon Business, Orange"
                          className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="text-slate-400 text-xs font-bold block mb-2">Total Volume Size (GB)</label>
                        <input
                          type="number"
                          required
                          min={1}
                          value={pkgForm.totalVolumeGB}
                          onChange={e => setPkgForm({ ...pkgForm, totalVolumeGB: +e.target.value })}
                          className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="text-slate-400 text-xs font-bold block mb-2">Remaining Available (GB)</label>
                        <input
                          type="number"
                          required
                          min={0}
                          value={pkgForm.remainingVolumeGB}
                          onChange={e => setPkgForm({ ...pkgForm, remainingVolumeGB: +e.target.value })}
                          className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="text-slate-400 text-xs font-bold block mb-2">Activation Start Date</label>
                        <input
                          type="date"
                          required
                          value={pkgForm.startDate}
                          onChange={e => setPkgForm({ ...pkgForm, startDate: e.target.value })}
                          className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-slate-400 text-xs font-bold block mb-2">Expiration End Date</label>
                        <input
                          type="date"
                          required
                          value={pkgForm.endDate}
                          onChange={e => setPkgForm({ ...pkgForm, endDate: e.target.value })}
                          className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white"
                        />
                      </div>

                      <div className="col-span-2 py-2 flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold block text-white">Auto Renewal Trigger</span>
                          <span className="text-[10px] text-slate-400">Schedule automatic payment cycle repeat.</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={pkgForm.autoRenewal}
                          onChange={e => setPkgForm({ ...pkgForm, autoRenewal: e.target.checked })}
                          className="w-5 h-5 rounded accent-cyan-400 cursor-pointer"
                        />
                      </div>

                      <div className="col-span-2">
                        <label className="text-slate-400 text-xs font-bold block mb-2">Descriptive Notes</label>
                        <textarea
                          placeholder="Add instructions, APN config, secret keys, password, or notes..."
                          value={pkgForm.notes}
                          onChange={e => setPkgForm({ ...pkgForm, notes: e.target.value })}
                          className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400 h-20 resize-none animate-none"
                        ></textarea>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPackageModalOpen(false)}
                        className="px-4 py-2 text-xs font-bold bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-cyan-500 text-black rounded-xl text-xs font-bold"
                      >
                        Save Package Configuration
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: APPLICATIONS DETAIL MONITOR */}
          {activeTab === 'apps' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight font-sans">Applications Inspector</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Track foreground and background packet traffic breakdown per individual package identity.
                </p>
              </div>

              {/* Filtering Controls */}
              <div className="bg-[#141C2C] border border-white/5 rounded-[24px] p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  
                  {/* Search Bar */}
                  <div className="md:col-span-4 relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search android packageName..."
                      value={appSearch}
                      onChange={e => setAppSearch(e.target.value)}
                      className="w-full pl-11 pr-4 py-2.5 bg-black/20 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  {/* Category Filter */}
                  <div className="md:col-span-3 flex items-center gap-2">
                    <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <select
                      value={selectedAppCategory}
                      onChange={e => setSelectedAppCategory(e.target.value)}
                      className="w-full bg-[#111622] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="All">All Categories</option>
                      <option value="Social">Social</option>
                      <option value="Streaming">Streaming</option>
                      <option value="System">System</option>
                      <option value="Gaming">Gaming</option>
                      <option value="Work">Work</option>
                      <option value="Finance">Finance</option>
                    </select>
                  </div>

                  {/* Sorting fields */}
                  <div className="md:col-span-3 flex items-center gap-2">
                    <span className="text-xs text-slate-400 shrink-0">Sort By:</span>
                    <select
                      value={appSortingField}
                      onChange={e => setAppSortingField(e.target.value as any)}
                      className="w-full bg-[#111622] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="total">Total Transferred MB</option>
                      <option value="mobile">Cellular mobile MB</option>
                      <option value="background">Background Sync MB</option>
                      <option value="name">Alphabetical Name</option>
                    </select>
                  </div>

                  {/* Group checkbox toggle wrapper */}
                  <div className="md:col-span-2 flex items-center justify-end">
                    <button
                      onClick={() => setGroupAppsByCategory(!groupAppsByCategory)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold w-full transition-all border ${
                        groupAppsByCategory
                          ? 'bg-cyan-500/10 text-cyan-400 border-cyan-400/20'
                          : 'bg-white/5 text-slate-400 border-white/5 hover:text-white'
                      }`}
                    >
                      {groupAppsByCategory ? 'Ungroup Category' : 'Group Category'}
                    </button>
                  </div>

                </div>
              </div>

              {/* Total Apps summary / Top consumers lists */}
              <div className="bg-[#141C2C] rounded-[32px] border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                  <h3 className="font-bold text-sm tracking-wide text-cyan-300">
                    NETWORK USAGE METRICS LOGS ({sortedAndFilteredApps.length} Apps Detected)
                  </h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">
                    Sorted by {appSortingField}
                  </span>
                </div>

                <div className="divide-y divide-white/5">
                  {sortedAndFilteredApps.map(app => (
                    <div
                      key={app.packageName}
                      className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/5 transition-all"
                    >
                      <div className="flex items-start gap-4">
                        <button
                          onClick={() => toggleFavorite(app.name)}
                          className="mt-1"
                        >
                          <Star className={`w-5 h-5 ${favoriteApps.includes(app.name) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600 hover:text-white'}`} />
                        </button>

                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center font-black text-slate-200">
                          {app.name.charAt(0)}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-white text-sm">{app.name}</span>
                            <span className="px-2 py-0.5 bg-cyan-500/15 text-cyan-400 text-[9px] uppercase font-extrabold rounded">
                              {app.category}
                            </span>
                          </div>
                          <span className="text-xs text-slate-400 block mt-0.5">{app.packageName}</span>
                          <span className="text-[10px] text-slate-500 block">Last Active Period: {app.lastActive}</span>
                        </div>
                      </div>

                      {/* Right breakdown variables columns */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-right self-end md:self-auto min-w-full md:min-w-0">
                        <div>
                          <span className="text-[9px] text-slate-500 uppercase font-black block">Total consumed</span>
                          <span className="text-sm font-extrabold text-white block mt-0.5">
                            {app.totalMB < 1000 ? `${app.totalMB} MB` : `${(app.totalMB / 1024).toFixed(2)} GB`}
                          </span>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-500 uppercase font-black block">Cellular usage</span>
                          <span className="text-sm font-extrabold text-cyan-400 block mt-0.5">
                            {app.mobileMB < 1000 ? `${app.mobileMB} MB` : `${(app.mobileMB / 1024).toFixed(2)} GB`}
                          </span>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-500 uppercase font-black block">Wi-Fi transferred</span>
                          <span className="text-sm font-extrabold text-indigo-400 block mt-0.5">
                            {app.wifiMB < 1000 ? `${app.wifiMB} MB` : `${(app.wifiMB / 1024).toFixed(2)} GB`}
                          </span>
                        </div>

                        <div>
                          <span className="text-[9px] text-slate-500 uppercase font-black block">Background Sync</span>
                          <span className="text-sm font-extrabold text-[#3aebad] block mt-0.5">
                            {app.backgroundMB < 1000 ? `${app.backgroundMB} MB` : `${(app.backgroundMB / 1024).toFixed(2)} GB`}
                          </span>
                        </div>
                      </div>

                    </div>
                  ))}

                  {sortedAndFilteredApps.length === 0 && (
                    <div className="p-12 text-center text-slate-400">
                      <Lock className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                      <p className="text-xs">No local applications matched your active search query / filter.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SPEED TESTING & SIGNAL DIAGNOSTICS */}
          {activeTab === 'network' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Signal Stability Center</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Assess hardware latency parameters, inspect multi-carriers metrics, and run interactive bandwidth diagnostics.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Simulated Instrument Dial */}
                <div className="lg:col-span-7 bg-[#141C2C] rounded-[32px] p-8 border border-white/5 flex flex-col justify-between shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-3xl"></div>
                  
                  <div>
                    <h3 className="text-lg font-bold">Speedometer Diagnostics Ticker</h3>
                    <p className="text-xs text-slate-400 mt-1">Telemetry tests high frequency packets for jitter anomalies.</p>
                  </div>

                  {/* Interactive speedometer dial */}
                  <div className="py-8 flex flex-col items-center justify-center relative">
                    <div className="w-48 h-48 rounded-full border-4 border-slate-800 border-t-cyan-400 relative flex items-center justify-center transition-all duration-300">
                      
                      {/* Rotating glow ring during test */}
                      {speedTestActive && (
                        <div className="absolute inset-2 rounded-full border-2 border-dashed border-cyan-400/40 animate-spin"></div>
                      )}

                      <div className="text-center z-10">
                        {speedTestActive ? (
                          <>
                            <span className="text-[10px] text-slate-400 uppercase font-black">TESTING PINGS</span>
                            <h4 className="text-4xl font-black text-cyan-400 mt-1 animate-pulse">
                              {Math.floor(100 + Math.random() * 500)}
                            </h4>
                            <span className="text-xs font-semibold text-slate-300">MB / Sec</span>
                          </>
                        ) : speedTestResults ? (
                          <>
                            <span className="text-[10px] text-[#00FFF1] uppercase font-black">STABLE SPEED</span>
                            <h4 className="text-4xl font-extrabold text-white mt-1">
                              {speedTestResults.download}
                            </h4>
                            <span className="text-xs text-slate-400">Mbps download</span>
                          </>
                        ) : (
                          <>
                            <span className="text-[10px] text-slate-500 uppercase font-black">STANDBY READY</span>
                            <h4 className="text-3xl font-extrabold text-slate-400 mt-1">--.-</h4>
                            <span className="text-xs text-slate-500">Mbps</span>
                          </>
                        )}
                      </div>
                    </div>

                    {speedTestActive && (
                      <div className="w-full max-w-xs mt-6">
                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-400" style={{ width: `${speedTestProgress}%` }}></div>
                        </div>
                        <span className="text-[9px] text-slate-400 mt-1.5 block text-center uppercase tracking-widest font-black">
                          Analyzing Cellular QCI Bands... {speedTestProgress}% Complete
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                    <div className="text-left">
                      <span className="text-xs text-slate-400 block">Default Interface IP</span>
                      <span className="text-sm font-bold text-white block">192.168.1.104 • LTE LTE</span>
                    </div>

                    <button
                      onClick={() => {
                        setSpeedTestActive(true);
                        setSpeedTestProgress(0);
                        setSpeedTestResults(null);
                      }}
                      disabled={speedTestActive}
                      className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 text-xs font-bold rounded-xl text-white block"
                    >
                      {speedTestActive ? 'RUNNING PROBE...' : 'INITIALIZE DIAGNOSTICS'}
                    </button>
                  </div>
                </div>

                {/* Live Speed reports logs panel */}
                <div className="lg:col-span-5 bg-[#141C2C] rounded-[32px] p-6 border border-white/5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">
                      Historical speed report logs
                    </h3>

                    <div className="space-y-3">
                      {speedTestHistory.map((report, idx) => (
                        <div key={idx} className="p-3 bg-white/5 border border-white/5 rounded-xl text-xs space-y-1">
                          <div className="flex justify-between text-slate-400 font-bold">
                            <span>{report.date}</span>
                            <span className="text-[#00FFF1]">LTE 5G Profile</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-left pt-1">
                            <div>
                              <span className="text-[8px] text-slate-500 uppercase block">Download</span>
                              <span className="font-extrabold text-white text-xs">{report.download} Mbps</span>
                            </div>
                            <div>
                              <span className="text-[8px] text-slate-500 uppercase block">Upload</span>
                              <span className="font-extrabold text-white text-xs">{report.upload} Mbps</span>
                            </div>
                            <div>
                              <span className="text-[8px] text-slate-500 uppercase block">Latency IP</span>
                              <span className="font-extrabold text-[#3aebad] text-xs">{report.ping} ms</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {speedTestResults && (
                    <div className="mt-4 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 text-xs">
                      <span className="text-emerald-400 font-bold block uppercase mb-1">CONGRATULATIONS: SPEED TEST COMPLETE</span>
                      <p className="text-slate-300 leading-normal">
                        Your internet speed is capable of 4K streaming and low latency team sessions. Download score of <span className="text-white font-bold">{speedTestResults.download} Mbps</span> is higher than 84% of similar carrier bands.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: AI PERSONAL ASSISTANT CHAT */}
          {activeTab === 'assistant' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-extrabold tracking-tight">Ripar Autonomous AI Hub</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Inquire details regarding current background traffic syncs, predicted billing costs, and data optimizer rules.
                  </p>
                </div>

                <button
                  onClick={() => setChatMessages([chatMessages[0]])}
                  className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 text-xs rounded-lg border border-white/5 flex items-center gap-1.5 transition-colors"
                >
                  <RotateCw className="w-3.5 h-3.5" /> Clear History
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Chat Panel Box */}
                <div className="lg:col-span-8 bg-[#141C2C] rounded-[32px] border border-white/5 flex flex-col h-[540px] overflow-hidden">
                  
                  {/* Chat Message Lists */}
                  <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    {chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${
                          msg.role === 'user' ? 'bg-cyan-500 text-black' : 'bg-gradient-to-tr from-[#00D2FF] to-[#9D50BB] text-white'
                        }`}>
                          {msg.role === 'user' ? 'U' : 'R'}
                        </div>
                        
                        <div className={`p-4 rounded-3xl text-xs leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-cyan-500/10 text-cyan-200 rounded-tr-none border border-cyan-500/10'
                            : 'bg-white/5 text-slate-100 rounded-tl-none border border-white/5'
                        }`}>
                          <div className="prose prose-invert max-w-none text-slate-200">
                            {msg.content.split('\n').map((line, lIdx) => (
                              <p key={lIdx} className="mb-1.5 last:mb-0">
                                {line}
                              </p>
                            ))}
                          </div>
                          <span className="text-[9px] text-slate-500 block mt-2 text-right">
                            {msg.timestamp}
                          </span>
                        </div>
                      </div>
                    ))}

                    {chatIsLoading && (
                      <div className="flex gap-3 max-w-sm">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00D2FF] to-[#9D50BB] text-white flex items-center justify-center animate-pulse">
                          R
                        </div>
                        <div className="p-4 bg-white/5 border border-white/5 rounded-3xl rounded-tl-none text-xs flex items-center gap-2">
                          <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
                          <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                          <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                          <span className="text-slate-400 ml-1">Ripar AI compiling patterns...</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Input Form Box */}
                  <form onSubmit={submitChatMessage} className="p-4 bg-black/40 border-t border-white/5 flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. why did my mobile usage rise yesterday? Suggest optimizations..."
                      value={inputMessage}
                      onChange={e => setInputMessage(e.target.value)}
                      disabled={chatIsLoading}
                      className="flex-1 bg-black/20 border border-white/5 focus:border-cyan-400 focus:outline-none rounded-xl px-4 py-3 text-xs text-white"
                    />

                    <button
                      type="submit"
                      disabled={chatIsLoading || !inputMessage.trim()}
                      className="px-4 py-3 bg-cyan-500 text-black hover:bg-cyan-400 font-bold rounded-xl transition-all active:scale-95 text-xs flex items-center gap-1 shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" /> SEND
                    </button>
                  </form>
                </div>

                {/* Recommended Inquire Suggestions Right Column */}
                <div className="lg:col-span-4 bg-[#141C2C] rounded-[32px] p-6 border border-white/5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block mb-2">
                      Dynamic consumption suggestion blocks
                    </span>

                    <button
                      onClick={() => setInputMessage('Why did my cellular consumption spike last night?')}
                      className="w-full p-3.5 bg-white/5 hover:bg-white/10 text-slate-300 text-xs rounded-2xl text-left border border-white/5 block transition-colors leading-normal"
                    >
                      <p className="font-bold text-white mb-1">Detect Consumption Anomalies</p>
                      Inspect and pinpoint why YouTube/GMS is polling excessive data in cellular.
                    </button>

                    <button
                      onClick={() => setInputMessage('Predict package depletion for Europe travel eSIM.')}
                      className="w-full p-3.5 bg-white/5 hover:bg-white/10 text-slate-300 text-xs rounded-2xl text-left border border-white/5 block transition-colors leading-normal"
                    >
                      <p className="font-bold text-white mb-1">Deduce eSIM Longevity</p>
                      Estimate depletion rate based on continuous roaming usage logs.
                    </button>

                    <button
                      onClick={() => setInputMessage('Draft Kotlin WorkManager cellular throttling code.')}
                      className="w-full p-3.5 bg-white/5 hover:bg-white/10 text-slate-300 text-xs rounded-2xl text-left border border-white/5 block transition-colors leading-normal"
                    >
                      <p className="font-bold text-white mb-1">Generate Android Code Files</p>
                      Request architectural templates for handling background packet sync in clean code.
                    </button>
                  </div>

                  <div className="pt-4 border-t border-white/5 mt-4 text-[10px] text-slate-500">
                    <Info className="w-3.5 h-3.5 text-[#00FFF1] inline mr-1 mb-0.5" />
                    Query responses generated by modern Gemini-3.5 models. Include your GEMINI_API_KEY for live network access.
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 6: GAMIFICATION & CHALLENGES */}
          {activeTab === 'gamification' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Gamification & Quests</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Earn experience points (XP) for limiting background garbage bytes and utilizing Wi-Fi migrations.
                </p>
              </div>

              {/* Progress and badges level summary header */}
              <div className="bg-[#141C2C] rounded-[32px] p-8 border border-white/5 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
                <div className="space-y-2 border-r border-white/5 pr-6">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">GLOBAL SCORE STATUS</span>
                  <div className="flex items-baseline justify-center md:justify-start gap-2">
                    <span className="text-6xl font-black text-[#00FFF1]">{level}</span>
                    <span className="text-lg text-slate-500 font-light">Level System Rating</span>
                  </div>
                  <p className="text-xs text-slate-400">Total verified optimizer rate is in top 4.2% globally.</p>
                </div>

                <div className="space-y-2 border-r border-white/5 px-6">
                  <span className="text-[10px] text-[#9D50BB] uppercase font-black block">BADGES ACQUIRED</span>
                  <div className="flex items-center gap-2 justify-center md:justify-start py-2">
                    {badges.filter(b => b.unlocked).map((badge, index) => (
                      <div key={index} className="w-9 h-9 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 flex items-center justify-center" title={badge.title}>
                        <Award className="w-4 h-4" />
                      </div>
                    ))}
                    <span className="text-sm font-semibold text-slate-300">
                      {badges.filter(b => b.unlocked).length} / {badges.length} Badges
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Complete challenges to unlock locked achievement profiles.</p>
                </div>

                <div className="space-y-2 pl-0 md:pl-6">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">ACCUMULATED REWARDS</span>
                  <h4 className="text-3xl font-bold text-white">12,450 <span className="text-xs font-semibold text-sky-400 tracking-wider">TOTAL XP</span></h4>
                  <p className="text-xs text-slate-400">XP point weights adjust dynamically against non-metered hotel Wi-Fi migration rates.</p>
                </div>
              </div>

              {/* Badge Grid */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Unlocking Milestones</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {badges.map(badge => (
                    <div
                      key={badge.id}
                      className={`p-5 rounded-2xl border flex flex-col justify-between h-44 ${
                        badge.unlocked
                          ? 'bg-[#141C2C] border-[#00FFF0]/10 text-white'
                          : 'bg-[#141C2C]/40 border-white/5 opacity-55'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          badge.unlocked ? 'bg-cyan-500/10 text-cyan-400' : 'bg-slate-800 text-slate-600'
                        }`}>
                          <Award className="w-5 h-5" />
                        </div>
                        <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                          badge.unlocked ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'
                        }`}>
                          {badge.unlocked ? 'UNLOCKED' : 'LOCKED'}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-bold text-sm text-white mb-1">{badge.title}</h4>
                        <p className="text-[11px] text-slate-400 leading-normal">{badge.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* active quests / daily challenges */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">System Optimization Challenges</h3>
                <div className="bg-[#141C2C] rounded-[32px] border border-white/5 overflow-hidden">
                  <div className="divide-y divide-white/5">
                    {challenges.map(ch => (
                      <div key={ch.id} className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-colors hover:bg-white/5">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">{ch.title}</span>
                            <span className="text-[9px] font-extrabold px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                              +{ch.xpReward} XP Gifted
                            </span>
                          </div>
                          <p className="text-xs text-slate-400">Target Rule: {ch.target}</p>
                        </div>

                        <div className="flex items-center gap-6 self-end sm:self-auto">
                          <div className="text-right">
                            <span className="text-xs font-bold block text-slate-300">
                              {ch.progress} / {ch.total}
                            </span>
                            <span className="text-[9px] block text-slate-500">Progress Units achieved</span>
                          </div>

                          <button
                            onClick={() => handleCompleteChallenge(ch.id)}
                            disabled={ch.completed}
                            className={`px-4 py-2 rounded-xl text-xs font-bold ${
                              ch.completed
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-not-allowed'
                                : 'bg-cyan-500 text-black hover:bg-cyan-400'
                            }`}
                          >
                            {ch.completed ? 'COMPLETED' : 'WORK ON QUEST'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: PRIVACY & BIOMETRICS SETTINGS */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Zero-Trust Shield Configuration</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Enforce strict cryptographic limits over active telemetry logging channels.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left controls Column details */}
                <div className="lg:col-span-7 bg-[#141C2C] rounded-[32px] p-8 border border-white/5 space-y-6 shadow-xl">
                  <h3 className="text-lg font-bold">Encryption & Protection Parameters</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div>
                        <span className="font-bold text-sm block">Active database encryption</span>
                        <span className="text-xs text-slate-400 block mt-0.5">Encrypts SQL SQLCipher databases using unique localized Android keys.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={encryptionEnabled}
                        onChange={e => setEncryptionEnabled(e.target.checked)}
                        className="w-5 h-5 rounded accent-cyan-400 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div>
                        <span className="font-bold text-sm block">Biometric / FaceID passcode gate</span>
                        <span className="text-xs text-slate-400 block mt-0.5">Prompt secure dialog whenever active cellular dashboard is focused.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={biometricLocked}
                        onChange={e => setBiometricLocked(e.target.checked)}
                        className="w-5 h-5 rounded accent-cyan-400 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div>
                        <span className="font-bold text-sm block">GDPR Telemetry compliance</span>
                        <span className="text-xs text-slate-400 block mt-0.5">Enable non-identifiable telemetry transmission for global cellular indexing score.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={gdprConsent}
                        onChange={e => setGdprConsent(e.target.checked)}
                        className="w-5 h-5 rounded accent-cyan-400 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex gap-4">
                    <button
                      onClick={() => {
                        setBackupActive(true);
                        setTimeout(() => setBackupActive(false), 2000);
                        const alert = {
                          id: String(Date.now()),
                          title: 'Google Drive Backup Complete',
                          desc: 'Secure encrypted backup binary has been synchronized with your personal Workspace drive.',
                          type: 'success' as const
                        };
                        setSystemAlerts(prev => [alert, ...prev]);
                      }}
                      disabled={backupActive}
                      className="flex-1 py-3 bg-[#1e273a] hover:bg-[#25324c] border border-white/5 rounded-xl font-bold text-xs tracking-wider uppercase text-center transition-all"
                    >
                      {backupActive ? 'SYNCHRONIZING BACKUP...' : 'TRIGGER GOOGLE DRIVE BACKUP'}
                    </button>

                    <button
                      onClick={() => handleExportData('CSV')}
                      className="px-5 py-3 bg-cyan-500 text-black hover:bg-cyan-400 rounded-xl font-bold text-xs uppercase"
                    >
                      EXPORT OFFLINE TELEMETRY
                    </button>
                  </div>
                </div>

                {/* Right static panel for alerts settings triggers */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* Alerts config widget */}
                  <div className="bg-[#141C2C] rounded-[32px] p-6 border border-white/5 space-y-4">
                    <h4 className="font-bold text-sm uppercase tracking-widest text-[#00FFF0]">Custom Trigger Rules Thresholds</h4>
                    
                    <div className="space-y-3 pt-2 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Alert me at 25% data remaining</span>
                        <input
                          type="checkbox"
                          checked={alertConfig.alertAt25}
                          onChange={e => setAlertConfig({ ...alertConfig, alertAt25: e.target.checked })}
                          className="w-4.5 h-4.5 accent-cyan-400 cursor-pointer"
                        />
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Alert me at 10% data remaining</span>
                        <input
                          type="checkbox"
                          checked={alertConfig.alertAt10}
                          onChange={e => setAlertConfig({ ...alertConfig, alertAt10: e.target.checked })}
                          className="w-4.5 h-4.5 accent-cyan-400 cursor-pointer"
                        />
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Identify high abnormal sync spike</span>
                        <input
                          type="checkbox"
                          checked={alertConfig.highBackgroundUsage}
                          onChange={e => setAlertConfig({ ...alertConfig, highBackgroundUsage: e.target.checked })}
                          className="w-4.5 h-4.5 accent-cyan-400 cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <span className="text-slate-300">Daily limit guard trigger threshold (MB)</span>
                        <input
                          type="number"
                          value={alertConfig.dailyLimitMB}
                          onChange={e => setAlertConfig({ ...alertConfig, dailyLimitMB: +e.target.value })}
                          className="w-24 bg-black/40 border border-white/10 rounded px-2 py-1 text-center font-bold text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Security score details card */}
                  <div className="p-6 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 rounded-3xl border border-indigo-500/20 text-xs">
                    <div className="flex items-center gap-2 mb-2 text-indigo-400">
                      <ShieldCheck className="w-5 h-5" />
                      <h4 className="font-extrabold uppercase">Ripar privacy benchmark</h4>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      All cellular traffic indices are stored solely within the safe sandboxed databases on device, compliant with federal defense standards and cryptographic guidelines. AES-256 cipher streams remain encrypted in sleep mode.
                    </p>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* TAB 8: KOTLIN ARCHITECTURE DEVELOPMENT CONSOLE */}
          {activeTab === 'developer' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Kotlin Architecture Console</h2>
                <p className="text-slate-400 text-sm mt-1">
                  Export robust production-ready source code templates satisfying Clean Architecture + MVVM directives.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Template Selector Navigation */}
                <div className="lg:col-span-4 bg-[#141C2C] rounded-[32px] p-6 border border-white/5 space-y-4">
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest block mb-1">
                    Available Kotlin Deliverables
                  </span>

                  <div className="space-y-2">
                    {kotlinCodeTemplates.map(template => (
                      <button
                        key={template.filename}
                        onClick={() => setSelectedKotlinTemplate(template)}
                        className={`w-full p-4 rounded-2xl text-left border flex items-center justify-between transition-all ${
                          selectedKotlinTemplate.filename === template.filename
                            ? 'bg-cyan-500/10 border-cyan-400/30 text-white'
                            : 'bg-black/20 border-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        <div>
                          <span className="font-bold text-sm block">{template.name}</span>
                          <span className="text-[10px] text-slate-500 block mt-0.5">
                            File: {template.filename}
                          </span>
                        </div>
                        <span className="px-2 py-0.5 bg-black/40 text-[9px] uppercase font-bold rounded">
                          {template.layer}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <button
                      onClick={() => handleExportData('CSV')}
                      className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl text-xs font-bold uppercase text-white shadow-lg shadow-purple-500/10"
                    >
                      Export Android Manifest configuration
                    </button>
                  </div>
                </div>

                {/* Right Code Display Container */}
                <div className="lg:col-span-8 bg-[#111622] rounded-[32px] border border-white/5 overflow-hidden flex flex-col">
                  
                  {/* File status bar info */}
                  <div className="p-4 bg-white/5 border-b border-white/5 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs font-bold text-white">
                        {selectedKotlinTemplate.filename}
                      </span>
                      <span className="text-[9px] bg-cyan-400 bg-opacity-20 text-cyan-300 font-extrabold px-1.5 py-0.5 rounded uppercase">
                        {selectedKotlinTemplate.layer} Entity
                      </span>
                    </div>

                    <button
                      onClick={() => handleCopyCode(selectedKotlinTemplate.filename, selectedKotlinTemplate.code)}
                      className="px-3.5 py-1.5 bg-[#1a253a] hover:bg-[#202d46] text-[#00FFF1] font-extrabold rounded-lg text-[11px] uppercase transition-colors"
                    >
                      {copiedCodeId === selectedKotlinTemplate.filename ? 'COPIED TO CLIPBOARD' : 'COPY CODE'}
                    </button>
                  </div>

                  {/* Source Code Content View */}
                  <div className="p-6 overflow-x-auto font-mono text-xs text-slate-300 bg-black/40 leading-relaxed max-h-[480px]">
                    <pre className="whitespace-pre">{selectedKotlinTemplate.code}</pre>
                  </div>

                  <div className="p-4 bg-white/5 border-t border-white/5 text-[11px] text-slate-400 text-center">
                    Template targets <span className="text-white font-bold">Android Minimum SDK version 26</span> using Dagger Hilt DI.
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
