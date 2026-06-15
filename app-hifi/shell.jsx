/* =========================================================
   App shell: hash-based router for the responsive site
   ========================================================= */
const { useState: useStateS, useEffect: useEffectS } = React;

const SCREEN_LIST = [
  { id: 'home',        label: '首頁',        icon: 'home',    group: '導流' },
  { id: 'quiz',        label: '測驗作答',    icon: 'book',    group: '核心' },
  { id: 'ai-explain',  label: 'AI詳解·錯題', icon: 'sparkles',group: '核心' },
  { id: 'tutor',       label: '家教媒合',    icon: 'bolt',    group: '媒合' },
  { id: 'teacher',     label: '師資戰力榜',  icon: 'trophy',  group: '媒合' },
  { id: 'courses',     label: '微課程商城',  icon: 'film',    group: '電商' },
  { id: 'marketplace', label: '二手商城',    icon: 'book',    group: '電商' },
  { id: 'social',      label: '排行·對戰',   icon: 'fire',    group: '社群' },
  { id: 'pricing',     label: '付費方案',    icon: 'diamond', group: '電商' },
  { id: 'cart',        label: '購物車',      icon: 'cart',    group: '電商' }
];

const screenFromHash = () => {
  const id = (window.location.hash || '').replace(/^#\/?/, '');
  return SCREEN_LIST.some(s => s.id === id) ? id : 'home';
};

function ProtoShell() {
  const [screen, setScreen] = useStateS(screenFromHash());

  // keep the URL hash in sync so every screen is a shareable, bookmarkable link
  useEffectS(() => {
    const h = () => setScreen(screenFromHash());
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);

  // swap inline Heroicons -> react-icons once the CDN module resolves
  const [, bumpIcons] = useStateS(0);
  useEffectS(() => {
    const h = () => bumpIcons(t => t + 1);
    window.addEventListener('icons-ready', h);
    return () => window.removeEventListener('icons-ready', h);
  }, []);

  const go = (id) => {
    if (window.location.hash !== `#/${id}`) window.location.hash = `/${id}`;
    else setScreen(id);
    window.scrollTo(0, 0);
  };

  const Comp = (window.SCREENS || {})[screen];

  return (
    <NavContext.Provider value={{ screen, go }}>
      <div className="min-h-screen bg-background">
        {Comp ? <Comp /> : <Placeholder id={screen} />}
      </div>
    </NavContext.Provider>
  );
}

function Placeholder({ id }) {
  return (
    <Screen active={id}>
      <div className="grid place-items-center py-24 text-center">
        <div className="flex flex-col items-center gap-3">
          <Icon name="sparkles" className="w-10 h-10 text-sky-300" />
          <p className="text-slate-400 font-semibold">畫面「{id}」建構中…</p>
        </div>
      </div>
    </Screen>
  );
}

/* ---- boot immediately (icons are a progressive enhancement) ---- */
ReactDOM.createRoot(document.getElementById('root')).render(<ProtoShell />);
