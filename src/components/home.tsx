'use client';
import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,X} from 'lucide-react';
import {useApp} from './context';
import shared from './home-dashboard.module.css';
import s from './home-profit-style.module.css';
import {HomeSearchInterest} from './home-search-interest';
import {HomeReviewList} from './reviews';
import {HomeCompetitorBenchmark} from './home-competitor-benchmark';
import {HomeGrowthChat} from './home-growth-chat';
import snapshot from '../../public/data/growth-performance.json';
import audit from '../../public/data/growth-product-audit.json';
import bench from '../../public/data/growth-competitor-benchmark.json';
import reviewSnap from '../../public/data/growth-review-snapshot.json';
import storeTrend from '../../public/data/growth-store-trend.json';
import {GrowthGoalChart} from './home-growth-goal-chart';
export {Activity} from './home-activity';
const fmt=(n:number)=>Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(n);
export function Home(){
 const {lang,records}=useApp();const ko=lang==='ko',t=(en:string,kr:string)=>ko?kr:en;
 const [d,setD]=useState(snapshot),[active,setActive]=useState(0);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{let live=true;fetch('/data/growth-performance.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{if(live&&v?.months?.length&&v?.channels?.length)setD(v)}).catch(()=>{});return()=>{live=false}},[]);
 const months=[...d.months].sort((a,b)=>a.period.localeCompare(b.period)),latest=months.at(-1)!;
 const channels=d.channels.filter(c=>typeof c[2]==='number'&&Number.isFinite(c[2])&&c[2]>0).sort((a,b)=>Number(b[2])-Number(a[2]));
 const search=Number(channels.find(c=>c[0]==='Search')?.[2]??0);
 const bounce=typeof d.engagement?.bounceRate==='number'&&Number.isFinite(d.engagement.bounceRate)?d.engagement.bounceRate:null;
 /* Store-first overview (2026-12-22): the company is a mobile app, so the top row reads the Google Play and App Store listings (same card design as before). */
 const sbRows:any[]=(bench as any).rows||[];
 const playRow:any=sbRows.find(r=>r.group==='base'&&r.store==='Google Play')||{};
 const iosRow:any=sbRows.find(r=>r.group==='base'&&r.store==='App Store')||{};
 const lpRatings:any[]=(reviewSnap as any).ratings||[];
 const iosCountries:any[]=lpRatings.filter(r=>/^App Store \(/.test(r.platform)&&!/written reviews/i.test(r.platform)).sort((a,b)=>b.reviewCount-a.reviewCount);
 const playRating=Number(playRow.rating)||0, iosRating=Number(iosRow.rating)||0;
 const playInstalls=Number(playRow.installs)||0;
 const isoShort=(p:string)=>String(p).replace(/^App Store \(/,'').replace(/\)$/,'').replace('United States','US').replace('United Kingdom','UK').replace('Saudi Arabia','Saudi');
 const isoKo:Record<string,string>={Indonesia:'인도네시아',Brazil:'브라질',US:'미국',Philippines:'필리핀',India:'인도',Nigeria:'나이지리아',UK:'영국',Saudi:'사우디',Canada:'캐나다',Australia:'호주',UAE:'UAE'};
 const iosName=(p:string)=>'iOS '+(ko?(isoKo[isoShort(p)]||isoShort(p)):isoShort(p));
 const iosTotal=iosCountries.reduce((sum,r)=>sum+Number(r.reviewCount||0),0);
 const totalRatings=Number(playRow.reviews||0)+iosTotal;
 const pctOf=(n:number)=>totalRatings>0?Math.round(n/totalRatings*1000)/10:0;
 const iosTopRow:any=iosCountries[0]||{rating:iosRating,reviewCount:Number(iosRow.reviews)||0,platform:'App Store (US)',url:iosRow.url};
 const ratingRows:any[]=[{key:'play',label:t('Google Play','구글 플레이'),share:pctOf(Number(playRow.reviews||0))},...iosCountries.slice(0,5).map((r:any)=>({key:r.platform,label:iosName(r.platform),share:pctOf(Number(r.reviewCount||0))}))];
 const shownShare=ratingRows.reduce((sum,r)=>sum+r.share,0);
 ratingRows.push({key:'others',label:t('Others','기타'),share:Math.max(0,Math.round((100-shownShare)*10)/10)});
 const ratingTotal=ratingRows.reduce((sum,r)=>sum+Number(r.share||0),0);
 const playDist:any=(lpRatings.find(r=>r.platform==='Google Play')||{}).distribution||{};
 const fiveShare=Number(playDist['5']??0), oneShare=Number(playDist['1']??0);
 const iosTopRating=Number(iosTopRow.rating)||iosRating;
 const reviewTotal=((reviewSnap as any).reviews||[]).length;
 const lowStarCount=((reviewSnap as any).reviews||[]).filter((r:any)=>Number(r.rating)<=2).length;
 const trend:any=storeTrend;
 const trendInstalls=Number(trend.installs)||playInstalls;
 const trendSeries:any[]=[...(trend.history||[]),...(trend.series||[])].map((row:any)=>({period:String(row.period),visits:Number(row.installs)}));
 const trendTarget=Number(trend.target?.installs)||null;
 const trendTargetLabel=String(trend.target?.label||'');
 const trendGoal=String(trend.target?.goal||'');
 const trendEnd=String(trend.target?.endPeriod||'');
 const trendFloor=Number(trend.tierFloor)||0;
 const trendProgress=trendTarget&&trendTarget>trendFloor?Math.max(0,Math.min(100,(trendInstalls-trendFloor)/(trendTarget-trendFloor)*100)):0;
 const trendSource=String(trend.sourceUrl||playRow.url||'#');
 const slideTitles=[t('Google Play installs','구글 플레이 설치'),t('Store rating','스토어 평점'),t('Rating distribution','평점 분포')];
 const slideSource=[trendSource,playRow.url||'#',playRow.url||'#'];
 const slide=slideTitles[active];
 return <div className={shared.home+' '+s.home} data-overview-shell>
 <header className={s.heading}><h1>{t('Growth overview','성장 개요')}</h1></header>
 <div className={s.top} data-overview-grid>
  <section className={s.card} data-growth-summary><div className={s.head}><h2>{t('Google Play installs','구글 플레이 설치')}</h2><div className={s.summaryMeta}><a className={s.summarySource} href={trendSource} target="_blank" rel="noreferrer" title={t('Chrome-Stats install estimate for the Google Play listing; Google Play itself shows the 5M+ tier','구글 플레이 목록의 설치 추정치(크롬스탯). 구글 플레이는 5M+ 구간만 표시')}>{ko?'크롬스탯':String(trend.source||'Chrome-Stats')}</a><a className={s.period} href={trendSource} target="_blank" rel="noreferrer" title={t('Install estimate collected 2026-12-22','2026-12-22 수집 설치 추정치')}>{String(trend.checkedAt||'2026-12-22').slice(0,7).replace('-','.')}</a></div></div>
   <div className={s.hero}>{fmt(trendInstalls)}</div>
   <p className={s.delta}>{playRating.toFixed(1)} <span>{t('Google Play rating','구글 플레이 평점')} · {playRow.reviewsLabel||'—'} {t('reviews','리뷰')}</span></p>
   <div className={s.visitComparison} title={t('Bar runs from the Google Play tier (5M+) to the 6M target; the Chrome-Stats estimate sits at '+fmt(trendInstalls),'막대는 구글 플레이 구간(5M+)에서 목표 6M까지이며, 크롬스탯 추정치 '+fmt(trendInstalls)+'의 위치입니다')}><div className={s.progress}><i style={{width:trendProgress+'%'}}/></div><div className={s.visitScale}><span>{playRow.installsLabel||'5M+'}</span><span>{t('Target ','목표 ')+trendTargetLabel}</span></div></div>
   <div className={s.metrics}><div title={t('Company claim on the careers page','커리어 페이지의 회사 주장')}><span>{t('Downloads (company claim)','다운로드 (회사 주장)')}</span><strong>{fmt(audit.registeredUsers)}</strong></div><div title={t('US App Store rating','미국 앱스토어 평점')}><span>{t('App Store rating','앱스토어 평점')}</span><strong>{iosRating.toFixed(1)}</strong></div></div>
  </section>
  <section className={s.card} data-acquisition-mix>
   <div className={s.head}><h2>{t('Ratings by store','스토어별 평가')}</h2><div className={s.summaryMeta}><a className={s.summarySource} href={iosRow.url||'#'} target="_blank" rel="noreferrer">App Store</a><a className={s.period} href={iosRow.url||'#'} target="_blank" rel="noreferrer" title={t('App Store storefront ratings','앱스토어 국가별 평점')}>{String(iosRow.period||'2026-12').replace('-','.')}</a></div></div>
   <div className={s.channelHero}><strong>{ratingRows[0].share.toFixed(1)}%</strong><span>{t('Google Play share of ratings','구글 플레이 평가 비중')}</span></div>
   <div className={s.channelList}>
    {ratingRows.map(r=><div className={s.channelRow} key={r.key}><span>{r.label}</span><div className={s.channelTrack} aria-hidden="true"><i style={{width:Math.min(100,Number(r.share))+'%'}}/></div><strong>{Number(r.share).toFixed(1)}%</strong></div>)}
   </div>
    <div className={s.channelTotal}><span>{t('Total','전체')}</span><strong>{Number(ratingTotal.toFixed(1))}%</strong></div>
  </section>
  <section className={s.pattern+' '+s.kpiGoal} data-growth-pattern aria-label={t('Store metrics','스토어 지표')}>
   <div className={s.patternHead}><span className={s.kpiTitleGroup}><h2>{slide}</h2>{active===0&&<a className={s.kpiSourceTiny} href={slideSource[0]} target="_blank" rel="noreferrer" title={t('Chrome-Stats install estimate; Google Play shows the 5M+ tier','크롬스탯 설치 추정치. 구글 플레이는 5M+ 구간만 표시')}>{t('Chrome-Stats','크롬스탯')}</a>}</span><div><button aria-label={t('Previous insight','이전 지표')} onClick={()=>setActive(v=>(v+2)%3)}><ChevronLeft size={14}/></button><span>{active+1} / 3</span><button aria-label={t('Next insight','다음 지표')} onClick={()=>setActive(v=>(v+1)%3)}><ChevronRight size={14}/></button></div></div>
   {active===0?<>
     <div className={s.kpiHeadline}><div className={s.kpiValue} aria-live="polite">{fmt(trendInstalls)}</div></div>
     <GrowthGoalChart months={trendSeries} target={trendTarget} targetLabel={trendTargetLabel} goal={trendGoal} ko={ko} endPeriod={trendEnd} ariaLabel={t('Daily Google Play install estimate from Chrome-Stats with a proposed target','크롬스탯 일별 구글 플레이 설치 추정치와 제안 목표')}/>
    </>:active===1?
    <div className={s.bounceCompare} data-store-rating>
     <div className={s.compareRing}>
      <a className={s.compareCaption} href={playRow.url||'#'} target="_blank" rel="noreferrer">{t('Google Play','구글 플레이')}</a>
      <svg viewBox="0 0 124 124" role="img" aria-label={t('Google Play rating','구글 플레이 평점')+' '+playRating.toFixed(1)}>
       <circle cx="62" cy="62" r="53" fill="none" stroke="#363636" strokeWidth="9"/>
       <circle cx="62" cy="62" r="53" pathLength="100" fill="none" stroke="#ff4545" strokeWidth="9" strokeDasharray={Math.min(100,playRating/5*100)+' 100'} transform="rotate(-90 62 62)" strokeLinecap="round"/>
       <text x="62" y="62" dy=".35em" textAnchor="middle" className={s.ringNumber} style={{fill:"#ff4545"}}>{playRating.toFixed(1)}</text>
      </svg>
     </div>
     <div className={s.compareChange}><span aria-hidden="true">→</span><strong>+{Math.max(0,iosTopRating-playRating).toFixed(1)}</strong></div>
     <div className={s.compareRing}>
      <a className={s.compareCaption} href={iosTopRow.url||iosRow.url||'#'} target="_blank" rel="noreferrer">{iosName(iosTopRow.platform)}</a>
      <svg viewBox="0 0 124 124" role="img" aria-label={t('App Store rating','앱스토어 평점')+' '+iosTopRating.toFixed(1)}>
       <circle cx="62" cy="62" r="53" fill="none" stroke="#363636" strokeWidth="9"/>
       <circle cx="62" cy="62" r="53" pathLength="100" fill="none" stroke="#4ade80" strokeWidth="9" strokeDasharray={Math.min(100,iosTopRating/5*100)+' 100'} transform="rotate(-90 62 62)" strokeLinecap="round"/>
       <text x="62" y="62" dy=".35em" textAnchor="middle" className={s.ringNumber} style={{fill:"#4ade80"}}>{iosTopRating.toFixed(1)}</text>
      </svg>
     </div>
    </div>:
    <div className={s.referralMix} data-referral-ai-mix>
     <div className={s.referralHero}>
      <div><a className={s.referralSource} href={playRow.url||'#'} target="_blank" rel="noreferrer">Google Play</a><strong>{fiveShare.toFixed(1)}%</strong></div>
      <div className={s.referralGoal}><span>{t('1-star share','1점 비중')}</span><strong>{oneShare.toFixed(1)}%</strong></div>
     </div>
     <div className={s.referralProgress} role="img" aria-label={t('5-star share','5점 비중')+' '+fiveShare.toFixed(1)+'%, '+t('1-star share','1점 비중')+' '+oneShare.toFixed(1)+'%'}>
      <div className={s.referralGoalTrack}><i style={{width:Math.min(100,fiveShare)+'%'}}/></div>
      <div className={s.referralGoalDelta}>{t('5-star share','5점 비중')}</div>
     </div>
     <div className={s.referralMetrics} style={{display:'flex',flexDirection:'column',gap:8}}>
      <span style={{fontSize:11,color:'#647084'}}>{t('Star breakdown','별점 분포')}</span>
      <div style={{display:'flex',flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8}}>
       <span style={{display:'flex',alignItems:'center',gap:6}}><i style={{width:8,height:8,borderRadius:2,background:'#2563eb'}}/>{t('5-star','5점')} <strong style={{fontSize:16}}>{fiveShare.toFixed(1)}%</strong></span>
       <span style={{display:'flex',alignItems:'center',gap:6}}><i style={{width:8,height:8,borderRadius:2,background:'#9333ea'}}/>{t('1-star','1점')} <strong style={{fontSize:16}}>{oneShare.toFixed(1)}%</strong></span>
      </div>
     </div>
    </div>}
  </section>
 </div>
 <div className={s.bottom}><HomeReviewList/><section className={s.roadmapSlot}><HomeCompetitorBenchmark ko={ko}/></section><HomeGrowthChat search={search} bounce={bounce}/></div>
 <dialog ref={dialog} className={s.dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><div className={s.dialogHead}><strong>{t('Performance details','성장 실적 상세')}</strong><button aria-label={t('Close','닫기')} onClick={()=>dialog.current?.close()}><X size={19}/></button></div><HomeSearchInterest records={records} lang={lang}/></dialog>
 </div>;
}
