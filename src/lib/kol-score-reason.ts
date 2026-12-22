import {criteria} from './kol-evaluation.ts';

// One-line "why this score" for Creator Scout rows.
// The text is built only from facts the scoring model (creator-scoring.ts) recorded for that creator,
// so every line is specific to the row and never a shared category blurb.
export type ScoreFacts={
 strength:number; // 15 core · 12 strong · 10 adjacent
 top:number; // sampled uploads matching the top topic group
 sampled:number; // dated uploads in the evidence window
 relevant:number; // sampled uploads matching any topic group
 tutorials:number; // sampled uploads in review / how-to / deal formats
 fitBasis:'uploads'|'bio'|'category'|'none';
 reachMode:'views'|'shorts'|'subs'|'none';
 reach:number|null; // median views, Shorts median, or followers (see reachMode)
 ratio:number|null; // reach ÷ followers
 contact:boolean;active:boolean;last:string;publicRate:boolean;
 history:number;sponsored:number;dealContent:boolean;
 marketPts:number;computed:number|null;override:number|null;cap:number;
 groupEn:string;groupKo:string;
};
export type Explainable={
 score:number|null;parts:(number|null)[];coverage:number;earned:number;
 facts?:ScoreFacts;reasonEn?:string;reason?:string;
};
export type ScorePart={key:string;label:string;earned:number|null;weight:number;note:string};
export type ScoreExplanation={
 line:string; // one line, no wrapping
 title:string; // full tooltip: source + weighted breakdown
 parts:ScorePart[];
 curated:boolean; // score set by an analyst override rather than the model
 modelScore:number|null;
 fallback:boolean;
};

const MAX={en:66,ko:38}; // characters kept on the single line; the rest stays in the tooltip

const sig=(n:number,digits:number)=>String(Number(n.toPrecision(digits)));
const compactEn=(n:number)=>{
 if(n>=1e6)return sig(n/1e6,2)+'M';
 if(n>=1e3)return sig(n/1e3,2)+'K';
 return String(Math.round(n));
};
const compactKo=(n:number)=>{
 if(n>=1e8)return sig(n/1e8,2)+'억';
 if(n>=1e6)return sig(n/1e4,2)+'만';
 if(n>=1e4)return (n/1e4).toFixed(1).replace(/\.0$/,'')+'만';
 return Math.round(n).toLocaleString('ko-KR');
};

