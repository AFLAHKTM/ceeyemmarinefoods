export type ErpThemeMode = 'light' | 'dark';

export function getErpTheme(isDark: boolean) {
  return {
    pageBg: isDark ? 'bg-[#09090B] text-[#F5F0E6]' : 'bg-[#F3F8FC] text-[#0B253A]',
    sidebarBg: isDark
      ? 'bg-[#0B0B0D] border-r border-white/[0.06]'
      : 'bg-[#F3F8FC]',
    headerBg: isDark
      ? 'bg-[#09090B]/90 backdrop-blur-md border-b border-white/[0.06]'
      : 'bg-[#F3F8FC]/90 backdrop-blur-md',
    card: isDark
      ? 'bg-[#141519] rounded-2xl shadow-[0_18px_32px_rgba(0,0,0,0.4)] border border-white/[0.07]'
      : 'bg-white rounded-2xl shadow-[0_14px_26px_rgba(0,98,155,0.06)] border border-[#00629B]/[0.08]',
    cardHover: isDark ? 'hover:border-[#E2B866]/35' : 'hover:border-[#00629B]/30',
    heading: isDark ? 'text-[#F5F0E6]' : 'text-[#0B253A]',
    muted: isDark ? 'text-[#9E9990]' : 'text-[#5A748A]',
    divider: isDark ? 'divide-white/[0.06]' : 'divide-slate-100',
    borderSubtle: isDark ? 'border-white/[0.06]' : 'border-slate-100',
    hoverRow: isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-[#F3F8FC]/70',
    iconBadge: isDark
      ? 'w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-tl from-[#B68938] to-[#F2D591] text-[#09090B] flex items-center justify-center shadow-[0_4px_12px_rgba(226,184,102,0.28)] shrink-0'
      : 'w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-tl from-[#004A76] to-[#0073B5] text-[#F5B841] flex items-center justify-center shadow-[0_4px_12px_rgba(0,98,155,0.25)] shrink-0',
    primaryBtn: isDark
      ? 'bg-gradient-to-tl from-[#B68938] to-[#F2D591] text-[#09090B] font-bold shadow-[0_4px_12px_rgba(226,184,102,0.28)]'
      : 'bg-gradient-to-tl from-[#004A76] to-[#0073B5] text-white font-bold shadow-[0_4px_12px_rgba(0,98,155,0.28)]',
    primaryBtnIcon: isDark ? 'text-[#09090B]' : 'text-[#F5B841]',
    pillActive: isDark
      ? 'bg-gradient-to-tl from-[#B68938] to-[#F2D591] text-[#09090B] font-bold shadow-sm'
      : 'bg-[#00629B] text-white font-semibold shadow-sm',
    pillInactive: isDark
      ? 'bg-[#141519] text-[#9E9990] border border-white/[0.08] hover:text-[#F5F0E6]'
      : 'bg-white text-[#5A748A] border border-[#00629B]/10 hover:text-[#0B253A]',
    input: isDark
      ? 'bg-[#141519] border border-white/[0.08] text-[#F5F0E6] placeholder:text-[#9E9990]/60 focus:outline-none focus:ring-1 focus:ring-[#E2B866]'
      : 'bg-white border border-[#00629B]/15 text-[#0B253A] placeholder:text-[#5A748A]/60 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00629B]/30',
    accentText: isDark ? 'text-[#E2B866]' : 'text-[#00629B]',
    accentLink: isDark
      ? 'text-[#E2B866] hover:text-[#F2D591]'
      : 'text-[#00629B] hover:text-[#004A76]',
    incomeText: isDark ? 'text-emerald-400' : 'text-emerald-600',
    outcomeText: isDark ? 'text-rose-400' : 'text-rose-600',
    incomeIconBg: isDark
      ? 'bg-emerald-500/10 text-emerald-400'
      : 'bg-emerald-50 text-emerald-600',
    outcomeIconBg: isDark
      ? 'bg-rose-500/10 text-rose-400'
      : 'bg-rose-50 text-rose-600',
    tagBadge: isDark
      ? 'bg-white/[0.06] text-[#E2B866]'
      : 'bg-[#00629B]/10 text-[#00629B]',
    dueBadge: isDark
      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/25'
      : 'bg-amber-50 text-amber-700 border border-amber-200',
    posChip: isDark
      ? 'bg-[#141519] hover:bg-[#1B1C22] border border-white/[0.08] hover:border-[#E2B866]/40'
      : 'bg-white hover:bg-[#F3F8FC] shadow-[0_8px_16px_rgba(0,98,155,0.05)] border border-[#00629B]/10 hover:border-[#00629B]/35',
  };
}
