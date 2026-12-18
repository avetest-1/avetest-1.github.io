//# allFunctionsCalledOnLoad
import{s as e}from"./Cu_xJmJ7.js";import{On as t,_ as n,b as r,g as i,k as a,mt as o,nr as s,rr as c,y as l}from"./BE8L_o33.js";import{g as u}from"./BxBqyGwa.js";import{N as d}from"./DEG762i8.js";import{s as f,t as p}from"./CSASCJ-Q.js";var m=e(u(),1);function h(e){let t=Number(e||0);return t<0?{bg:`var(--fall-two)`,color:`var(--fall-one)`}:t>2e3?{bg:`var(--rise-one-30)`,color:`var(--rise-one)`}:t>0?{bg:`var(--rise-two)`,color:`var(--rise-one)`}:{bg:`var(--rise-one-3)`,color:`var(--third-text)`}}function g(e){return`${Number(e)>0?`+`:``}${f(e||0)}`}function _(e,t){let n=Number(e.profit||0),r=`color: var(--rise-one)`,i=`color: var(--fall-one)`;return`
    <div>
      <div class="text-12px color-[--main-text] mb-12px">${(0,m.default)(e.date).format(`YYYY-MM-DD`)}</div>
      <div class="text-12px color-[--third-text] flex items-center gap-16px">
        <div class="flex flex-col items-center gap-4px">
          <span class="lh-16px">${t(n>0?`dailyProfit`:`dailyLoss`)}</span>
          <span class="lh-16px" style="color: ${h(n).color}">${f(Math.abs(n))}</span>
        </div>
        <div class="flex flex-col items-center gap-4px">
          <span class="lh-16px">${t(`dailyTxns`)}</span>
          <span class="lh-16px"><span style="${r}">${e.total_buy_count||0}</span>/<span style="${i}">${e.total_sell_count||0}</span></span>
        </div>
        <div class="flex flex-col items-center gap-4px">
          <span class="lh-16px">${t(`dailyVolume`)}</span>
          <span class="lh-16px"><span style="${r}">$${p(Math.abs(e.buy_volume||0))}</span>/<span style="${i}">$${p(Math.abs(e.sell_volume||0))}</span></span>
        </div>
      </div>
    </div>
  `}function v(){return{backgroundColor:d(`--bg-module`),borderColor:d(`--divider-1`),borderWidth:1,padding:12,extraCssText:`border-radius: 8px; box-shadow: none;`}}var y=`--el-popover-bg-color: var(--bg-module); --el-bg-color-overlay: var(--bg-module); --el-popover-border-color: var(--divider-1); --el-popover-padding: 12px; border-radius: 8px; box-shadow: none`;function b(e,t,n=(0,m.default)().format(`YYYY-MM-DD`)){let r=(0,m.default)(e).startOf(`month`).add(t,`month`);return r.isSame(n,`month`)?n:r.endOf(`month`).format(`YYYY-MM-DD`)}var x={key:0,class:`font-500`},S=Object.assign(a({__name:`pnlDayCell`,props:{date:{},profit:{},selected:{type:Boolean}},setup(e){let a=e,u=i(()=>!!Number(a.profit)),d=i(()=>{let e=Number(a.profit||0);return e<0?{bg:`color-mix(in srgb, var(--market-down) 10%, transparent)`,color:`var(--market-down)`}:e>0?{bg:`color-mix(in srgb, var(--market-up) 10%, transparent)`,color:`var(--market-up)`}:{bg:`var(--deepen-3)`,color:a.profit!==null&&!(0,m.default)(a.date).isAfter((0,m.default)(),`day`)?`var(--fg-1)`:`var(--fg-3)`}});return(i,a)=>(o(),r(`div`,{class:`flex flex-col items-center justify-center h-42px rounded-4px cursor-pointer text-11px lh-normal`,style:s({background:t(d).bg,color:t(d).color,boxShadow:e.selected?`inset 0 0 0 1px currentColor`:void 0})},[n(`span`,null,c(t(m.default)(e.date).format(`D`)),1),t(u)?(o(),r(`span`,x,c(t(g)(e.profit)),1)):l(``,!0)],4))}}),{__name:`PnlCalendarPnlDayCell`});export{_ as a,v as i,b as n,y as r,S as t};