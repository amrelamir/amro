import React from 'react';
import { motion } from 'motion/react';
import { 
  auth, 
  db, 
  signInWithGoogle 
} from '../lib/firebase';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc,
  where,
  getDocs
} from 'firebase/firestore';
import { 
  Users, 
  LayoutDashboard, 
  CheckCircle, 
  Clock, 
  XCircle, 
  LogOut, 
  Sparkles,
  Zap,
  MessageSquare,
  Search,
  Filter
} from 'lucide-react';
import { generateContent } from '../services/aiService';

export default function Admin() {
  const [user, setUser] = React.useState<User | null>(null);
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [leads, setLeads] = React.useState<any[]>([]);
  const [aiResponse, setAiResponse] = React.useState('');
  const [aiLoading, setAiLoading] = React.useState(false);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        // Check if user is in 'admins' collection
        const adminDoc = await getDocs(query(collection(db, 'admins'), where('__name__', '==', authUser.uid)));
        if (!adminDoc.empty) {
          setUser(authUser);
          setIsAdmin(true);
        } else {
          setUser(null);
          setIsAdmin(false);
        }
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    if (isAdmin) {
      const q = query(collection(db, 'leads'), orderBy('created_at', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        setLeads(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
      return () => unsubscribe();
    }
  }, [isAdmin]);

  const updateStatus = async (id: string, status: string) => {
    await updateDoc(doc(db, 'leads', id), { status, updated_at: new Date() });
  };

  const handleAskAI = async (lead: any) => {
    setAiLoading(true);
    const prompt = `Review this lead and suggest a personalized response strategy:
    Name: ${lead.name}
    Service: ${lead.service_requested}
    Message: ${lead.message}
    Interest Level: High`;
    const response = await generateContent(prompt);
    setAiResponse(response || 'No response generated.');
    setAiLoading(false);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-dark">
        <div className="glass-panel p-12 text-center max-w-sm">
          <h2 className="text-3xl mb-8">Admin Access</h2>
          <button 
            onClick={signInWithGoogle}
            className="w-full bg-white text-bg-dark font-bold py-3 rounded-lg flex items-center justify-center gap-3 hover:bg-accent transition-colors"
          >
            Sign in with Google
          </button>
          <p className="mt-6 text-xs text-accent/40">Only authorized emails can access the dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 p-6 flex flex-col">
        <div className="text-xl font-display font-black mb-12">AMR<span className="text-primary">.</span> CRM</div>
        
        <nav className="space-y-4 flex-grow">
          <button className="flex items-center gap-3 text-primary bg-primary/10 w-full px-4 py-3 rounded-xl transition-all">
            <LayoutDashboard className="w-5 h-5" />
            Leads
          </button>
          <button className="flex items-center gap-3 text-accent/60 hover:text-white w-full px-4 py-3 transition-all">
            <Users className="w-5 h-5" />
            Clients
          </button>
        </nav>

        <button 
          onClick={() => signOut(auth)}
          className="flex items-center gap-3 text-red-400 hover:text-red-300 px-4 py-2 mt-auto"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl mb-1">Leads Management</h1>
            <p className="text-sm text-accent/40">Manage your digital sales pipeline.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-accent/30" />
                <input className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:border-primary" placeholder="Search leads..." />
             </div>
             <button className="glass-panel px-4 py-2 text-sm flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter
             </button>
          </div>
        </header>

        {/* AI response panel */}
        {aiResponse && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 mb-10 border-primary/20 relative"
          >
            <button onClick={() => setAiResponse('')} className="absolute top-4 right-4 text-accent/40 hover:text-white">✕</button>
            <div className="flex items-center gap-2 text-primary mb-3">
              <Zap className="w-4 h-4" />
              <span className="text-xs uppercase tracking-widest font-bold">AI Strategy Suggestion</span>
            </div>
            <div className="text-sm text-accent/80 leading-relaxed whitespace-pre-wrap">
              {aiResponse}
            </div>
          </motion.div>
        )}

        <div className="glass-panel overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-xs uppercase tracking-widest text-accent/40">
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">WhatsApp</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">{lead.name}</div>
                    <div className="text-xs text-accent/40">{lead.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md border border-primary/20 uppercase tracking-tighter">
                      {lead.service_requested}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <a href={`https://wa.me/${lead.whatsapp}`} target="_blank" className="text-sm hover:text-primary underline">
                      {lead.whatsapp}
                    </a>
                  </td>
                  <td className="px-6 py-4">
                    <select 
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value)}
                      className="bg-transparent text-sm border-none outline-none cursor-pointer"
                    >
                      <option className="bg-bg-dark" value="New">New</option>
                      <option className="bg-bg-dark" value="Contacted">Contacted</option>
                      <option className="bg-bg-dark" value="Proposal Sent">Proposal Sent</option>
                      <option className="bg-bg-dark" value="Closed Won">Closed Won</option>
                      <option className="bg-bg-dark" value="Closed Lost">Closed Lost</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right space-x-4">
                    <button 
                      onClick={() => handleAskAI(lead)}
                      disabled={aiLoading}
                      className="text-primary hover:text-white transition-colors"
                      title="Generate Response with AI"
                    >
                      <Zap className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={async () => { if(confirm('Delete lead?')) await deleteDoc(doc(db, 'leads', lead.id))}}
                      className="text-red-400/50 hover:text-red-400 transition-colors"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {leads.length === 0 && <div className="text-center py-20 text-accent/20">No leads yet.</div>}
        </div>
      </main>
    </div>
  );
}
