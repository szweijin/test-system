/* =========================================================
   Screens B — 家教媒合 / 師資戰力榜 / 微課程商城
   ========================================================= */

/* ---------------- 家教媒合 ---------------- */
function TutorScreen() {
  const { go } = useNav();
  const [mode, setMode] = useState('flash');
  const matches = [
    { name: '陳老師', subject: '民法 · 物權', tone: 'sky', score: 96, rate: 'NT$80/題', resp: '平均 40 秒回應', online: true, tags: ['藍勾認證', '解題 2,400+'] },
    { name: '林老師', subject: '民法 · 債編', tone: 'violet', score: 93, rate: 'NT$350/15分', resp: '平均 1 分回應', online: true, tags: ['完課率 95%', '榜首'] },
    { name: 'Joyce', subject: '民法 · 總則', tone: 'emerald', score: 90, rate: 'NT$70/題', resp: '平均 2 分回應', online: false, tags: ['新銳扶持', '回覆快'] }
  ];
  const flow = [
    { icon: 'chat', t: '描述需求', d: '貼上卡關題目或選擇章節' },
    { icon: 'filter', t: '系統篩選', d: 'AI 依戰力榜配對老師' },
    { icon: 'users', t: '推薦前三名', d: '比較評分與報價' },
    { icon: 'dollar', t: '價金信託', d: '款項先入第三方託管' },
    { icon: 'play', t: '即時教學', d: '白板＋語音微解說' },
    { icon: 'shield', t: '確認撥款', d: '完課確認後撥款給老師' }
  ];

  return (
    <Screen active="tutor">
      {/* hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 via-white to-sky-50 border border-amber-100 p-7 sm:p-9">
        <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-6 items-center">
          <div>
            <Badge variant="amber"><Icon name="bolt" className="w-3.5 h-3.5" solid /> 教育界的即時媒合</Badge>
            <h1 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-900">卡關 5 分鐘，<br className="hidden sm:block" />秒級呼叫認證老師</h1>
            <p className="mt-3 text-slate-600 leading-relaxed max-w-md">不必買整套課程。按題計費或按時計費，5–15 分鐘微解說，把這一題徹底弄懂。</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button size="lg" variant="amber"><Icon name="bolt" className="w-5 h-5" solid /> 立即發起呼叫</Button>
              <Button size="lg" variant="outline" onClick={() => go('teacher')}><Icon name="trophy" className="w-5 h-5 text-amber-500" /> 看師資戰力榜</Button>
            </div>
          </div>
          <Card className="p-5 bg-white/80 backdrop-blur">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">線上老師</div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1"><span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" /><span className="text-2xl font-black font-display text-slate-900">128</span><span className="text-slate-500 text-sm ml-1">位待命中</span></div>
              <div className="flex -space-x-2">{['陳','林','王','黃'].map((n,i)=><Avatar key={i} name={n} tone={['sky','violet','emerald','amber'][i]} size={32} />)}</div>
            </div>
            <Separator className="my-4" />
            <div className="grid grid-cols-2 gap-3 text-center">
              <div><div className="text-xl font-black text-slate-900 font-display">42<span className="text-sm">秒</span></div><div className="text-xs text-slate-500">平均媒合</div></div>
              <div><div className="text-xl font-black text-slate-900 font-display">4.9★</div><div className="text-xs text-slate-500">教學評分</div></div>
            </div>
          </Card>
        </div>
      </section>

      {/* matched teachers */}
      <div className="mt-10">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-sky-600 mb-1">Top Matches</div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">為「民法 · 無權代理」推薦</h2>
          </div>
          <Tabs value={mode} onChange={setMode} tabs={[{value:'flash',label:'按題計費',icon:'bolt'},{value:'hourly',label:'按時計費',icon:'clock'}]} />
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {matches.map((m, i) => (
            <Card key={m.name} className={cn('p-5 relative', i===0 && 'ring-2 ring-amber-300')}>
              {i===0 && <Badge variant="amber" className="absolute -top-2.5 left-5"><Icon name="star" className="w-3 h-3" solid /> 最佳配對</Badge>}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar name={m.name} tone={m.tone} size={52} />
                  {m.online && <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-slate-900">{m.name}</div>
                  <div className="text-sm text-slate-500">{m.subject}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-primary font-display">{m.score}</div>
                  <div className="text-[10px] text-slate-400 font-semibold">戰力分</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">{m.tags.map(t => <Badge key={t} variant="slate">{t}</Badge>)}</div>
              <Separator className="my-4" />
              <div className="flex items-center justify-between text-sm">
                <div><div className="font-bold text-slate-900">{m.rate}</div><div className="text-xs text-emerald-600 flex items-center gap-1"><Icon name="bolt" className="w-3 h-3" solid />{m.resp}</div></div>
                <Button size="sm" variant={i===0?'amber':'default'}>{mode==='flash'?'呼叫':'預約'}</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* trust + flow */}
      <div className="mt-12 grid lg:grid-cols-[1fr_300px] gap-6 items-start">
        <Card className="p-6">
          <SectionHead eyebrow="How it works" title="媒合到撥款，全程託管保障" />
          <div className="grid sm:grid-cols-3 gap-y-6 gap-x-4">
            {flow.map((f, i) => (
              <div key={f.t} className="flex gap-3">
                <div className="relative">
                  <div className="grid place-items-center h-10 w-10 rounded-xl bg-accent text-sky-600 shrink-0"><Icon name={f.icon} className="w-5 h-5" /></div>
                </div>
                <div><div className="text-xs font-bold text-sky-500">STEP {i+1}</div><div className="font-bold text-slate-900 text-sm">{f.t}</div><div className="text-xs text-slate-500 mt-0.5 leading-relaxed">{f.d}</div></div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5 bg-gradient-to-br from-emerald-50 to-white border-emerald-200">
          <div className="flex items-center gap-2 font-bold text-emerald-700"><Icon name="shield" className="w-5 h-5" solid /> 價金信託保護</div>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">款項暫存第三方託管帳戶，完課確認後才撥款，杜絕教學不實或惡意欠費。</p>
          <div className="mt-4 space-y-2">
            {['老師實拿 80–85%','平台佣金 15–20%','KYC 實名認證'].map(t => (
              <div key={t} className="flex items-center gap-2 text-sm text-slate-700"><Icon name="check" className="w-4 h-4 text-emerald-500" />{t}</div>
            ))}
          </div>
        </Card>
      </div>
    </Screen>
  );
}

/* ---------------- 師資戰力榜 ---------------- */
function TeacherScreen() {
  const { go } = useNav();
  const [subject, setSubject] = useState('all');
  const podium = [
    { rank: 2, name: '林老師', subject: '民法', tone: 'violet', score: 94 },
    { rank: 1, name: '王老師', subject: '民法', tone: 'sky', score: 97 },
    { rank: 3, name: 'Amy', subject: '多益', tone: 'emerald', score: 92 }
  ];
  const board = [
    { rank: 4, name: '張榜首', subject: '國文寫作', tone: 'amber', score: 91, trend: '+2', students: '6,100', win: '解題品質 9.4' },
    { rank: 5, name: '黃老師', subject: '行政法', tone: 'rose', score: 89, trend: '0', students: '4,300', win: 'AI 正確率 96%' },
    { rank: 6, name: 'Kevin', subject: '會計', tone: 'sky', score: 88, trend: '+5', students: '3,900', win: '回覆速度 4.9', isNew: true },
    { rank: 7, name: '吳老師', subject: '經濟學', tone: 'violet', score: 86, trend: '-1', students: '3,200', win: '學生好評 95%' },
    { rank: 8, name: 'Sara', subject: '英文', tone: 'emerald', score: 85, trend: '+1', students: '2,800', win: '完課率 93%' }
  ];
  const weights = [['解題品質',35,'sky'],['學生評價',25,'violet'],['AI 正確率',20,'emerald'],['接案完成率',10,'amber'],['回覆速度',10,'rose']];
  const toneBar = { sky:'bg-sky-500', violet:'bg-violet-500', emerald:'bg-emerald-500', amber:'bg-amber-400', rose:'bg-rose-400' };
  const filters = [{value:'all',label:'全部'},{value:'law',label:'法律'},{value:'eng',label:'英文'},{value:'acc',label:'會計'}];

  return (
    <Screen active="teacher">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-sky-600 mb-1">Teacher Power Ranking</div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 flex items-center gap-2"><Icon name="trophy" className="w-7 h-7 text-amber-400" solid /> 師資戰力榜</h1>
        </div>
        <Tabs value={subject} onChange={setSubject} tabs={filters} />
      </div>

      {/* podium */}
      <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4 items-end">
        {podium.map(p => {
          const first = p.rank === 1;
          return (
            <Card key={p.name} className={cn('p-4 sm:p-5 text-center relative', first ? 'bg-gradient-to-b from-sky-50 to-white border-sky-200 ring-2 ring-sky-200' : '')}
                  style={{ marginTop: first ? 0 : 20 }}>
              <div className={cn('mx-auto grid place-items-center rounded-full font-black mb-2', first ? 'h-9 w-9 bg-amber-400 text-white text-lg' : 'h-7 w-7 bg-slate-200 text-slate-600')}>{p.rank}</div>
              <Avatar name={p.name} tone={p.tone} size={first ? 64 : 52} className="mx-auto" />
              <div className="font-bold text-slate-900 mt-2 text-sm sm:text-base">{p.name}</div>
              <div className="text-xs text-slate-500">{p.subject}</div>
              <div className={cn('mt-2 font-black font-display', first ? 'text-2xl text-primary' : 'text-xl text-slate-700')}>{p.score}</div>
              {first && <Badge variant="amber" className="mt-1"><Icon name="badge" className="w-3 h-3" solid /> 本月冠軍</Badge>}
            </Card>
          );
        })}
      </div>

      <div className="mt-8 grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        {/* ranking list */}
        <Card className="overflow-hidden">
          <div className="px-5 py-3 bg-secondary/60 text-xs font-bold text-slate-500 grid grid-cols-[40px_1fr_auto] gap-3 items-center">
            <span>#</span><span>老師</span><span>戰力分</span>
          </div>
          {board.map(b => (
            <div key={b.name} className="px-5 py-3.5 grid grid-cols-[40px_1fr_auto] gap-3 items-center border-t border-border hover:bg-sky-50/40 transition">
              <span className="font-black text-slate-400 font-display">{b.rank}</span>
              <div className="flex items-center gap-3 min-w-0">
                <Avatar name={b.name} tone={b.tone} size={40} />
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">{b.name} {b.isNew && <Badge variant="emerald" className="px-1.5">新銳扶持</Badge>}</div>
                  <div className="text-xs text-slate-500">{b.subject} · {b.students} 學生 · {b.win}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={cn('text-xs font-bold flex items-center gap-0.5', b.trend.startsWith('+') ? 'text-emerald-600' : b.trend.startsWith('-') ? 'text-rose-500' : 'text-slate-400')}>
                  {b.trend.startsWith('+') && <Icon name="trendUp" className="w-3.5 h-3.5" />}{b.trend !== '0' ? b.trend : '—'}
                </span>
                <span className="text-lg font-black text-slate-900 font-display w-9 text-right">{b.score}</span>
                <Button size="sm" variant="outline" onClick={() => go('tutor')}>預約</Button>
              </div>
            </div>
          ))}
        </Card>

        {/* scoring model */}
        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex items-center gap-2 font-bold text-slate-900"><Icon name="chart" className="w-5 h-5 text-sky-500" /> 戰力分組成</div>
            <p className="text-sm text-slate-500 mt-1">數據驅動，綁定內容品質</p>
            <div className="mt-4 space-y-3">
              {weights.map(([t,p,c]) => (
                <div key={t}>
                  <div className="flex items-center justify-between text-sm mb-1"><span className="text-slate-700 font-medium">{t}</span><span className="font-bold text-slate-900">{p}%</span></div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden"><div className={cn('h-full rounded-full', toneBar[c])} style={{width: p*2.6+'%'}} /></div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5 bg-gradient-to-br from-sky-50 to-white border-sky-200">
            <div className="flex items-center gap-2 font-bold text-sky-700"><Icon name="bulb" className="w-5 h-5" /> 新銳扶持係數</div>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">新教師前 30 天額外曝光加成，解決冷啟動，潛力老師也能被看見。</p>
          </Card>
        </div>
      </div>
    </Screen>
  );
}

/* ---------------- 微課程商城 ---------------- */
function CoursesScreen() {
  const { go } = useNav();
  const [cat, setCat] = useState('all');
  const cats = [{value:'all',label:'全部'},{value:'law',label:'法律'},{value:'econ',label:'經濟'},{value:'eng',label:'英文'},{value:'acc',label:'會計'}];
  const featured = {
    title: '經濟學 IS-LM 模型 · 完整拆解', teacher: '吳老師', tone: 'violet', rating: '4.9', students: '2,140',
    chapters: [
      { t: 'IS 曲線的推導與意義', min: 12, price: 0, free: true },
      { t: 'LM 曲線與貨幣市場', min: 15, price: 150 },
      { t: '均衡與財政／貨幣政策', min: 18, price: 150 },
      { t: '考古題實戰 5 題', min: 22, price: 200 }
    ]
  };
  const courses = [
    { t: '5 分鐘搞懂無權代理', teacher: '王老師', tone: 'sky', min: 8, price: 60, tag: '微課', rating: '4.9' },
    { t: '多益必考 800 單字衝刺', teacher: 'Amy', tone: 'emerald', min: 45, price: 320, tag: '組合包', rating: '4.8' },
    { t: '會計學 · 合併報表速成', teacher: 'Kevin', tone: 'amber', min: 60, price: 480, tag: '完整課', rating: '4.7' },
    { t: '申論題結構模板課', teacher: '張榜首', tone: 'rose', min: 30, price: 240, tag: '微課', rating: '4.9' }
  ];

  return (
    <Screen active="courses">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-sky-600 mb-1">Micro Courses</div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">微課程商城</h1>
          <p className="text-slate-500 mt-1 text-sm">只買需要的章節，按需付費，不必整套打包。</p>
        </div>
        <Tabs value={cat} onChange={setCat} tabs={cats} className="overflow-x-auto" />
      </div>

      {/* featured course with chapter list */}
      <Card className="mt-6 overflow-hidden lg:grid lg:grid-cols-[1.1fr_1fr]">
        <div className="relative">
          <MediaPlaceholder className="h-52 lg:h-full rounded-none" icon="play" label="課程預覽" />
          <Badge variant="amber" className="absolute top-4 left-4"><Icon name="fire" className="w-3 h-3" solid /> 本週熱門</Badge>
          <button className="absolute inset-0 grid place-items-center group" aria-label="播放預覽">
            <span className="grid place-items-center h-16 w-16 rounded-full bg-white/90 text-sky-600 shadow-pop group-hover:scale-105 transition"><Icon name="play" className="w-7 h-7 ml-1" solid /></span>
          </button>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 text-sm">
            <Avatar name={featured.teacher} tone={featured.tone} size={28} /><span className="font-semibold text-slate-700">{featured.teacher}</span>
            <span className="flex items-center gap-0.5 text-amber-500 font-bold ml-1"><Icon name="star" className="w-4 h-4" solid />{featured.rating}</span>
            <span className="text-slate-400">· {featured.students} 人</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-2">{featured.title}</h2>
          <div className="mt-4 space-y-1.5">
            {featured.chapters.map((c, i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 hover:border-sky-200 transition">
                <span className="grid place-items-center h-7 w-7 rounded-md bg-secondary text-slate-500 text-xs font-bold shrink-0">{i+1}</span>
                <div className="min-w-0 flex-1"><div className="text-sm font-medium text-slate-800 truncate">{c.t}</div><div className="text-xs text-slate-400 flex items-center gap-1"><Icon name="clock" className="w-3 h-3" />{c.min} 分鐘</div></div>
                {c.free ? <Badge variant="emerald">免費試看</Badge> : <span className="text-sm font-bold text-slate-900">NT${c.price}</span>}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-5">
            <Button className="flex-1" onClick={() => go('cart')}><Icon name="cart" className="w-4 h-4" /> 全部加入 NT$500</Button>
            <Button variant="outline">單章購買</Button>
          </div>
        </div>
      </Card>

      {/* course grid */}
      <div className="mt-10">
        <SectionHead eyebrow="More Courses" title="更多微課程" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {courses.map(c => (
            <Card key={c.t} className="overflow-hidden group cursor-pointer hover:shadow-soft transition">
              <div className="relative">
                <MediaPlaceholder className="h-32 rounded-none" icon="film" />
                <Badge variant="sky" className="absolute top-2.5 left-2.5">{c.tag}</Badge>
                <span className="absolute bottom-2.5 right-2.5 rounded-md bg-slate-900/70 text-white text-[11px] font-semibold px-1.5 py-0.5 flex items-center gap-1"><Icon name="clock" className="w-3 h-3" />{c.min}分</span>
              </div>
              <div className="p-4">
                <div className="font-bold text-slate-900 text-[15px] leading-snug line-clamp-2 min-h-[42px]">{c.t}</div>
                <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-500"><Avatar name={c.teacher} tone={c.tone} size={20} />{c.teacher}<span className="flex items-center gap-0.5 text-amber-500 font-bold ml-auto"><Icon name="star" className="w-3.5 h-3.5" solid />{c.rating}</span></div>
                <Separator className="my-3" />
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-900 font-display">NT${c.price}</span>
                  <Button size="sm" variant="subtle" onClick={() => go('cart')}><Icon name="cart" className="w-4 h-4" /></Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Screen>
  );
}

window.SCREENS = Object.assign(window.SCREENS || {}, {
  tutor: TutorScreen, teacher: TeacherScreen, courses: CoursesScreen
});
