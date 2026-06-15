/* =========================================================
   Screens A — 首頁 / 測驗作答 / AI詳解·錯題
   (Babel scripts share one global scope: use ui.jsx globals directly,
    never re-declare them.)
   ========================================================= */

/* ---------------- 首頁 ---------------- */
function HomeScreen() {
  const { go } = useNav();
  const tools = [
    { icon: 'sparkles', tone: 'sky', title: 'AI 最佳詳解', desc: '整合前三名神級解法與步驟導圖', to: 'ai-explain' },
    { icon: 'chart', tone: 'violet', title: '錯題弱點分析', desc: 'AI 找出知識漏洞，推薦下一題', to: 'ai-explain' },
    { icon: 'bolt', tone: 'amber', title: '即時家教媒合', desc: '秒級呼叫認證老師微解說', to: 'tutor' },
    { icon: 'fire', tone: 'rose', title: '解題對戰 PK', desc: '好友衝榜挑戰與排行榜', to: 'social' }
  ];
  const toneTile = { sky:'bg-sky-100 text-sky-600', violet:'bg-violet-100 text-violet-600', amber:'bg-amber-100 text-amber-600', rose:'bg-rose-100 text-rose-600' };
  const creators = [
    { name: '王老師', subject: '民法', tone: 'sky', badge: { v: 'sky', icon: 'badge', t: '藍勾認證' }, rating: '4.9', students: '1.2萬', blurb: '逐題拆解請求權基礎，考點一次到位。' },
    { name: 'Amy', subject: '多益英文', tone: 'emerald', badge: { v: 'emerald', icon: 'checkCircle', t: '完課率 96%' }, rating: '4.8', students: '8,400', blurb: '高頻單字＋文法陷阱，聽力閱讀同步衝分。' },
    { name: '張榜首', subject: '國文寫作', tone: 'amber', badge: { v: 'amber', icon: 'star', t: '★ 4.9' }, rating: '4.9', students: '6,100', blurb: '作文結構模板，申論題拿分有架構。' }
  ];
  const stories = [
    { tag: '2025 · 醫事放射師', v: 'sky', quote: '錯題分析幫我抓出統計學弱點，考前 30 天救援模式直接讓我衝上榜。', name: '小綠', tone: 'sky' },
    { tag: '2025 · 社會工作師', v: 'emerald', quote: '申論題 AI 預評分超有用，知道結構哪裡缺分，補起來就上了。', name: '阿宏', tone: 'emerald' },
    { tag: '2025 · 高考會計', v: 'amber', quote: '微課程只買 IS-LM 那一段，省錢又精準，CP 值超高。', name: 'Ken', tone: 'amber' }
  ];

  return (
    <Screen active="home">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-slate-50 p-7 sm:p-10">
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="relative grid lg:grid-cols-[1.1fr_.9fr] gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-sky-100 px-3 py-1 text-xs font-bold text-sky-600 shadow-sm">
              <Icon name="sparkles" className="w-3.5 h-3.5" solid /> AI 驅動的學習生態圈
            </div>
            <h1 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.1]">
              錯在這裡，<span className="text-primary">贏在考場</span>
            </h1>
            <p className="mt-4 text-[17px] text-slate-600 leading-relaxed max-w-lg">
              海量考古題 × AI 最佳詳解 × 名師即時家教。一鍵找到「下一題該做什麼」，把弱點變成強項。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => go('quiz')}>開始免費刷題 <Icon name="arrowRight" className="w-5 h-5" /></Button>
              <Button size="lg" variant="outline" onClick={() => go('ai-explain')}><Icon name="sparkles" className="w-5 h-5 text-sky-500" /> 看 AI 詳解</Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              {[['320萬+','考古題庫'],['12萬+','認證詳解'],['4,800+','合作名師']].map(([n,l]) => (
                <div key={l}><div className="text-2xl font-black text-slate-900 font-display">{n}</div><div className="text-slate-500 font-medium">{l}</div></div>
              ))}
            </div>
          </div>
          <MediaPlaceholder className="h-64 lg:h-80" icon="cap" label="情境插圖 · 學生手機練題" />
        </div>
      </section>

      {/* QUICK TOOLS */}
      <div className="mt-10">
        <SectionHead eyebrow="Smart Tools" title="智慧學習工具" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map(t => (
            <button key={t.title} onClick={() => go(t.to)} className="text-left group">
              <Card className="h-full p-5 transition-all group-hover:shadow-soft group-hover:-translate-y-0.5 group-hover:border-sky-200">
                <div className={cn('grid place-items-center h-12 w-12 rounded-xl mb-4', toneTile[t.tone])}>
                  <Icon name={t.icon} className="w-6 h-6" />
                </div>
                <div className="font-bold text-slate-900 mb-1 flex items-center gap-1">{t.title}<Icon name="chevronRight" className="w-4 h-4 text-slate-300 group-hover:text-primary group-hover:translate-x-0.5 transition" /></div>
                <p className="text-sm text-slate-500 leading-relaxed">{t.desc}</p>
              </Card>
            </button>
          ))}
        </div>
      </div>

      {/* CREATORS */}
      <div className="mt-12">
        <SectionHead eyebrow="Top Creators" title="熱門詳解創作者" action="看戰力榜" onAction={() => go('teacher')} />
        <div className="grid md:grid-cols-3 gap-4">
          {creators.map(c => (
            <Card key={c.name} className="p-5">
              <div className="flex items-start gap-4">
                <Avatar name={c.name} tone={c.tone} size={56} />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-slate-900">{c.name} <span className="text-slate-400 font-medium text-sm">· {c.subject}</span></div>
                  <Badge variant={c.badge.v} className="mt-1.5"><Icon name={c.badge.icon} className="w-3.5 h-3.5" solid />{c.badge.t}</Badge>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">{c.blurb}</p>
              <Separator className="my-4" />
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 font-bold text-amber-500"><Icon name="star" className="w-4 h-4" solid />{c.rating}</span>
                <span className="text-slate-500">{c.students} 學生</span>
                <Button size="sm" variant="subtle" onClick={() => go('tutor')}>預約</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* SUCCESS STORIES */}
      <div className="mt-12">
        <SectionHead eyebrow="Success Stories" title="上榜心得" action="看更多" onAction={() => go('social')} />
        <div className="grid md:grid-cols-3 gap-4">
          {stories.map((s, i) => (
            <Card key={i} className="p-5 flex flex-col">
              <Badge variant={s.v} className="self-start">{s.tag}</Badge>
              <Icon name="chat" className="w-7 h-7 text-sky-200 mt-3" />
              <p className="mt-1 text-slate-700 leading-relaxed flex-1">「{s.quote}」</p>
              <div className="flex items-center gap-2.5 mt-4 pt-4 border-t border-border">
                <Avatar name={s.name} tone={s.tone} size={32} />
                <span className="text-sm text-slate-500 font-medium">摩友 · {s.name}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="mt-12 relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-600 to-sky-700 px-8 py-12 text-center text-white">
        <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -top-16 -right-10 h-56 w-56 rounded-full bg-sky-300/20 blur-2xl" />
        <div className="relative">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">準備好把弱點變強項了嗎？</h2>
          <p className="mt-2 text-sky-100">免費開始刷題，需要時再升級 Premium。</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <Button size="lg" variant="amber" onClick={() => go('pricing')}><Icon name="diamond" className="w-5 h-5" solid /> 看付費方案</Button>
            <Button size="lg" className="bg-white text-sky-700 hover:bg-sky-50" onClick={() => go('quiz')}>先免費試做</Button>
          </div>
        </div>
      </section>

      <footer className="mt-12 pt-8 border-t border-border flex flex-wrap gap-8 justify-between text-sm text-slate-500">
        <div className="max-w-xs">
          <div className="flex items-center gap-2 font-black text-slate-800"><span className="grid place-items-center h-7 w-7 rounded-md bg-primary text-white text-sm">題</span>題庫測驗網</div>
          <p className="mt-3 leading-relaxed">AI 驅動的考試題庫與知識變現平台。錯在這裡，贏在考場。</p>
        </div>
        <div className="flex gap-12">
          <div className="space-y-2"><div className="font-bold text-slate-700 mb-1">產品</div><div>測驗模式</div><div>AI 詳解</div><div>家教媒合</div></div>
          <div className="space-y-2"><div className="font-bold text-slate-700 mb-1">關於</div><div>關於我們</div><div>隱私權政策</div><div>使用手冊</div></div>
        </div>
      </footer>
    </Screen>
  );
}

/* ---------------- 測驗作答 ---------------- */
function QuizScreen() {
  const { go } = useNav();
  const [picked, setPicked] = useState('B');
  const opts = [
    { k: 'A', t: '無權代理之效力未定，經本人承認後對本人發生效力。' },
    { k: 'B', t: '無權代理人就其代理行為，對善意相對人不負任何損害賠償責任。' },
    { k: 'C', t: '相對人於本人未承認前，得撤回其意思表示。' },
    { k: 'D', t: '本人得對無權代理人之代理行為事後承認之。' }
  ];
  const sheet = Array.from({ length: 24 }, (_, i) => i + 1);

  return (
    <Screen active="quiz">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <nav className="flex items-center gap-1.5 text-sm text-slate-500" aria-label="麵包屑">
          高普考 <Icon name="chevronRight" className="w-3.5 h-3.5 text-slate-300" /> 民法
          <Icon name="chevronRight" className="w-3.5 h-3.5 text-slate-300" /> <span className="text-slate-700 font-semibold">113年試卷</span>
        </nav>
        <Badge variant="sky"><Icon name="clock" className="w-3.5 h-3.5" />循序模式 · 14:32</Badge>
      </div>

      <div className="flex items-center gap-3 mt-3">
        <span className="text-sm font-bold text-slate-700 whitespace-nowrap">第 8 / 40 題</span>
        <Progress value={20} className="flex-1" />
        <span className="text-sm font-semibold text-primary whitespace-nowrap">20%</span>
      </div>

      <div className="mt-6 grid lg:grid-cols-[1fr_260px] gap-6 items-start">
        <div className="space-y-5">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <Badge variant="sky"><Icon name="book" className="w-3.5 h-3.5" />單選題 · 2分</Badge>
              <div className="flex gap-1.5">
                <Button variant="ghost" size="sm" aria-label="收藏此題"><Icon name="bookmark" className="w-4 h-4" />收藏</Button>
                <Button variant="ghost" size="sm" aria-label="標記此題"><Icon name="flag" className="w-4 h-4" />標記</Button>
              </div>
            </div>
            <p className="mt-4 text-[17px] leading-[1.8] text-slate-800">
              下列關於「無權代理」之敘述，何者<strong className="text-rose-600 underline decoration-rose-300 decoration-2 underline-offset-2">錯誤</strong>？
            </p>
            <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="作答選項">
              {opts.map(o => {
                const on = picked === o.k;
                return (
                  <button key={o.k} role="radio" aria-checked={on} onClick={() => setPicked(o.k)}
                          className={cn('w-full flex items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all min-h-[56px]',
                            on ? 'border-primary bg-accent ring-1 ring-primary' : 'border-border hover:border-sky-300 hover:bg-sky-50/50')}>
                    <span className={cn('grid place-items-center h-9 w-9 rounded-lg font-bold shrink-0 transition',
                      on ? 'bg-primary text-white' : 'bg-secondary text-slate-600')}>
                      {on ? <Icon name="check" className="w-5 h-5" /> : o.k}
                    </span>
                    <span className="text-[15px] text-slate-700 leading-snug flex-1">{o.t}</span>
                    {on && <Badge variant="sky" className="shrink-0">已選</Badge>}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-emerald-600"><Icon name="checkCircle" className="w-5 h-5" solid /> 正解：B</div>
              <Badge variant="slate"><Icon name="users" className="w-3.5 h-3.5" />87% 考生答對</Badge>
            </div>
            <Separator className="my-4" />
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">免費 · 網友詳解</div>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              無權代理人對於善意之相對人，<strong className="text-slate-800">仍應負損害賠償責任</strong>（民法第110條），故 (B) 敘述錯誤。其餘選項皆為效力未定與承認、撤回之正確規定。
            </p>
          </Card>

          <Card className="p-6 border-sky-200 bg-gradient-to-br from-sky-50 to-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sky-700"><Icon name="sparkles" className="w-5 h-5" solid /> AI 最佳詳解</div>
              <Badge variant="sky"><Icon name="lock" className="w-3.5 h-3.5" />Premium</Badge>
            </div>
            <div className="mt-3 font-semibold text-slate-800">整合前三名神級詳解 ＋ 步驟思考導圖</div>
            <div className="mt-3 space-y-2 select-none" aria-hidden="true">
              <div className="h-3 rounded-full bg-slate-200 blur-[2px] w-[95%]" />
              <div className="h-3 rounded-full bg-slate-200 blur-[2px] w-[88%]" />
              <div className="h-3 rounded-full bg-slate-200 blur-[2px] w-[70%]" />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button onClick={() => go('ai-explain')}><Icon name="sparkles" className="w-4 h-4" /> 解鎖看 AI 詳解</Button>
              <Button variant="outline"><Icon name="diamond" className="w-4 h-4 text-sky-500" /> 用 20 鑽石解鎖本題</Button>
            </div>
          </Card>

          <Card className="p-5 border-amber-200 bg-amber-50 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-amber-100 text-amber-600 shrink-0"><Icon name="bolt" className="w-6 h-6" solid /></div>
              <div><div className="font-bold text-slate-900">看完還是卡關？</div><div className="text-sm text-slate-500">秒級媒合線上認證老師，5–15 分鐘微解說</div></div>
            </div>
            <Button variant="amber" onClick={() => go('tutor')}><Icon name="bolt" className="w-4 h-4" solid /> 即時呼叫老師</Button>
          </Card>

          <div className="flex items-center justify-between">
            <Button variant="outline"><Icon name="arrowLeft" className="w-4 h-4" /> 上一題</Button>
            <Button onClick={() => go('ai-explain')}>下一題 <Icon name="arrowRight" className="w-4 h-4" /></Button>
          </div>
        </div>

        <Card className="p-5 hidden lg:block sticky top-20">
          <div className="font-bold text-slate-900 mb-3">答題卡</div>
          <div className="grid grid-cols-5 gap-1.5">
            {sheet.map(n => {
              const answered = n < 8, marked = n === 3, current = n === 8;
              return (
                <div key={n} className={cn('grid place-items-center h-9 rounded-md text-[13px] font-bold border',
                  current ? 'bg-primary text-white border-primary ring-2 ring-sky-200' :
                  marked ? 'bg-amber-100 text-amber-700 border-amber-200' :
                  answered ? 'bg-sky-100 text-sky-700 border-sky-100' : 'bg-secondary text-slate-400 border-transparent')}>{n}</div>
              );
            })}
          </div>
          <div className="mt-4 space-y-1.5 text-xs text-slate-500">
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-sky-100 border border-sky-200" /> 已答</div>
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-amber-100 border border-amber-200" /> 標記待回顧</div>
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-primary" /> 目前題目</div>
          </div>
          <Button className="w-full mt-5" onClick={() => go('ai-explain')}><Icon name="chart" className="w-4 h-4" /> 交卷看分析</Button>
        </Card>
      </div>
    </Screen>
  );
}

/* ---------------- AI詳解·錯題 ---------------- */
function AiExplainScreen() {
  const { go } = useNav();
  const [tab, setTab] = useState('ai1');
  const ranks = [
    { k: 'ai1', name: 'GPT 最佳詳解', votes: '2,841', tag: '官方精選' },
    { k: 'ai2', name: '王老師 · 民法', votes: '1,930', tag: '藍勾認證' },
    { k: 'ai3', name: 'Claude 解法', votes: '1,204', tag: 'AI 模型' }
  ];
  const steps = [
    { t: '辨識爭點', d: '本題核心為無權代理人對善意相對人之「損害賠償責任」。' },
    { t: '定位法條', d: '民法第110條：無權代理人，對於善意之相對人，負損害賠償之責。' },
    { t: '逐項檢驗', d: '(A)(C)(D) 為效力未定、撤回、承認之正確規定；(B) 與110條相悖。' },
    { t: '得出結論', d: '故敘述錯誤者為 (B)，正解即選 (B)。' }
  ];
  const weak = [
    { name: '無權代理與表見代理', pct: 42, n: 28 },
    { name: '物權變動 · 善意取得', pct: 61, n: 19 },
    { name: '債之不履行', pct: 78, n: 12 }
  ];

  return (
    <Screen active="ai-explain">
      <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        <div className="space-y-5">
          <Card className="p-6">
            <div className="flex items-center gap-2 text-sm text-slate-500"><Badge variant="rose"><Icon name="x" className="w-3.5 h-3.5" />上次答錯</Badge> 高普考 · 民法 · 113年</div>
            <p className="mt-3 text-[17px] leading-[1.8] text-slate-800">下列關於「無權代理」之敘述，何者<strong className="text-rose-600">錯誤</strong>？正解為 <strong className="text-emerald-600">(B)</strong>。</p>
          </Card>

          <Card className="overflow-hidden">
            <div className="flex items-center justify-between gap-3 p-5 bg-gradient-to-r from-sky-600 to-sky-700 text-white">
              <div className="flex items-center gap-2.5 font-bold"><Icon name="sparkles" className="w-5 h-5" solid /> AI 最佳詳解</div>
              <Badge className="bg-white/20 text-white"><Icon name="checkCircle" className="w-3.5 h-3.5" solid /> 已解鎖</Badge>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-4 overflow-x-auto tabnav">
                {ranks.map((r, i) => (
                  <button key={r.k} onClick={() => setTab(r.k)}
                          className={cn('flex items-center gap-2 shrink-0 rounded-lg border px-3 h-10 text-sm font-semibold transition',
                            tab === r.k ? 'border-primary bg-accent text-sky-700' : 'border-border text-slate-500 hover:bg-secondary')}>
                    <span className={cn('grid place-items-center h-5 w-5 rounded-full text-[11px] text-white', i===0?'bg-amber-400':i===1?'bg-slate-400':'bg-orange-300')}>{i+1}</span>
                    {r.name}
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-secondary/60 p-4 mb-5 flex items-center justify-between">
                <Badge variant="sky">{ranks.find(r=>r.k===tab).tag}</Badge>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-500"><Icon name="heart" className="w-4 h-4 text-rose-400" solid /> {ranks.find(r=>r.k===tab).votes} 人覺得有幫助</span>
              </div>

              <div className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-3">步驟思考導圖 · Chain of Thought</div>
              <ol className="relative space-y-4 pl-8">
                <span className="absolute left-[11px] top-1 bottom-1 w-px bg-sky-200" />
                {steps.map((s, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-8 grid place-items-center h-6 w-6 rounded-full bg-primary text-white text-xs font-bold ring-4 ring-white">{i+1}</span>
                    <div className="font-bold text-slate-900">{s.t}</div>
                    <p className="text-sm text-slate-600 leading-relaxed mt-0.5">{s.d}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex items-center gap-3 flex-wrap">
                <Button variant="subtle" size="sm"><Icon name="heart" className="w-4 h-4" /> 有幫助</Button>
                <Button variant="ghost" size="sm"><Icon name="chat" className="w-4 h-4" /> 提出異議</Button>
                <Button variant="ghost" size="sm" className="ml-auto" onClick={() => go('tutor')}><Icon name="bolt" className="w-4 h-4 text-amber-500" /> 還是不懂？問老師</Button>
              </div>
            </div>
          </Card>

          <div>
            <SectionHead eyebrow="Question Graph" title="題目宇宙 · 下一題該做什麼" />
            <div className="grid sm:grid-cols-2 gap-4">
              {[['表見代理之成立要件','民法 · 中等',64],['無權處分與善意取得','民法 · 偏難',48]].map(([t,m,p]) => (
                <Card key={t} className="p-4 hover:border-sky-200 hover:shadow-soft transition cursor-pointer" onClick={() => go('quiz')}>
                  <div className="flex items-center justify-between"><Badge variant="slate">{m}</Badge><Icon name="arrowRight" className="w-4 h-4 text-slate-300" /></div>
                  <div className="font-semibold text-slate-800 mt-2">{t}</div>
                  <div className="flex items-center gap-2 mt-3 text-xs text-slate-500"><Icon name="users" className="w-3.5 h-3.5" /> {p}% 命中你的弱點</div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex items-center gap-2 font-bold text-slate-900"><Icon name="chart" className="w-5 h-5 text-sky-500" /> 錯題弱點分析</div>
            <p className="text-sm text-slate-500 mt-1">AI 依錯題紀錄找出知識漏洞</p>
            <div className="mt-4 space-y-4">
              {weak.map(w => (
                <div key={w.name}>
                  <div className="flex items-center justify-between text-sm mb-1.5"><span className="font-medium text-slate-700">{w.name}</span><span className="text-slate-400">{w.n} 題</span></div>
                  <Progress value={w.pct} barClass={w.pct < 50 ? 'bg-rose-500' : w.pct < 70 ? 'bg-amber-400' : 'bg-emerald-500'} />
                  <div className="text-xs text-slate-400 mt-1">正確率 {w.pct}%</div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-5" onClick={() => go('quiz')}><Icon name="fire" className="w-4 h-4" solid /> 針對弱點刷題</Button>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-amber-50 to-white border-amber-200">
            <div className="flex items-center gap-2 font-bold text-amber-700"><Icon name="clock" className="w-5 h-5" /> 考前 30 天救援</div>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">AI 自動排出最短提分路徑：高命中題型 × 最弱章節，每天 30 分鐘。</p>
            <Button variant="amber" className="w-full mt-4" onClick={() => go('pricing')}>啟動搶分計畫</Button>
          </Card>
        </div>
      </div>
    </Screen>
  );
}

window.SCREENS = Object.assign(window.SCREENS || {}, {
  home: HomeScreen, quiz: QuizScreen, 'ai-explain': AiExplainScreen
});
