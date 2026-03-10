import { useState } from 'react';

// Sample Tickets Data
const initialTickets = [
  {
    id: 'TKT-001',
    customer: 'Sarah Johnson',
    email: 'sarah@email.com',
    subject: 'Cannot login to my account',
    message: "Hi, I've been trying to login for 2 days and keep getting 'invalid password' error. I've tried resetting my password 3 times and it's still not working. This is very frustrating as I have an urgent project deadline tomorrow. Please help ASAP!",
    time: '2 mins ago',
    priority: 'P1',
    status: 'open'
  },
  {
    id: 'TKT-002',
    customer: 'Mark Thompson',
    email: 'mark@email.com',
    subject: 'Incorrect charge on my account',
    message: "I was charged $299 instead of $99 for my monthly subscription. I want an immediate refund for the extra $200. If this is not resolved in 24 hours I will dispute the charge with my bank and leave a negative review.",
    time: '15 mins ago',
    priority: 'P1',
    status: 'open'
  },
  {
    id: 'TKT-003',
    customer: 'Emily Chen',
    email: 'emily@email.com',
    subject: 'How do I export my data?',
    message: "Hello! I'm trying to export my project data to CSV format but can't find the option anywhere in the dashboard. Could you please guide me on how to do this? Thanks!",
    time: '32 mins ago',
    priority: 'P4',
    status: 'open'
  },
  {
    id: 'TKT-004',
    customer: 'James Wilson',
    email: 'james@email.com',
    subject: 'App crashes on iPhone 15',
    message: "Your mobile app crashes every time I try to open the reports section on my iPhone 15 running iOS 17.2. This has been happening since the last update. I rely on this for my daily work and it's really impacting my productivity.",
    time: '1 hr ago',
    priority: 'P2',
    status: 'open'
  },
  {
    id: 'TKT-005',
    customer: 'Lisa Park',
    email: 'lisa@email.com',
    subject: 'Cancel my subscription',
    message: "I'd like to cancel my subscription effective immediately. Please confirm cancellation and ensure I'm not charged next month. Also let me know how to download my data before the account closes.",
    time: '2 hrs ago',
    priority: 'P3',
    status: 'open'
  }
];

// Processing steps
const processingSteps = [
  'Step 1: Ticket Ingested',
  'Step 2: Intent Classified',
  'Step 3: Knowledge Base Searched',
  'Step 4: Response Drafted',
  'Step 5: Confidence Scored',
  'Step 6: Action Decided'
];

// Priority badge component
const PriorityBadge = ({ priority }) => {
  const colors = {
    P1: 'bg-red-500',
    P2: 'bg-orange-500',
    P3: 'bg-yellow-500',
    P4: 'bg-green-500'
  };
  
  return (
    <span className={`px-2 py-0.5 text-xs font-semibold rounded ${colors[priority]} text-white`}>
      {priority}
    </span>
  );
};

// Status badge component
const StatusBadge = ({ status }) => {
  const styles = {
    auto: 'bg-green-500',
    review: 'bg-yellow-500',
    escalate: 'bg-red-500'
  };
  
  const labels = {
    auto: 'AUTO SEND',
    review: 'REVIEW',
    escalate: 'ESCALATE'
  };
  
  return (
    <span className={`px-3 py-1 text-xs font-bold rounded ${styles[status]} text-white`}>
      {labels[status]}
    </span>
  );
};

