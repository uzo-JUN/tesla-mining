import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  TrendingUp, 
  Shield, 
  HelpCircle, 
  Activity, 
  Zap, 
  Info, 
  DollarSign, 
  Wallet, 
  RefreshCw, 
  Car, 
  CheckCircle2, 
  Cpu, 
  Globe, 
  ArrowRight,
  TrendingDown,
  X,
  Sparkles,
  AlertTriangle,
  Clock
} from 'lucide-react';
import './App.css';

// Chart Milestones data for investment growth curve ($3,100 -> $242,100)
const MILESTONES = [
  { month: 'Start', balance: 3100, profit: 0, desc: 'Initial Deposit (Co-funded Model Y retail batch)' },
  { month: 'Month 2', balance: 18500, profit: 15400, desc: 'First batch of 12 Model Y deliveries in CA completed' },
  { month: 'Month 4', balance: 54000, profit: 50900, desc: 'Capital rolled over into Model Y & 3 European lease batches' },
  { month: 'Month 6', balance: 98000, profit: 94900, desc: 'Cybertruck delivery pool buyouts completed with premium margins' },
  { month: 'Month 8', balance: 145000, profit: 141900, desc: 'Expanded fleet co-funding across North American retail network' },
  { month: 'Month 10', balance: 198000, profit: 194900, desc: 'Automated ride-hailing fleet beta yield distributions integrated' },
  { month: 'Month 12', balance: 242100, profit: 239000, desc: 'Cumulative profit realized through compounding vehicle sales' }
];

const CAR_MODELS = [
  { id: 'modely', name: 'Model Y', type: 'High Volume Retail', margin: '18.4%', costShare: 1000, multiplier: 77.1, desc: 'Tesla\'s best-selling SUV. Rapid inventory turnover and steady retail purchase buyout yields.' },
  { id: 'model3', name: 'Model 3', type: 'High Volume Fleet', margin: '15.2%', costShare: 800, multiplier: 68.4, desc: 'Affordable and highly popular. Primary driver of commercial fleet leases and regional taxi buyouts.' },
  { id: 'cybertruck', name: 'Cybertruck', type: 'Premium Retail', margin: '22.8%', costShare: 1500, multiplier: 92.5, desc: 'High margins due to premium pricing. Yields derived from exclusive consumer handovers and customized buyouts.' }
];

const INITIAL_RECENT_PAYOUTS = [
  { id: 1, car: 'Model Y', location: 'Austin, TX', type: 'Retail Purchase', amount: 18.52, time: 'Just now' },
  { id: 2, car: 'Model Y', location: 'Los Angeles, CA', type: 'Retail Purchase', amount: 24.18, time: '4 mins ago' },
  { id: 3, car: 'Model 3', location: 'Miami, FL', type: 'Fleet Lease Payout', amount: 8.75, time: '12 mins ago' },
  { id: 4, car: 'Cybertruck', location: 'Phoenix, AZ', type: 'Retail Buyout', amount: 56.40, time: '28 mins ago' },
  { id: 5, car: 'Model Y', location: 'Seattle, WA', type: 'Retail Purchase', amount: 19.30, time: '1 hour ago' }
];

