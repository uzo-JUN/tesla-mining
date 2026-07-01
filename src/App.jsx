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
  Clock,
  Menu
} from 'lucide-react';
import './App.css';

// Chart Milestones data for investment growth curve ($4,100 -> $620,000)
const MILESTONES = [
  { month: 'Start', balance: 4100, profit: 0, desc: 'Initial Deposit (Co-funded Model Y retail batch)' },
  { month: 'Month 2', balance: 18500, profit: 14400, desc: 'First batch of 12 Model Y deliveries in CA completed' },
  { month: 'Month 4', balance: 54000, profit: 49900, desc: 'Capital rolled over into Model Y & 3 European lease batches' },
  { month: 'Month 6', balance: 98000, profit: 93900, desc: 'Cybertruck delivery pool buyouts completed with premium margins' },
  { month: 'Month 8', balance: 145000, profit: 140900, desc: 'Expanded fleet co-funding across North American retail network' },
  { month: 'Month 10', balance: 198000, profit: 193900, desc: 'Automated ride-hailing fleet beta yield distributions integrated' },
  { month: 'Month 12', balance: 620000, profit: 615900, desc: 'Cumulative profit realized through compounding vehicle sales' }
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
  // Main Investment Stats - Updated to $4,100 initial deposit and $620,000 profit
  const initialDeposit = 4100;
  const targetProfit = 620000;
  
  // States - Updated profit to $620,000
  const [liveProfit, setLiveProfit] = useState(615900.00);
  const [activeMilestone, setActiveMilestone] = useState(MILESTONES[MILESTONES.length - 1]);
  const [hoveredMilestone, setHoveredMilestone] = useState(null);
  
  // Fleet Calculator State
  const [calcVal, setCalcVal] = useState(4.1); // Updated to match $4,100
  const [selectedModel, setSelectedModel] = useState(CAR_MODELS[0]);
  
  // Transaction Modals
  const [depositModal, setDepositModal] = useState(false);
  const [withdrawModal, setWithdrawModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState('4100'); // Updated
  const [withdrawAmount, setWithdrawAmount] = useState('620000');
  const [withdrawAddress, setWithdrawAddress] = useState('TM-0x71C941A5C16358F8D6963B2d8F49862');
  const [txSuccess, setTxSuccess] = useState('');
  const [txLoading, setTxLoading] = useState(false);
  
  // New states for withdrawal requirement
  const [showWithdrawalRequirement, setShowWithdrawalRequirement] = useState(false);
  const [withdrawalStep, setWithdrawalStep] = useState('requirement');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  
  // Maintenance fee states - Updated to $2,400
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [maintenanceStep, setMaintenanceStep] = useState('requirement');
  const [maintenancePaymentMethod, setMaintenancePaymentMethod] = useState('');
  
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Live Payout Feed State
  const [payouts, setPayouts] = useState(INITIAL_RECENT_PAYOUTS);
  
  // Real-time ticking profit simulation - Updated to fluctuate around $620,000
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
    }, 1800);
  };

  const closeWithdrawalRequirement = () => {
    setShowWithdrawalRequirement(false);
    setWithdrawalStep('requirement');
    setTxSuccess('');
  };

  // Maintenance fee handlers - Updated for $2,400
  const handleMaintenanceClick = () => {
    setShowMaintenanceModal(true);
    setMaintenanceStep('requirement');
  };

  const handleMaintenancePayment = () => {
    if (!maintenancePaymentMethod) {
      return;
    }
    
    setMaintenanceStep('processing');
    setTxLoading(true);
    setTimeout(() => {
      setTxLoading(false);
      setMaintenanceStep('support');
      setTxSuccess('📞 Please contact our support team to complete the maintenance fee payment. They will assist you with the process.');
    }, 1800);
  };

  const closeMaintenanceModal = () => {
    setShowMaintenanceModal(false);
    setMaintenanceStep('requirement');
    setTxSuccess('');
    setMaintenancePaymentMethod('');
  };

  // SVG Coordinates calculations for Chart - Updated max balance to $650,000
  const chartWidth = 600;
  const chartHeight = 200;
  const maxBalance = 650000;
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
      {/* Header / Nav - Responsive */}
      <header style={{ 
        borderBottom: '1px solid var(--border-light)', 
        padding: '12px 0', 
        background: 'rgba(8, 9, 13, 0.6)', 
        backdropFilter: 'blur(8px)', 
        position: 'sticky', 
        top: 0, 
        zIndex: 100 
      }}>
        <div className="container" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '0 16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ 
              background: 'var(--accent-red)', 
              color: '#fff', 
              width: '32px', 
              height: '32px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontWeight: 900,
              fontSize: '0.9rem',
              boxShadow: '0 0 15px rgba(232,33,39,0.5)',
              flexShrink: 0
            }}>
              T
            </div>
            <div>
              <span style={{ 
                fontStyle: 'italic', 
                fontWeight: 900, 
                fontSize: 'clamp(0.9rem, 4vw, 1.4rem)', 
                letterSpacing: '0.05em', 
                color: 'var(--text-main)' 
              }}>
                TESLA <span style={{ color: 'var(--accent-red)' }}>MINING</span>
              </span>
              <div style={{ 
                fontSize: 'clamp(0.5rem, 2vw, 0.65rem)', 
                textTransform: 'uppercase', 
                color: 'var(--text-muted)', 
                letterSpacing: '0.2em', 
                marginTop: '-4px' 
              }}>
                Car Inventory Pools
              </div>
            </div>
          </div>
          
          {/* Desktop Stats - Hidden on Mobile */}
          <div className="header-stats" style={{ 
            display: 'flex', 
            gap: 24,
            '@media (max-width: 768px)': {
              display: 'none'
            }
          }}>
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
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>SOLAR POWER</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>100% Sustainable</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-red" style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)' }}>
              <span className="pulse-dot pulse-dot-red"></span>
              <span className="badge-text" style={{ display: 'inline' }}>VIP</span>
            </span>
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-main)',
                cursor: 'pointer',
                padding: '4px',
                display: 'none',
                '@media (max-width: 768px)': {
                  display: 'block'
                }
              }}
              className="mobile-menu-btn"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{
            padding: '16px',
            background: 'var(--bg-secondary)',
            borderTop: '1px solid var(--border-light)',
            marginTop: '12px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Activity size={14} style={{ color: 'var(--accent-green)' }} />
                <span style={{ fontSize: '0.8rem' }}>4,812 deliveries/mo</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Zap size={14} style={{ color: 'var(--accent-cyan)' }} />
                <span style={{ fontSize: '0.8rem' }}>100% Sustainable Grid</span>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Maintenance Fee Banner - Updated to $2,400 due Wednesday */}
      <div style={{ 
        background: 'rgba(255, 193, 7, 0.1)', 
        borderBottom: '2px solid #ffc107',
        padding: '10px 0',
        position: 'sticky',
        top: 'clamp(60px, 10vh, 80px)',
        zIndex: 99,
        backdropFilter: 'blur(8px)'
      }}>
        <div className="container" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: 8,
          padding: '0 16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '1 1 100%', '@media (min-width: 768px)': { flex: '1 1 auto' } }}>
            <AlertTriangle size={16} style={{ color: '#ffc107', flexShrink: 0 }} />
            <div style={{ fontSize: 'clamp(0.7rem, 2vw, 0.9rem)' }}>
              <span style={{ fontWeight: 700, color: '#ffc107' }}>⚠️ Fee Due:</span>
              <span style={{ color: 'var(--text-muted)' }}>
                Pay <strong style={{ color: '#ffc107' }}>$2,400</strong> before <strong style={{ color: '#ff4444' }}>Wednesday</strong>
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', '@media (min-width: 768px)': { width: 'auto' } }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: 'clamp(0.65rem, 1.5vw, 0.85rem)' }}>
              <Clock size={14} /> 2 days
            </span>
            <button 
              className="btn btn-primary" 
              onClick={handleMaintenanceClick}
              style={{ 
                padding: '4px 16px', 
                fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)',
                whiteSpace: 'nowrap'
              }}
            >
              Pay Fee
            </button>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px) 0' }}>
        <div className="container" style={{ padding: '0 16px' }}>
          
          {/* Hero Section - Responsive */}
          <section style={{ textAlign: 'center', marginBottom: 'clamp(30px, 5vw, 48px)' }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: 6, 
              background: 'rgba(232,33,39,0.08)', 
              border: '1px solid rgba(232,33,39,0.2)', 
              padding: '4px 12px', 
              borderRadius: 100, 
              marginBottom: 16 
            }}>
              <Sparkles size={12} style={{ color: 'var(--accent-red)' }} />
              <span style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.8rem)', fontWeight: 600, color: 'var(--accent-red)', letterSpacing: '0.05em' }}>
                PREMIUM CAR RETAIL INVENTORY
              </span>
            </div>
            <h1 style={{ 
              marginBottom: 12,
              fontSize: 'clamp(1.5rem, 6vw, 3rem)',
              lineHeight: '1.2'
            }}>
              Turn Consumer Car Deliveries Into <br style={{ display: 'none', '@media (min-width: 768px)': { display: 'block' } }} />
              <span style={{ color: 'var(--accent-red)', textShadow: '0 0 20px rgba(232,33,39,0.15)' }}>Passive Financial Yield</span>
            </h1>
            <p style={{ 
              color: 'var(--text-muted)', 
              maxWidth: 680, 
              margin: '0 auto 20px', 
              fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
              padding: '0 16px'
            }}>
              Tesla Mining aggregates retail investor capital to co-fund high-demand electric vehicle production. As customers buy or lease these vehicles, we distribute high-margin payouts directly to your wallet.
            </p>
          </section>

          {/* Core Case Study Highlight Box - Updated to $4,100 and $620,000 */}
          <section className="glass-card" style={{ 
            borderLeft: '4px solid var(--accent-red)', 
            marginBottom: 'clamp(24px, 4vw, 40px)', 
            padding: 'clamp(16px, 3vw, 32px)'
          }}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr', 
              gap: 24,
              '@media (min-width: 768px)': {
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'
              }
            }}>
              <div>
                <span style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)', fontWeight: 700, color: 'var(--accent-red)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  CASE STUDY // ACTIVE PLATFORM DEMO
                </span>
                <h3 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.8rem)', marginTop: 8, marginBottom: 12 }}>Proof of Compound Velocity</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>
                  This dashboard showcases a live representation of a <strong>$4,100 initial inventory commitment</strong>. By leveraging compounding rollover (reinvesting payouts into next-in-line vehicle delivery slots), this position has realized total contract yields of up to <strong>$620,000 in profits</strong>.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16, '@media (min-width: 480px)': { flexDirection: 'row', gap: 16 } }}>
                  <div style={{ background: 'var(--bg-tertiary)', padding: '10px 14px', borderRadius: 8, flex: 1 }}>
                    <div style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)', color: 'var(--text-muted)' }}>INITIAL DEPOSIT</div>
                    <div style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', fontWeight: 800 }}>$4,100.00</div>
                  </div>
                  <div style={{ background: 'rgba(5, 211, 132, 0.05)', border: '1px solid rgba(5, 211, 132, 0.1)', padding: '10px 14px', borderRadius: 8, flex: 1 }}>
                    <div style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)', color: 'var(--accent-green)' }}>ACCUMULATED PROFIT</div>
                    <div style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', fontWeight: 800, color: 'var(--accent-green)' }}>Up to $620,000</div>
                  </div>
                </div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', borderRadius: 12, padding: 'clamp(16px, 3vw, 24px)', border: '1px solid var(--border-light)' }}>
                <h4 style={{ fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Car size={18} style={{ color: 'var(--accent-red)' }} />
                  How Yield is Earned:
                </h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, listStyle: 'none', textAlign: 'left', fontSize: 'clamp(0.8rem, 1.8vw, 0.85rem)' }}>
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

          {/* Main Dashboard Grid - Responsive */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr', 
            gap: 20,
            '@media (min-width: 768px)': {
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 24
            }
          }}>
            
            {/* Left Column: Account Summary & Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              
              {/* Account Balance Card - Updated with $4,100 and $620,000 */}
              <div className="glass-card" style={{ borderTop: '4px solid var(--accent-green)', padding: 'clamp(16px, 3vw, 24px)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                  <span style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Active Portfolio Value</span>
                  <span className="badge badge-green" style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)' }}>
                    <span className="pulse-dot pulse-dot-green"></span>
                    Earning Live
                  </span>
                </div>
                
                <div style={{ 
                  fontSize: 'clamp(1.8rem, 6vw, 2.4rem)', 
                  fontWeight: 900, 
                  letterSpacing: '-0.02em', 
                  marginBottom: 4, 
                  color: 'var(--text-main)',
                  wordBreak: 'break-all'
                }}>
                  ${(4100 + liveProfit).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                </div>
                <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', color: 'var(--accent-green)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, marginBottom: 16, flexWrap: 'wrap' }}>
                  <TrendingUp size={14} /> +${(liveProfit).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} (up to 15,000% Yield)
                </div>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 12, marginBottom: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <span style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>INITIAL DEPOSIT</span>
                    <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontWeight: 700 }}>$4,100.00</span>
                  </div>
                  <div>
                    <span style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)', color: 'var(--text-muted)', display: 'block', marginBottom: 2 }}>TOTAL PROFIT</span>
                    <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontWeight: 700, color: 'var(--accent-green)' }}>
                      ${liveProfit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button className="btn btn-primary" onClick={() => setDepositModal(true)} style={{ width: '100%', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}>
                    <Wallet size={16} /> Co-Fund Next Car Batch
                  </button>
                  <button className="btn btn-outline" onClick={handleWithdrawClick} style={{ width: '100%', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}>
                    Request Yield Withdrawal <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>

              {/* Pool Details Card - Responsive */}
              <div className="glass-card" style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
                <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Cpu size={18} style={{ color: 'var(--accent-red)' }} />
                  Contract Parameters
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 'clamp(0.75rem, 1.8vw, 0.85rem)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 6, flexWrap: 'wrap', gap: 4 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Assigned Pool</span>
                    <span style={{ fontWeight: 600, textAlign: 'right' }}>#TX-ALPHA-09</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 6, flexWrap: 'wrap', gap: 4 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Vehicles Active</span>
                    <span style={{ fontWeight: 600, textAlign: 'right' }}>4.1 Shares (Model Y)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 6, flexWrap: 'wrap', gap: 4 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Pool Turnaround</span>
                    <span style={{ fontWeight: 600, textAlign: 'right' }}>18.4 days (Avg)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 6, flexWrap: 'wrap', gap: 4 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Profit Share</span>
                    <span style={{ fontWeight: 600, textAlign: 'right' }}>85% / 15%</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Audit Status</span>
                    <span style={{ fontWeight: 600, color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <CheckCircle2 size={12} /> Verified
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Chart & Compounding Growth - Updated with new milestone data */}
            <div className="glass-card" style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>Compounding Growth</h3>
                    <span style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.75rem)', color: 'var(--text-muted)' }}>$4,100 → $620,000</span>
                  </div>
                  <span className="badge badge-cyan" style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)' }}>
                    12-Month
                  </span>
                </div>

                {/* SVG Chart - Responsive */}
                <div style={{ 
                  position: 'relative', 
                  background: 'rgba(4, 5, 8, 0.4)', 
                  borderRadius: 8, 
                  padding: '8px 4px', 
                  border: '1px solid var(--border-light)', 
                  overflow: 'hidden' 
                }}>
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
                          onTouchStart={() => {
                            setActiveMilestone(p);
                          }}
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

                {/* Milestone Detail Card - Responsive */}
                <div style={{ 
                  marginTop: 12, 
                  background: 'var(--bg-secondary)', 
                  borderRadius: 8, 
                  padding: 'clamp(12px, 2vw, 16px)', 
                  border: '1px solid var(--border-light)', 
                  minHeight: 'clamp(70px, 10vw, 90px)' 
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, flexWrap: 'wrap', gap: 4 }}>
                    <span style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', fontWeight: 700, color: 'var(--accent-red)' }}>{activeMilestone.month}</span>
                    <span style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', fontWeight: 800 }}>Portfolio: ${activeMilestone.balance.toLocaleString()}</span>
                  </div>
                  <p style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', color: 'var(--text-muted)' }}>{activeMilestone.desc}</p>
                </div>
              </div>

              <div style={{ marginTop: 16, fontSize: 'clamp(0.65rem, 1.2vw, 0.75rem)', color: 'var(--text-dark)', borderTop: '1px solid var(--border-light)', paddingTop: 12 }}>
                💡 <em>Tap or hover over the chart nodes to trace how retail customer car purchases expanded this $4,100 portfolio to $620,000.</em>
              </div>
            </div>

          </div>

          {/* Calculator Section - Responsive */}
          <section className="glass-card" style={{ 
            marginBottom: 'clamp(24px, 4vw, 40px)',
            padding: 'clamp(16px, 3vw, 32px)'
          }}>
            <h3 style={{ 
              fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', 
              marginBottom: 20, 
              textAlign: 'center' 
            }}>
              Calculate Future Fleet Returns
            </h3>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr', 
              gap: 24,
              '@media (min-width: 768px)': {
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 32
              }
            }}>
              
              <div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, display: 'block', marginBottom: 10 }}>
                    1. Select Vehicle Fleet Segment
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                    {CAR_MODELS.map(m => (
                      <button 
                        key={m.id}
                        onClick={() => handleModelChange(m.id)}
                        className={`btn ${selectedModel.id === m.id ? 'btn-primary' : 'btn-outline'}`}
                        style={{ padding: '6px 8px', fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)' }}
                      >
                        {m.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', fontWeight: 600, color: 'var(--text-muted)' }}>2. Adjust Investment Size</span>
                    <span style={{ fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)', fontWeight: 700 }}>{calcVal} Units</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    step="0.1"
                    value={calcVal} 
                    onChange={(e) => setCalcVal(parseFloat(e.target.value))}
                    className="input-range"
                    style={{ marginBottom: 8, width: '100%' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'clamp(0.6rem, 1.2vw, 0.75rem)', color: 'var(--text-dark)' }}>
                    <span>Min: 1 Unit</span>
                    <span>Max: 50 Units</span>
                  </div>
                </div>
              </div>

              <div style={{ 
                background: 'var(--bg-secondary)', 
                borderRadius: 12, 
                padding: 'clamp(16px, 3vw, 24px)', 
                border: '1px solid var(--border-medium)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <div style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>
                  Selected: {selectedModel.name} ({selectedModel.type})
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                  <div>
                    <span style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)', color: 'var(--text-muted)', display: 'block' }}>YOUR FUNDING</span>
                    <span style={{ fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', fontWeight: 800, color: 'var(--text-main)' }}>
                      ${calcInvestment.toLocaleString(undefined, {minimumFractionDigits: 2})}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)', color: 'var(--text-muted)', display: 'block' }}>MARGIN</span>
                    <span style={{ fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                      {selectedModel.margin}
                    </span>
                  </div>
                </div>
                
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 12 }}>
                  <div style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)', color: 'var(--text-muted)', marginBottom: 2 }}>ESTIMATED TOTAL RETURNS</div>
                  <div style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 900, color: 'var(--accent-green)', textShadow: '0 0 15px rgba(5,211,132,0.1)' }}>
                    ${calcEstimatedReturns.toLocaleString(undefined, {maximumFractionDigits: 0})}
                  </div>
                  <div style={{ fontSize: 'clamp(0.65rem, 1.2vw, 0.75rem)', color: 'var(--text-muted)', marginTop: 4 }}>
                    Based on {selectedModel.multiplier}x return rate
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Bottom Grid: Live Feed & FAQ - Responsive */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr', 
            gap: 20,
            '@media (min-width: 768px)': {
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 24
            }
          }}>
            
            <div className="glass-card" style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
              <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Globe size={18} style={{ color: 'var(--accent-cyan)' }} />
                Live Sales Feed
              </h3>
              <p style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', color: 'var(--text-muted)', marginBottom: 16 }}>
                Real-time transactions as retail buyers complete checkouts.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                {payouts.map((p) => (
                  <div 
                    key={p.id} 
                    style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      background: 'var(--bg-secondary)', 
                      padding: '8px 12px', 
                      borderRadius: 8, 
                      border: '1px solid var(--border-light)',
                      animation: p.time === 'Just now' ? 'scale-up 0.5s ease-out' : 'none',
                      flexWrap: 'wrap',
                      gap: 4
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '1 1 auto' }}>
                      <div style={{ 
                        background: 'rgba(0, 240, 255, 0.1)', 
                        color: 'var(--accent-cyan)', 
                        width: 24, 
                        height: 24, 
                        borderRadius: '50%', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        fontSize: '0.65rem',
                        flexShrink: 0
                      }}>
                        🚗
                      </div>
                      <div>
                        <div style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', fontWeight: 600 }}>{p.car} - {p.location}</div>
                        <div style={{ fontSize: 'clamp(0.55rem, 1.2vw, 0.65rem)', color: 'var(--text-muted)' }}>{p.type}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', fontWeight: 700, color: 'var(--accent-green)' }}>+${p.amount.toFixed(2)}</div>
                      <div style={{ fontSize: 'clamp(0.55rem, 1.2vw, 0.65rem)', color: 'var(--text-dark)' }}>{p.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card" style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
              <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <HelpCircle size={18} style={{ color: 'var(--accent-red)' }} />
                Investor FAQ
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <h4 style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.9rem)', color: 'var(--text-main)', marginBottom: 2 }}>Is my capital tied up permanently?</h4>
                  <p style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', color: 'var(--text-muted)' }}>
                    No. Contracts run on a 12-month schedule. You can withdraw your accumulated profits at any time.
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.9rem)', color: 'var(--text-main)', marginBottom: 2 }}>Why is the return multiplier so high?</h4>
                  <p style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', color: 'var(--text-muted)' }}>
                    We co-fund vehicle retail acquisitions at wholesale costs. Teslas hold high retail value and turn over within weeks.
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.9rem)', color: 'var(--text-main)', marginBottom: 2 }}>How does Tesla Mining verify car sales?</h4>
                  <p style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', color: 'var(--text-muted)' }}>
                    Each pool is matched to factory delivery serial slots. Payout events are tied to state DMV vehicle registration.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Footer - Responsive */}
      <footer style={{ 
        borderTop: '1px solid var(--border-light)', 
        padding: '16px 0', 
        background: 'var(--bg-secondary)', 
        marginTop: 'clamp(40px, 8vw, 80px)', 
        fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)', 
        color: 'var(--text-muted)' 
      }}>
        <div className="container" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: 12,
          padding: '0 16px'
        }}>
          <div>
            &copy; 2026 Tesla Mining Corp. All rights reserved. 
            <span style={{ display: 'block', fontSize: 'clamp(0.55rem, 1.2vw, 0.7rem)', color: 'var(--text-dark)', marginTop: 2 }}>
              This platform simulates fractional vehicle inventory allocations.
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Shield size={12} /> SEC Tier 1
            </span>
            <span>Security</span>
            <span>Terms</span>
          </div>
        </div>
      </footer>

      {/* All Modals - Made Responsive with max-width and padding adjustments */}
      
      {/* Deposit Modal - Updated with $4,100 */}
      {depositModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ 
            maxWidth: '500px', 
            margin: '20px',
            padding: 'clamp(20px, 4vw, 32px)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <button 
              onClick={() => setDepositModal(false)}
              style={{ position: 'absolute', top: 12, right: 12, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
            >
              <X size={20} />
            </button>
            <h3 style={{ fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Wallet size={20} style={{ color: 'var(--accent-red)' }} />
              Co-Fund Car Inventory
            </h3>
            <p style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', color: 'var(--text-muted)', marginBottom: 16 }}>
              Specify the deposit size to buy into the next batch of production slots.
            </p>

            <form onSubmit={handleDepositSubmit}>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 'clamp(0.65rem, 1.2vw, 0.75rem)', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>DEPOSIT AMOUNT (USD)</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', fontWeight: 600, color: 'var(--text-muted)' }}>$</span>
                  <input 
                    type="number" 
                    required
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    style={{ width: '100%', padding: '10px 10px 10px 24px', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', borderRadius: 8, color: 'var(--text-main)', outline: 'none', fontSize: '1rem' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 'clamp(0.65rem, 1.2vw, 0.75rem)', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>PAYMENT METHOD</label>
                <select 
                  style={{ width: '100%', padding: '10px', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', borderRadius: 8, color: 'var(--text-main)', outline: 'none', fontSize: '0.9rem' }}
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
                  <div style={{ marginTop: 6, padding: '6px 10px', background: 'rgba(0, 0, 0, 0.2)', borderRadius: 6, fontSize: 'clamp(0.65rem, 1.2vw, 0.8rem)', color: 'var(--text-muted)' }}>
                    💳 Apple Card selected. Transaction will be processed through Apple Pay.
                  </div>
                )}
              </div>

              {txSuccess ? (
                <div style={{ background: 'rgba(255, 0, 0, 0.1)', color: '#ff4444', padding: 10, borderRadius: 6, fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)', marginBottom: 14, border: '1px solid rgba(255, 0, 0, 0.2)' }}>
                  {txSuccess}
                </div>
              ) : null}

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}
                disabled={txLoading}
              >
                {txLoading ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <RefreshCw className="animate-spin" size={14} /> Processing...
                  </span>
                ) : 'Complete Capital Allocation'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Withdrawal Requirement Modal - Updated with $620,000 */}
      {showWithdrawalRequirement && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ 
            maxWidth: '550px', 
            margin: '20px',
            padding: 'clamp(20px, 4vw, 32px)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <button 
              onClick={closeWithdrawalRequirement}
              style={{ position: 'absolute', top: 12, right: 12, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
            >
              <X size={20} />
            </button>
            
            {withdrawalStep === 'requirement' && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <div style={{ background: 'rgba(232, 33, 39, 0.1)', padding: 8, borderRadius: '50%' }}>
                    <Shield size={22} style={{ color: 'var(--accent-red)' }} />
                  </div>
                  <h3 style={{ fontSize: 'clamp(1.1rem, 3vw, 1.3rem)', margin: 0 }}>Withdrawal Requirement</h3>
                </div>
                
                <div style={{ background: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.3)', borderRadius: 8, padding: 'clamp(14px, 2vw, 20px)', marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                    <span style={{ fontSize: '1.2rem' }}>⚠️</span>
                    <span style={{ fontWeight: 700, color: '#ffc107', fontSize: 'clamp(0.8rem, 1.8vw, 0.9rem)' }}>Deposit Required</span>
                  </div>
                  <p style={{ fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)', color: 'var(--text-main)', marginBottom: 6 }}>
                    To process your yield withdrawal of <strong>${parseFloat(withdrawAmount).toLocaleString()}</strong>, you must first deposit:
                  </p>
                  <div style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, color: 'var(--accent-red)', textAlign: 'center', padding: '8px 0' }}>
                    $7,000.00
                  </div>
                  <p style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)', color: 'var(--text-muted)' }}>
                    This deposit will be <strong style={{ color: 'var(--accent-green)' }}>fully refunded</strong> and added back to your withdrawal amount.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button 
                    className="btn btn-primary" 
                    onClick={handleWithdrawalRequirementConfirm}
                    style={{ width: '100%', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}
                  >
                    <Wallet size={16} /> Deposit $7,000 & Process
                  </button>
                  <button 
                    className="btn btn-outline" 
                    onClick={closeWithdrawalRequirement}
                    style={{ width: '100%', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}
                  >
                    Cancel
                  </button>
                </div>
              </>
            )}

            {withdrawalStep === 'processing' && (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ marginBottom: 16 }}>
                  <RefreshCw size={40} style={{ color: 'var(--accent-cyan)', animation: 'spin 2s linear infinite' }} />
                </div>
                <h3 style={{ marginBottom: 6 }}>Processing Withdrawal</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}>
                  Depositing $7,000 and processing your withdrawal request...
                </p>
              </div>
            )}

            {withdrawalStep === 'support' && (
              <div style={{ padding: '16px 0' }}>
                <div style={{ 
                  background: 'rgba(232, 33, 39, 0.05)', 
                  border: '1px solid rgba(232, 33, 39, 0.2)', 
                  borderRadius: 12, 
                  padding: 'clamp(16px, 3vw, 24px)',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📞</div>
                  <h3 style={{ marginBottom: 8, fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>Contact Support</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.85rem, 1.8vw, 1rem)', marginBottom: 6 }}>
                    Please contact our support team for more information about this withdrawal.
                  </p>
                  <div style={{ 
                    background: 'var(--bg-primary)', 
                    padding: '10px 16px', 
                    borderRadius: 8, 
                    marginTop: 12,
                    border: '1px solid var(--border-light)'
                  }}>
                    <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', color: 'var(--text-muted)' }}>
                      <strong>Support Email:</strong> elonteslamusk2000@gmail.com
                    </div>
                    <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', color: 'var(--text-muted)', marginTop: 4 }}>
                      <strong>Live Chat:</strong> Available 24/7
                    </div>
                    <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', color: 'var(--text-muted)', marginTop: 4 }}>
                      <strong>Support Ticket:</strong> #TXN-{Math.floor(100000 + Math.random() * 900000)}
                    </div>
                  </div>
                  <button 
                    className="btn btn-primary" 
                    onClick={closeWithdrawalRequirement}
                    style={{ marginTop: 16, width: '100%', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}
                  >
                    Close & Return
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Maintenance Fee Modal - Updated to $2,400 */}
      {showMaintenanceModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ 
            maxWidth: '500px', 
            margin: '20px',
            padding: 'clamp(20px, 4vw, 32px)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <button 
              onClick={closeMaintenanceModal}
              style={{ position: 'absolute', top: 12, right: 12, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
            >
              <X size={20} />
            </button>
            
            {maintenanceStep === 'requirement' && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <div style={{ background: 'rgba(255, 193, 7, 0.1)', padding: 8, borderRadius: '50%' }}>
                    <AlertTriangle size={22} style={{ color: '#ffc107' }} />
                  </div>
                  <h3 style={{ fontSize: 'clamp(1.1rem, 3vw, 1.3rem)', margin: 0 }}>Maintenance Fee</h3>
                </div>
                
                <div style={{ background: 'rgba(255, 193, 7, 0.05)', border: '1px solid rgba(255, 193, 7, 0.2)', borderRadius: 8, padding: 'clamp(14px, 2vw, 20px)', marginBottom: 16 }}>
                  <p style={{ fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)', color: 'var(--text-main)', marginBottom: 8 }}>
                    Pay your <strong style={{ color: '#ffc107' }}>$2,400.00</strong> maintenance fee to keep your account in good standing.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)', marginBottom: 8, flexWrap: 'wrap', gap: 4 }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)' }}>Amount Due:</span>
                    <span style={{ fontWeight: 700, fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: '#ffc107' }}>$2,400.00</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)', color: 'var(--text-muted)', flexWrap: 'wrap', gap: 4 }}>
                    <span>Due Date:</span>
                    <span style={{ color: '#ff4444', fontWeight: 600 }}>Wednesday, June 24, 2026</span>
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 'clamp(0.65rem, 1.2vw, 0.75rem)', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>PAYMENT METHOD</label>
                  <select 
                    style={{ width: '100%', padding: '10px', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', borderRadius: 8, color: 'var(--text-main)', outline: 'none', fontSize: '0.9rem' }}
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
                    <div style={{ marginTop: 6, padding: '6px 10px', background: 'rgba(0, 0, 0, 0.2)', borderRadius: 6, fontSize: 'clamp(0.65rem, 1.2vw, 0.8rem)', color: 'var(--text-muted)' }}>
                      💳 Apple Card selected. Transaction will be processed through Apple Pay.
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button 
                    className="btn btn-primary" 
                    onClick={handleMaintenancePayment}
                    style={{ width: '100%', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}
                    disabled={!maintenancePaymentMethod}
                  >
                    <Wallet size={16} /> Pay $2,400 Maintenance Fee
                  </button>
                  <button 
                    className="btn btn-outline" 
                    onClick={closeMaintenanceModal}
                    style={{ width: '100%', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}
                  >
                    Cancel
                  </button>
                </div>
                {!maintenancePaymentMethod && (
                  <p style={{ fontSize: 'clamp(0.65rem, 1.2vw, 0.75rem)', color: 'var(--text-muted)', marginTop: 8, textAlign: 'center' }}>
                    Please select a payment method to proceed
                  </p>
                )}
              </>
            )}

            {maintenanceStep === 'processing' && (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ marginBottom: 16 }}>
                  <RefreshCw size={40} style={{ color: 'var(--accent-cyan)', animation: 'spin 2s linear infinite' }} />
                </div>
                <h3 style={{ marginBottom: 6 }}>Processing Payment</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}>
                  Processing your maintenance fee payment...
                </p>
              </div>
            )}

            {maintenanceStep === 'support' && (
              <div style={{ padding: '16px 0' }}>
                <div style={{ 
                  background: 'rgba(232, 33, 39, 0.05)', 
                  border: '1px solid rgba(232, 33, 39, 0.2)', 
                  borderRadius: 12, 
                  padding: 'clamp(16px, 3vw, 24px)',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📞</div>
                  <h3 style={{ marginBottom: 8, fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>Contact Support</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.85rem, 1.8vw, 1rem)', marginBottom: 6 }}>
                    Please contact our support team to complete the maintenance fee payment.
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)', marginBottom: 12 }}>
                    They will assist you with the process.
                  </p>
                  <div style={{ 
                    background: 'var(--bg-primary)', 
                    padding: '10px 16px', 
                    borderRadius: 8, 
                    marginTop: 8,
                    border: '1px solid var(--border-light)'
                  }}>
                    <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', color: 'var(--text-muted)' }}>
                      <strong>Support Email:</strong> elonteslamusk2000@gmail.com
                    </div>
                    <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', color: 'var(--text-muted)', marginTop: 4 }}>
                      <strong>Live Chat:</strong> Available 24/7
                    </div>
                    <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.85rem)', color: 'var(--text-muted)', marginTop: 4 }}>
                      <strong>Support Ticket:</strong> #TXN-{Math.floor(100000 + Math.random() * 900000)}
                    </div>
                  </div>
                  <button 
                    className="btn btn-primary" 
                    onClick={closeMaintenanceModal}
                    style={{ marginTop: 16, width: '100%', fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)' }}
                  >
                    Close & Return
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