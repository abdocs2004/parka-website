'use client';
import {useState,useEffect,useRef} from 'react';
const LINKS='https://linktr.ee/parkabakehouse',IG='https://www.instagram.com/parkabakehouse/';
const maps='https://www.google.com/maps/embed?pb=';
const B=[
{name:['Aljada, Sharjah','الجادة، الشارقة'],addr:['Shajar, Aljada, Muwaileh Commercial, Sharjah','شجر، الجادة، مويلح التجارية، الشارقة'],tel:'+971524766484',close:1440,hours:['Daily, 8 AM to 12 AM','يوميًا من 8 صباحًا إلى 12 منتصف الليل'],
menu:'https://fndn.mn/parka-bakehouse/s',map:'https://maps.app.goo.gl/ynnwt5qDVyGcHpNW7',cover:'b1-6',
embed:maps+'!1m18!1m12!1m3!1d2587.515211972472!2d55.47055135586334!3d25.319158381653466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5f4961f0d6ff%3A0x17aa54d713573ecb!2sPARKA%20Bakehouse!5e1!3m2!1sen!2seg!4v1797953631015!5m2!1sen!2seg',
photos:['b1-6','b1-7','b1-1','b1-2','b1-5','b1-3'],
reviews:[['N.77 a','Parka is like my safe space.'],['Maria Azad','We had a lovely breakfast at Parka.'],['A Blend of the Four Seasons','تجربة الكوفي جدا جدا ممتعة بوسط الغابة الهادئة'],['Ximena Macias Ruiz','It’s very private and in a little forest 🌳']],
reviewsUrl:'https://maps.app.goo.gl/kkkYt44rNXFEaB1k9'},
{name:['Nad Al Sheba, Dubai','ند الشبا، دبي'],addr:['Mall, Nadd Al Shiba Third, Nad Al Sheba, Dubai','المول، ند الشبا الثالثة، دبي'],tel:'+971525526995',close:1410,hours:['Daily, 8 AM to 11:30 PM','يوميًا من 8 صباحًا إلى 11:30 مساءً'],
menu:'https://fndn.mn/parka-bakehouse-nad-al-sheba/s',map:'https://maps.app.goo.gl/yiSQdzSNbQ7Ha3N37',cover:'b2-5',
embed:maps+'!1m18!1m12!1m3!1d2590.915405087954!2d55.36928589999999!3d25.1595466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f67c646696f19%3A0xd1686fba4243b943!2sPARKA%20Bakehouse!5e1!3m2!1sen!2seg!4v1797953667040!5m2!1sen!2seg',
photos:['b2-5','b2-4','b2-6','b2-3','b2-7','b2-1'],
reviews:[['Salama Alshehhi','Don’t skip the Cream Caramel Mille Feuille.'],['MaNsOoR APEX','تجربة فطور رائعة في مطعم Parka'],['Giulio Pitteri','Decor and furniture are very stylish.'],['S A','Shakshuka is so yummy']],
reviewsUrl:'https://maps.app.goo.gl/QJnGVVNmSnqJ1iCv5'}];
const NAV=[['home','Home','الرئيسية'],['about','About','من نحن'],['branches','Branches','الفروع'],['menu','Menu','المنيو'],['blogs','Blogs','المدونة'],['contact','Contact','تواصل معنا']];
const SLIDES=[['food','Roll in dough with us','تعالى نتدلع على العجين'],['b1-6','Coffee in a little forest','قهوتك وسط الخضرة'],['b2-5','Baked fresh, every day','مخبوز طازة كل يوم'],['shawarma','Come hungry, share big','تعالى جعان وشارك اللمّة']];
const FOOD=[['croissants',['Croissants','كرواسون'],['Fresh from the oven','طالع من الفرن']],['shawarma',['Shawarma and hummus','شاورما وحمص'],['With warm baked bread','مع خبز دافئ']],['winter',['Stacked for winter','دفا الشتا'],['Pastries and a latte','مخبوزات ولاتيه']],['drinks',['Seasonal drinks','مشروبات الموسم'],['Pour something bright','ألوان تفتح النفس']],['coffee',['Specialty coffee','قهوة مختصة'],['A quiet kind of ritual','طقس هادي']]];
const POSTS=[['b1-7',['A morning among the trees','صباح وسط الشجر'],['Our Aljada branch sits in a leafy spot at Shajar. Take an outdoor seat, order breakfast and slow down.','فرع الجادة وسط الخضرة في شجر. اقعد بره، اطلب فطارك وهدّي إيقاعك.']],['b2-3',['What to try from the counter','تجرب إيه من الفاترينة'],['Start with a croissant, then save room for the Cream Caramel Mille Feuille that guests keep mentioning.','ابدأ بكرواسون، وسيب مكان لميل فوي الكريم كراميل اللي ضيوفنا بيتكلموا عنه.']],['winter',['Croissant and hot chocolate season','موسم الكرواسون والهوت شوكليت'],['Cooler days call for something warm in one hand and something flaky in the other.','الجو البرد عايز حاجة دافية في إيد، وحاجة مقرمشة في الإيد التانية.']]];
const P={pin:'M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.500 7 12 7 12zM12 7.500a2.500 2.500 0 1 0 .01 0',clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',phone:'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2',chat:'M4 20l1.500-4.500A8 8 0 1 1 8.500 18.500zM9 9c0 3 3 6 6 6',cup:'M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h2a2 2 0 0 1 0 5h-2M9 2v3M13 2v3',bread:'M5 10a4 4 0 0 1 2-7h10a4 4 0 0 1 2 7v10H5zM10 8l-1 3M15 8l-1 3',leaf:'M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19l9-9'};
const Icon=({n})=><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]}/></svg>;
const Ext=({children,...p})=><a target="_blank" rel="noreferrer" {...p}>{children}</a>;
export default function Home(){
 const [ar,setAr]=useState(false),[i,setI]=useState(0),[s,setS]=useState(0),[hold,setHold]=useState(false),[nav,setNav]=useState(false),[wa,setWa]=useState(false),[big,setBig]=useState(null),[post,setPost]=useState(null),[now,setNow]=useState(null),[at,setAt]=useState('home'),[loading,setLoading]=useState(true);
 const rail=useRef(),b=B[i],L=ar?1:0,t=(en,a)=>ar?a:en;
 useEffect(()=>{const id=setTimeout(()=>setLoading(false),1100);return()=>clearTimeout(id)},[]);
 useEffect(()=>{document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr'},[ar]);
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const id=setTimeout(()=>setS((s+1)%SLIDES.length),3000);return()=>clearTimeout(id)},[s]);
 useEffect(()=>{const f=()=>{const [h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dubai',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).split(':');setNow(h*60+ +m)};f();const id=setInterval(f,60000);return()=>clearInterval(id)},[]);
 useEffect(()=>{
  const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.08});
  document.querySelectorAll('.rv').forEach(e=>seen.observe(e));
  const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setAt(e.target.id)),{rootMargin:'-45% 0px -50%'});
  NAV.forEach(([id])=>spy.observe(document.getElementById(id)));
  const key=e=>{if(e.key==='Escape'){setBig(null);setWa(false);setNav(false)}};addEventListener('keydown',key);
  return()=>{seen.disconnect();spy.disconnect();removeEventListener('keydown',key)}},[]);
 const open=x=>now!==null&&now>=480&&now<x.close;
 const Status=({x})=>now===null?null:<em className={open(x)?'status on':'status'}>{open(x)?t('Open now','مفتوح الآن'):t('Closed now','مغلق الآن')}</em>;
 const Tabs=()=><div className="tabs" role="group">{B.map((x,n)=><button key={n} aria-pressed={n===i} onClick={()=>setI(n)}>{x.name[L]}</button>)}</div>;
 const scroll=d=>rail.current.scrollBy({left:d*340*(ar?-1:1),behavior:'smooth'});
 const step=d=>setBig(([l,n])=>[l,(n+d+l.length)%l.length]);
 return <>
 <div className={`preloader${loading?'':' done'}`} aria-hidden={!loading}><img src="/img/logo.jpg" alt="PARKA"/></div>
 <div className="progress"/>
 <header className="top"><a href="#home" className="brand">parka</a>
  <nav className={nav?'open':''}>{NAV.map(([id,en,a])=><a key={id} href={'#'+id} className={at===id?'cur':''} onClick={()=>setNav(false)}>{t(en,a)}</a>)}</nav>
  <button className="lang" onClick={()=>setAr(!ar)} lang={ar?'en':'ar'}>{ar?'English':'العربية'}</button>
  <button className="burger" aria-expanded={nav} aria-label={t('Menu','القائمة')} onClick={()=>setNav(!nav)}>{nav?'✕':'☰'}</button>
 </header>
 <main>
 <section id="home" className="banner" onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(false)}>
  {SLIDES.map(([img],n)=><img key={img} src={`/img/${img}.jpg`} alt="" className={n===s?'on':''}/>)}
  <div className="hero" key={s+String(ar)}>
   <h1>{SLIDES[s][1+L]}</h1>
   <p>{t('Bakehouse and specialty coffee in Sharjah and Dubai','مخبز وقهوة مختصة في الشارقة ودبي')}</p>
   <a className="btn" href="#menu">{t('See the menus','شوف المنيو')}</a> <a className="btn ghost" href="#branches">{t('Find us','زورنا')}</a>
  </div>
  <div className="dots">{SLIDES.map((x,n)=><button key={n} aria-label={`${n+1}`} aria-current={n===s} onClick={()=>setS(n)}/>)}</div>
 </section>
 <div className="marquee" dir="ltr" aria-hidden="true"><div>{[0,1].map(k=><span key={k} dir={ar?'rtl':'ltr'}>{t('🥐 Croissants ☕ Specialty coffee 🍕 Sourdough pizza 🍰 Cakes 🍳 All-day breakfast 🍵 Matcha','🥐 كرواسون ☕ قهوة مختصة 🍕 بيتزا ساوردو 🍰 كيك 🍳 فطار طول اليوم 🍵 ماتشا')}</span>)}</div></div>
 <section id="about" className="about rv"><div>
   <h2>{t('About parka','عن باركا')}</h2>
   <p>{t('A local bakehouse and café built around fresh bakes, hand-prepared dough, all-day plates and specialty coffee, in a warm, easy setting.','مخبز ومقهى محلي قلبه المخبوزات الطازجة والعجين المحضّر يدويًا وأطباق اليوم كله والقهوة المختصة، في أجواء دافية ومريحة.')}</p>
   <ul>{[['bread','Hand-made dough','عجين بإيدينا'],['cup','Specialty coffee','قهوة مختصة'],['leaf','Indoor and outdoor seats','قعدة جوه وبره']].map(([n,en,a])=><li key={n}><Icon n={n}/>{t(en,a)}</li>)}</ul>
  </div><video className="arch" src="/video/cakes.mp4" autoPlay muted loop playsInline controls/></section>
 <section className="rv"><h2>{t('What’s on the table','على السفرة')}</h2>
  <div className="rail" ref={rail}>{FOOD.map(([f,n,d],k)=><button className="card" key={f} onClick={()=>setBig([FOOD.map(x=>x[0]),k])}><span><img src={`/img/${f}.jpg`} alt={n[L]} loading="lazy"/></span><b>{n[L]}</b><small>{d[L]}</small></button>)}</div>
  <div className="arrows"><button onClick={()=>scroll(-1)} aria-label={t('Previous','السابق')}>{ar?'›':'‹'}</button><button onClick={()=>scroll(1)} aria-label={t('Next','التالي')}>{ar?'‹':'›'}</button></div>
  <div className="videos">{['season','promo'].map(v=><video key={v} src={`/video/${v}.mp4`} autoPlay muted loop playsInline controls/>)}</div>
 </section>
 <section id="branches" className="dark rv"><h2>{t('Our branches','فروعنا')}</h2><Tabs/>
  <div className="visit" key={i}><div>
    <h3>{b.name[L]}</h3><Status x={b}/>
    <p><Icon n="clock"/>{b.hours[L]}</p><p><Icon n="pin"/>{b.addr[L]}</p><p><Icon n="phone"/><a href={'tel:'+b.tel} dir="ltr">{b.tel}</a></p>
    <Ext className="btn" href={b.map}>{t('Get directions','الاتجاهات')}</Ext>
   </div><iframe src={b.embed} title={b.name[L]} loading="lazy" referrerPolicy="strict-origin-when-cross-origin"/></div>
  <h2>{t('Come inside','ادخل شوف')}</h2>
  <div className="grid" key={'g'+i}>{b.photos.map((f,k)=><button key={f} style={{'--d':k*.08+'s'}} onClick={()=>setBig([b.photos,k])}><img src={`/img/${f}.jpg`} alt={b.name[L]} loading="lazy"/></button>)}</div>
  {i===0&&<video className="wide" src="/video/interior.mp4" controls muted playsInline preload="metadata"/>}
 </section>
 <section id="menu" className="rv"><h2>{t('Two branches, two menus','فرعين ومنيو لكل فرع')}</h2>
  <div className="menus">{B.map((x,n)=><Ext key={n} href={x.menu} style={{backgroundImage:`linear-gradient(transparent 20%,#3a150ee6),url(/img/${x.cover}.jpg)`}}><h3>{x.name[L]}</h3><span className="btn">{t('Open this menu','افتح المنيو')}</span></Ext>)}</div>
 </section>
 <section id="blogs" className="rv"><h2>{t('From the bakehouse','حكايات من المخبز')}</h2>
  <div className="posts">{POSTS.map(([img,title,text],n)=><article key={img}><img src={`/img/${img}.jpg`} alt="" loading="lazy"/><h3>{title[L]}</h3><p className={post===n?'':'clip'}>{text[L]}</p><button aria-expanded={post===n} onClick={()=>setPost(post===n?null:n)}>{post===n?t('Show less','أقل'):t('Read more','اقرأ أكتر')}</button></article>)}</div>
 </section>
 <section className="rv"><h2>{t('From our guests','ضيوفنا قالوا')}</h2>
  <p className="rev-sub">{t('Real reviews from our guests on Google Maps','تقييمات حقيقية من عملائنا على خرائط جوجل')}</p><Tabs/>
  <div className="quotes">{b.reviews.map(([n,q])=><blockquote key={n} dir="auto"><div className="q-top"><span className="q-mark" aria-hidden="true">“</span><div className="q-meta"><div><cite>{n}</cite><i>★★★★★</i></div><span className="q-av">{n.trim()[0].toUpperCase()}</span></div></div><p>{q}</p><div className="q-foot"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg><span>{t('Review on Google','تقييم على جوجل')}</span></div></blockquote>)}</div>
  <div className="rev-cta"><Ext className="btn ghost" href={b.reviewsUrl}>{t('See all reviews on Google','شوف كل التقييمات على جوجل')}</Ext></div></section>
 </main>
 <footer id="contact"><img src="/img/logo.jpg" alt="PARKA"/><h2>{t('Say hello','كلمنا')}</h2>
  <div className="menus">{B.map((x,n)=><p key={n}><b>{x.name[L]}</b><br/><a href={'tel:'+x.tel} dir="ltr">{x.tel}</a></p>)}</div>
  <p className="links"><Ext href={IG}>Instagram</Ext><Ext href="https://www.zomato.com/sharjah/parka-bakehouse-university-city">Zomato</Ext><Ext href={LINKS}>{t('Pick up and merch','الاستلام والمنتجات')}</Ext></p></footer>
 <Ext href={LINKS} className="sticker" aria-label="Linktree">
  <svg viewBox="0 0 120 120" dir="ltr"><path id="c" fill="none" d="M15 60a45 45 0 1 1 90 0a45 45 0 1 1-90 0"/><text><textPath href="#c" textLength="278">roll in dough with us ✦ tap me ✦</textPath></text></svg><span>🥐</span></Ext>
 <div className="wa">{wa&&<div className="pop">{B.map((x,n)=><div key={n}><b>{t('Branch','فرع')} {n+1}: {x.name[L]}</b><Status x={x}/><span><Ext href={'https://wa.me/'+x.tel.slice(1)}><Icon n="chat"/>WhatsApp</Ext><a href={'tel:'+x.tel}><Icon n="phone"/>{t('Call','اتصال')}</a></span><small dir="ltr">{x.tel}</small></div>)}</div>}
  <button aria-label="WhatsApp" aria-expanded={wa} onClick={()=>setWa(!wa)}>{wa?'✕':<Icon n="chat"/>}</button></div>
 {big&&<div className="light" role="dialog" onClick={()=>setBig(null)}><img src={`/img/${big[0][big[1]]}.jpg`} alt=""/><div onClick={e=>e.stopPropagation()}><button onClick={()=>step(-1)}>{t('Previous','السابق')}</button><button onClick={()=>setBig(null)} autoFocus>✕</button><button onClick={()=>step(1)}>{t('Next','التالي')}</button></div></div>}
 </>}
