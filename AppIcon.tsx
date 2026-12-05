import React from 'react';

interface AppIconProps {
  id: string;
  name: string;
  customIcon?: string;
  className?: string;
}

export const AppIcon: React.FC<AppIconProps> = ({ id, name, customIcon, className = 'w-16 h-16' }) => {
  // If custom icon URL provided and is not empty or default placeholder, check if it's a real image URL
  const isCustomUrl = customIcon && customIcon.startsWith('http') && !customIcon.includes('unsplash.com');

  if (isCustomUrl) {
    return (
      <img
        src={customIcon}
        alt={name}
        className={`${className} rounded-2xl object-cover shadow-md border border-white/10 shrink-0`}
        onError={(e) => {
          // If custom image fails, hide it and fallback to SVG
          (e.target as HTMLElement).style.display = 'none';
        }}
      />
    );
  }

  // Exact custom branded SVGs matching the user's screenshots
  const renderBrandedIcon = () => {
    switch (id) {
      case 'super-vpn':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-b from-sky-400 to-blue-600 flex flex-col items-center justify-center p-2 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-1 right-1 bg-amber-400 text-black text-[9px] font-black px-1 rounded shadow">PRO</div>
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current text-white drop-shadow" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            <span className="text-[9px] font-black tracking-tight leading-tight mt-0.5 uppercase">Super VPN</span>
          </div>
        );

      case 'private-browser':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-900 border border-zinc-700 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            {/* Fedora & Sunglasses Incognito */}
            <svg viewBox="0 0 24 24" className="w-9 h-9 fill-amber-300">
              <path d="M12 2C8.5 2 6 4 6 5l-4 3 2 1.5 2-1 6-1 6 1 2 1 2-1.5-4-3c0-1-2.5-3-6-3z" />
              <path d="M7 13c-1.5 0-2.5 1-2.5 2.5S5.5 18 7 18s2.5-1 2.5-2.5c0-.4-.1-.8-.3-1.1.5-.5 1.5-.9 2.8-.9s2.3.4 2.8.9c-.2.3-.3.7-.3 1.1 0 1.5 1 2.5 2.5 2.5s2.5-1 2.5-2.5-1-2.5-2.5-2.5c-1 0-1.8.5-2.2 1.3-.8-.5-1.9-.8-3.3-.8s-2.5.3-3.3.8C9.8 13.5 9 13 7 13z" fill="#f4f4f5" />
            </svg>
            <span className="text-[8px] font-bold text-zinc-300 mt-1">INCOGNITO</span>
          </div>
        );

      case 'capcut':
      case 'capcut-mod-apk':
      case 'capcut-lite':
        return (
          <div className="w-full h-full rounded-2xl bg-black border border-white/20 flex flex-col items-center justify-center p-2 relative shadow-lg">
            {id === 'capcut-mod-apk' && (
              <span className="absolute top-1 right-1 bg-emerald-500 text-black text-[8px] font-black px-1 rounded">MOD</span>
            )}
            {id === 'capcut-lite' && (
              <span className="absolute top-1 right-1 bg-amber-400 text-black text-[8px] font-black px-1 rounded">LITE</span>
            )}
            {/* CapCut hourglass shape */}
            <svg viewBox="0 0 100 100" className="w-9 h-9 fill-white">
              <path d="M 20 20 L 48 48 L 20 76 L 36 76 L 64 48 L 36 20 Z" />
              <path d="M 80 20 L 52 48 L 80 76 L 64 76 L 36 48 L 64 20 Z" opacity="0.85" />
            </svg>
          </div>
        );

      case 'pixellab':
      case 'pixellab-vip':
      case 'pixellab-id':
      case 'pixellab-lite':
        const isRed = id !== 'pixellab';
        return (
          <div className={`w-full h-full rounded-2xl ${isRed ? 'bg-gradient-to-br from-red-600 to-rose-950' : 'bg-gradient-to-br from-sky-500 to-blue-700'} flex flex-col items-center justify-center p-2 relative shadow-lg`}>
            {id === 'pixellab-vip' && <span className="absolute top-1 right-1 bg-amber-400 text-black text-[8px] font-black px-1 rounded">VIP</span>}
            {id === 'pixellab-id' && <span className="absolute top-1 right-1 bg-rose-300 text-red-950 text-[8px] font-black px-1 rounded">ID</span>}
            {id === 'pixellab-lite' && <span className="absolute top-1 right-1 bg-white text-red-600 text-[8px] font-black px-1 rounded">LITE</span>}
            <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-white font-serif font-black text-2xl leading-none">P</span>
            </div>
          </div>
        );

      case 'remini':
      case 'remini-premium':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-red-600 to-rose-700 flex flex-col items-center justify-center p-1.5 shadow-lg relative">
            <span className="absolute top-1 right-1 bg-white text-rose-700 text-[8px] font-black px-1 rounded">AI</span>
            <div className="border border-white/60 rounded p-1 flex flex-col items-center">
              <span className="text-white text-[10px] font-extrabold tracking-wider">Remini</span>
            </div>
          </div>
        );

      case 'litube':
      case 'greentube':
        const isGreen = id === 'greentube';
        return (
          <div className={`w-full h-full rounded-2xl ${isGreen ? 'bg-zinc-900 border border-emerald-500/40' : 'bg-white border border-rose-200'} flex items-center justify-center p-2 shadow-lg`}>
            <div className={`w-9 h-9 rounded-full ${isGreen ? 'bg-emerald-500' : 'bg-rose-600'} flex items-center justify-center shadow`}>
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white ml-0.5">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        );

      case 'picsart-pro':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-indigo-600 flex items-center justify-center shadow-lg relative">
            <span className="absolute top-1 right-1 bg-amber-300 text-indigo-950 text-[8px] font-black px-1 rounded">GOLD</span>
            <span className="text-white text-3xl font-black italic">P</span>
          </div>
        );

      case 'turbo-vpn':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex flex-col items-center justify-center p-1.5 shadow-lg relative">
            <span className="absolute top-1 right-1 bg-black/60 text-white text-[8px] font-black px-1 rounded">VIP</span>
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
              <path d="M19 10c-.8 0-1.5-.4-2-.9L14.7 6.8c-.8-.9-2-.9-2.8 0L9.6 9.1c-.5.5-1.2.9-2 .9H4v2h3.6c.5 0 1-.2 1.4-.6l2.3-2.3c.4-.4 1-.4 1.4 0l2.3 2.3c.4.4.9.6 1.4.6H20v-2h-1zM5 16h14v2H5z" />
            </svg>
            <span className="text-[9px] font-black text-white tracking-wider">TURBO</span>
          </div>
        );

      case 'ps-cc-2019':
        return (
          <div className="w-full h-full rounded-2xl bg-sky-950 border-2 border-cyan-400 flex flex-col items-center justify-center p-1 text-cyan-400 shadow-lg">
            <span className="text-xl font-bold leading-none">Ps</span>
            <span className="text-[8px] font-semibold tracking-tighter">CC 2019</span>
          </div>
        );

      case 'chatgpt-pro-mod':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-950 border border-emerald-500/50 flex flex-col items-center justify-center p-2 shadow-lg relative">
            <span className="absolute top-1 right-1 bg-emerald-500 text-black text-[8px] font-black px-1 rounded">PRO</span>
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-none stroke-emerald-400" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 5a5 5 0 1 1-5 5 5 5 0 0 1 5-5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
            </svg>
            <span className="text-[8px] font-bold text-zinc-300 mt-0.5">GPT-4o</span>
          </div>
        );

      case 'sketchbook':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-b from-orange-400 to-rose-500 flex flex-col items-center justify-center p-2 shadow-lg">
            {/* Pencil icon */}
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-amber-100">
              <path d="M12 2l4 8-4 12-4-12z" />
              <circle cx="12" cy="18" r="1.5" fill="#e11d48" />
            </svg>
            <span className="text-[8px] font-black text-white uppercase tracking-tighter">Draw</span>
          </div>
        );

      case 'ai-video-enhancer-utool':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-indigo-700 via-purple-600 to-pink-500 flex flex-col items-center justify-center p-1 text-white shadow-lg relative">
            <span className="absolute top-1 right-1 bg-amber-400 text-black text-[8px] font-black px-1 rounded">4K</span>
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
              <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
            </svg>
            <span className="text-[8px] font-black">AI UTOOL</span>
          </div>
        );

      case 'quixvpn':
        return (
          <div className="w-full h-full rounded-2xl bg-white border border-sky-300 flex flex-col items-center justify-center p-1.5 shadow-lg">
            <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-white">
              <span className="text-xs font-black">🦉</span>
            </div>
            <span className="text-[8px] font-black text-sky-800 mt-1">QuixVPN</span>
          </div>
        );

      case 'adv-screen-recorder':
      case 'xrecorder':
        const isADV = id === 'adv-screen-recorder';
        return (
          <div className={`w-full h-full rounded-2xl ${isADV ? 'bg-gradient-to-br from-teal-500 to-emerald-600' : 'bg-gradient-to-br from-orange-500 to-red-600'} flex flex-col items-center justify-center p-2 text-white shadow-lg relative`}>
            <span className="absolute top-1 right-1 bg-black/40 text-[8px] font-black px-1 rounded">REC</span>
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
              <path d="M4 6a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2v-2.586l3.293 3.293A1 1 0 0021 16V8a1 1 0 00-1.707-.707L16 10.586V8a2 2 0 00-2-2H4z" />
            </svg>
            <span className="text-[8px] font-black uppercase mt-1">{isADV ? 'ADV Screen' : 'XRecorder'}</span>
          </div>
        );

      case 'youtube-premium':
      case 'youtube-lite':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-900 border border-red-500/40 flex flex-col items-center justify-center p-2 shadow-lg relative">
            <span className="absolute top-1 right-1 bg-red-600 text-white text-[8px] font-black px-1 rounded">
              {id === 'youtube-lite' ? 'LITE' : 'VIP'}
            </span>
            <div className="w-9 h-6 bg-red-600 rounded-lg flex items-center justify-center shadow">
              <div className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-white ml-0.5" />
            </div>
            <span className="text-[8px] font-black text-white mt-1">YouTube</span>
          </div>
        );

      case 'alight-motion':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-950 border border-zinc-700 flex flex-col items-center justify-center p-2 shadow-lg relative overflow-hidden">
            <div className="w-8 h-8 rounded-full border-2 border-t-cyan-400 border-r-pink-500 border-b-purple-500 border-l-transparent animate-spin duration-3000" />
            <span className="text-[8px] font-black text-zinc-200 mt-1 uppercase">Alight</span>
          </div>
        );

      case 'vanced-premium':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-950 border border-violet-500/50 flex flex-col items-center justify-center p-2 shadow-lg relative">
            <span className="absolute top-1 right-1 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-[8px] font-black px-1 rounded">PRO</span>
            <div className="w-9 h-6 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center shadow">
              <div className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-white ml-0.5" />
            </div>
            <span className="text-[8px] font-black text-violet-300 mt-1">Vanced</span>
          </div>
        );

      case 'telegram':
      case 'telegraph-pro':
        const isTelegraph = id === 'telegraph-pro';
        return (
          <div className={`w-full h-full rounded-2xl ${isTelegraph ? 'bg-gradient-to-br from-emerald-600 to-teal-800' : 'bg-gradient-to-br from-sky-400 to-blue-600'} flex flex-col items-center justify-center p-2 text-white shadow-lg relative`}>
            {isTelegraph && <span className="absolute top-1 right-1 bg-amber-400 text-black text-[8px] font-black px-1 rounded">VIP</span>}
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
            <span className="text-[8px] font-black uppercase mt-1">{isTelegraph ? 'Telegraph' : 'Telegram'}</span>
          </div>
        );

      case 'inshot':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex flex-col items-center justify-center p-2 text-white shadow-lg relative">
            <span className="absolute top-1 right-1 bg-white text-rose-600 text-[8px] font-black px-1 rounded">PRO</span>
            <div className="w-8 h-8 border-2 border-white rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm" />
            </div>
            <span className="text-[8px] font-black mt-1">InShot</span>
          </div>
        );

      case 'duolingo':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-b from-lime-400 to-emerald-500 flex flex-col items-center justify-center p-2 text-white shadow-lg relative">
            <span className="absolute top-1 right-1 bg-amber-400 text-black text-[8px] font-black px-1 rounded">SUPER</span>
            <div className="w-9 h-7 bg-white rounded-full flex items-center justify-around px-1 shadow">
              <div className="w-2 h-3 bg-zinc-900 rounded-full" />
              <div className="w-2 h-3 bg-zinc-900 rounded-full" />
            </div>
            <span className="text-[8px] font-black text-emerald-950 mt-1 uppercase">Duo</span>
          </div>
        );

      case 'depth-live-wallpaper':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-950 border border-red-600/40 flex flex-col items-center justify-center p-1.5 text-white shadow-lg">
            <span className="text-xs font-mono font-bold text-red-500">02:30</span>
            <span className="text-[8px] font-sans text-zinc-400">DEPTH 3D</span>
          </div>
        );

      case 'photoroom':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-purple-700 to-indigo-800 flex flex-col items-center justify-center p-2 text-white shadow-lg relative">
            <span className="absolute top-1 right-1 bg-amber-400 text-black text-[8px] font-black px-1 rounded">PRO</span>
            <div className="w-8 h-8 rounded-lg border-2 border-dashed border-white flex items-center justify-center">
              <span className="text-sm font-black">P</span>
            </div>
            <span className="text-[8px] font-bold mt-1">PhotoRoom</span>
          </div>
        );

      case 'snaptube':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-b from-amber-400 to-yellow-500 flex flex-col items-center justify-center p-2 shadow-lg relative">
            <span className="absolute top-1 right-1 bg-red-600 text-white text-[8px] font-black px-1 rounded">VIP</span>
            <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center shadow">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-red-600">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
              </svg>
            </div>
            <span className="text-[8px] font-black text-zinc-900 mt-1">Snaptube</span>
          </div>
        );

      case 'moviebox':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-900 border border-sky-500/40 flex flex-col items-center justify-center p-2 text-white shadow-lg relative">
            <span className="absolute top-1 right-1 bg-sky-500 text-black text-[8px] font-black px-1 rounded">HD</span>
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-sky-400">
              <path d="M4 6.47L5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4z" />
            </svg>
            <span className="text-[8px] font-black mt-1">MovieBox</span>
          </div>
        );

      case 'cloudflare-vpn-warp':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-orange-500 via-rose-500 to-violet-600 flex flex-col items-center justify-center p-1 text-white shadow-lg">
            <span className="text-xs font-black tracking-tighter">1.1.1.1</span>
            <span className="text-[8px] font-extrabold uppercase bg-black/40 px-1 rounded mt-0.5">WARP+</span>
          </div>
        );

      case 'cloneapp-pro':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-800 flex flex-col items-center justify-center p-2 text-white shadow-lg relative">
            <span className="absolute top-1 right-1 bg-amber-400 text-black text-[8px] font-black px-1 rounded">PRO</span>
            <div className="relative w-7 h-7">
              <div className="w-5 h-5 bg-sky-300 rounded absolute top-0 left-0 opacity-80" />
              <div className="w-5 h-5 bg-white rounded absolute bottom-0 right-0 shadow" />
            </div>
            <span className="text-[8px] font-black mt-1">CloneApp</span>
          </div>
        );

      case 'vn-video-editor':
        return (
          <div className="w-full h-full rounded-2xl bg-black border border-white/20 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <span className="text-2xl font-black tracking-tighter">VN</span>
            <span className="text-[7px] text-zinc-400 uppercase font-semibold">Video Editor</span>
          </div>
        );

      case 'opentune':
        return (
          <div className="w-full h-full rounded-2xl bg-white border border-pink-200 flex flex-col items-center justify-center p-2 shadow-lg">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-pink-600">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
            <span className="text-[8px] font-black text-pink-700 mt-1">OpenTune</span>
          </div>
        );

      case 'grok':
        return (
          <div className="w-full h-full rounded-2xl bg-black border border-zinc-700 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <div className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-4 h-0.5 bg-white rotate-45" />
            </div>
            <span className="text-[9px] font-black tracking-wider mt-1">GROK</span>
          </div>
        );

      case 'qr-barcode-scanner':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-900 border border-emerald-500/40 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-emerald-400">
              <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM13 13h2v2h-2zM15 15h2v2h-2zM13 17h2v2h-2zM17 13h2v2h-2zM19 15h2v2h-2zM17 17h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2z" />
            </svg>
            <span className="text-[8px] font-bold text-zinc-300 mt-1">QR Scan</span>
          </div>
        );

      case 'speedtest':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-950 border border-sky-400/30 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-none stroke-sky-400" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v4m0 8a4 4 0 110-8 4 4 0 010 8zm-8 4a10 10 0 1116 0" />
            </svg>
            <span className="text-[8px] font-bold text-sky-400 mt-1">Speedtest</span>
          </div>
        );

      case 'playit':
        return (
          <div className="w-full h-full rounded-2xl bg-zinc-950 border border-orange-500/40 flex flex-col items-center justify-center p-2 shadow-lg relative">
            <span className="absolute top-1 right-1 bg-amber-500 text-black text-[8px] font-black px-1 rounded">VIP</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center shadow">
              <div className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[7px] border-l-white ml-0.5" />
            </div>
            <span className="text-[8px] font-black text-orange-400 mt-1">PLAYit</span>
          </div>
        );

      case 'shareit-premium':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex flex-col items-center justify-center p-2 text-white shadow-lg relative">
            <span className="absolute top-1 right-1 bg-white text-orange-600 text-[8px] font-black px-1 rounded">PRO</span>
            <div className="relative w-7 h-7 flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-white rounded-full absolute -top-0.5" />
              <div className="w-2.5 h-2.5 bg-white rounded-full absolute bottom-0 left-0" />
              <div className="w-2.5 h-2.5 bg-white rounded-full absolute bottom-0 right-0" />
            </div>
            <span className="text-[8px] font-black uppercase mt-1">SHAREit</span>
          </div>
        );

      case 'lark-player':
        return (
          <div className="w-full h-full rounded-2xl bg-sky-500 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <span className="text-xl">🐦🎧</span>
            <span className="text-[8px] font-black uppercase mt-0.5">Lark Player</span>
          </div>
        );

      case 'ahatok-downloader':
        return (
          <div className="w-full h-full rounded-2xl bg-black border border-emerald-500/40 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-emerald-400">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
            </svg>
            <span className="text-[8px] font-bold text-emerald-400 mt-1">AhaTok</span>
          </div>
        );

      case 'kinemaster':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 flex flex-col items-center justify-center p-2 text-white shadow-lg relative">
            <span className="absolute top-1 right-1 bg-amber-300 text-black text-[8px] font-black px-1 rounded">PRO</span>
            <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-lg font-black font-sans">K</span>
            </div>
            <span className="text-[8px] font-black mt-1">KineMaster</span>
          </div>
        );

      case 'terabox':
        return (
          <div className="w-full h-full rounded-2xl bg-white border border-blue-400 flex flex-col items-center justify-center p-1.5 shadow-lg relative">
            <span className="absolute top-1 right-1 bg-blue-600 text-white text-[7px] font-black px-1 rounded">1024GB</span>
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-sm">
              T
            </div>
            <span className="text-[8px] font-black text-blue-900 mt-1">TeraBox</span>
          </div>
        );

      case 'audiolab':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-rose-600 to-red-700 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm6 12H6v-1c0-2 4-3.1 6-3.1s6 1.1 6 3.1v1z" />
            </svg>
            <span className="text-[8px] font-black uppercase mt-1">AudioLab</span>
          </div>
        );

      case 'magic-eraser':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
              <path d="M15.14 3c-.4 0-.8.15-1.1.45L2.45 15.05c-.6.6-.6 1.55 0 2.15l4.35 4.35c.6.6 1.55.6 2.15 0L20.55 9.95c.6-.6.6-1.55 0-2.15l-4.35-4.35c-.3-.3-.7-.45-1.06-.45zM8.2 19.35l-3.6-3.6 7.5-7.5 3.6 3.6-7.5 7.5z" />
            </svg>
            <span className="text-[8px] font-black mt-1">Eraser</span>
          </div>
        );

      case 'filmora':
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-700 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
              <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
            </svg>
            <span className="text-[8px] font-black uppercase mt-1">Filmora</span>
          </div>
        );

      default:
        // Elegant generic Google Play style icon
        return (
          <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex flex-col items-center justify-center p-2 text-white shadow-lg">
            <span className="text-xl font-black">{name.charAt(0).toUpperCase()}</span>
            <span className="text-[8px] font-bold text-white/80 truncate max-w-full px-1">{name.split(' ')[0]}</span>
          </div>
        );
    }
  };

  return (
    <div className={`${className} shrink-0`}>
      {renderBrandedIcon()}
    </div>
  );
};