// Activity Log Component
const ActivityLog = ({ activities }) => {
  return (
    <div className="bg-slate-800/50 border-t border-slate-700 p-4 h-48 overflow-y-auto">
      <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
        <span>📋</span> Activity Log
      </h3>
      <div className="space-y-2">
        {activities.length === 0 ? (
          <p className="text-slate-500 text-sm">No activity yet</p>
        ) : (
          activities.map((activity, index) => (
            <div key={index} className="text-sm text-slate-400 animate-fadeIn" style={{ animationDelay: `${index * 50}ms` }}>
              <span className="text-slate-500">[{activity.time}]</span>{' '}
              <span className="text-slate-300">{activity.action}</span>
              <span className="text-slate-500"> - {activity.ticketId}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Stats Bar Component
const StatsBar = ({ tickets }) => {
  const total = tickets.length;
  const autoResolved = tickets.filter(t => t.status === 'resolved' && t.action === 'auto').length;
  const inReview = tickets.filter(t => t.status === 'resolved' && t.action === 'review').length;
  const escalated = tickets.filter(t => t.status === 'escalated').length;
  
  return (
    <div className="flex gap-6 mb-4">
      <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
        <span className="text-slate-400 text-sm">Total</span>
        <span className="ml-2 text-xl font-bold text-white">{total}</span>
      </div>
      <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
        <span className="text-green-400 text-sm">Auto-Resolved</span>
        <span className="ml-2 text-xl font-bold text-green-400">{autoResolved}</span>
      </div>
      <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
        <span className="text-yellow-400 text-sm">In Review</span>
        <span className="ml-2 text-xl font-bold text-yellow-400">{inReview}</span>
      </div>
      <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
        <span className="text-red-400 text-sm">Escalated</span>
        <span className="ml-2 text-xl font-bold text-red-400">{escalated}</span>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [tickets, setTickets] = useState(initialTickets);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(-1);
  const [agentResult, setAgentResult] = useState(null);
  const [activities, setActivities] = useState([]);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [isEditingResponse, setIsEditingResponse] = useState(false);
  const [editedResponse, setEditedResponse] = useState('');
  
  // Add activity to log
  const addActivity = (action, ticketId) => {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour12: false });
    setActivities(prev => [...prev, { time, action, ticketId }]);
  };
  
  // Handle ticket selection
  const handleTicketSelect = (ticket) => {
    setSelectedTicket(ticket);
    setAgentResult(null);
    setProcessingStep(-1);
    setAnimatedScore(0);
    setIsEditingResponse(false);
  };
  
  // Simulate AI processing (mock for demo - can be replaced with Claude API)
  const runAgent = async () => {
    if (!selectedTicket) return;
    
    setIsProcessing(true);
    setAgentResult(null);
    
    // Show processing steps one by one
    for (let i = 0; i < processingSteps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 300));
      setProcessingStep(i);
    }
    
    // Mock AI response based on ticket content
    const mockResult = generateMockResponse(selectedTicket);
    setAgentResult(mockResult);
    setEditedResponse(mockResult.draft_response);
    setIsProcessing(false);
    
    // Animate confidence score
    let score = 0;
    const interval = setInterval(() => {
      score += 0.05;
      if (score >= mockResult.confidence_score) {
        setAnimatedScore(mockResult.confidence_score);
        clearInterval(interval);
      } else {
        setAnimatedScore(score);
      }
    }, 50);
  };
  
  // Generate mock response based on ticket (simulates Claude API)
  const generateMockResponse = (ticket) => {
    let category = 'general';
    let priority = 'P3-Medium';
    let sentiment = 'neutral';
    let confidence = 0.75;
    let action = 'review';
    let escalationReason = '';
    let kbArticles = [];
    let draftResponse = '';
    
    const ticketLower = ticket.message.toLowerCase();
    
    // Determine category and priority based on ticket content
    if (ticketLower.includes('login') || ticketLower.includes('password') || ticketLower.includes('account')) {
      category = 'account';
      priority = 'P2-High';
      sentiment = 'frustrated';
      kbArticles = ['KB-001'];
      draftResponse = `Dear ${ticket.customer},\n\nI sincerely apologize for the inconvenience you're experiencing with your account login. Let me help you resolve this issue right away.\n\nTo reset your password: Go to login page → Click 'Forgot Password' → Enter your email → Check inbox for reset link (expires in 30 mins) → Create new password.\n\nIf the email is not received, please check your spam folder. If the issue persists, please contact our support team with your account details.\n\nBest regards,\nCustomer Support Team`;
    } else if (ticketLower.includes('charge') || ticketLower.includes('refund') || ticketLower.includes('billing') || ticketLower.includes('$')) {
      category = 'billing';
      priority = 'P1-Critical';
      sentiment = 'angry';
      kbArticles = ['KB-002'];
      
      // Check for refund > $200 - must escalate
      if (ticketLower.includes('$200') || ticketLower.includes('refund for the extra')) {
        action = 'escalate';
        escalationReason = 'Refund request exceeds $200 threshold';
        confidence = 0.45;
        draftResponse = `Dear ${ticket.customer},\n\nI understand your frustration regarding the billing discrepancy. I'm escalating this to our billing department immediately for review.\n\nOur team will contact you within 24 hours to resolve this matter.\n\nSincerely,\nCustomer Support Team`;
      } else {
        confidence = 0.88;
        action = 'auto_send';
        draftResponse = `Dear ${ticket.customer},\n\nThank you for bringing this billing issue to our attention. I apologize for the error in your charge.\n\nWe're processing your refund of $200, which will be credited to your account within 3-5 business days. You'll receive a confirmation email once the refund is complete.\n\nWe value your business and appreciate your patience.\n\nBest regards,\nBilling Team`;
      }
    } else if (ticketLower.includes('export') || ticketLower.includes('csv') || ticketLower.includes('download')) {
      category = 'general';
      priority = 'P4-Low';
      sentiment = 'neutral';
      confidence = 0.92;
      action = 'auto_send';
      kbArticles = ['KB-003'];
      draftResponse = `Hi ${ticket.customer}!\n\nGreat question! Here's how to export your data:\n\n1. Go to Dashboard\n2. Click Settings\n3. Select Data Management\n4. Click Export\n5. Choose your format (CSV/JSON/PDF)\n6. Click Download\n\nNote: Large exports may take up to 10 minutes. You'll receive an email when ready.\n\nLet me know if you need any further assistance!\n\nBest,\nSupport Team`;
    } else if (ticketLower.includes('crash') || ticketLower.includes('app') || ticketLower.includes('iphone') || ticketLower.includes('ios')) {
      category = 'technical';
      priority = 'P2-High';
      sentiment = 'frustrated';
      kbArticles = ['KB-004'];
      confidence = 0.81;
      action = 'review';
      draftResponse = `Dear ${ticket.customer},\n\nI apologize for the inconvenience caused by the app crash. This is a known issue with iOS 17.2, and our development team is working on a fix.\n\nIn the meantime, please try these steps:\n1. Update to the latest app version\n2. Clear your app cache\n3. Restart your device\n4. Reinstall the app if needed\n\nYou can check our status page at status.ourapp.com for updates.\n\nThank you for your patience.\n\nBest regards,\nTechnical Support`;
    } else if (ticketLower.includes('cancel') || ticketLower.includes('subscription')) {
      category = 'cancellation';
      priority = 'P3-Medium';
      sentiment = 'neutral';
      kbArticles = ['KB-005'];
      confidence = 0.89;
      action = 'auto_send';
      draftResponse = `Dear ${ticket.customer},\n\nI've received your request to cancel your subscription. Your subscription will be cancelled effective immediately, and you won't be charged next month.\n\nTo download your data before the account closes:\n1. Go to Settings\n2. Click Data Management\n3. Select Export\n4. Choose your format\n\nNote: Your data will be retained for 30 days post-cancellation.\n\nIf you change your mind, please let us know!\n\nBest regards,\nAccount Management`;
    }
    
    return {
      ticket_id: ticket.id,
      customer_name: ticket.customer,
      category,
      priority,
      sentiment,
      confidence_score: confidence,
      action,
      escalation_reason: escalationReason,
      kb_articles_used: kbArticles,
      draft_response: draftResponse,
      processing_steps: processingSteps.map((step, idx) => {
        const stepDetails = [
          `Ticket ${ticket.id} received from ${ticket.email}`,
          `Intent classified as ${category} inquiry`,
          `Searched knowledge base: ${kbArticles.join(', ') || 'No articles found'}`,
          `Draft response prepared based on KB and tone guidelines`,
          `Confidence score calculated: ${(confidence * 100).toFixed(0)}%`,
          `Action decided: ${action === 'auto' ? 'Auto-send approved' : action === 'review' ? 'Human review required' : 'Escalated to manager'}`
        ];
        return `${step} - ${stepDetails[idx]}`;
      })
    };
  };
  
  // Send response
  const handleSendResponse = () => {
    if (!selectedTicket || !agentResult) return;
    
    setTickets(prev => prev.map(t => 
      t.id === selectedTicket.id 
        ? { ...t, status: 'resolved', action: agentResult.action }
        : t
    ));
    
    addActivity('Response sent', selectedTicket.id);
    setSelectedTicket(prev => ({ ...prev, status: 'resolved' }));
  };
  
  // Escalate ticket
  const handleEscalate = () => {
    if (!selectedTicket) return;
    
    setTickets(prev => prev.map(t => 
      t.id === selectedTicket.id 
        ? { ...t, status: 'escalated' }
        : t
    ));
    
    addActivity('Ticket escalated', selectedTicket.id);
    setSelectedTicket(prev => ({ ...prev, status: 'escalated' }));
  };
  
  return (
    <div className="min-h-screen bg-slate-900 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
          <span className="text-3xl">🤖</span> AI Customer Support Agent
        </h1>
        <p className="text-slate-400">Automated ticket processing and response generation</p>
      </div>
      
      {/* Stats Bar */}
      <StatsBar tickets={tickets} />
      
      {/* Main Content */}
      <div className="grid grid-cols-12 gap-4">
        {/* Left Panel - Ticket Inbox */}
        <div className="col-span-3 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-slate-700 bg-slate-800/50">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <span>📥</span> Ticket Inbox
            </h2>
            <p className="text-sm text-slate-400 mt-1">{tickets.filter(t => t.status === 'open').length} open tickets</p>
          </div>
          <div className="overflow-y-auto max-h-[calc(100vh-320px)]">
            {tickets.map((ticket, index) => (
              <div
                key={ticket.id}
                onClick={() => handleTicketSelect(ticket)}
                className={`p-4 border-b border-slate-700/50 cursor-pointer transition-all hover:bg-slate-700/30 ${
                  selectedTicket?.id === ticket.id ? 'bg-slate-700/50 border-l-4 border-l-blue-500' : ''
                } ${ticket.status === 'resolved' ? 'opacity-60' : ''}`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs text-slate-500">{ticket.id}</span>
                  {ticket.status === 'resolved' && <span className="text-green-500">✅</span>}
                  {ticket.status === 'escalated' && <span className="text-red-500">⬆️</span>}
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-white text-sm">{ticket.customer}</span>
                  <PriorityBadge priority={ticket.priority} />
                </div>
                <p className="text-sm text-slate-300 truncate">{ticket.subject}</p>
                <p className="text-xs text-slate-500 mt-2">{ticket.time}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Center Panel - Ticket Details + Agent Processing */}
        <div className="col-span-5 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-slate-700 bg-slate-800/50">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <span>🎫</span> Ticket Details
            </h2>
          </div>
          
          {selectedTicket ? (
            <div className="p-4 overflow-y-auto max-h-[calc(100vh-320px)]">
              {/* Ticket Info */}
              <div className="mb-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{selectedTicket.subject}</h3>
                    <p className="text-sm text-slate-400">{selectedTicket.customer} • {selectedTicket.email}</p>
                  </div>
                  <PriorityBadge priority={selectedTicket.priority} />
                </div>
                <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-600/50">
                  <p className="text-slate-300 whitespace-pre-wrap">{selectedTicket.message}</p>
                </div>
              </div>
              
              {/* Run Agent Button */}
              <button
                onClick={runAgent}
                disabled={isProcessing || selectedTicket.status !== 'open'}
                className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  selectedTicket.status !== 'open'
                    ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg hover:shadow-xl'
                }`}
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin">⚙️</span> Processing...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span>🚀</span> Run Agent
                  </span>
                )}
              </button>
              
              {/* Processing Steps */}
              {processingStep >= 0 && (
                <div className="mt-4 animate-scaleIn">
                  <h4 className="text-sm font-semibold text-slate-300 mb-3">Processing Steps</h4>
                  <div className="space-y-2">
                    {processingSteps.map((step, index) => (
                      <div
                        key={index}
                        className={`flex items-center gap-3 p-2 rounded ${
                          index <= processingStep ? 'bg-slate-700/30' : 'bg-slate-800/30'
                        }`}
                      >
                        <span className={`text-lg ${
                          index < processingStep ? 'opacity-100' : index === processingStep ? 'animate-pulse' : 'opacity-30'
                        }`}>
                          {index < processingStep ? '✅' : index === processingStep ? '🔄' : '⏳'}
                        </span>
                        <span className={`text-sm ${
                          index <= processingStep ? 'text-white' : 'text-slate-500'
                        }`}>
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-slate-500">
              <div className="text-center">
                <span className="text-4xl mb-2 block">👆</span>
                <p>Select a ticket to view details</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Right Panel - Agent Output */}
        <div className="col-span-4 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-slate-700 bg-slate-800/50">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <span>🤖</span> Agent Output
            </h2>
          </div>
          
          {agentResult ? (
            <div className="p-4 overflow-y-auto max-h-[calc(100vh-320px)]">
              {/* Classification Results */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Classification Results</h4>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-700/50 p-2 rounded">
                    <p className="text-xs text-slate-400">Category</p>
                    <p className="text-sm font-medium text-white capitalize">{agentResult.category}</p>
                  </div>
                  <div className="bg-slate-700/50 p-2 rounded">
                    <p className="text-xs text-slate-400">Priority</p>
                    <p className="text-sm font-medium text-white">{agentResult.priority}</p>
                  </div>
                  <div className="bg-slate-700/50 p-2 rounded">
                    <p className="text-xs text-slate-400">Sentiment</p>
                    <p className="text-sm font-medium text-white capitalize">{agentResult.sentiment}</p>
                  </div>
                </div>
              </div>
              
              {/* Confidence Score */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-semibold text-slate-300">Confidence Score</h4>
                  <span className="text-lg font-bold text-white">{(animatedScore * 100).toFixed(0)}%</span>
                </div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full confidence-bar transition-all duration-500"
                    style={{ width: `${animatedScore * 100}%` }}
                  />
                </div>
              </div>
              
              {/* Action Badge */}
              <div className="mb-4 flex items-center gap-3">
                <span className="text-sm text-slate-300">Action:</span>
                <StatusBadge status={agentResult.action} />
                {agentResult.escalation_reason && (
                  <p className="text-xs text-red-400">{agentResult.escalation_reason}</p>
                )}
              </div>
              
              {/* KB Articles Used */}
              {agentResult.kb_articles_used.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-slate-300 mb-2">KB Articles Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {agentResult.kb_articles_used.map((kb, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">
                        {kb}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Draft Response */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-semibold text-slate-300">Draft Response</h4>
                  <button
                    onClick={() => setIsEditingResponse(!isEditingResponse)}
                    className="text-xs text-blue-400 hover:text-blue-300"
                  >
                    {isEditingResponse ? 'Done' : 'Edit'}
                  </button>
                </div>
                {isEditingResponse ? (
                  <textarea
                    value={editedResponse}
                    onChange={(e) => setEditedResponse(e.target.value)}
                    className="w-full h-48 bg-slate-700/50 border border-slate-600 rounded-lg p-3 text-sm text-white resize-none focus:outline-none focus:border-blue-500"
                  />
                ) : (
                  <div className="bg-slate-700/30 p-3 rounded-lg border border-slate-600/50">
                    <p className="text-sm text-slate-300 whitespace-pre-wrap">{agentResult.draft_response}</p>
                  </div>
                )}
              </div>
              
              {/* Action Buttons */}
              {selectedTicket?.status === 'open' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (isEditingResponse) {
                        setAgentResult(prev => ({ ...prev, draft_response: editedResponse }));
                      }
                      handleSendResponse();
                    }}
                    className="flex-1 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg font-semibold transition-colors"
                  >
                    📤 Send Response
                  </button>
                  <button
                    onClick={handleEscalate}
                    className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg font-semibold transition-colors"
                  >
                    ⬆️ Escalate
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-slate-500">
              <div className="text-center">
                <span className="text-4xl mb-2 block">🤖</span>
                <p>Run agent to see output</p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Bottom Panel - Activity Log */}
      <div className="mt-4 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <ActivityLog activities={activities} />
      </div>
    </div>
  );
}

export default App;
