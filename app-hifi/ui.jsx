/* =========================================================
   shadcn/ui primitives (sky theme) + Heroicons icon layer
   ========================================================= */
const { useState, useEffect, useRef, createContext, useContext } = React;

const cn = (...a) => a.filter(Boolean).join(' ');

/* ---------- Heroicons ----------
   Prefers react-icons/hi2 (window.Hi2); falls back to inline Heroicons v2
   outline paths so the UI renders even if the CDN is unavailable. */
const HERO_RI = {
  home:'HiOutlineHome', search:'HiOutlineMagnifyingGlass', bell:'HiOutlineBell',
  cart:'HiOutlineShoppingCart', sparkles:'HiOutlineSparkles', bolt:'HiOutlineBolt',
  trophy:'HiOutlineTrophy', film:'HiOutlineFilm', book:'HiOutlineBookOpen',
  cap:'HiOutlineAcademicCap', chart:'HiOutlineChartBar', fire:'HiOutlineFire',
  arrowRight:'HiOutlineArrowRight', arrowLeft:'HiOutlineArrowLeft', lock:'HiOutlineLockClosed',
  check:'HiOutlineCheck', checkCircle:'HiOutlineCheckCircle', star:'HiOutlineStar',
  x:'HiOutlineXMark', menu:'HiOutlineBars3', user:'HiOutlineUser', chevronRight:'HiOutlineChevronRight',
  dollar:'HiOutlineCurrencyDollar', gift:'HiOutlineGift', users:'HiOutlineUsers',
  clock:'HiOutlineClock', bulb:'HiOutlineLightBulb', shield:'HiOutlineShieldCheck',
  phone:'HiOutlineDevicePhoneMobile', desktop:'HiOutlineComputerDesktop', tablet:'HiOutlineDeviceTablet',
  eye:'HiOutlineEye', heart:'HiOutlineHeart', bookmark:'HiOutlineBookmark', flag:'HiOutlineFlag',
  plus:'HiOutlinePlus', minus:'HiOutlineMinus', trendUp:'HiOutlineArrowTrendingUp',
  filter:'HiOutlineAdjustmentsHorizontal', chat:'HiOutlineChatBubbleLeftRight', play:'HiOutlinePlay',
  badge:'HiOutlineCheckBadge', sound:'HiOutlineMicrophone', diamond:'HiOutlineSparkles'
};
const HERO_PATH = {
  home:'M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.5a.75.75 0 00.75.75h4.5a.75.75 0 00.75-.75V15a.75.75 0 01.75-.75h3a.75.75 0 01.75.75v5.25a.75.75 0 00.75.75h4.5a.75.75 0 00.75-.75V9.75M8.25 21h8.25',
  search:'M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z',
  bell:'M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0',
  cart:'M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z',
  sparkles:'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z',
  bolt:'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
  trophy:'M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0',
  film:'M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V18a2.25 2.25 0 00-2.25-2.25M21 18.375a1.125 1.125 0 01-1.125 1.125m1.125-1.125V18m0 .375a1.125 1.125 0 01-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0110.5 18.375m9.75-12.75c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m0-3.75h-7.5c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m9.75 0h-7.5',
  book:'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25',
  cap:'M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5',
  chart:'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z',
  fire:'M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1.001A3.75 3.75 0 0012 18z',
  arrowRight:'M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3',
  arrowLeft:'M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18',
  lock:'M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z',
  check:'M4.5 12.75l6 6 9-13.5',
  checkCircle:'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  star:'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z',
  x:'M6 18L18 6M6 6l12 12',
  menu:'M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5',
  user:'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z',
  chevronRight:'M8.25 4.5l7.5 7.5-7.5 7.5',
  dollar:'M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  gift:'M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z',
  users:'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z',
  clock:'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z',
  bulb:'M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18',
  shield:'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
  phone:'M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3',
  desktop:'M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25',
  tablet:'M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 002.25-2.25v-15a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 4.5v15a2.25 2.25 0 002.25 2.25z',
  eye:'M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
  heart:'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z',
  bookmark:'M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z',
  flag:'M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5',
  plus:'M12 4.5v15m7.5-7.5h-15',
  minus:'M19.5 12h-15',
  trendUp:'M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941',
  filter:'M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75',
  chat:'M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155',
  play:'M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z',
  badge:'M9 12.75l2.25 2.25 4.5-4.5m4.553-1.077a3.375 3.375 0 00-1.452-1.452 3.375 3.375 0 00-.475-1.978 3.375 3.375 0 00-2.622-1.27 3.375 3.375 0 00-1.978-.474 3.375 3.375 0 00-1.452-1.452 3.375 3.375 0 00-3.956 0A3.375 3.375 0 009.39 4.272a3.375 3.375 0 00-1.978.475 3.375 3.375 0 00-2.622 1.27 3.375 3.375 0 00-.475 1.977 3.375 3.375 0 00-1.452 1.452 3.375 3.375 0 000 3.956 3.375 3.375 0 001.452 1.452 3.375 3.375 0 00.475 1.978 3.375 3.375 0 002.622 1.27 3.375 3.375 0 001.978.474 3.375 3.375 0 001.452 1.452 3.375 3.375 0 003.956 0 3.375 3.375 0 001.452-1.452 3.375 3.375 0 001.978-.475 3.375 3.375 0 002.622-1.27 3.375 3.375 0 00.475-1.977 3.375 3.375 0 001.452-1.452 3.375 3.375 0 000-3.956z',
  sound:'M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z'
};
HERO_RI.diamond = 'HiOutlineSparkles';

