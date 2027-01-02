import {useState} from 'react'
import {Activity,ArrowDownToLine,ArrowLeft,ArrowRight,BookOpen,CheckCircle2,Globe2,Menu,ShieldCheck,Smartphone,Trophy,Users,CalendarDays,Bell,Settings,ChevronDown,MessageCircle,X,Zap,Layers,ChartNoAxesCombined} from 'lucide-react'

type Lang='fa'|'ps'|'en'
const APK_URL='https://github.com/khaanbaari-art/IQ-SPORT/releases/download/v1.0/app-release.apk'
const logo='https://raw.githubusercontent.com/khaanbaari-art/IQ-SPORT/main/file_00000000ecb092a7ac18cc81aefbccd5.png'

const content={
fa:{
 name:'سامانه هوشمند مدیریت فوتبال اسلام‌قلعه',nav:['معرفی برنامه','مزایا','راهنمای استفاده','دانلود'],tag:'فوتبال اسلام‌قلعه، منظم و هوشمند',hero1:'تمام فوتبال',hero2:'در یک برنامه.',intro:'IQ SPORT راهکاری یکپارچه برای مدیریت مجموعه‌های ورزشی، تیم‌ها، بازیکنان، مسابقات و تورنمنت‌های فوتسال و فوتبال اسلام‌قلعه است.',download:'دریافت اپلیکیشن اندروید',guideBtn:'مشاهده راهنمای استفاده',trusted:'سامانه اختصاصی فوتبال اسلام‌قلعه',featuresTitle:'چرا IQ SPORT؟',featuresSub:'ابزارهای کاربردی برای مدیریت حرفه‌ای فوتبال',guideTitle:'راهنمای کامل استفاده از برنامه',guideSub:'مراحل اصلی کار با اپلیکیشن اندروید IQ SPORT',downloadTitle:'همراه فوتبال اسلام‌قلعه باشید',downloadText:'آخرین نسخه اپلیکیشن اندروید IQ SPORT را دریافت کنید و مدیریت مسابقات را ساده‌تر انجام دهید.',downloadNow:'رفتن به دانلود آخرین نسخه',support:'پشتیبانی و ارتباط با ما',supportText:'برای راهنمایی و پشتیبانی با توسعه‌دهنده در واتساپ تماس بگیرید.',footer:'تمام حقوق برای IQ SPORT محفوظ است.',appLabel:'اپلیکیشن اندروید',latest:'آخرین نسخه موجود',steps:[
['۱. ورود و حساب کاربری','برنامه را باز کنید و با نام کاربری یا شماره تماس و رمز عبور حساب خود وارد شوید. اطلاعات حساب و اعتبار اشتراک از بخش تنظیمات قابل مشاهده است.'],
['۲. انتخاب مجموعه ورزشی','مدیر هر مجموعه، اطلاعات زمین‌ها، تیم‌ها و تورنمنت‌های مربوط به مجموعه خود را جداگانه مدیریت می‌کند.'],
['۳. مدیریت تیم‌ها','از بخش تیم‌ها، تیم جدید بسازید یا تیم موجود را باز کنید. فهرست تیم‌ها نام و نشان تیم را نمایش می‌دهد؛ برای دیدن بازیکنان، مربی و مالک وارد صفحه اختصاصی تیم شوید.'],
['۴. ثبت بازیکنان','در صفحه اختصاصی تیم، مشخصات بازیکن، شماره پیراهن، پُست و عکس را ثبت کنید. برای هر بازیکن کد یکتا ایجاد می‌شود و سابقه انتقال او نگهداری می‌شود.'],
['۵. ساخت لیگ یا جام','مدیر مجموعه از بخش لیگ‌ها و جام‌ها تورنمنت ایجاد می‌کند، نوع رقابت و تیم‌های شرکت‌کننده را مشخص می‌سازد و قرعه‌کشی را دستی یا خودکار انجام می‌دهد.'],
['۶. برنامه‌ریزی مسابقات','در صفحه تورنمنت برای هر بازی تاریخ، ساعت و محل برگزاری را تعیین کنید. پس از قرعه‌کشی خودکار، جایگاه تیم‌ها قفل می‌شود و زمان و تاریخ بازی قابل ویرایش است.'],
['۷. ثبت نتیجه بازی','بازی را باز کنید و نتیجه، گلزنان، کارت‌ها، بازیکن برتر و یادداشت‌های بازی را ثبت نمایید.'],
['۸. جدول و آمار','در صفحه تورنمنت جدول رده‌بندی، بازی‌ها، گلزنان و آمار رقابت را دنبال کنید. آمار بازیکنان در پروفایل آن‌ها نیز ذخیره می‌شود.'],
['۹. اخبار و نقل‌وانتقالات','خبرها و اطلاعیه‌ها را منتشر کنید. انتقال بازیکن می‌تواند همراه با عنوان و متن خبر ثبت و در بخش اخبار نمایش داده شود.'],
['۱۰. اعلان‌ها و تیم‌های مورد علاقه','تیم‌های مورد علاقه را انتخاب کنید تا مسابقات آن‌ها در اولویت نمایش قرار گیرد. در صورت فعال بودن اعلان‌ها، یادآوری مسابقه و اعلان‌های مدیریتی را دریافت می‌کنید.'],
['۱۱. اشتراک و تمدید','اعتبار و مدت باقی‌مانده اشتراک را از نشان اشتراک یا تنظیمات ببینید. برای تمدید، کد یک‌بارمصرفی را که مدیر در اختیار شما قرار می‌دهد ثبت کنید.'],
['۱۲. تنظیمات و پشتیبانی','از تنظیمات، حساب، ظاهر برنامه و زبان را مدیریت کنید. برای پشتیبانی با واتساپ 0791884210 تماس بگیرید.']
],features:[
['مدیریت مجموعه‌ها','هر سالن یا زمین می‌تواند تیم‌ها، مسابقات و تورنمنت‌های خود را مستقل مدیریت کند.',Layers],
['مدیریت تیم و بازیکن','پروفایل بازیکنان، عکس، شماره پیراهن، سابقه تیمی و نقل‌وانتقالات.',Users],
['لیگ‌ها و جام‌ها','ساخت تورنمنت، قرعه‌کشی دستی و خودکار، گروه‌بندی و برنامه مسابقات.',Trophy],
['نتایج و آمار','ثبت نتیجه، گلزنان، کارت‌ها، بازیکن برتر و جدول رده‌بندی.',ChartNoAxesCombined],
['اعلان و یادآوری','یادآوری مسابقه و نمایش اولویت‌دار بازی‌های تیم‌های مورد علاقه.',Bell],
['اشتراک و کنترل دسترسی','مدیریت اعتبار حساب و تمدید اشتراک با کد یک‌بارمصرف.',ShieldCheck]
]},
ps:{
 name:'د اسلام‌کلا د فوټبال هوښیار مدیریت سیستم',nav:['د پروګرام پېژندنه','ګټې','د کارولو لارښود','ډاونلوډ'],tag:'د اسلام‌کلا فوټبال، منظم او هوښیار',hero1:'ټول فوټبال',hero2:'په یوه اپ کې.',intro:'IQ SPORT د اسلام‌کلا د فوټسال او فوټبال د ورزشي مرکزونو، لوبډلو، لوبغاړو، سیالیو او ټورنمنټونو د مدیریت لپاره یو بشپړ سیستم دی.',download:'د اندروېډ اپ ډاونلوډ',guideBtn:'د کارولو لارښود',trusted:'د اسلام‌کلا ځانګړی فوټبال سیستم',featuresTitle:'ولې IQ SPORT؟',featuresSub:'د فوټبال د مسلکي مدیریت لپاره ګټورې اسانتیاوې',guideTitle:'د پروګرام د کارولو بشپړ لارښود',guideSub:'د IQ SPORT اندروېډ اپ د کارولو مهم پړاوونه',downloadTitle:'د اسلام‌کلا فوټبال سره مل شئ',downloadText:'د IQ SPORT د اندروېډ اپ وروستۍ نسخه ترلاسه کړئ او د سیالیو مدیریت اسانه کړئ.',downloadNow:'د وروستۍ نسخې ډاونلوډ ته لاړ شئ',support:'مرسته او اړیکه',supportText:'د لارښوونې او ملاتړ لپاره له جوړوونکي سره په واټساپ اړیکه ونیسئ.',footer:'ټول حقوق د IQ SPORT لپاره خوندي دي.',appLabel:'اندروېډ اپ',latest:'وروستۍ موجوده نسخه',steps:[
['۱. ننوتل او کارن حساب','اپ خلاص کړئ او د کارن نوم یا د ټیلیفون شمېرې او پټنوم له لارې خپل حساب ته ننوځئ. د حساب او ګډون معلومات په تنظیماتو کې لیدل کېږي.'],
['۲. د ورزشي مرکز ټاکل','د هر مرکز مدیر د خپل مرکز میدانونه، لوبډلې او ټورنمنټونه په جلا توګه اداره کوي.'],
['۳. د لوبډلو مدیریت','د لوبډلو له برخې نوې لوبډله جوړه کړئ یا موجوده لوبډله پرانیزئ. د لوبغاړو، روزونکي او مالک د لیدلو لپاره د لوبډلې ځانګړې پاڼې ته لاړ شئ.'],
['۴. د لوبغاړو ثبتول','د لوبډلې په ځانګړې پاڼه کې د لوبغاړي نوم، د کمیس شمېره، پوزیشن او انځور ثبت کړئ. هر لوبغاړی ځانګړی کوډ او د لوبډلو د بدلون سابقه لري.'],
['۵. د لیګ یا جام جوړول','د مرکز مدیر له لیګونو او جامونو څخه ټورنمنټ جوړوي، د سیالۍ ډول او لوبډلې ټاکي او قرعه‌کشي په لاسي یا اتومات ډول ترسره کوي.'],
['۶. د سیالیو مهالوېش','د ټورنمنټ په پاڼه کې د هرې لوبې نېټه، وخت او ځای وټاکئ. د اتومات قرعه‌کشۍ وروسته د لوبډلو ځایونه قفل کېږي، خو نېټه او وخت بدلېدای شي.'],
['۷. د لوبې پایله ثبتول','لوبه پرانیزئ او پایله، ګول وهونکي، کارتونه، غوره لوبغاړی او یادښتونه ثبت کړئ.'],
['۸. جدول او احصایې','د ټورنمنټ په پاڼه کې د درجه‌بندۍ جدول، لوبې، ګول وهونکي او احصایې وګورئ. د لوبغاړو احصایې د هغوی په پروفایل کې هم ساتل کېږي.'],
['۹. خبرونه او د لوبغاړو لېږد','خبرونه او اعلانونه خپاره کړئ. د لوبغاړي لېږد د خبر له سرلیک او متن سره ثبتېدای شي.'],
['۱۰. خبرتیاوې او خوښې لوبډلې','خپلې خوښې لوبډلې وټاکئ، څو د هغوی لوبې لومړی ښکاره شي. د خبرتیاوو په فعالېدو سره د لوبو یادونې ترلاسه کوئ.'],
['۱۱. ګډون او تمدید','د ګډون پاتې موده په نښه یا تنظیماتو کې وګورئ. د تمدید لپاره هغه یو ځل کارېدونکی کوډ ثبت کړئ چې مدیر یې درکوي.'],
['۱۲. تنظیمات او ملاتړ','په تنظیماتو کې حساب، بڼه او ژبه اداره کړئ. د ملاتړ لپاره په واټساپ 0791884210 اړیکه ونیسئ.']
],features:[
['د مرکزونو مدیریت','هر سالون یا میدان کولای شي خپلې لوبډلې، لوبې او ټورنمنټونه جلا اداره کړي.',Layers],
['د لوبډلو او لوبغاړو مدیریت','د لوبغاړو پروفایل، انځور، د کمیس شمېره، د لوبډلو سابقه او لېږد.',Users],
['لیګونه او جامونه','د ټورنمنټ جوړول، لاسي او اتومات قرعه‌کشي، ګروپونه او مهالوېش.',Trophy],
['پایلې او احصایې','د لوبې پایله، ګول وهونکي، کارتونه، غوره لوبغاړی او جدول.',ChartNoAxesCombined],
['خبرتیاوې او یادونې','د لوبو یادونې او د خوښې لوبډلو د سیالیو لومړیتوب.',Bell],
['ګډون او لاسرسی','د حساب د اعتبار مدیریت او د یو ځل کوډ له لارې د ګډون تمدید.',ShieldCheck]
]},
en:{
 name:'Islam Qala Smart Football Management System',nav:['About','Benefits','User Guide','Download'],tag:'Islam Qala football, organized and smart',hero1:'All football.',hero2:'One platform.',intro:'IQ SPORT is an all-in-one platform to manage sports venues, teams, players, matches and futsal or football tournaments across Islam Qala.',download:'Download Android App',guideBtn:'Read the user guide',trusted:'The dedicated football platform for Islam Qala',featuresTitle:'Why IQ SPORT?',featuresSub:'Practical tools for professional football management',guideTitle:'Complete user guide',guideSub:'Key steps for using the IQ SPORT Android app',downloadTitle:'Stay connected to Islam Qala football',downloadText:'Get the latest IQ SPORT Android app and make match management easier.',downloadNow:'Go to latest version download',support:'Support and contact',supportText:'For help and support, contact the developer on WhatsApp.',footer:'All rights reserved by IQ SPORT.',appLabel:'Android application',latest:'Latest available build',steps:[
['1. Sign in and account','Open the app and sign in using your username or phone number and password. Account and subscription details are available in Settings.'],
['2. Select a sports venue','Each venue manager independently manages the fields, teams and tournaments belonging to their venue.'],
['3. Manage teams','Create a team or open an existing one from Teams. The team list shows team names and logos; open a team page to view its players, coach and owner.'],
['4. Add players','On the team page, add a player’s details, shirt number, position and photo. Each player receives a unique code and keeps a transfer history.'],
['5. Create a league or cup','Venue managers can create tournaments, choose the competition type and participating teams, then draw groups manually or automatically.'],
['6. Schedule matches','Set the date, time and venue for each match on the tournament page. After an automatic draw, team positions are locked while match dates and times remain editable.'],
['7. Enter match results','Open a match and record the score, goalscorers, cards, player of the match and match notes.'],
['8. Tables and statistics','Follow standings, fixtures, top scorers and competition statistics. Player statistics are also saved to player profiles.'],
['9. News and transfers','Publish news and announcements. Player transfers can be recorded with a headline and story and shown in the news section.'],
['10. Notifications and favourite teams','Choose favourite teams to see their fixtures first. When notifications are enabled, receive match reminders and management alerts.'],
['11. Subscription and renewal','Check remaining subscription time from the subscription icon or Settings. Enter the one-time code provided by the administrator to renew.'],
['12. Settings and support','Manage your account, app appearance and language in Settings. Contact support on WhatsApp at 0791884210.']
],features:[
['Venue management','Each indoor hall or field can independently manage its teams, matches and tournaments.',Layers],
['Teams and players','Player profiles, photos, shirt numbers, team history and transfers.',Users],
['Leagues and cups','Create tournaments, run manual or automatic draws, create groups and schedules.',Trophy],
['Results and statistics','Record scores, goalscorers, cards, player of the match and standings.',ChartNoAxesCombined],
['Alerts and reminders','Match reminders and priority fixtures for favourite teams.',Bell],
['Subscription access','Manage account validity and renew subscriptions with one-time codes.',ShieldCheck]
]}
}
function App(){
 const [lang,setLang]=useState<Lang>('fa'),[expanded,setExpanded]=useState<number|null>(0),[menu,setMenu]=useState(false)
 const t=content[lang],rtl=lang!=='en'
 const go=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)}
 return <div className={`site lang-${lang}`} dir={rtl?'rtl':'ltr'}>
 <header className="header"><button className="hamb" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button><a className="brand" href="#top"><img src={logo} alt="IQ SPORT"/><span><b>IQ SPORT</b><small>{t.name}</small></span></a><nav>{t.nav.map((n,i)=><button key={n} onClick={()=>go(['about','benefits','guide','download'][i])}>{n}</button>)}</nav><div className="language"><Globe2 size={16}/><select value={lang} onChange={e=>setLang(e.target.value as Lang)} aria-label="Language"><option value="fa">فارسی</option><option value="ps">پښتو</option><option value="en">English</option></select></div></header>
 {menu&&<div className="mobile-menu">{t.nav.map((n,i)=><button key={n} onClick={()=>go(['about','benefits','guide','download'][i])}>{n}</button>)}</div>}
 <main id="top"><section className="hero" id="about"><div className="hero-text"><span className="kicker"><i/>{t.tag}</span><h1>{t.hero1}<br/><em>{t.hero2}</em></h1><p>{t.intro}</p><div className="hero-actions"><a className="primary" href={APK_URL} target="_blank" rel="noreferrer">{t.download}<ArrowDownToLine size={18}/></a><button className="secondary" onClick={()=>go('guide')}>{t.guideBtn}<ArrowLeft size={17}/></button></div><div className="hero-proof"><span><ShieldCheck size={15}/>{t.trusted}</span><span><Smartphone size={15}/>{t.appLabel}</span></div></div><div className="hero-photo"><div className="glow"/><img src={logo} alt="IQ SPORT official logo"/><div className="photo-card"><b>IQ SPORT</b><small>{t.latest}</small></div></div></section>
 <section className="metrics"><div><CalendarDays/><span>{lang==='en'?'Match management':lang==='ps'?'د لوبو مدیریت':'مدیریت مسابقات'}</span></div><div><Trophy/><span>{lang==='en'?'Tournaments':lang==='ps'?'ټورنمنټونه':'لیگ‌ها و جام‌ها'}</span></div><div><Users/><span>{lang==='en'?'Teams & players':lang==='ps'?'لوبډلې او لوبغاړي':'تیم‌ها و بازیکنان'}</span></div><div><Bell/><span>{lang==='en'?'Smart reminders':lang==='ps'?'هوښیارې یادونې':'یادآوری هوشمند'}</span></div></section>
 <section id="benefits"><div className="section-head"><div><span>{t.featuresSub}</span><h2>{t.featuresTitle}</h2></div></div><div className="feature-grid">{t.features.map(([title,desc,Icon]:any)=><article className="feature" key={title}><div className="feature-icon"><Icon/></div><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
 <section id="guide"><div className="section-head"><div><span>{t.guideSub}</span><h2>{t.guideTitle}</h2></div><BookOpen className="section-icon"/></div><div className="guide-intro"><BookOpen/><p>{t.guideSub}. {lang==='en'?'Select each step to read its instructions.':lang==='ps'?'د لارښوونو لوستلو لپاره هر پړاو وټاکئ.':'برای خواندن توضیحات، هر مرحله را باز کنید.'}</p></div><div className="accordion">{t.steps.map(([title,body],i)=><div className="guide-item" key={title}><button onClick={()=>setExpanded(expanded===i?null:i)}><b>{title}</b><ChevronDown className={expanded===i?'rotated':''}/></button>{expanded===i&&<p>{body}</p>}</div>)}</div></section>
 <section className="download-section" id="download"><div className="download-copy"><span className="kicker">IQ SPORT · ISLAM QALA</span><h2>{t.downloadTitle}</h2><p>{t.downloadText}</p><a className="primary" href={APK_URL} target="_blank" rel="noreferrer">{t.downloadNow}<ArrowDownToLine size={18}/></a><small>{t.latest} · {t.appLabel}</small></div><div className="download-logo"><img src={logo} alt="IQ SPORT"/><span>IQ SPORT</span></div></section>
 <section className="help-box"><div><b>{t.support}</b><p>{t.supportText}</p></div><a href="https://wa.me/93791884210" target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp 0791884210</a></section></main>
 <footer><div className="foot-brand"><img src={logo} alt=""/><b>IQ SPORT</b></div><span>{t.name}</span><small>© 2026 · {t.footer}</small></footer></div>
}
export default App;