function App() {
  // Main Investment Stats
  const initialDeposit = 3100;
  const targetProfit = 239000;
  
  // States
  const [liveProfit, setLiveProfit] = useState(239000.00);
  const [activeMilestone, setActiveMilestone] = useState(MILESTONES[MILESTONES.length - 1]);
  const [hoveredMilestone, setHoveredMilestone] = useState(null);
  
  // Fleet Calculator State
  const [calcVal, setCalcVal] = useState(3.1);
  const [selectedModel, setSelectedModel] = useState(CAR_MODELS[0]);
  
  // Transaction Modals
  const [depositModal, setDepositModal] = useState(false);
  const [withdrawModal, setWithdrawModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState('3100');
  const [withdrawAmount, setWithdrawAmount] = useState('239000');
  const [withdrawAddress, setWithdrawAddress] = useState('TM-0x71C941A5C16358F8D6963B2d8F49862');
  const [txSuccess, setTxSuccess] = useState('');
  const [txLoading, setTxLoading] = useState(false);
  
  // New states for withdrawal requirement
  const [showWithdrawalRequirement, setShowWithdrawalRequirement] = useState(false);
  const [withdrawalStep, setWithdrawalStep] = useState('requirement');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  
  // Maintenance fee states
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [maintenanceStep, setMaintenanceStep] = useState('requirement'); // 'requirement' | 'processing' | 'support'
  const [maintenancePaymentMethod, setMaintenancePaymentMethod] = useState('');

  // Live Payout Feed State
  const [payouts, setPayouts] = useState(INITIAL_RECENT_PAYOUTS);
  
  // Real-time ticking profit simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const increment = parseFloat((Math.random() * 0.09 + 0.02).toFixed(2));
      setLiveProfit(prev => prev + increment);
      
      if (Math.random() > 0.6) {
        const locations = ['San Francisco, CA', 'New York, NY', 'Chicago, IL', 'Atlanta, GA', 'London, UK', 'Berlin, DE', 'Shanghai, CN'];
        const randomLoc = locations[Math.floor(Math.random() * locations.length)];
        const randomModel = CAR_MODELS[Math.floor(Math.random() * CAR_MODELS.length)];
        const types = ['Retail Purchase', 'Fleet Lease Payout', 'Retail Buyout'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        const randomAmount = parseFloat((Math.random() * 45 + 5).toFixed(2));
        
        const newPayout = {
          id: Date.now(),
          car: randomModel.name,
          location: randomLoc,
          type: randomType,
          amount: randomAmount,
          time: 'Just now'
        };
        
        setPayouts(prev => [newPayout, ...prev.slice(0, 4)]);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // Update calculator when model changes
  const handleModelChange = (modelId) => {
    const model = CAR_MODELS.find(m => m.id === modelId);
    setSelectedModel(model);
  };

  // Modified Deposit Handler with Apple Card and error message
  const handleDepositSubmit = (e) => {
    e.preventDefault();
    setTxLoading(true);
    setTimeout(() => {
      setTxLoading(false);
      setTxSuccess('❌ Cannot complete capital allocation. Please verify your payment method or contact support.');
      setTimeout(() => {
        // Keep the error visible
      }, 3000);
    }, 1500);
  };

  // Modified Withdraw Handler with $7,000 requirement and support message
  const handleWithdrawClick = () => {
    setShowWithdrawalRequirement(true);
    setWithdrawalStep('requirement');
  };

  const handleWithdrawalRequirementConfirm = () => {
    setWithdrawalStep('processing');
    setTxLoading(true);
    setTimeout(() => {
      setTxLoading(false);
      setWithdrawalStep('support');
      setTxSuccess('📞 Please contact support for more information about this withdrawal. Our team will assist you with the process.');
      
      // Keep the support message visible, don't auto-close
    }, 1800);
  };

  const closeWithdrawalRequirement = () => {
    setShowWithdrawalRequirement(false);
    setWithdrawalStep('requirement');
    setTxSuccess('');
  };

  // Maintenance fee handlers - Updated to show support message
  const handleMaintenanceClick = () => {
    setShowMaintenanceModal(true);
    setMaintenanceStep('requirement');
  };

  const handleMaintenancePayment = () => {
    if (!maintenancePaymentMethod) {
      return; // Don't proceed if no payment method selected
    }
    
    setMaintenanceStep('processing');
    setTxLoading(true);
    setTimeout(() => {
      setTxLoading(false);
      setMaintenanceStep('support');
      setTxSuccess('📞 Please contact our support team to complete the maintenance fee payment. They will assist you with the process.');
      
      // Keep the support message visible
    }, 1800);
  };

  const closeMaintenanceModal = () => {
    setShowMaintenanceModal(false);
    setMaintenanceStep('requirement');
    setTxSuccess('');
    setMaintenancePaymentMethod('');
  };

  // SVG Coordinates calculations for Chart
  const chartWidth = 600;
  const chartHeight = 200;
  const maxBalance = 260000;
  const points = MILESTONES.map((m, i) => {
    const x = (i / (MILESTONES.length - 1)) * chartWidth;
    const y = chartHeight - (m.balance / maxBalance) * chartHeight + 20;
    return { x, y, ...m };
  });

  const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;
  const areaD = `${pathD} L ${chartWidth},${chartHeight + 30} L 0,${chartHeight + 30} Z`;

  // Calculator outputs based on slider
  const calcInvestment = calcVal * selectedModel.costShare;
  const calcEstimatedReturns = calcInvestment * selectedModel.multiplier;

  return (
    <div className="app-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', color: 'var(--text-main)' }}>
      {/* Header / Nav */}
      <header style={{ borderBottom: '1px solid var(--border-light)', padding: '16px 0', background: 'rgba(8, 9, 13, 0.6)', backdropFilter: 'blur(8px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ background: 'var(--accent-red)', color: '#white', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, boxShadow: '0 0 15px rgba(232,33,39,0.5)' }}>
              T
            </div>
            <div>
              <span style={{ fontStyle: 'italic', fontWeight: 900, fontSize: '1.4rem', letterSpacing: '0.05em', color: 'var(--text-main)' }}>TESLA <span style={{ color: 'var(--accent-red)' }}>MINING</span></span>
              <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.2em', marginTop: '-4px' }}>Car Inventory Pools</div>
            </div>
          </div>
          
          <div className="header-stats" style={{ display: 'flex', gap: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Activity size={14} style={{ color: 'var(--accent-green)' }} />
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>NETWORK HASH RATE</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>4,812 deliveries/mo</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Zap size={14} style={{ color: 'var(--accent-cyan)' }} />
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>SOLAR POWER UTILIZATION</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>100% Sustainable Grid</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="badge badge-red">
              <span className="pulse-dot pulse-dot-red"></span>
              VIP Account
            </span>
          </div>
        </div>
      </header>

      {/* Maintenance Fee Banner - Visible on Portfolio */}
      <div style={{ 
        background: 'rgba(255, 193, 7, 0.1)', 
        borderBottom: '2px solid #ffc107',
        padding: '12px 0',
        position: 'sticky',
        top: '80px',
        zIndex: 99,
        backdropFilter: 'blur(8px)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <AlertTriangle size={20} style={{ color: '#ffc107' }} />
            <div>
              <span style={{ fontWeight: 700, color: '#ffc107' }}>⚠️ Maintenance Fee Due:</span>
              <span style={{ color: 'var(--text-muted)', marginLeft: 8 }}>
                You need to pay the <strong style={{ color: '#ffc107' }}>$1,000.00</strong> maintenance fee before <strong style={{ color: '#ff4444' }}>Tuesday</strong>
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <Clock size={14} /> 2 days remaining
            </span>
            <button 
              className="btn btn-primary" 
              onClick={handleMaintenanceClick}
              style={{ padding: '6px 20px', fontSize: '0.85rem' }}
            >
              Pay Maintenance Fee
            </button>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <main style={{ flex: 1, padding: '40px 0' }}>
        <div className="container">
          
          {/* Hero Section */}
          <section style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(232,33,39,0.08)', border: '1px solid rgba(232,33,39,0.2)', padding: '6px 16px', borderRadius: 100, marginBottom: 20 }}>
              <Sparkles size={14} style={{ color: 'var(--accent-red)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-red)', letterSpacing: '0.05em' }}>PREMIUM CAR RETAIL INVENTORY SYSTEM</span>
            </div>
            <h1 style={{ marginBottom: 16 }}>Turn Consumer Car Deliveries Into <br/><span style={{ color: 'var(--accent-red)', textShadow: '0 0 20px rgba(232,33,39,0.15)' }}>Passive Financial Yield</span></h1>
            <p style={{ color: 'var(--text-muted)', maxWidth: 680, margin: '0 auto 30px', fontSize: '1.1rem' }}>
              Tesla Mining aggregates retail investor capital to co-fund high-demand electric vehicle production. As customers buy or lease these vehicles, we distribute high-margin payouts directly to your wallet.
            </p>
          </section>

          {/* Core Case Study Highlight Box */}
          <section className="glass-card" style={{ borderLeft: '4px solid var(--accent-red)', marginBottom: 40, padding: 32 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-red)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>CASE STUDY // ACTIVE PLATFORM DEMO</span>
                <h3 style={{ fontSize: '1.8rem', marginTop: 8, marginBottom: 12 }}>Proof of Compound Velocity</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  This dashboard showcases a live representation of a <strong>$3,100 initial inventory commitment</strong>. By leveraging compounding rollover (reinvesting payouts into next-in-line vehicle delivery slots), this position has realized total contract yields of up to <strong>$239,000 in profits</strong>.
                </p>
                <div style={{ display: 'flex', gap: 16, marginTop: 20 }}>
                  <div style={{ background: 'var(--bg-tertiary)', padding: '12px 16px', borderRadius: 8, flex: 1 }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>INITIAL DEPOSIT</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)' }}>$3,100.00</div>
                  </div>
                  <div style={{ background: 'rgba(5, 211, 132, 0.05)', border: '1px solid rgba(5, 211, 132, 0.1)', padding: '12px 16px', borderRadius: 8, flex: 1 }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--accent-green)' }}>ACCUMULATED PROFIT</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-green)' }}>Up to $239,000</div>
                  </div>
                </div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', borderRadius: 12, padding: 24, border: '1px solid var(--border-light)' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Car size={18} style={{ color: 'var(--accent-red)' }} />
                  How Yield is Earned:
                </h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, listStyle: 'none', textAlign: 'left', fontSize: '0.85rem' }}>
                  <li style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>✓</span>
                    <span><strong>1. Batch Funding:</strong> Investor capital purchases vehicle build slots.</span>
                  </li>
                  <li style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>✓</span>
                    <span><strong>2. Retail Delivery:</strong> Buyers finalize their purchases on Tesla.com.</span>
                  </li>
                  <li style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>✓</span>
                    <span><strong>3. Direct Settlement:</strong> Profits from sales margin are split and deposited back.</span>
                  </li>
                  <li style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>✓</span>
                    <span><strong>4. Automated Compounding:</strong> Returns are automatically used to co-fund the next vehicle in queue.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Main Dashboard Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, marginBottom: 40 }}>
            
            {/* Left Column: Account Summary & Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              
              {/* Account Balance Card */}
              <div className="glass-card" style={{ borderTop: '4px solid var(--accent-green)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Active Portfolio Value</span>
                  <span className="badge badge-green">
                    <span className="pulse-dot pulse-dot-green"></span>
                    Earning Live
                  </span>
                </div>
                
                <div style={{ fontSize: '2.4rem', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 4, color: 'var(--text-main)' }}>
                  ${(3100 + liveProfit).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--accent-green)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, marginBottom: 24 }}>
                  <TrendingUp size={14} /> +${(liveProfit).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} (up to 7,700% Yield)
                </div>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 16, marginBottom: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>INITIAL DEPOSIT</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>$3,100.00</span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>TOTAL VEHICLE SALES PROFIT</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-green)' }}>
                      ${liveProfit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button className="btn btn-primary" onClick={() => setDepositModal(true)} style={{ width: '100%' }}>
                    <Wallet size={16} /> Co-Fund Next Car Batch
                  </button>
                  <button className="btn btn-outline" onClick={handleWithdrawClick} style={{ width: '100%' }}>
                    Request Yield Withdrawal <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>

              {/* Pool Details Card */}
              <div className="glass-card">
                <h3 style={{ fontSize: '1.2rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Cpu size={18} style={{ color: 'var(--accent-red)' }} />
                  Contract Parameters
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Assigned Pool</span>
                    <span style={{ fontWeight: 600 }}>#TX-ALPHA-09 (US/EU Retail)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Vehicles Active</span>
                    <span style={{ fontWeight: 600 }}>3.1 Shares (Model Y Retail Base)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Pool Turnaround Speed</span>
                    <span style={{ fontWeight: 600 }}>18.4 days (Avg Sale Duration)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Profit Share Structure</span>
                    <span style={{ fontWeight: 600 }}>85% Investor / 15% Platform Maintenance</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Audit Status</span>
                    <span style={{ fontWeight: 600, color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <CheckCircle2 size={12} /> Verified Smart Contract
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Chart & Compounding Growth */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontSize: '1.2rem' }}>Compounding Growth Chart</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Initial investment $3,100 compound rollover to $242,100</span>
                  </div>
                  <span className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>
                    12-Month Contract
                  </span>
                </div>

                <div style={{ position: 'relative', background: 'rgba(4, 5, 8, 0.4)', borderRadius: 8, padding: '16px 8px', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
                  <svg viewBox={`0 0 ${chartWidth} 240`} width="100%" height="auto" style={{ overflow: 'visible' }}>
                    <defs>
                      <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent-red)" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="var(--accent-red)" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {[0, 1, 2, 3, 4].map(i => {
                      const y = 20 + i * 45;
                      return (
                        <line 
                          key={i} 
                          x1="0" 
                          y1={y} 
                          x2={chartWidth} 
                          y2={y} 
                          stroke="rgba(255, 255, 255, 0.03)" 
                          strokeWidth="1" 
                        />
                      );
                    })}

                    <path d={areaD} fill="url(#chart-glow)" />
                    <path 
                      d={pathD} 
                      fill="none" 
                      stroke="var(--accent-red)" 
                      strokeWidth="3.5" 
                      strokeLinecap="round"
                      style={{ filter: 'drop-shadow(0 0 6px var(--accent-red-glow))' }}
                    />

                    {points.map((p, i) => {
                      const isHovered = hoveredMilestone && hoveredMilestone.month === p.month;
                      const isActive = activeMilestone.month === p.month;
                      
                      return (
                        <g 
                          key={i} 
                          style={{ cursor: 'pointer' }}
                          onMouseEnter={() => {
                            setHoveredMilestone(p);
                            setActiveMilestone(p);
                          }}
                          onMouseLeave={() => setHoveredMilestone(null)}
                        >
                          <circle 
                            cx={p.x} 
                            cy={p.y} 
                            r={isActive || isHovered ? 7 : 4} 
                            fill={isActive || isHovered ? 'var(--accent-red)' : 'var(--bg-secondary)'} 
                            stroke="var(--accent-red)" 
                            strokeWidth="2.5" 
                            style={{ transition: 'all 0.2s ease' }}
                          />
                          <circle 
                            cx={p.x} 
                            cy={p.y} 
                            r="20" 
                            fill="transparent" 
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div style={{ marginTop: 16, background: 'var(--bg-secondary)', borderRadius: 8, padding: 16, border: '1px solid var(--border-light)', minHeight: 90 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-red)' }}>{activeMilestone.month}</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800 }}>Portfolio: ${activeMilestone.balance.toLocaleString()}</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{activeMilestone.desc}</p>
                </div>
              </div>

              <div style={{ marginTop: 20, fontSize: '0.75rem', color: 'var(--text-dark)', borderTop: '1px solid var(--border-light)', paddingTop: 16 }}>
                💡 <em>Hover over the chart nodes to trace how retail customer car purchases expanded this $3,100 portfolio to $242,100.</em>
              </div>
            </div>

          </div>

          {/* Calculator Section & Model Selection */}
          <section className="glass-card" style={{ marginBottom: 40 }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: 24, textAlign: 'center' }}>
              Calculate Future Fleet Returns
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
              
              <div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, display: 'block', marginBottom: 12 }}>
                    1. Select Vehicle Fleet Segment
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                    {CAR_MODELS.map(m => (
                      <button 
                        key={m.id}
                        onClick={() => handleModelChange(m.id)}
                        className={`btn ${selectedModel.id === m.id ? 'btn-primary' : 'btn-outline'}`}
                        style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                      >
                        {m.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>2. Adjust Investment Size</span>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>{calcVal} Units</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    step="0.1"
                    value={calcVal} 
                    onChange={(e) => setCalcVal(parseFloat(e.target.value))}
                    className="input-range"
                    style={{ marginBottom: 12 }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-dark)' }}>
                    <span>Min: 1 Unit ($1,000 Share)</span>
                    <span>Max: 50 Units ($50,000 Share)</span>
                  </div>
                </div>
              </div>

              <div style={{ background: 'var(--bg-secondary)', borderRadius: 12, padding: 24, border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                  Selected Option: {selectedModel.name} ({selectedModel.type})
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>YOUR FUNDING SIZE</span>
                    <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      ${calcInvestment.toLocaleString(undefined, {minimumFractionDigits: 2})}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>RETAIL PROFIT MARGIN</span>
                    <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                      {selectedModel.margin}
                    </span>
                  </div>
                </div>
                
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 16 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>ESTIMATED TOTAL LIFE-CYCLE RETURNS</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent-green)', textShadow: '0 0 15px rgba(5,211,132,0.1)' }}>
                    ${calcEstimatedReturns.toLocaleString(undefined, {maximumFractionDigits: 0})}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    Based on a compounding {selectedModel.multiplier}x return rate.
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Bottom Grid: Live Feed & FAQ */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Globe size={18} style={{ color: 'var(--accent-cyan)' }} />
                Live Car Sales & Lease Payout Feed
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 20 }}>
                Real-time transactions as retail buyers complete checkouts or make monthly lease settlements.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                {payouts.map((p) => (
                  <div 
                    key={p.id} 
                    style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      background: 'var(--bg-secondary)', 
                      padding: '10px 14px', 
                      borderRadius: 8, 
                      border: '1px solid var(--border-light)',
                      animation: p.time === 'Just now' ? 'scale-up 0.5s ease-out' : 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ background: 'rgba(0, 240, 255, 0.1)', color: 'var(--accent-cyan)', width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>
                        🚗
                      </div>
                      <div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{p.car} - {p.location}</div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{p.type}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-green)' }}>+${p.amount.toFixed(2)}</div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-dark)' }}>{p.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card">
              <h3 style={{ fontSize: '1.2rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <HelpCircle size={18} style={{ color: 'var(--accent-red)' }} />
                Investor Quick FAQ
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: 4 }}>Is my capital tied up permanently?</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    No. Contracts run on a 12-month schedule. You can withdraw your accumulated profits at any time. The principal is withdrawable at the end of the batch turnover contract.
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: 4 }}>Why is the return multiplier so high?</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    We co-fund vehicle retail acquisitions at wholesale costs. Because Teslas hold high retail value and turn over within weeks, repeating this cycle multiple times a year creates strong compound velocity.
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: 4 }}>How does Tesla Mining verify car sales?</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Each pool is matched to factory delivery serial slots. Payout events are tied to state DMV vehicle registration submissions and retail bank wire clearances.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-light)', padding: '24px 0', background: 'var(--bg-secondary)', marginTop: 80, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            &copy; 2026 Tesla Mining Corp. All rights reserved. 
            <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-dark)', marginTop: 4 }}>
              This platform simulates fractional vehicle inventory allocations.
            </span>
          </div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Shield size={12} /> SEC Complaint Exemption Tier 1
            </span>
            <span>Security Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>

      {/* Deposit Modal with Apple Card and Error Message */}
      {depositModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button 
              onClick={() => setDepositModal(false)}
              style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
            <h3 style={{ fontSize: '1.4rem', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Wallet size={20} style={{ color: 'var(--accent-red)' }} />
              Co-Fund Car Inventory
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 20 }}>
              Specify the deposit size to buy into the next batch of production slots.
            </p>

            <form onSubmit={handleDepositSubmit}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>DEPOSIT AMOUNT (USD)</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontWeight: 600, color: 'var(--text-muted)' }}>$</span>
                  <input 
                    type="number" 
                    required
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    style={{ width: '100%', padding: '12px 12px 12px 28px', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', borderRadius: 8, color: 'var(--text-main)', outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>PAYMENT METHOD</label>
                <select 
                  style={{ width: '100%', padding: '12px', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', borderRadius: 8, color: 'var(--text-main)', outline: 'none' }}
                  value={selectedPaymentMethod}
                  onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                >
                  <option value="">Select Payment Method</option>
                  <option value="apple">🍎 Apple Card</option>
                  <option value="usdt">USDT (TRC-20)</option>
                  <option value="btc">BTC Bitcoin Wallet</option>
                  <option value="eth">ETH Ethereum Wallet</option>
                  <option value="wire">USD Direct Wire Transfer</option>
                </select>
                {selectedPaymentMethod === 'apple' && (
                  <div style={{ marginTop: 8, padding: '8px 12px', background: 'rgba(0, 0, 0, 0.2)', borderRadius: 6, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    💳 Apple Card selected. Transaction will be processed through Apple Pay.
                  </div>
                )}
              </div>

              {txSuccess ? (
                <div style={{ background: 'rgba(255, 0, 0, 0.1)', color: '#ff4444', padding: 12, borderRadius: 6, fontSize: '0.8rem', marginBottom: 16, border: '1px solid rgba(255, 0, 0, 0.2)' }}>
                  {txSuccess}
                </div>
              ) : null}

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%' }}
                disabled={txLoading}
              >
                {txLoading ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <RefreshCw className="animate-spin" size={14} /> Broadcasting Deposit Request...
                  </span>
                ) : 'Complete Capital Allocation'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Withdrawal Requirement Modal with Support Message */}
      {showWithdrawalRequirement && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '550px' }}>
            <button 
              onClick={closeWithdrawalRequirement}
              style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
            
            {withdrawalStep === 'requirement' && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{ background: 'rgba(232, 33, 39, 0.1)', padding: 10, borderRadius: '50%' }}>
                    <Shield size={24} style={{ color: 'var(--accent-red)' }} />
                  </div>
                  <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Withdrawal Requirement</h3>
                </div>
                
                <div style={{ background: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.3)', borderRadius: 8, padding: 20, marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <span style={{ fontSize: '1.5rem' }}>⚠️</span>
                    <span style={{ fontWeight: 700, color: '#ffc107' }}>Deposit Required for Withdrawal</span>
                  </div>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', marginBottom: 8 }}>
                    To process your yield withdrawal of <strong>${parseFloat(withdrawAmount).toLocaleString()}</strong>, you must first deposit:
                  </p>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent-red)', textAlign: 'center', padding: '12px 0' }}>
                    $7,000.00
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    This deposit will be <strong style={{ color: 'var(--accent-green)' }}>fully refunded</strong> and added back to your withdrawal amount upon successful completion.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                  <button 
                    className="btn btn-primary" 
                    onClick={handleWithdrawalRequirementConfirm}
                    style={{ flex: 1 }}
                  >
                    <Wallet size={16} /> Deposit $7,000 & Process Withdrawal
                  </button>
                  <button 
                    className="btn btn-outline" 
                    onClick={closeWithdrawalRequirement}
                  >
                    Cancel
                  </button>
                </div>
              </>
            )}

            {withdrawalStep === 'processing' && (
              <div style={{ textAlign: 'center', padding: '30px 0' }}>
                <div style={{ marginBottom: 20 }}>
                  <RefreshCw size={48} style={{ color: 'var(--accent-cyan)', animation: 'spin 2s linear infinite' }} />
                </div>
                <h3 style={{ marginBottom: 8 }}>Processing Withdrawal</h3>
                <p style={{ color: 'var(--text-muted)' }}>
                  Depositing $7,000 and processing your withdrawal request...
                </p>
              </div>
            )}

            {withdrawalStep === 'support' && (
              <div style={{ padding: '20px 0' }}>
                <div style={{ 
                  background: 'rgba(232, 33, 39, 0.05)', 
                  border: '1px solid rgba(232, 33, 39, 0.2)', 
                  borderRadius: 12, 
                  padding: 24,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: 16 }}>📞</div>
                  <h3 style={{ marginBottom: 12, color: 'var(--text-main)' }}>Contact Support</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: 8 }}>
                    Please contact our support team for more information about this withdrawal.
                  </p>
                  <div style={{ 
                    background: 'var(--bg-primary)', 
                    padding: '12px 20px', 
                    borderRadius: 8, 
                    marginTop: 16,
                    border: '1px solid var(--border-light)'
                  }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <strong>Support Email:</strong> elonteslamusk2000@gmail.com
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      <strong>Live Chat:</strong> Available 24/7
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      <strong>Support Ticket:</strong> #TXN-{Math.floor(100000 + Math.random() * 900000)}
                    </div>
                  </div>
                  <button 
                    className="btn btn-primary" 
                    onClick={closeWithdrawalRequirement}
                    style={{ marginTop: 20, width: '100%' }}
                  >
                    Close & Return to Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Maintenance Fee Modal with Support Message */}
      {showMaintenanceModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <button 
              onClick={closeMaintenanceModal}
              style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
            
            {maintenanceStep === 'requirement' && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{ background: 'rgba(255, 193, 7, 0.1)', padding: 10, borderRadius: '50%' }}>
                    <AlertTriangle size={24} style={{ color: '#ffc107' }} />
                  </div>
                  <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Maintenance Fee Payment</h3>
                </div>
                
                <div style={{ background: 'rgba(255, 193, 7, 0.05)', border: '1px solid rgba(255, 193, 7, 0.2)', borderRadius: 8, padding: 20, marginBottom: 20 }}>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', marginBottom: 12 }}>
                    Pay your <strong style={{ color: '#ffc107' }}>$1,000.00</strong> maintenance fee to keep your account in good standing.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)', marginBottom: 12 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Amount Due:</span>
                    <span style={{ fontWeight: 700, fontSize: '1.2rem', color: '#ffc107' }}>$1,000.00</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span>Due Date:</span>
                    <span style={{ color: '#ff4444', fontWeight: 600 }}>Tuesday, June 23, 2026</span>
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>PAYMENT METHOD</label>
                  <select 
                    style={{ width: '100%', padding: '12px', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', borderRadius: 8, color: 'var(--text-main)', outline: 'none' }}
                    value={maintenancePaymentMethod}
                    onChange={(e) => setMaintenancePaymentMethod(e.target.value)}
                  >
                    <option value="">Select Payment Method</option>
                    <option value="apple">🍎 Apple Card</option>
                    <option value="usdt">USDT (TRC-20)</option>
                    <option value="btc">BTC Bitcoin Wallet</option>
                    <option value="eth">ETH Ethereum Wallet</option>
                    <option value="wire">USD Direct Wire Transfer</option>
                  </select>
                  {maintenancePaymentMethod === 'apple' && (
                    <div style={{ marginTop: 8, padding: '8px 12px', background: 'rgba(0, 0, 0, 0.2)', borderRadius: 6, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      💳 Apple Card selected. Transaction will be processed through Apple Pay.
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  <button 
                    className="btn btn-primary" 
                    onClick={handleMaintenancePayment}
                    style={{ flex: 1 }}
                    disabled={!maintenancePaymentMethod}
                  >
                    <Wallet size={16} /> Pay $1,000 Maintenance Fee
                  </button>
                  <button 
                    className="btn btn-outline" 
                    onClick={closeMaintenanceModal}
                  >
                    Cancel
                  </button>
                </div>
                {!maintenancePaymentMethod && (
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8, textAlign: 'center' }}>
                    Please select a payment method to proceed
                  </p>
                )}
              </>
            )}

            {maintenanceStep === 'processing' && (
              <div style={{ textAlign: 'center', padding: '30px 0' }}>
                <div style={{ marginBottom: 20 }}>
                  <RefreshCw size={48} style={{ color: 'var(--accent-cyan)', animation: 'spin 2s linear infinite' }} />
                </div>
                <h3 style={{ marginBottom: 8 }}>Processing Payment</h3>
                <p style={{ color: 'var(--text-muted)' }}>
                  Processing your maintenance fee payment...
                </p>
              </div>
            )}

            {maintenanceStep === 'support' && (
              <div style={{ padding: '20px 0' }}>
                <div style={{ 
                  background: 'rgba(232, 33, 39, 0.05)', 
                  border: '1px solid rgba(232, 33, 39, 0.2)', 
                  borderRadius: 12, 
                  padding: 24,
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: 16 }}>📞</div>
                  <h3 style={{ marginBottom: 12, color: 'var(--text-main)' }}>Contact Support</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: 8 }}>
                    Please contact our support team to complete the maintenance fee payment.
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16 }}>
                    They will assist you with the process.
                  </p>
                  <div style={{ 
                    background: 'var(--bg-primary)', 
                    padding: '12px 20px', 
                    borderRadius: 8, 
                    marginTop: 8,
                    border: '1px solid var(--border-light)'
                  }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <strong>Support Email:</strong> elonteslamusk2000@gmail.com
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      <strong>Live Chat:</strong> Available 24/7
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      <strong>Support Ticket:</strong> #TXN-{Math.floor(100000 + Math.random() * 900000)}
                    </div>
                  </div>
                  <button 
                    className="btn btn-primary" 
                    onClick={closeMaintenanceModal}
                    style={{ marginTop: 20, width: '100%' }}
                  >
                    Close & Return to Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;