function Icon({ name, className = 'w-5 h-5', solid = false, strokeWidth = 1.6, ...rest }) {
  const HI = window.Hi2;
  const riName = HERO_RI[name];
  if (HI && riName && HI[riName]) {
    const C = HI[riName];
    return <C className={className} {...rest} />;
  }
  const d = HERO_PATH[name];
  if (!d) return <span className={className} {...rest} />;
  return (
    <svg viewBox="0 0 24 24" fill={solid ? 'currentColor' : 'none'} stroke={solid ? 'none' : 'currentColor'}
         strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
         className={className} aria-hidden="true" {...rest}>
      <path d={d} />
    </svg>
  );
}

/* ---------- Button ---------- */
const BTN_BASE = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[.98] select-none';
const BTN_VARIANTS = {
  default: 'bg-primary text-primary-foreground shadow-sm hover:bg-sky-700',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-slate-200',
  outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
  ghost: 'hover:bg-accent hover:text-accent-foreground text-slate-600',
  subtle: 'bg-accent text-accent-foreground hover:bg-sky-200',
  destructive: 'bg-destructive text-destructive-foreground hover:bg-rose-700',
  amber: 'bg-amber-400 text-amber-900 shadow-sm hover:bg-amber-300',
  link: 'text-primary underline-offset-4 hover:underline'
};
const BTN_SIZES = { sm: 'h-9 px-3 text-sm', default: 'h-11 px-5 text-[15px]', lg: 'h-12 px-7 text-base', icon: 'h-10 w-10' };
function Button({ variant = 'default', size = 'default', className, as = 'button', ...props }) {
  const Comp = as;
  return <Comp className={cn(BTN_BASE, BTN_VARIANTS[variant], BTN_SIZES[size], className)} {...props} />;
}

/* ---------- Card ---------- */
const Card = ({ className, ...p }) => <div className={cn('rounded-xl border border-border bg-card text-card-foreground shadow-card', className)} {...p} />;
const CardHeader = ({ className, ...p }) => <div className={cn('flex flex-col gap-1.5 p-5', className)} {...p} />;
const CardTitle = ({ className, ...p }) => <h3 className={cn('font-bold leading-tight tracking-tight text-[17px]', className)} {...p} />;
const CardDescription = ({ className, ...p }) => <p className={cn('text-sm text-muted-foreground leading-relaxed', className)} {...p} />;
const CardContent = ({ className, ...p }) => <div className={cn('p-5 pt-0', className)} {...p} />;
const CardFooter = ({ className, ...p }) => <div className={cn('flex items-center p-5 pt-0', className)} {...p} />;

/* ---------- Badge ---------- */
const BADGE_VARIANTS = {
  default: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
  outline: 'border border-border text-slate-600 bg-background',
  sky: 'bg-sky-100 text-sky-700',
  amber: 'bg-amber-100 text-amber-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  rose: 'bg-rose-100 text-rose-700',
  slate: 'bg-slate-100 text-slate-600'
};
function Badge({ variant = 'default', className, ...p }) {
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold leading-5', BADGE_VARIANTS[variant], className)} {...p} />;
}

