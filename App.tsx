import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Search,
  Download,
  ShieldCheck,
  Star,
  Settings,
  Lock,
  Plus,
  Trash2,
  Edit3,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  X,
  FileCode,
  Sparkles,
  Smartphone,
  Info,
  SlidersHorizontal,
  Cloud,
  CloudLightning,
  RefreshCw,
  Loader2
} from 'lucide-react';
import { INITIAL_APPS, AppItem } from './data/initialApps';
import { AppIcon } from './components/AppIcon';

// JSONBin.io Cloud Configuration (No localStorage!)
const JSONBIN_ID = '6adb6c54ffd5d1605385d789';
const JSONBIN_MASTER_KEY = '$2a$10$OpRbtF0rmXK7FQ6OcLUC8umZJBzCR23FHAMxNCD5h/ULZaMm8lFiO';
const JSONBIN_API_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_ID}`;
const ADMIN_PASS = '777123123';

export default function App() {
  // State from Cloud Database (No localStorage)
  const [apps, setApps] = useState<AppItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'popular' | 'name' | 'size' | 'newest'>('popular');

  // Admin & Modals state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [adminActiveTab, setAdminActiveTab] = useState<'manage' | 'add'>('manage');

  // App to edit in full form
  const [editingApp, setEditingApp] = useState<AppItem | null>(null);

  // Quick edit APK link modal
  const [quickLinkApp, setQuickLinkApp] = useState<AppItem | null>(null);
  const [quickLinkInput, setQuickLinkInput] = useState('');

  // App detail view modal
  const [selectedAppDetail, setSelectedAppDetail] = useState<AppItem | null>(null);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Form state for Add/Edit
  const [formData, setFormData] = useState({
    name: '',
    version: '',
    size: '',
    category: 'Video & Photo' as AppItem['category'],
    icon: '',
    shortDesc: '',
    downloadUrl: '',
    badge: 'PRO' as AppItem['badge']
  });

  // Fetch from JSONBin Cloud Database
  const fetchFromCloud = useCallback(async (isRefresh = false) => {
    if (isRefresh) setIsSyncing(true);
    else setIsLoading(true);
    setFetchError(null);

    try {
      const response = await fetch(`${JSONBIN_API_URL}/latest`, {
        headers: {
          'X-Master-Key': JSONBIN_MASTER_KEY
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}`);
      }

      const data = await response.json();
      const record = data.record;

      let list: AppItem[] = [];
      if (Array.isArray(record)) {
        list = record;
      } else if (record && Array.isArray(record.apps)) {
        list = record.apps;
      }

      // If record is empty or needs mapping
      if (list.length > 0) {
        const normalized = list.map((item: any, idx: number) => ({
          id: item.id || `app-${idx}`,
          name: item.name || 'Unnamed App',
          version: item.version || 'v1.0.0',
          size: item.size || '15 MB',
          category: item.category || 'Utilities',
          icon: item.icon || '',
          shortDesc: item.shortDesc || item.desc || 'No description provided.',
          downloadUrl: item.downloadUrl || '#',
          badge: item.badge || 'PRO',
          rating: item.rating || 4.8,
          downloads: item.downloads || '100K+',
          modFeatures: item.modFeatures || ['Clean APK', 'Ad-Free', 'High-Speed Download']
        }));
        setApps(normalized);
      } else {
        // Fallback to initial apps if bin was completely blank
        setApps(INITIAL_APPS);
      }
      if (isRefresh) {
        showToast('ক্লাউড ডাটাবেজ থেকে সফলভাবে রিফ্রেশ হয়েছে!');
      }
    } catch (err: any) {
      console.error('Failed to fetch from JSONBin:', err);
      setFetchError('অনলাইন ক্লাউড ডাটাবেজ লোড করতে সমস্যা হয়েছে। ইন্টারনেট সংযোগ চেক করুন।');
      // If error occurs, keep fallback so user has access
      setApps(prev => (prev.length > 0 ? prev : INITIAL_APPS));
    } finally {
      setIsLoading(false);
      setIsSyncing(false);
    }
  }, []);

  // Initial load from cloud
  useEffect(() => {
    fetchFromCloud();
  }, [fetchFromCloud]);

  // Save changes directly to JSONBin Cloud Database
  const saveToCloud = async (updatedList: AppItem[], successMessage: string) => {
    setIsSyncing(true);
    try {
      const response = await fetch(JSONBIN_API_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Master-Key': JSONBIN_MASTER_KEY
        },
        body: JSON.stringify(updatedList)
      });

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}`);
      }

      setApps(updatedList);
      showToast(successMessage + ' (ক্লাউড সেভ সম্পন্ন)');
    } catch (err) {
      console.error('Error saving to JSONBin:', err);
      showToast('ক্লাউড ডাটাবেজে সংরক্ষণ ব্যর্থ হয়েছে। পুনরায় চেষ্টা করুন!');
    } finally {
      setIsSyncing(false);
    }
  };

  // Handle password submit
  const handlePasswordSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (passwordInput === ADMIN_PASS) {
      setIsAdminLoggedIn(true);
      setShowPasswordModal(false);
      setShowAdminDashboard(true);
      setPasswordInput('');
      setPasswordError('');
      showToast('লগইন সফল হয়েছে! ক্লাউড অ্যাডমিন প্যানেলে স্বাগতম।');
    } else {
      setPasswordError('ভুল পাসওয়ার্ড! আবার চেষ্টা করুন (Incorrect Password)');
    }
  };

  // Trigger APK download
  const handleDownload = (app: AppItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    showToast(`ডাউনলোড শুরু হচ্ছে: ${app.name} (${app.size})`);

    if (app.downloadUrl) {
      const link = document.createElement('a');
      link.href = app.downloadUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const cleanName = app.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
      link.setAttribute('download', `${cleanName}-${app.version}.apk`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Categories list
  const categories = ['All', 'Video & Photo', 'VPN & Security', 'AI & Tools', 'Music & Media', 'Utilities'];

  // Filtered & sorted apps
  const filteredApps = useMemo(() => {
    let result = apps.filter(app => {
      const matchesSearch =
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.version.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (app.badge && app.badge.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'size') {
      result.sort((a, b) => parseFloat(b.size) - parseFloat(a.size));
    } else if (sortBy === 'newest') {
      result.reverse();
    }

    return result;
  }, [apps, searchQuery, selectedCategory, sortBy]);

  // Load app for editing in full form
  const handleStartEdit = (app: AppItem) => {
    setEditingApp(app);
    setFormData({
      name: app.name,
      version: app.version,
      size: app.size,
      category: app.category,
      icon: app.icon || '',
      shortDesc: app.shortDesc,
      downloadUrl: app.downloadUrl,
      badge: app.badge || 'PRO'
    });
    setAdminActiveTab('add');
    setShowAdminDashboard(true);
  };

  // Quick edit APK link
  const handleStartQuickLink = (app: AppItem) => {
    setQuickLinkApp(app);
    setQuickLinkInput(app.downloadUrl);
  };

  const handleSaveQuickLink = async () => {
    if (!quickLinkApp) return;
    const updated = apps.map(item =>
      item.id === quickLinkApp.id ? { ...item, downloadUrl: quickLinkInput.trim() } : item
    );
    await saveToCloud(updated, `"${quickLinkApp.name}" এর APK লিংক ক্লাউডে আপডেট করা হয়েছে!`);
    setQuickLinkApp(null);
  };

  // Save new or edited app to JSONBin
  const handleSaveAppForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.downloadUrl.trim()) {
      showToast('অনুগ্রহ করে অ্যাপের নাম ও APK ডাউনলোডের লিংক প্রদান করুন!');
      return;
    }

    const cleanName = formData.name.replace(/\.(png|jpg|jpeg|apk)$/i, '').trim();

    let updatedList: AppItem[] = [];
    if (editingApp) {
      updatedList = apps.map(item =>
        item.id === editingApp.id
          ? {
              ...item,
              name: cleanName,
              version: formData.version || 'v1.0.0',
              size: formData.size || '15 MB',
              category: formData.category,
              icon: formData.icon.trim(),
              shortDesc: formData.shortDesc || 'No description provided.',
              downloadUrl: formData.downloadUrl.trim(),
              badge: formData.badge
            }
          : item
      );
      await saveToCloud(updatedList, `"${cleanName}" ক্লাউডে সফলভাবে আপডেট করা হয়েছে!`);
      setEditingApp(null);
    } else {
      const newId = cleanName.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now();
      const newApp: AppItem = {
        id: newId,
        name: cleanName,
        version: formData.version || 'v1.0.0',
        size: formData.size || '15 MB',
        category: formData.category,
        icon: formData.icon.trim(),
        shortDesc: formData.shortDesc || 'Newly added APK application.',
        downloadUrl: formData.downloadUrl.trim(),
        badge: formData.badge,
        rating: 5.0,
        downloads: '10K+',
        modFeatures: ['Direct APK Download', 'Virus Free Verified', 'Latest Release']
      };
      updatedList = [newApp, ...apps];
      await saveToCloud(updatedList, `নতুন অ্যাপ "${cleanName}" ক্লাউডে যোগ করা হয়েছে!`);
    }

    setFormData({
      name: '',
      version: '',
      size: '',
      category: 'Video & Photo',
      icon: '',
      shortDesc: '',
      downloadUrl: '',
      badge: 'PRO'
    });
    setAdminActiveTab('manage');
  };

  // Delete App from JSONBin
  const handleDeleteApp = async (id: string | number, name: string) => {
    if (window.confirm(`আপনি কি সত্যিই "${name}" অ্যাপটি অনলাইন ক্লাউড থেকে মুছে ফেলতে চান?`)) {
      const updated = apps.filter(a => a.id !== id);
      await saveToCloud(updated, `"${name}" ক্লাউড ডাটাবেজ থেকে মুছে ফেলা হয়েছে।`);
    }
  };

  // Reset to original 49 apps directly in JSONBin
  const handleResetToDefaults = async () => {
    if (window.confirm('আপনি কি ক্লাউড ডাটাবেজকে মূল ৪৮টি অ্যাপে রিসেট করতে চান? পৃথিবীর সকল ফোনে এই ৪৮টি অ্যাপ আপডেট হবে।')) {
      await saveToCloud(INITIAL_APPS, 'ক্লাউড ডাটাবেজ মূল অ্যাপ তালিকায় রিসেট করা হয়েছে!');
    }
  };

  // Export Standalone Single-file HTML (with JSONBin Cloud integration embedded)
  const handleExportSingleHTML = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="bn" style="background-color: #090d16; overflow-x: hidden; width: 100%; max-width: 100vw;">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>AR store - Personal APK Store</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    html, body {
      background-color: #090d16 !important;
      color: #f1f5f9;
      overflow-x: hidden !important;
      width: 100% !important;
      max-width: 100vw !important;
      margin: 0 !important;
      padding: 0 !important;
      box-sizing: border-box !important;
    }
    *, *::before, *::after {
      box-sizing: border-box !important;
    }
    .app-card {
      background: rgba(19, 27, 46, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.08);
      transition: all 0.2s ease;
    }
    .app-card:hover {
      border-color: rgba(16, 185, 129, 0.4);
      transform: translateY(-2px);
    }
    .hide-scrollbar::-webkit-scrollbar { display: none; }
    .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  </style>
</head>
<body class="min-h-screen flex flex-col bg-[#090d16] overflow-x-hidden w-full max-w-full">
  <header class="sticky top-0 z-40 bg-[#0d1322]/95 backdrop-blur-md border-b border-white/10 px-3 py-2.5 shadow-lg w-full max-w-full">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 w-full">
      <div class="flex items-center justify-between w-full sm:w-auto">
        <div class="flex items-center gap-2">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-400 to-cyan-500 flex items-center justify-center font-black text-black text-lg shadow-md">AR</div>
          <div>
            <h1 class="text-lg font-black text-white flex items-center gap-1.5 leading-tight">
              AR store <span class="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded-full font-bold">CLOUD</span>
            </h1>
          </div>
        </div>
        <button onclick="openPasswordModal()" class="sm:hidden bg-[#1c263d] text-zinc-200 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-white/10">
          <i class="fa-solid fa-lock text-emerald-400"></i> Admin
        </button>
      </div>

      <div class="w-full sm:max-w-md">
        <div class="relative flex items-center w-full">
          <i class="fa-solid fa-magnifying-glass absolute left-3 text-zinc-400 text-xs"></i>
          <input type="text" id="searchInput" placeholder="অ্যাপের নাম লিখে সার্চ করুন..." class="w-full bg-[#162035] border border-white/15 rounded-full pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400">
        </div>
      </div>

      <button onclick="openPasswordModal()" class="hidden sm:flex bg-[#1c263d] hover:bg-[#25324f] text-zinc-200 px-3.5 py-2 rounded-xl text-xs font-semibold items-center gap-1.5 border border-white/10">
        <i class="fa-solid fa-lock text-emerald-400"></i> Edit Apps (Admin)
      </button>
    </div>
  </header>

  <main class="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 py-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm sm:text-base font-bold text-white flex items-center gap-2">
        <span>সকল অ্যাপস</span>
        <span id="appCountBadge" class="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full font-bold">লোড হচ্ছে...</span>
      </h3>
      <span class="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
        <i class="fa-solid fa-cloud"></i> JSONBin Live Sync
      </span>
    </div>
    <div id="appsGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full"></div>
  </main>

  <footer class="mt-auto bg-[#070b13] border-t border-white/10 py-6 px-4 text-center w-full">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-400 to-cyan-500 flex items-center justify-center font-bold text-black text-sm">AR</div>
        <span class="font-bold text-white text-sm">AR store</span>
      </div>
      <div class="px-3.5 py-1.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
        <span class="text-zinc-400 text-xs">Developer:</span>
        <span class="text-emerald-400 font-bold text-xs ml-1">Rejoan Ahmed Abir</span>
      </div>
      <button onclick="openPasswordModal()" class="text-xs text-zinc-400 hover:text-white flex items-center gap-1">
        <i class="fa-solid fa-gear"></i> Settings / Admin
      </button>
    </div>
  </footer>

  <div id="passwordModal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-[#12192b] border border-white/15 rounded-3xl max-w-sm w-full p-6 shadow-2xl relative">
      <button onclick="closePasswordModal()" class="absolute top-4 right-4 text-zinc-400 hover:text-white"><i class="fa-solid fa-xmark"></i></button>
      <div class="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3 text-lg"><i class="fa-solid fa-lock"></i></div>
      <h3 class="text-base font-bold text-white">অ্যাডমিন পাসওয়ার্ড</h3>
      <input type="password" id="passInput" placeholder="পাসওয়ার্ড লিখুন..." class="w-full bg-[#19243d] border border-white/20 rounded-xl px-3 py-2 text-sm text-white mt-3 focus:outline-none focus:border-emerald-400">
      <p id="passErr" class="text-rose-400 text-xs mt-1 hidden"></p>
      <div class="flex gap-2 mt-4">
        <button onclick="closePasswordModal()" class="flex-1 bg-zinc-800 text-zinc-300 py-2 rounded-xl text-xs font-semibold">বাতিল</button>
        <button onclick="checkPass()" class="flex-1 bg-emerald-500 text-black font-bold py-2 rounded-xl text-xs">প্রবেশ করুন</button>
      </div>
    </div>
  </div>

  <script>
    const BIN_ID = '${JSONBIN_ID}';
    const MASTER_KEY = '${JSONBIN_MASTER_KEY}';
    let apps = [];

    async function fetchApps() {
      try {
        const res = await fetch(\`https://api.jsonbin.io/v3/b/\${BIN_ID}/latest\`, {
          headers: { 'X-Master-Key': MASTER_KEY }
        });
        const data = await res.json();
        apps = Array.isArray(data.record) ? data.record : (data.record?.apps || []);
        render();
      } catch (e) {
        document.getElementById('appCountBadge').innerText = 'Error loading';
      }
    }

    function render() {
      const q = document.getElementById('searchInput').value.toLowerCase();
      const filtered = apps.filter(a => a.name.toLowerCase().includes(q) || (a.shortDesc && a.shortDesc.toLowerCase().includes(q)));
      document.getElementById('appCountBadge').innerText = filtered.length + ' টি অ্যাপ';
      const grid = document.getElementById('appsGrid');
      grid.innerHTML = filtered.map(a => \`
        <div class="app-card rounded-2xl p-4 flex flex-col justify-between">
          <div>
            <div class="flex items-start gap-3">
              <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-700 flex items-center justify-center font-bold text-white text-base shrink-0">
                \${a.name.charAt(0)}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-1">
                  <h4 class="font-bold text-white text-sm truncate">\${a.name}</h4>
                  <span class="text-[9px] font-black px-1 rounded bg-emerald-500/20 text-emerald-400">\${a.badge || 'PRO'}</span>
                </div>
                <p class="text-[11px] text-zinc-400 mt-0.5">\${a.version || 'v1.0'} • \${a.size || '15 MB'}</p>
              </div>
            </div>
            <p class="text-xs text-zinc-300 mt-2.5 line-clamp-2">\${a.shortDesc || a.desc || ''}</p>
          </div>
          <div class="mt-3 pt-2.5 border-t border-white/5">
            <a href="\${a.downloadUrl}" target="_blank" download class="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-download"></i> Download APK
            </a>
          </div>
        </div>
      \`).join('');
    }

    document.getElementById('searchInput').addEventListener('input', render);
    function openPasswordModal() { document.getElementById('passwordModal').classList.remove('hidden'); }
    function closePasswordModal() { document.getElementById('passwordModal').classList.add('hidden'); }
    function checkPass() {
      if (document.getElementById('passInput').value === '777123123') {
        alert('অ্যাডমিন মোড সক্রিয়। সম্পূর্ণ অ্যাপ ম্যানেজমেন্টের জন্য মূল অ্যাপ ব্যবহার করুন।');
        closePasswordModal();
      } else {
        document.getElementById('passErr').innerText = 'ভুল পাসওয়ার্ড!';
        document.getElementById('passErr').classList.remove('hidden');
      }
    }

    fetchApps();
  </script>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'AR_store_cloud.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('ক্লাউড কানেক্টেড সিঙ্গেল-ফাইল HTML ডাউনলোড সম্পন্ন হয়েছে!');
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-black w-full max-w-full overflow-x-hidden">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 bg-zinc-900 border border-emerald-500/50 text-white px-4 py-3 rounded-2xl shadow-2xl shadow-emerald-500/20 flex items-center gap-3 animate-bounce max-w-[90vw]">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Top Play-Store Style Header (100% Overflow Safe) */}
      <header className="sticky top-0 z-30 bg-[#0d1322]/95 backdrop-blur-md border-b border-white/10 shadow-lg w-full max-w-full overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 w-full">
          {/* Header Row: Responsive Layout */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 w-full">
            {/* Top row on mobile: Logo + Admin button */}
            <div className="flex items-center justify-between w-full sm:w-auto shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-400 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/25 ring-2 ring-emerald-400/30 shrink-0">
                  <span className="text-slate-950 font-black text-xl tracking-tight">AR</span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-lg sm:text-2xl font-black tracking-tight text-white flex items-center leading-tight">
                      AR store
                    </h1>
                    <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      APK Hub
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 flex items-center gap-1">
                    <Cloud className="w-3 h-3 text-emerald-400" />
                    <span>Global Cloud DB • Live Sync</span>
                  </p>
                </div>
              </div>

              {/* Mobile Admin Trigger button */}
              <div className="flex items-center gap-1.5 sm:hidden">
                <button
                  onClick={() => fetchFromCloud(true)}
                  disabled={isSyncing}
                  title="রিফ্রেশ করুন"
                  className="p-2 bg-[#172238] hover:bg-[#202f4d] rounded-xl text-zinc-300 border border-white/10"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-emerald-400' : ''}`} />
                </button>
                {isAdminLoggedIn ? (
                  <button
                    onClick={() => setShowAdminDashboard(true)}
                    className="bg-emerald-500 text-slate-950 font-bold px-2.5 py-1.5 rounded-xl text-xs flex items-center gap-1 shadow"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setPasswordError('');
                      setPasswordInput('');
                      setShowPasswordModal(true);
                    }}
                    className="bg-[#1c263d] text-zinc-200 px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 border border-white/10"
                  >
                    <Lock className="w-3 h-3 text-emerald-400" />
                    <span>Admin</span>
                  </button>
                )}
              </div>
            </div>

            {/* Instant Search Bar - Full Width on Mobile */}
            <div className="w-full sm:flex-1 sm:max-w-md lg:max-w-lg">
              <div className="relative flex items-center w-full">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="অ্যাপের নাম বা বিবরণ দিয়ে সার্চ করুন..."
                  className="w-full bg-[#162035] border border-white/15 rounded-full pl-10 pr-9 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 transition-all shadow-inner"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 p-1 rounded-full text-zinc-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Desktop Admin & Sync Buttons */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                onClick={() => fetchFromCloud(true)}
                disabled={isSyncing}
                title="অনলাইন ক্লাউড ডাটাবেজ থেকে রিফ্রেশ করুন"
                className="p-2 bg-[#162035] hover:bg-[#202f4d] rounded-xl text-zinc-300 border border-white/10 flex items-center gap-1 text-xs"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-emerald-400' : ''}`} />
                <span className="hidden md:inline">Refresh</span>
              </button>

              {isAdminLoggedIn ? (
                <button
                  onClick={() => setShowAdminDashboard(true)}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all"
                >
                  <Settings className="w-4 h-4" />
                  <span>Admin Dashboard</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setPasswordError('');
                    setPasswordInput('');
                    setShowPasswordModal(true);
                  }}
                  className="bg-[#1c263d] hover:bg-[#25324f] border border-white/10 hover:border-emerald-500/40 text-zinc-200 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Edit Apps (Admin)</span>
                </button>
              )}
            </div>
          </div>

          {/* Category Chips Bar - Safe Horizontal Scrolling without Page Overflow */}
          <div className="w-full max-w-full overflow-x-auto scrollbar-none pt-2.5 pb-0.5">
            <div className="flex items-center gap-2 min-w-max text-xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full font-semibold transition-all shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                      : 'bg-[#141d30] text-zinc-400 hover:text-white hover:bg-[#1a253c] border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}

              <div className="flex items-center gap-2 pl-2 border-l border-white/10 text-xs">
                <SlidersHorizontal className="w-3 h-3 text-zinc-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  aria-label="Sort apps"
                  className="bg-[#141d30] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-zinc-300 focus:outline-none focus:border-cyan-400"
                >
                  <option value="popular">জনপ্রিয়</option>
                  <option value="name">নাম (A-Z)</option>
                  <option value="size">সাইজ</option>
                  <option value="newest">সর্বশেষ</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Cloud Banner Section */}
      <section className="bg-gradient-to-b from-[#10172b] to-[#090d16] border-b border-white/5 px-3 sm:px-6 lg:px-8 py-4 w-full max-w-full overflow-x-hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 w-full">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-emerald-400 uppercase flex items-center gap-1">
                <CloudLightning className="w-3.5 h-3.5 text-emerald-400" />
                Live Cloud Sync • JSONBin.io Connected
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
              সকল প্রিমিয়াম ও ভিআইপি অ্যান্ড্রয়েড অ্যাপস
            </h2>
            <p className="text-[11px] sm:text-xs text-emerald-400 font-semibold mt-0.5 max-w-2xl tracking-wide">
              AR premium quality apps free
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="bg-[#141d30] border border-white/10 rounded-2xl px-3 py-2 flex items-center gap-2 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <p className="text-[11px] font-bold text-white">Virus Free</p>
                <p className="text-[9px] text-zinc-400">Play Protect</p>
              </div>
            </div>
            <div className="bg-[#141d30] border border-white/10 rounded-2xl px-3 py-2 flex items-center gap-2 shadow-sm">
              <Smartphone className="w-5 h-5 text-cyan-400 shrink-0" />
              <div>
                <p className="text-[11px] font-bold text-white">{apps.length} Total Apps</p>
                <p className="text-[9px] text-zinc-400">Online Cloud</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area: App Cards Grid */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 py-6 overflow-x-hidden">
        {/* Results bar */}
        <div className="flex items-center justify-between mb-4 sm:mb-5">
          <div className="flex items-center gap-2">
            <h3 className="text-sm sm:text-base font-bold text-white">
              {selectedCategory === 'All' ? 'সকল অ্যাপস' : selectedCategory}
            </h3>
            <span className="text-[11px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-full font-bold">
              {filteredApps.length} টি অ্যাপ
            </span>
          </div>

          {isSyncing && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 animate-pulse">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>ক্লাউড সিঙ্ক হচ্ছে...</span>
            </div>
          )}

          {isAdminLoggedIn && (
            <button
              onClick={() => {
                setEditingApp(null);
                setFormData({
                  name: '',
                  version: 'v1.0.0',
                  size: '25 MB',
                  category: 'Video & Photo',
                  icon: '',
                  shortDesc: '',
                  downloadUrl: '',
                  badge: 'PRO'
                });
                setAdminActiveTab('add');
                setShowAdminDashboard(true);
              }}
              className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 shadow"
            >
              <Plus className="w-3.5 h-3.5" /> নতুন অ্যাপ যোগ
            </button>
          )}
        </div>

        {/* Loading state */}
        {isLoading ? (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <Loader2 className="w-10 h-10 text-emerald-400 animate-spin mb-3" />
            <p className="text-sm font-semibold text-white">অনলাইন ক্লাউড ডাটাবেজ থেকে অ্যাপস লোড হচ্ছে...</p>
            <p className="text-xs text-zinc-500 mt-1">Connecting to JSONBin.io...</p>
          </div>
        ) : filteredApps.length === 0 ? (
          <div className="bg-[#12192c] border border-white/10 rounded-3xl p-8 text-center max-w-md mx-auto my-8 shadow-xl">
            <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto mb-2" />
            <h4 className="text-base font-bold text-white">কোনো অ্যাপ পাওয়া যায়নি!</h4>
            <p className="text-xs text-zinc-400 mt-1">
              "{searchQuery}" এর সাথে কোনো অ্যাপ মেলেনি।
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 bg-emerald-500 text-black text-xs font-bold px-4 py-2 rounded-xl"
            >
              সব ফিল্টার ক্লিয়ার করুন
            </button>
          </div>
        ) : (
          /* Responsive Cards Grid (Strictly bound to 100% width) */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4 w-full">
            {filteredApps.map((app) => (
              <div
                key={app.id}
                onClick={() => setSelectedAppDetail(app)}
                className="group relative bg-[#131b2e]/90 hover:bg-[#18233c] border border-white/10 hover:border-emerald-500/40 rounded-3xl p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/10 cursor-pointer overflow-hidden"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <AppIcon
                      id={String(app.id)}
                      name={app.name}
                      customIcon={app.icon}
                      className="w-14 h-14 rounded-2xl shrink-0 transition-transform duration-200 group-hover:scale-105"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-bold text-white text-sm sm:text-base leading-snug truncate group-hover:text-emerald-300">
                          {app.name}
                        </h4>
                        {app.badge && (
                          <span
                            className={`text-[9px] font-black uppercase px-1.5 py-0.2 rounded shrink-0 shadow-sm ${
                              app.badge === 'VIP'
                                ? 'bg-amber-400 text-black'
                                : app.badge === 'MOD'
                                ? 'bg-emerald-500 text-black'
                                : app.badge === 'PREMIUM'
                                ? 'bg-rose-500 text-white'
                                : app.badge === 'LITE'
                                ? 'bg-cyan-500 text-black'
                                : 'bg-purple-500 text-white'
                            }`}
                          >
                            {app.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 mt-1 text-[11px] text-zinc-400">
                        <span className="font-medium text-zinc-300">{app.version}</span>
                        <span>•</span>
                        <span className="text-emerald-400 font-semibold">{app.size}</span>
                      </div>

                      <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-zinc-400">
                        <div className="flex items-center text-amber-400">
                          <Star className="w-2.5 h-2.5 fill-amber-400" />
                          <span className="ml-1 font-bold text-zinc-200">{app.rating || 4.9}</span>
                        </div>
                        <span>•</span>
                        <span>{app.downloads || '100K+'}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-300 mt-2.5 line-clamp-2 leading-relaxed">
                    {app.shortDesc}
                  </p>
                </div>

                {/* Card Bottom: Download Button */}
                <div className="mt-3.5 pt-2.5 border-t border-white/10 flex items-center gap-2">
                  <button
                    onClick={(e) => handleDownload(app, e)}
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold py-2.5 px-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
                  >
                    <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Download APK</span>
                    <span className="opacity-80 text-[10px]">({app.size})</span>
                  </button>

                  {isAdminLoggedIn ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartQuickLink(app);
                      }}
                      title="APK লিংক ক্লাউডে পরিবর্তন করুন"
                      className="p-2.5 bg-[#1e2a47] hover:bg-emerald-500 hover:text-black text-emerald-400 rounded-2xl border border-white/10 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAppDetail(app);
                      }}
                      title="অ্যাপের বিস্তারিত ও ইনস্টল গাইড"
                      className="p-2.5 bg-[#1b253d] hover:bg-[#253354] text-zinc-400 hover:text-white rounded-2xl border border-white/10 transition-colors"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#12192b] border border-white/15 rounded-3xl max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setShowPasswordModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center mb-4 text-black shadow-lg shadow-emerald-500/20">
              <Lock className="w-6 h-6 stroke-[2.2]" />
            </div>

            <h3 className="text-xl font-black text-white">অ্যাডমিন প্রবেশাধিকার</h3>
            <p className="text-xs text-zinc-400 mt-1">
              ক্লাউড ডাটাবেজে নতুন অ্যাপ যোগ করতে বা লিংক পরিবর্তন করতে পাসওয়ার্ড দিন।
            </p>

            <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  পাসওয়ার্ড (Password)
                </label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setPasswordError('');
                  }}
                  placeholder="পাসওয়ার্ড লিখুন..."
                  autoFocus
                  className="w-full bg-[#19243d] border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                />
                {passwordError && (
                  <p className="text-rose-400 text-xs font-semibold mt-2 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {passwordError}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 bg-[#192338] hover:bg-[#22304d] text-zinc-300 font-semibold py-2.5 rounded-xl text-xs transition-colors"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-2.5 rounded-xl text-xs shadow-lg shadow-emerald-500/20 transition-all"
                >
                  প্রবেশ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quick Edit APK Link Modal (Direct JSONBin Update) */}
      {quickLinkApp && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#12192b] border border-emerald-500/30 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setQuickLinkApp(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <AppIcon id={String(quickLinkApp.id)} name={quickLinkApp.name} customIcon={quickLinkApp.icon} className="w-12 h-12 rounded-xl" />
              <div>
                <h3 className="text-base font-bold text-white">{quickLinkApp.name}</h3>
                <p className="text-xs text-emerald-400 font-medium">ক্লাউড APK ডাউনলোডের লিংক এডিট করুন</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  সরাসরি APK ডাউনলোড URL / লিংক:
                </label>
                <textarea
                  rows={3}
                  value={quickLinkInput}
                  onChange={(e) => setQuickLinkInput(e.target.value)}
                  placeholder="https://your-domain.com/downloads/app.apk অথবা ড্রাইভ লিংক"
                  className="w-full bg-[#18233c] border border-white/20 rounded-xl p-3 text-xs text-emerald-300 font-mono focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                />
                <p className="text-[11px] text-zinc-400 mt-1">
                  এখানে লিংক সেভ করলেই সরাসরি JSONBin.io ক্লাউডে সেভ হবে এবং সমস্ত ইউজারদের জন্য সাথে সাথে কার্যকর হবে।
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setQuickLinkApp(null)}
                  className="flex-1 bg-[#1a243b] hover:bg-[#243354] text-zinc-300 font-semibold py-2.5 rounded-xl text-xs"
                >
                  বাতিল
                </button>
                <button
                  type="button"
                  disabled={isSyncing}
                  onClick={handleSaveQuickLink}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-2.5 rounded-xl text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5"
                >
                  {isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  <span>ক্লাউডে সেভ করুন</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Dashboard Modal */}
      {showAdminDashboard && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-[#101728] border border-white/15 rounded-3xl max-w-4xl w-full my-auto p-4 sm:p-7 shadow-2xl max-h-[92vh] flex flex-col">
            {/* Admin Header */}
            <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                    AR store ক্লাউড অ্যাডমিন
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold">
                      JSONBin.io
                    </span>
                  </h3>
                  <p className="text-[11px] text-zinc-400">
                    এখানে যে কোনো পরিবর্তন সরাসরি অনলাইন ক্লাউড ডাটাবেজে সেভ হবে
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportSingleHTML}
                  title="সিঙ্গেল-ফাইল রেডি HTML কোড ডাউনলোড করুন"
                  className="bg-[#1c2742] hover:bg-[#253457] text-cyan-300 border border-cyan-500/30 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Export Single HTML</span>
                </button>
                <button
                  onClick={() => setShowAdminDashboard(false)}
                  className="text-zinc-400 hover:text-white p-2 rounded-xl bg-[#18233b]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Navigation Tabs inside Admin */}
            <div className="flex items-center justify-between gap-2 mt-4 pb-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditingApp(null);
                    setAdminActiveTab('manage');
                  }}
                  className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    adminActiveTab === 'manage'
                      ? 'bg-emerald-500 text-black shadow'
                      : 'bg-[#18233b] text-zinc-400 hover:text-white'
                  }`}
                >
                  অ্যাপ তালিকা ({apps.length})
                </button>
                <button
                  onClick={() => setAdminActiveTab('add')}
                  className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    adminActiveTab === 'add'
                      ? 'bg-emerald-500 text-black shadow'
                      : 'bg-[#18233b] text-zinc-400 hover:text-white'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{editingApp ? `এডিট: ${editingApp.name}` : 'নতুন অ্যাপ যোগ'}</span>
                </button>
              </div>

              <button
                onClick={handleResetToDefaults}
                disabled={isSyncing}
                title="মূল ৪৮টি অ্যাপে রিস্টোর করুন"
                className="text-rose-400 hover:text-rose-300 text-xs font-semibold flex items-center gap-1 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-xl"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">৪৮টি মূল অ্যাপে রিসেট</span>
              </button>
            </div>

            {/* Tab 1: Manage Existing Apps */}
            {adminActiveTab === 'manage' && (
              <div className="flex-1 overflow-y-auto mt-4 pr-1 space-y-2.5">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-3 text-xs text-emerald-300 flex items-center justify-between">
                  <span>
                    🌐 <strong>অনলাইন ক্লাউড ডাটাবেজ সক্রিয়:</strong> এখানে যেকোনো এডিট করলে সমস্ত ফোনে রিয়েল-টাইমে আপডেট হবে।
                  </span>
                  <button
                    onClick={() => fetchFromCloud(true)}
                    className="text-emerald-400 font-bold hover:underline flex items-center gap-1 shrink-0 ml-2"
                  >
                    <RefreshCw className="w-3 h-3" /> রিফ্রেশ
                  </button>
                </div>

                <div className="divide-y divide-white/5">
                  {apps.map((item, idx) => (
                    <div
                      key={item.id}
                      className="py-3 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#151f35] rounded-xl transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-mono text-zinc-500 w-6 text-right shrink-0">
                          {idx + 1}.
                        </span>
                        <AppIcon id={String(item.id)} name={item.name} customIcon={item.icon} className="w-10 h-10 rounded-xl shrink-0" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-white text-sm truncate">{item.name}</h4>
                            <span className="text-[10px] bg-zinc-800 text-zinc-300 px-1.5 py-0.2 rounded border border-white/10">
                              {item.version}
                            </span>
                            <span className="text-[10px] text-emerald-400 font-semibold">{item.size}</span>
                          </div>
                          <p className="text-[11px] text-zinc-400 truncate max-w-xs sm:max-w-md mt-0.5 font-mono">
                            {item.downloadUrl}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                        <button
                          onClick={() => handleStartQuickLink(item)}
                          className="bg-[#1d2a47] hover:bg-emerald-500 hover:text-black text-emerald-400 border border-emerald-500/30 px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Link</span>
                        </button>
                        <button
                          onClick={() => handleStartEdit(item)}
                          className="bg-[#18233b] hover:bg-cyan-600 text-cyan-300 hover:text-white px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                        >
                          <Settings className="w-3.5 h-3.5" />
                          <span>Full Edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteApp(item.id, item.name)}
                          className="p-1.5 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white rounded-lg transition-all"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Add or Edit App Form */}
            {adminActiveTab === 'add' && (
              <form onSubmit={handleSaveAppForm} className="flex-1 overflow-y-auto mt-4 pr-1 space-y-4">
                <div className="bg-[#151f36] border border-white/10 rounded-2xl p-4">
                  <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span>{editingApp ? `অ্যাপ আপডেট করুন: ${editingApp.name}` : 'নতুন অ্যাপ যোগ করার ফর্ম'}</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* App Name */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        ১. অ্যাপের নাম (App Name) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. CapCut Mod Apk"
                        className="w-full bg-[#1c2742] border border-white/15 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>

                    {/* Version */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        ২. ভার্সন (Version)
                      </label>
                      <input
                        type="text"
                        value={formData.version}
                        onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                        placeholder="e.g. v12.4.0 Pro"
                        className="w-full bg-[#1c2742] border border-white/15 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>

                    {/* App Icon Link */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        ৩. অ্যাপ আইকন লিংক (Icon URL/PNG)
                      </label>
                      <input
                        type="text"
                        value={formData.icon}
                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                        placeholder="https://example.com/icon.png (ঐচ্ছিক)"
                        className="w-full bg-[#1c2742] border border-white/15 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>

                    {/* Size */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        ৪. অ্যাপের সাইজ (Size)
                      </label>
                      <input
                        type="text"
                        value={formData.size}
                        onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                        placeholder="e.g. 25 MB"
                        className="w-full bg-[#1c2742] border border-white/15 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        ক্যাটাগরি (Category)
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                        className="w-full bg-[#1c2742] border border-white/15 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                      >
                        <option value="Video & Photo">Video & Photo</option>
                        <option value="VPN & Security">VPN & Security</option>
                        <option value="AI & Tools">AI & Tools</option>
                        <option value="Music & Media">Music & Media</option>
                        <option value="Utilities">Utilities</option>
                      </select>
                    </div>

                    {/* Badge */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        ব্যাজ (Badge)
                      </label>
                      <select
                        value={formData.badge}
                        onChange={(e) => setFormData({ ...formData, badge: e.target.value as any })}
                        className="w-full bg-[#1c2742] border border-white/15 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                      >
                        <option value="PRO">PRO</option>
                        <option value="VIP">VIP</option>
                        <option value="MOD">MOD</option>
                        <option value="PREMIUM">PREMIUM</option>
                        <option value="LITE">LITE</option>
                      </select>
                    </div>

                    {/* Short Description */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        ৫. ছোট বিবরণ (Short Description)
                      </label>
                      <textarea
                        rows={2}
                        value={formData.shortDesc}
                        onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })}
                        placeholder="অ্যাপের মূল মোড বা বৈশিষ্ট্য লিখুন..."
                        className="w-full bg-[#1c2742] border border-white/15 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>

                    {/* APK Download Link */}
                    <div className="sm:col-span-2 bg-[#10182b] border-2 border-emerald-500/50 rounded-2xl p-3.5">
                      <label className="block text-xs font-bold text-emerald-400 mb-1">
                        ৬. APK ডাউনলোডের লিংক (APK Download Link) *
                      </label>
                      <input
                        type="url"
                        required
                        value={formData.downloadUrl}
                        onChange={(e) => setFormData({ ...formData, downloadUrl: e.target.value })}
                        placeholder="https://drive.google.com/... অথবা ডিরেক্ট APK URL"
                        className="w-full bg-[#18233b] border border-white/20 rounded-xl px-3 py-2 text-xs sm:text-sm text-emerald-300 font-mono focus:outline-none focus:border-emerald-400"
                      />
                      <p className="text-[11px] text-zinc-400 mt-1">
                        * এই লিংকটি সরাসরি JSONBin ক্লাউড ডাটাবেজে সেভ হয়ে সাথে সাথে সকল ইউজারের ফোনে আপডেট হয়ে যাবে।
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingApp(null);
                        setAdminActiveTab('manage');
                      }}
                      className="bg-[#1c263d] hover:bg-[#253352] text-zinc-300 font-semibold px-4 py-2 rounded-xl text-xs"
                    >
                      বাতিল
                    </button>
                    <button
                      type="submit"
                      disabled={isSyncing}
                      className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-black py-2.5 rounded-xl text-xs sm:text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2"
                    >
                      {isSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                      <span>{editingApp ? 'Save / Update to Cloud' : 'Save New App to Cloud'}</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* App Detail Modal */}
      {selectedAppDetail && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#12192b] border border-white/15 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setSelectedAppDetail(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-start gap-3 sm:gap-4">
              <AppIcon
                id={String(selectedAppDetail.id)}
                name={selectedAppDetail.name}
                customIcon={selectedAppDetail.icon}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shadow-xl shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-black text-white leading-tight truncate">
                    {selectedAppDetail.name}
                  </h3>
                  {selectedAppDetail.badge && (
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                      {selectedAppDetail.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-400 mt-1 font-medium">{selectedAppDetail.category}</p>

                <div className="flex items-center gap-2.5 mt-2 text-xs text-zinc-300">
                  <span className="font-semibold text-white">{selectedAppDetail.version}</span>
                  <span>•</span>
                  <span className="text-emerald-400 font-bold">{selectedAppDetail.size}</span>
                  <span>•</span>
                  <span className="flex items-center text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400 mr-1" />
                    {selectedAppDetail.rating || 4.9}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-[#172238] rounded-2xl p-3.5 border border-white/5">
              <h4 className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider mb-1">
                অ্যাপের বিবরণ (Overview)
              </h4>
              <p className="text-xs text-zinc-200 leading-relaxed">
                {selectedAppDetail.shortDesc}
              </p>
            </div>

            {selectedAppDetail.modFeatures && selectedAppDetail.modFeatures.length > 0 && (
              <div className="mt-3">
                <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                  আনলকড স্পেশাল ফিচারস:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedAppDetail.modFeatures.map((feat, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-lg font-medium flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> {feat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-3.5 flex items-center gap-2 text-[11px] text-zinc-400 bg-black/30 p-2 rounded-xl border border-white/5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Google Play Protect ভেরিফাইড। ম্যালওয়্যার ও ভাইরাস মুক্ত নিরাপদ APK।</span>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={(e) => handleDownload(selectedAppDetail, e)}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-black py-2.5 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span>Download APK ({selectedAppDetail.size})</span>
              </button>

              {isAdminLoggedIn && (
                <button
                  onClick={() => {
                    const target = selectedAppDetail;
                    setSelectedAppDetail(null);
                    handleStartQuickLink(target);
                  }}
                  className="bg-[#1c2742] hover:bg-emerald-500 hover:text-black text-emerald-400 px-3 py-2.5 rounded-2xl text-xs font-bold border border-emerald-500/30 transition-all flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>লিংক বদলান</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer & Strictly Requested Developer Credit */}
      <footer className="mt-auto bg-[#070b13] border-t border-white/10 py-6 px-3 sm:px-6 lg:px-8 w-full max-w-full overflow-x-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-400 to-cyan-500 flex items-center justify-center font-black text-black text-xs">
              AR
            </div>
            <div>
              <p className="font-bold text-white text-sm">AR store</p>
              <p className="text-[11px] text-zinc-500">Personal APK Library • Cloud Database</p>
            </div>
          </div>

          {/* Strictly Requested Developer Credit */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-teal-500/10 border border-emerald-500/30">
              <span className="text-zinc-400 text-xs font-medium">Developer:</span>
              <span className="text-emerald-400 font-extrabold text-xs sm:text-sm tracking-wide">
                Rejoan Ahmed Abir
              </span>
            </div>
          </div>

          {/* Settings / Admin Trigger in footer */}
          <div className="flex items-center gap-2">
            {isAdminLoggedIn ? (
              <button
                onClick={() => setShowAdminDashboard(true)}
                className="text-xs text-emerald-400 font-bold bg-[#141e33] border border-emerald-500/30 px-3 py-1.5 rounded-xl flex items-center gap-1 hover:bg-[#1a2845] transition-all"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Admin Settings</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setPasswordError('');
                  setPasswordInput('');
                  setShowPasswordModal(true);
                }}
                className="text-xs text-zinc-400 hover:text-zinc-200 bg-[#12192b] border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-1 hover:bg-[#18233b] transition-all"
              >
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>Edit Apps (Admin)</span>
              </button>
            )}

            <button
              onClick={handleExportSingleHTML}
              title="Download Single-File HTML"
              className="text-xs text-cyan-400 hover:text-cyan-300 bg-[#12192b] border border-white/10 px-2.5 py-1.5 rounded-xl flex items-center gap-1"
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>HTML</span>
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-4 pt-3 border-t border-white/5 text-center text-[10px] text-zinc-600">
          AR store © 2026. Global Cloud Synchronized with JSONBin.io.
        </div>
      </footer>
    </div>
  );
}
