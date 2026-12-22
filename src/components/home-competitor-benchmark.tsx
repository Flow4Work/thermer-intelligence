import data from '../../public/data/growth-competitor-benchmark.json';
import s from './home-competitor-benchmark.module.css';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

const compact=(n:number)=>Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(n);
const srcLabel=(u:string)=>{try{const h=new URL(String(u||'')).hostname.replace(/^www\./,'');if(/vaneform/i.test(h))return 'Vaneform';if(/similarweb/i.test(h))return 'Similarweb';if(/hypestat/i.test(h))return 'HypeStat';return h||'Source'}catch{return 'Vaneform'}};
const D:any=data;

function StoreBenchmark({ko}:{ko:boolean}){
 const t=(en:string,kr:string)=>ko?kr:en;
 const rowsAll:any[]=D.rows||[];
 const base=rowsAll.find(r=>r.group==='base'&&r.store==='Google Play')||rowsAll.find(r=>r.group==='base')||rowsAll[0];
 const rows=rowsAll.filter(r=>r.group!=='base'&&r.store==='Google Play'&&Number.isFinite(r.installs)).sort((a,b)=>b.installs-a.installs).slice(0,11);
 const scale=Math.max(...rows.map(r=>Math.abs(Math.log2(r.installs/base.installs))),1);
 const period=String(D.period||'').replace('-','.');
 return <section className={s.card} data-competitor-benchmark>
  <div className={s.header}><h2>{t('Competitor apps','경쟁사 앱')}</h2><a className={s.source} href={base.url} target="_blank" rel="noreferrer">Google Play <span title={t('Store listing data','스토어 표시값')}>{period}</span></a></div>
  <div className={s.content}>
   <div className={s.summary}><span className={s.summaryLabel}>{t('Thermer Google Play installs','Thermer 구글 플레이 설치')}</span><strong>{base.installsLabel}</strong></div>
   <div className={s.chartWrap}>
    <div className={s.chart} aria-label={t('Logarithmic install ratio versus Thermer','Thermer 대비 설치 배수 로그 척도')}>
     <div className={s.tableHead}><div className={s.colName}>{t('App','앱')}</div>
     <div className={s.axis}><span title={t('Thermer is the baseline; bars show logarithmic install ratios.','Thermer 기준 설치 배수의 로그 척도입니다.')}>{t('Baseline','자사 기준')}</span></div>
     <div className={s.colVisits}>{t('Installs','설치')}</div>
     <div className={s.colDelta}>{t('Gap','차이')}</div>
     <div className={s.colSearch}><TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger type="button" className={s.searchTrigger} aria-label={t('About store rating','스토어 평점 설명')}>{t('Rating','평점')}<svg aria-hidden="true" width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="6" cy="6" r="5"/><path d="M6 5.3v3M6 3.3v.7" strokeLinecap="round"/></svg></TooltipTrigger><TooltipContent side="top" align="end" sideOffset={8} collisionPadding={12} className={s.searchTooltip}>
      <div className={s.tooltipTitle}>{t('Google Play rating','구글 플레이 평점')}</div>
      <div className={s.tooltipDescription}>{t('Listing rating and review count shown on Google Play at collection time.','수집 시점에 구글 플레이에 표시된 평점과 리뷰 수입니다.')}</div>
      <div className={s.tooltipExample}>{t('4.4 = 4.4 out of 5.','4.4 = 5점 만점에 4.4.')}</div>
      <div className={s.tooltipSource}>{'Google Play · '+period}</div>
     </TooltipContent></Tooltip></TooltipProvider></div></div>
     <div className={s.rows}>
      {rows.map(r=>{
       const change=r.installs-base.installs,width=Math.abs(Math.log2(r.installs/base.installs))/scale*48;
       return <div className={s.row} key={String(r.appId||r.name)}>
        <a className={s.name} href={r.url} target="_blank" rel="noreferrer" title={r.name+(r.note?' · '+r.note:'')+' · Google Play · '+period}>{r.shortName||r.name}</a>
        <div className={s.track} aria-hidden="true"><i style={{width:width+'%',left:change>=0?'50%':undefined,right:change<0?'50%':undefined}} data-positive={change>=0}/></div>
        <strong>{r.installsLabel}</strong>
        <span className={s.difference} data-negative={change<0}>{change>0?'+':change<0?'−':''}{compact(Math.abs(change))}</span>
        <span className={s.secondary}>{typeof r.rating==='number'?r.rating.toFixed(1):'—'}</span>
       </div>;
      })}
     </div>
    </div>
   </div>
  </div>
 </section>;
}

