//# allFunctionsCalledOnLoad
import{t as e}from"./CSASCJ-Q.js";function t(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function n(n,r,i){return`
    <div class="flex-start" style="color:var(--main-text1)">
      ${n(`baseTokenPool`)}
      <span class="text-12px ml-5px">
        ${e(r||0)}
        <span class="text-11px ml-4px">
          ${t(String(i??``))}
        </span>
      </span>
    </div>
  `}function r(e,t,n){return t!==`main`&&t!==`rwa`?``:`<div style="color: var(--secondary-text1); font-size: 11px; line-height: 16px; ${n?`margin-top: 4px;`:``} display: flex; align-items: center;">
        <img src="https://www.iconaves.com/address_portrait/KOL_V.png" style="width: 14px; height: 14px; margin-right: 4px; border-radius: 50%; vertical-align: middle;">${e(t===`rwa`?`quoteTagVerifiedRwa`:`quoteTagMainstream`)}
      </div>`}function i(e,t,n=``){return!e&&!t&&!n?``:`
    <div style="margin-bottom: 10px;margin-top: 4px">
      ${e?`<div style="margin-bottom: 4px;">${e}</div>`:``}
      ${t}
      ${n}
    </div>
  `}function a(e){return/^0x[0-9a-fA-F]{40}$/.test(e)?e.toLowerCase():e}function o(e,t){if(!e)return null;let n=a(String(e.target_token||t||``));if(!n)return null;let r=a(String(e.token0_address||``)),i=a(String(e.token1_address||``));return r&&r===n?i?{address:i,symbol:String(e.token1_symbol||``),logo:String(e.token1_logo_url||``),reserve:Number(e.reserve1)||0}:null:i&&i===n&&r?{address:r,symbol:String(e.token0_symbol||``),logo:String(e.token0_logo_url||``),reserve:Number(e.reserve0)||0}:null}var s=new WeakMap;function c(e){let t=s.get(e);if(t)return t;t=new Map;for(let n of e){if(!n?.chain)continue;let e=new Map;for(let t of n.rwa_base_tokens||[])t?.hash&&t.hash!==`rwa`&&e.set(a(t.hash),{kind:`rwa`,token:t});for(let t of n.base_tokens||[])t?.hash&&t.hash!==`rwa`&&t.id!==`rwa`&&e.set(a(t.hash),{kind:`main`,token:t});t.set(n.chain,e)}return s.set(e,t),t}function l(e,t,n){if(!e||!t||!n?.length)return null;let r=c(n).get(t);return r?r.get(a(e))||{kind:`unverified`}:null}function u(e,t,n,r){let i=o(e,r);if(!i)return null;let a=l(i.address,t,n);return a?a.token?{kind:a.kind,symbol:a.token.name||i.symbol,logo:a.token.logo_url||i.logo,address:i.address,reserve:i.reserve}:i.symbol?{kind:`unverified`,symbol:i.symbol,logo:i.logo,address:i.address,reserve:i.reserve}:null:null}export{i as a,n as i,l as n,r as o,o as r,u as t};