/* ---------- Input ---------- */
const Input = ({ className, ...p }) => (
  <input className={cn('flex h-11 w-full rounded-md border border-input bg-background px-3.5 py-2 text-[15px] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-transparent transition', className)} {...p} />
);

/* ---------- Avatar ---------- */
function Avatar({ name = '', size = 40, tone = 'sky', className, src }) {
  const tones = {
    sky: 'bg-sky-100 text-sky-700', amber: 'bg-amber-100 text-amber-700',
    emerald: 'bg-emerald-100 text-emerald-700', rose: 'bg-rose-100 text-rose-700',
    slate: 'bg-slate-200 text-slate-600', violet: 'bg-violet-100 text-violet-700'
  };
  const initials = name.replace(/[·\s].*$/, '').slice(0, 2) || '?';
  return (
    <div className={cn('flex items-center justify-center rounded-full font-bold ring-2 ring-white shadow-sm overflow-hidden shrink-0', tones[tone], className)}
         style={{ width: size, height: size, fontSize: size * 0.4 }} role="img" aria-label={name || '頭像'}>
      {src ? <img src={src} alt="" className="w-full h-full object-cover" /> : initials}
    </div>
  );
}

/* ---------- Progress ---------- */
function Progress({ value = 0, className, barClass = 'bg-primary' }) {
  return (
    <div className={cn('h-2.5 w-full overflow-hidden rounded-full bg-slate-200', className)} role="progressbar"
         aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn('h-full rounded-full transition-all duration-500', barClass)} style={{ width: value + '%' }} />
    </div>
  );
}

/* ---------- Separator ---------- */
const Separator = ({ className }) => <div className={cn('h-px w-full bg-border', className)} />;

/* ---------- Tabs (controlled, segmented) ---------- */
function Tabs({ tabs, value, onChange, className }) {
  return (
    <div className={cn('inline-flex items-center rounded-lg bg-secondary p-1 gap-1', className)} role="tablist">
      {tabs.map(t => {
        const active = t.value === value;
        return (
          <button key={t.value} role="tab" aria-selected={active} onClick={() => onChange(t.value)}
                  className={cn('inline-flex items-center gap-1.5 rounded-md px-3.5 h-9 text-sm font-semibold transition-all',
                    active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800')}>
            {t.icon && <Icon name={t.icon} className="w-4 h-4" />}{t.label}
          </button>
        );
      })}
    </div>
  );
}

/* image / illustration placeholder with subtle sky gradient */
function MediaPlaceholder({ className, label, icon = 'sparkles', ratio }) {
  return (
    <div className={cn('relative flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-sky-100 via-sky-50 to-slate-100 border border-sky-100', className)}
         style={ratio ? { aspectRatio: ratio } : undefined} role="img" aria-label={label || '插圖'}>
      <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(14,165,233,.18), transparent 45%), radial-gradient(circle at 80% 70%, rgba(2,132,199,.14), transparent 40%)' }} />
      <div className="relative flex flex-col items-center gap-2 text-sky-400">
        <Icon name={icon} className="w-9 h-9" strokeWidth={1.4} />
        {label && <span className="text-xs font-semibold text-sky-500/80">{label}</span>}
      </div>
    </div>
  );
}

/* ---------- Navigation context (provided by the shell) ---------- */
const NavContext = createContext({ screen: 'home', go: () => {} });
const useNav = () => useContext(NavContext);

/* ---------- Product top app bar ---------- */
const NAV_LINKS = [
  { id: 'quiz', label: '測驗' },
  { id: 'ai-explain', label: 'AI詳解' },
  { id: 'tutor', label: '家教' },
  { id: 'courses', label: '課程' },
  { id: 'marketplace', label: '商城' },
  { id: 'social', label: '社群' }
];
function AppBar({ active }) {
  const { go } = useNav();
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-border bg-white/85 backdrop-blur-md px-4 sm:px-6 h-16">
      <button className="lg:hidden grid place-items-center h-10 w-10 -ml-1 rounded-md hover:bg-accent text-slate-600" aria-label="開啟主選單">
        <Icon name="menu" className="w-6 h-6" />
      </button>
      <button onClick={() => go('home')} className="flex items-center gap-2.5 shrink-0" aria-label="題庫測驗網 首頁">
        <span className="grid place-items-center h-9 w-9 rounded-lg bg-primary text-white font-black text-lg shadow-pop" aria-hidden="true">題</span>
        <span className="font-black text-[17px] tracking-tight hidden sm:block">題庫測驗網</span>
      </button>
      <nav className="hidden lg:flex items-center gap-1 ml-2" aria-label="主選單">
        {NAV_LINKS.map(l => (
          <button key={l.id} onClick={() => go(l.id)}
                  className={cn('px-3 h-9 rounded-md text-[15px] font-semibold transition-colors',
                    active === l.id ? 'text-primary bg-accent' : 'text-slate-600 hover:text-slate-900 hover:bg-secondary')}>
            {l.label}
          </button>
        ))}
      </nav>
      <label className="hidden md:flex items-center gap-2 flex-1 max-w-sm ml-auto h-10 rounded-full border border-input px-4 text-slate-400 bg-secondary/60 focus-within:ring-2 focus-within:ring-ring focus-within:bg-white transition">
        <Icon name="search" className="w-4 h-4 shrink-0" />
        <input className="bg-transparent outline-none text-sm text-slate-700 w-full placeholder:text-slate-400" placeholder="搜尋試卷、題目、老師…" aria-label="全站搜尋" />
      </label>
      <div className="flex items-center gap-2 sm:gap-3 ml-auto md:ml-0">
        <Badge variant="amber" className="hidden sm:inline-flex h-8 px-3 gap-1.5 rounded-full text-[13px]">
          <Icon name="diamond" className="w-3.5 h-3.5" solid />1,250
        </Badge>
        <button className="relative grid place-items-center h-10 w-10 rounded-full hover:bg-accent text-slate-600" aria-label="通知">
          <Icon name="bell" className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>
        <Avatar name="我" tone="sky" size={36} />
      </div>
    </header>
  );
}

