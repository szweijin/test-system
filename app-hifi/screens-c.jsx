/* =========================================================
   Screens C — 二手商城 / 排行·對戰 / 付費方案 / 購物車
   ========================================================= */

/* ---------------- 二手商城 ---------------- */
function MarketplaceScreen() {
  const { go } = useNav();
  const [cat, setCat] = useState('all');
  const cats = [{value:'all',label:'全部'},{value:'book',label:'二手書'},{value:'note',label:'學長姐筆記'},{value:'course',label:'函授轉售'}];
  const items = [
    { t: '高普考民法總則 · 講義（9成新）', kind: '二手書', tone: 'sky', price: 280, orig: 650, seller: '小綠', rating: '4.9', cond: '9成新', icon: 'book' },
    { t: '113 醫放國考 整理筆記（全）', kind: '學長姐筆記', tone: 'violet', price: 350, orig: 0, seller: '阿宏', rating: '5.0', cond: '電子檔', icon: 'bookmark' },
    { t: '經濟學函授 · 剩餘 80 天', kind: '函授轉售', tone: 'amber', price: 3200, orig: 12000, seller: 'Ken', rating: '4.8', cond: '序號保證', icon: 'film', trust: true },
    { t: '會計學原文書（B5 筆記版）', kind: '二手書', tone: 'emerald', price: 420, orig: 980, seller: 'Sara', rating: '4.7', cond: '8成新', icon: 'book' },
    { t: '行政法體系表 + 考點卡', kind: '學長姐筆記', tone: 'rose', price: 180, orig: 0, seller: '黃同學', rating: '4.9', cond: '電子檔', icon: 'bookmark' },
    { t: '英文函授 · 剩餘 120 天', kind: '函授轉售', tone: 'sky', price: 4500, orig: 15000, seller: 'Joyce', rating: '5.0', cond: '序號保證', icon: 'film', trust: true }
  ];

  return (
    <Screen active="marketplace">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-sky-50 border border-emerald-100 p-7 sm:p-9">
        <div className="grid lg:grid-cols-[1.3fr_.7fr] gap-6 items-center">
          <div>
            <Badge variant="emerald"><Icon name="book" className="w-3.5 h-3.5" /> 知識循環經濟</Badge>
            <h1 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-900">考完別閒置，<br className="hidden sm:block" />二手知識再流通</h1>
            <p className="mt-3 text-slate-600 leading-relaxed max-w-md">掃 ISBN 一鍵上架二手書、學長姐筆記與函授課程。賣方實拿 90%，價金信託防詐騙。</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700"><Icon name="plus" className="w-5 h-5" /> 一鍵上架</Button>
              <Button size="lg" variant="outline"><Icon name="search" className="w-5 h-5" /> 找我的考科</Button>
            </div>
          </div>
          <div className="hidden lg:grid grid-cols-2 gap-3">
            {[['90%','賣方實拿'],['價金','信託保障'],['ISBN','掃碼上架'],['超商','取貨整合']].map(([a,b])=>(
              <div key={b} className="rounded-xl bg-white/80 border border-emerald-100 p-3 text-center"><div className="text-lg font-black text-emerald-600 font-display">{a}</div><div className="text-xs text-slate-500">{b}</div></div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-8 flex items-center justify-between flex-wrap gap-3">
        <Tabs value={cat} onChange={setCat} tabs={cats} className="overflow-x-auto" />
        <Button variant="outline" size="sm"><Icon name="filter" className="w-4 h-4" /> 篩選</Button>
      </div>

      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <Card key={i} className="overflow-hidden group cursor-pointer hover:shadow-soft transition">
            <div className="relative">
              <MediaPlaceholder className="h-36 rounded-none" icon={it.icon} />
              <Badge variant={it.tone} className="absolute top-2.5 left-2.5">{it.kind}</Badge>
              {it.trust && <Badge variant="emerald" className="absolute top-2.5 right-2.5"><Icon name="shield" className="w-3 h-3" solid />信託</Badge>}
            </div>
            <div className="p-4">
              <div className="font-bold text-slate-900 text-[15px] leading-snug line-clamp-2 min-h-[42px]">{it.t}</div>
              <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-500">
                <Avatar name={it.seller} tone={it.tone} size={20} />{it.seller}
                <span className="flex items-center gap-0.5 text-amber-500 font-bold"><Icon name="star" className="w-3.5 h-3.5" solid />{it.rating}</span>
                <Badge variant="slate" className="ml-auto">{it.cond}</Badge>
              </div>
              <Separator className="my-3" />
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-black text-slate-900 font-display text-lg">NT${it.price.toLocaleString()}</span>
                  {it.orig > 0 && <span className="text-xs text-slate-400 line-through ml-1.5">NT${it.orig.toLocaleString()}</span>}
                </div>
                <Button size="sm" variant="subtle" onClick={() => go('cart')}><Icon name="cart" className="w-4 h-4" /></Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

/* ---------------- 排行·對戰 ---------------- */
function SocialScreen() {
  const { go } = useNav();
  const [board, setBoard] = useState('subject');
  const boards = [{value:'subject',label:'考科榜',icon:'book'},{value:'school',label:'學校榜',icon:'cap'},{value:'region',label:'地區榜',icon:'flag'}];
  const ranks = [
    { rank: 1, name: '解題王 · 阿凱', tone: 'sky', pts: '12,840', streak: 47 },
    { rank: 2, name: '民法狂魔', tone: 'violet', pts: '11,920', streak: 38 },
    { rank: 3, name: 'Lulu', tone: 'amber', pts: '10,450', streak: 31 },
    { rank: 4, name: '夜貓考生', tone: 'emerald', pts: '9,870', streak: 22 },
    { rank: 12, name: '你', tone: 'rose', pts: '6,210', streak: 9, me: true }
  ];

  return (
    <Screen active="social">
      {/* streak banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500 to-orange-500 p-7 text-white">
        <div className="absolute -top-10 -right-6 opacity-20"><Icon name="fire" className="w-40 h-40" solid /></div>
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div>
            <Badge className="bg-white/20 text-white">30 天國考存活戰</Badge>
            <div className="mt-3 flex items-end gap-2"><span className="text-5xl font-black font-display">9</span><span className="text-xl font-bold mb-1">天連續達標 🔥</span></div>
            <p className="text-white/80 text-sm mt-1">今日進度 18 / 20 題 · 再 2 題即可打卡</p>
          </div>
          <div className="flex flex-col items-stretch gap-2">
            <Button size="lg" className="bg-white text-rose-600 hover:bg-rose-50" onClick={() => go('quiz')}><Icon name="bolt" className="w-5 h-5" solid /> 繼續衝刺</Button>
            <div className="flex gap-1 justify-center">{Array.from({length:7}).map((_,i)=><span key={i} className={cn('h-2 w-6 rounded-full', i<5?'bg-white':'bg-white/30')} />)}</div>
          </div>
        </div>
      </section>

      <div className="mt-8 grid lg:grid-cols-[1fr_340px] gap-6 items-start">
        {/* leaderboard */}
        <div>
          <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-2"><Icon name="trophy" className="w-6 h-6 text-amber-400" solid /> 民法解題榜</h2>
            <Tabs value={board} onChange={setBoard} tabs={boards} />
          </div>
          <Card className="overflow-hidden">
            {ranks.map(r => (
              <div key={r.rank} className={cn('px-5 py-3.5 flex items-center gap-3 border-t border-border first:border-t-0', r.me && 'bg-sky-50')}>
                <span className={cn('grid place-items-center h-8 w-8 rounded-lg font-black font-display shrink-0',
                  r.rank===1?'bg-amber-400 text-white':r.rank<=3?'bg-slate-200 text-slate-600':'text-slate-400')}>{r.rank}</span>
                <Avatar name={r.name} tone={r.tone} size={40} />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">{r.name}{r.me && <Badge variant="sky">我</Badge>}</div>
                  <div className="text-xs text-slate-500 flex items-center gap-1"><Icon name="fire" className="w-3 h-3 text-orange-400" solid />{r.streak} 天連續</div>
                </div>
                <div className="text-right"><div className="font-black text-slate-900 font-display">{r.pts}</div><div className="text-[10px] text-slate-400">解題積分</div></div>
              </div>
            ))}
          </Card>
        </div>

        {/* AI battle + friend PK */}
        <div className="space-y-5">
          <Card className="p-5 bg-gradient-to-br from-violet-50 to-white border-violet-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-violet-700"><Icon name="bolt" className="w-5 h-5" solid /> AI VS 名師 對戰</div>
              <Badge variant="rose"><span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" /> LIVE</Badge>
            </div>
            <p className="text-sm text-slate-600 mt-2">同一題民法，AI 與名師誰的解法更神？你來投票。</p>
            <div className="mt-4 space-y-2">
              {[['🤖 AI 詳解',58,'bg-sky-500'],['👨‍🏫 王老師',42,'bg-violet-500']].map(([t,p,c]) => (
                <div key={t}>
                  <div className="flex items-center justify-between text-sm mb-1"><span className="font-medium text-slate-700">{t}</span><span className="font-bold text-slate-900">{p}%</span></div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden"><div className={cn('h-full rounded-full', c)} style={{width:p+'%'}} /></div>
                </div>
              ))}
            </div>
            <Button variant="subtle" className="w-full mt-4">投我喜歡的解法</Button>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2 font-bold text-slate-900"><Icon name="users" className="w-5 h-5 text-sky-500" /> 好友 PK · 七日衝榜</div>
            <p className="text-sm text-slate-500 mt-1">邀好友共同解題，完成任務換 Premium 天數。</p>
            <div className="flex items-center gap-2 mt-3">
              <div className="flex -space-x-2">{['阿凱','Lulu','你'].map((n,i)=><Avatar key={i} name={n} tone={['sky','amber','rose'][i]} size={32} />)}</div>
              <span className="text-sm text-slate-500">+5 位好友挑戰中</span>
            </div>
            <Button className="w-full mt-4"><Icon name="gift" className="w-4 h-4" /> 邀好友拿獎勵</Button>
          </Card>
        </div>
      </div>
    </Screen>
  );
}

/* ---------------- 付費方案 ---------------- */
function PricingScreen() {
  const { go } = useNav();
  const plans = [
    { name: '免費', price: '0', unit: '', tone: 'slate', desc: '基礎刷題與解答', cta: '目前方案', variant: 'outline',
      feats: [['海量考古題庫', true], ['網友免費詳解', true], ['基礎錯題紀錄', true], ['AI 最佳詳解', false], ['錯題弱點分析', false], ['免花費 Y 幣測驗', false]] },
    { name: 'VIP', price: '140', unit: '/30天', tone: 'sky', desc: '進階測驗 × 數據分析', cta: '升級 VIP', variant: 'default', popular: true,
      feats: [['海量考古題庫', true], ['網友免費詳解', true], ['進階測驗設定', true], ['個人數據分析', true], ['免花費 Y 幣測驗', true], ['AI 最佳詳解', false]] },
    { name: '詳解卡', price: '300', unit: '/30天', tone: 'violet', desc: '解鎖全部 AI 神級詳解', cta: '購買詳解卡', variant: 'default',
      feats: [['VIP 全部權益', true], ['AI 最佳詳解無限看', true], ['步驟思考導圖', true], ['錯題弱點分析', true], ['考前 30 天救援', true], ['課程與筆記解鎖', true]] }
  ];

  return (
    <Screen active="pricing">
      <div className="text-center max-w-2xl mx-auto">
        <div className="text-xs font-bold uppercase tracking-[0.14em] text-sky-600 mb-2">Pricing</div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">免費開始，需要時再升級</h1>
        <p className="mt-3 text-slate-500">Freemium 模式：題目永遠免費，最佳詳解與個人化分析隨需解鎖。</p>
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-4 lg:gap-5 items-start">
        {plans.map(p => (
          <Card key={p.name} className={cn('p-6 relative flex flex-col', p.popular && 'ring-2 ring-primary shadow-pop lg:-mt-3 lg:mb-3')}>
            {p.popular && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2"><Icon name="star" className="w-3 h-3" solid /> 最熱門</Badge>}
            <div className="font-bold text-slate-900 text-lg">{p.name}</div>
            <div className="text-sm text-slate-500 mt-0.5">{p.desc}</div>
            <div className="mt-4 flex items-end gap-1">
              <span className="text-sm font-bold text-slate-400 mb-1.5">NT$</span>
              <span className="text-4xl font-black text-slate-900 font-display">{p.price}</span>
              <span className="text-slate-400 text-sm mb-1.5">{p.unit}</span>
            </div>
            <Button className="w-full mt-4" variant={p.variant} disabled={p.name==='免費'} onClick={() => go('cart')}>{p.cta}</Button>
            <Separator className="my-5" />
            <ul className="space-y-2.5 flex-1">
              {p.feats.map(([f, on]) => (
                <li key={f} className={cn('flex items-center gap-2.5 text-sm', on ? 'text-slate-700' : 'text-slate-300')}>
                  <span className={cn('grid place-items-center h-5 w-5 rounded-full shrink-0', on ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-300')}>
                    <Icon name={on ? 'check' : 'x'} className="w-3.5 h-3.5" />
                  </span>{f}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {/* diamond top-up */}
      <Card className="mt-6 p-6 bg-gradient-to-r from-sky-600 to-sky-700 text-white border-0 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="grid place-items-center h-14 w-14 rounded-2xl bg-white/15"><Icon name="diamond" className="w-7 h-7" solid /></div>
          <div>
            <div className="font-bold text-lg">鑽石儲值</div>
            <div className="text-sky-100 text-sm">永久購買單篇詳解、主題課程或筆記本</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right"><div className="text-2xl font-black font-display">NT$140</div><div className="text-sky-100 text-xs">/ 1,000 顆鑽石</div></div>
          <Button variant="amber" size="lg" onClick={() => go('cart')}>立即儲值</Button>
        </div>
      </Card>

      <p className="text-center text-xs text-slate-400 mt-6 flex items-center justify-center gap-1.5"><Icon name="shield" className="w-4 h-4" /> 所有交易採價金信託，7 天鑑賞期保障</p>
    </Screen>
  );
}

/* ---------------- 購物車 ---------------- */
function CartScreen() {
  const { go } = useNav();
  const [items, setItems] = useState([
    { id: 1, t: '經濟學 IS-LM 模型 · 完整拆解', sub: '吳老師 · 微課程（4 章）', tone: 'violet', icon: 'film', price: 500, qty: 1 },
    { id: 2, t: '高普考民法總則 · 講義（9成新）', sub: '小綠 · 二手書 · 含信託', tone: 'sky', icon: 'book', price: 280, qty: 1 },
    { id: 3, t: '鑽石儲值 1,000 顆', sub: '永久解鎖單篇詳解', tone: 'amber', icon: 'diamond', price: 140, qty: 2 }
  ]);
  const setQty = (id, d) => setItems(items.map(it => it.id === id ? { ...it, qty: Math.max(1, it.qty + d) } : it));
  const remove = (id) => setItems(items.filter(it => it.id !== id));
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const fee = items.length ? 15 : 0;
  const total = subtotal + fee;

  return (
    <Screen active="cart">
      <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 flex items-center gap-2"><Icon name="cart" className="w-7 h-7 text-sky-500" /> 購物車</h1>
      <p className="text-slate-500 mt-1 text-sm">{items.length} 件商品 · 付款後立即解鎖</p>

      {items.length === 0 ? (
        <Card className="mt-6 p-12 text-center">
          <Icon name="cart" className="w-12 h-12 text-slate-200 mx-auto" />
          <p className="text-slate-400 mt-3 font-semibold">購物車是空的</p>
          <Button className="mt-4" onClick={() => go('courses')}>去逛微課程</Button>
        </Card>
      ) : (
        <div className="mt-6 grid lg:grid-cols-[1fr_340px] gap-6 items-start">
          <div className="space-y-3">
            {items.map(it => (
              <Card key={it.id} className="p-4 flex items-center gap-4">
                <div className={cn('grid place-items-center h-14 w-14 rounded-xl shrink-0', {sky:'bg-sky-100 text-sky-600',violet:'bg-violet-100 text-violet-600',amber:'bg-amber-100 text-amber-600'}[it.tone])}><Icon name={it.icon} className="w-6 h-6" /></div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-slate-900 text-[15px] leading-snug truncate">{it.t}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{it.sub}</div>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center rounded-lg border border-border">
                      <button onClick={() => setQty(it.id,-1)} className="grid place-items-center h-7 w-7 text-slate-500 hover:text-slate-900" aria-label="減少"><Icon name="minus" className="w-3.5 h-3.5" /></button>
                      <span className="w-7 text-center text-sm font-bold">{it.qty}</span>
                      <button onClick={() => setQty(it.id,1)} className="grid place-items-center h-7 w-7 text-slate-500 hover:text-slate-900" aria-label="增加"><Icon name="plus" className="w-3.5 h-3.5" /></button>
                    </div>
                    <button onClick={() => remove(it.id)} className="text-xs text-slate-400 hover:text-rose-500 font-medium">移除</button>
                  </div>
                </div>
                <div className="font-black text-slate-900 font-display whitespace-nowrap">NT${(it.price*it.qty).toLocaleString()}</div>
              </Card>
            ))}
            <button onClick={() => go('courses')} className="text-sm text-primary font-semibold flex items-center gap-1 px-1 mt-1"><Icon name="arrowLeft" className="w-4 h-4" /> 繼續選購</button>
          </div>

          <Card className="p-6 lg:sticky lg:top-20">
            <div className="font-bold text-slate-900 text-lg">訂單摘要</div>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-600"><span>商品小計</span><span className="font-semibold text-slate-900">NT${subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between text-slate-600"><span className="flex items-center gap-1">信託服務費 <Icon name="shield" className="w-3.5 h-3.5 text-emerald-500" /></span><span className="font-semibold text-slate-900">NT${fee}</span></div>
              <div className="flex justify-between text-emerald-600"><span>會員折抵</span><span className="font-semibold">- NT$0</span></div>
            </div>
            <Separator className="my-4" />
            <div className="flex items-end justify-between">
              <span className="font-bold text-slate-900">應付總額</span>
              <span className="text-2xl font-black text-primary font-display">NT${total.toLocaleString()}</span>
            </div>
            <Button className="w-full mt-5" size="lg"><Icon name="lock" className="w-4 h-4" /> 前往結帳</Button>
            <div className="mt-3 flex items-start gap-2 text-xs text-slate-400 leading-relaxed"><Icon name="shield" className="w-4 h-4 shrink-0 mt-px text-emerald-500" /> 款項經第三方信託，完課／取貨確認後撥款，享 7 天鑑賞期保障。</div>
          </Card>
        </div>
      )}
    </Screen>
  );
}

window.SCREENS = Object.assign(window.SCREENS || {}, {
  marketplace: MarketplaceScreen, social: SocialScreen, pricing: PricingScreen, cart: CartScreen
});