export function explainScore(a:Explainable,brand:string,lang:'en'|'ko'):ScoreExplanation{
 const ko=lang==='ko',f=a.facts;
 const curated=!!f&&f.override!==null;
 const modelScore=f?f.computed:null;
 const part=(i:number,note:string)=>({key:['fit','reach','format','readiness','novelty'][i],label:criteria[i][ko?0:1],earned:a.parts[i]??null,weight:criteria[i][2],note});
 if(!f){
  // Other scouting lanes do not record facts: keep their existing reason and show the weighted parts only.
  const line=(ko?a.reason:a.reasonEn)||'';
  return {line,title:line,parts:a.parts.map((_,i)=>part(i,'')),curated:false,modelScore:null,fallback:true};
 }
 const brandTag=brand.trim();
 const pct=f.ratio!==null&&f.ratio!==undefined?Math.round(f.ratio*100):null;
 // 1) Target fit: what actually established the topic match.
 const fit=!ko
  ?f.fitBasis==='uploads'?`${f.top}/${f.sampled} on topic`:f.fitBasis==='bio'?`bio matches ${f.groupEn}`:f.fitBasis==='category'?'category match only':'no topic match'
  :f.fitBasis==='uploads'?`주제 일치 ${f.top}/${f.sampled}`:f.fitBasis==='bio'?`채널 소개에서 ${f.groupKo} 확인`:f.fitBasis==='category'?'카테고리만 일치':'주제 불일치';
 // 2) Reach: the number the influence part was built on.
 const c=ko?compactKo:compactEn;
 const reach=!ko
  ?f.reachMode==='views'?`${c(f.reach??0)} median views`:f.reachMode==='shorts'?`~${c(f.reach??0)} Shorts views`:f.reachMode==='subs'?`${c(f.reach??0)} followers`:'reach unknown'
  :f.reachMode==='views'?`중앙 조회수 ${c(f.reach??0)}`:f.reachMode==='shorts'?`Shorts 조회수 약 ${c(f.reach??0)}`:f.reachMode==='subs'?`팔로워 ${c(f.reach??0)}`:'도달 정보 없음';
 const ratio=f.reachMode!=='subs'&&pct!==null?(!ko?` (${pct<1?'<1':pct}% of subs)`:` (구독자의 ${pct<1?'1% 미만':pct+'%'})`):'';
 // 3) What lifts or caps the score, most decisive first. Least important items are dropped first when the line is full.
 const extras:string[]=[];
 if(f.sponsored)extras.push(!ko?'prior sponsor':`기존 ${brandTag} 협찬 이력`);
 else if(f.history)extras.push(!ko?`covered ${brandTag}`:`기존 ${brandTag} 콘텐츠 있음`);
 if(f.dealContent)extras.push(!ko?'competitor deal content':'경쟁 혜택 콘텐츠');
 if(!f.active)extras.push(f.last?(!ko?`inactive since ${f.last.slice(0,7)}`:`${f.last.slice(0,7)} 이후 미활동`):(!ko?'no recent uploads':'최근 업로드 없음'));
 if(f.reachMode==='subs')extras.push(!ko?'no view data':'조회수 미공개');
 if(f.fitBasis==='uploads')extras.push(f.tutorials===0?(!ko?'no how-to formats':'사용법·리뷰 형식 없음'):(!ko?`${f.tutorials} how-to upload${f.tutorials===1?'':'s'}`:`사용법·리뷰 ${f.tutorials}건`));
 else extras.push(!ko?'profile fit only':'프로필 기준 적합');
 if(!f.contact)extras.push(!ko?'no public contact':'공개 연락처 없음');
 if(f.contact&&f.active&&f.publicRate)extras.push(!ko?'contactable · public rate':'연락 가능 · 공개 견적');
 else if(f.contact&&f.active)extras.push(!ko?'contactable':'연락 가능');
 // 4) Part notes for the tooltip / drawer.
 const notes=[
  f.fitBasis==='uploads'?(!ko?`${f.groupEn}: ${f.top} of ${f.sampled} sampled uploads, ${f.strength===15?'core':f.strength===12?'strong':'adjacent'} topic${f.marketPts?` · ${f.marketPts>2?'core market':f.marketPts===2?'secondary market':'local market'}`:''}`:`${f.groupKo}: 표본 ${f.sampled}개 중 ${f.top}개 일치`):!ko?`${f.groupEn} from ${f.fitBasis==='bio'?'channel bio':'listed category'}; no matching uploads sampled`:`${f.groupKo} · ${f.fitBasis==='bio'?'채널 소개':'등록 카테고리'} 기준, 일치 업로드 없음`,
  reach+ratio,
  f.fitBasis==='uploads'?(!ko?`${f.tutorials} of ${f.sampled} uploads in review / how-to / deal formats${f.dealContent?' · competitor deal content':''}`:`사용법·리뷰 형식 ${f.tutorials}/${f.sampled}${f.dealContent?' · 경쟁 혜택 콘텐츠':''}`):(!ko?`Profile positioning (${f.strength} base), no uploads to score`:`프로필 기준(${f.strength}점), 평가할 업로드 없음`),
  !ko?`${f.active?'active in the last 90 days':'not active in the last 90 days'} · ${f.contact?'public contact found':'no public contact'} · ${f.publicRate?'public rate':'no public rate'}`:`최근 90일 ${f.active?'활동':'미활동'} · ${f.contact?'공개 연락처 있음':'공개 연락처 없음'} · ${f.publicRate?'공개 견적':'공개 견적 없음'}`,
  f.sponsored?(!ko?`prior ${brandTag} sponsorship · score capped at ${f.cap}`:`기존 ${brandTag} 협찬 · 점수 상한 ${f.cap}`):f.history?(!ko?`${brandTag} already covered · score capped at ${f.cap}`:`기존 ${brandTag} 콘텐츠 · 점수 상한 ${f.cap}`):a.parts[4]===null?(!ko?'no dated uploads to judge':`최근 업로드 없음`):(!ko?`no ${brandTag} content yet · fresh audience`:`${brandTag} 소개 이력 없음 · 신규 오디언스`),
 ];
 const parts=a.parts.map((_,i)=>part(i,notes[i]||''));
 const breakdown=parts.map(p=>`${p.label} ${p.earned===null?'n/a':p.earned+'/'+p.weight}`).join(ko?' · ':' · ');
 const title=curated
  ?(!ko?`Analyst-calibrated ${f.override} · model score from sampled data ${modelScore??'n/a'}${a.coverage<100?' (partial data)':''} · ${breakdown}`:`분석가 조정 ${f.override} · 표본 데이터 기준 모델 점수 ${modelScore??'미산출'}${a.coverage<100?' (일부 데이터만 반영)':''} · ${breakdown}`)
  :(!ko?`Model score ${modelScore??'n/a'}${a.coverage<100?' (partial data)':''} · ${breakdown}`:`모델 점수 ${modelScore??'미산출'}${a.coverage<100?' (일부 데이터만 반영)':''} · ${breakdown}`);
 // 5) Single line: fit · reach · most decisive extras; drop extras from the least important end until it fits.
 const max=MAX[lang];
 let line='';
 const kept=[...extras];
 for(;;){
  line=[fit,reach+ratio,...kept].join(ko?' · ':' · ');
  if(line.length<=max||!kept.length)break;
  kept.pop();
 }
 if(line.length>max&&ratio)line=[fit,reach,...kept].join(ko?' · ':' · ');
 return {line,title,parts,curated,modelScore,fallback:false};
}