/* ---------- Mobile bottom tab bar ---------- */
const TAB_ITEMS = [
  { id: 'home', label: '首頁', icon: 'home' },
  { id: 'quiz', label: '測驗', icon: 'book' },
  { id: 'ai-explain', label: 'AI', icon: 'sparkles' },
  { id: 'social', label: '社群', icon: 'trophy' },
  { id: 'cart', label: '購物車', icon: 'cart' }
];
function TabBar({ active }) {
  const { go } = useNav();
  return (
    <nav className="sticky bottom-0 z-20 grid grid-cols-5 border-t border-border bg-white/95 backdrop-blur px-1 lg:hidden" aria-label="底部導覽">
      {TAB_ITEMS.map(t => {
        const on = active === t.id;
        return (
          <button key={t.id} onClick={() => go(t.id)}
                  className={cn('flex flex-col items-center justify-center gap-1 py-2 min-h-[56px] text-[11px] font-semibold transition-colors',
                    on ? 'text-primary' : 'text-slate-400')}>
            <Icon name={t.icon} className="w-6 h-6" solid={on} strokeWidth={1.7} />{t.label}
          </button>
        );
      })}
    </nav>
  );
}

/* shared page wrapper inside the device frame */
function Screen({ children, active, padded = true }) {
  return (
    <div className="flex min-h-full flex-col bg-background">
      <AppBar active={active} />
      <main className={cn('flex-1', padded && 'px-4 sm:px-6 lg:px-8 py-6 sm:py-8')}>
        <div className="mx-auto w-full max-w-6xl animate-fadeUp">{children}</div>
      </main>
      <TabBar active={active} />
    </div>
  );
}

/* small labelled section header */
function SectionHead({ eyebrow, title, action, onAction }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-4">
      <div>
        {eyebrow && <div className="text-xs font-bold uppercase tracking-[0.14em] text-sky-600 mb-1">{eyebrow}</div>}
        <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">{title}</h2>
      </div>
      {action && <Button variant="ghost" size="sm" className="shrink-0 text-primary" onClick={onAction}>{action}<Icon name="arrowRight" className="w-4 h-4" /></Button>}
    </div>
  );
}

Object.assign(window, {
  cn, Icon, Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
  Badge, Input, Avatar, Progress, Separator, Tabs, MediaPlaceholder,
  NavContext, useNav, AppBar, TabBar, Screen, SectionHead, NAV_LINKS
});