export function HomeCompetitorBenchmark({ko}:{ko:boolean}){
 if(D.metric==='installs') return <StoreBenchmark ko={ko}/>;
 const t=(en:string,kr:string)=>ko?kr:en;
 const base=D.rows.find((r:any)=>r.name==='Thermer')||D.rows[0]!;
 const rows=D.rows.filter((r:any)=>r.group!=='base'&&r.name!==base.name&&Number.isFinite(r.visits)).sort((a:any,b:any)=>b.visits-a.visits);
 const scale=Math.max(...rows.map((r:any)=>Math.abs(Math.log2(r.visits/base.visits))),1);
 const searchLabel=t('Percentage of all visits that come from search engines.','전체 방문 중 검색 엔진을 통해 유입된 방문의 비율입니다.');
 return <section className={s.card} data-competitor-benchmark>
  <div className={s.header}><h2>{t('Competitor traffic','경쟁사 트래픽')}</h2><a className={s.source} href={base.source} target="_blank" rel="noreferrer">{srcLabel(base.source)==='Vaneform'&&<img src="/brands/vaneform.png" width={12} height={12} alt=""/>} {srcLabel(base.source)} <span title={t('Traffic estimate','트래픽 추정치')}>{String(D.period||'').replace('-','.')} {t('Est.','추정')}</span></a></div>
  <div className={s.content}>
   <div className={s.summary}><span className={s.summaryLabel}>{t('Thermer monthly visits','Thermer 월간 방문')}</span><strong>{compact(base.visits)}</strong></div>
   <div className={s.chartWrap}>
    <div className={s.chart} aria-label={t('Logarithmic visit ratio versus Thermer','Thermer 대비 방문 배수 로그 척도')}>
     <div className={s.tableHead}><div className={s.colName}>{t('Platform','플랫폼')}</div>
     <div className={s.axis}><span title={t('Thermer is the baseline; bars show logarithmic visit ratios.','Thermer 기준 방문 배수의 로그 척도입니다.')}>{t('Baseline','자사 기준')}</span></div>
     <div className={s.colVisits}>{t('Visits','월간 방문')}</div>
     <div className={s.colDelta}>{t('Gap','차이')}</div>
     <div className={s.colSearch}><TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger type="button" className={s.searchTrigger} aria-label={t('About search traffic share','검색 유입률 설명')}>{t('Search %','검색 유입률')}<svg aria-hidden="true" width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="6" cy="6" r="5"/><path d="M6 5.3v3M6 3.3v.7" strokeLinecap="round"/></svg></TooltipTrigger><TooltipContent side="top" align="end" sideOffset={8} collisionPadding={12} className={s.searchTooltip}>
      <div className={s.tooltipTitle}>{t('Search traffic share','검색 유입 비중')}</div>
      <div className={s.tooltipDescription}>{searchLabel}</div>
      <div className={s.tooltipExample}>{t('25% = 1 in 4 visits from search.','25% = 방문 4건 중 1건이 검색 유입.')}</div>
      <div className={s.tooltipSource}>{srcLabel(base.source)+' '+t('estimate','추정치')+' · '+String(D.period||'').replace('-','.')}</div>
     </TooltipContent></Tooltip></TooltipProvider></div></div>
     <div className={s.rows}>
      {rows.map((r:any)=>{
       const change=r.visits-base.visits,width=Math.abs(Math.log2(r.visits/base.visits))/scale*48;
       return <div className={s.row} key={r.name}>
        <a className={s.name} href={r.source} target="_blank" rel="noreferrer" title={r.name+' · '+srcLabel(r.source||base.source)+' · '+String(D.period||'')+' · estimated'}>{r.name}</a>
        <div className={s.track} aria-hidden="true"><i style={{width:width+'%',left:change>=0?'50%':undefined,right:change<0?'50%':undefined}} data-positive={change>=0}/></div>
        <strong>{compact(r.visits)}</strong>
        <span className={s.difference} data-negative={change<0}>{change>0?'+':change<0?'−':''}{compact(Math.abs(change))}</span>
        <span className={s.secondary}>{r.search.toFixed(1)}%</span>
       </div>;
      })}
     </div>
    </div>
   </div>
  </div>
 </section>;
}