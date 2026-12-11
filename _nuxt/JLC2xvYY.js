const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BYsyFia-.js","./6Z2aRNIp.js","./CNhlA6P5.js","./CQRl6WFc.js","./CGXiz91S.js","./Bozo-Uaw.js","./CWfTWHdu.js","./kIijOhUy.js","./DRHtxmyR.js","./762-BIzh.js","./DxH0_0q-.js","./Dp2I24Ty.js","./CQsKLQOT.js","./DTPexrW8.js","./BRhC7Fhp.js","./vS-iZkHG.js","./CZlte1Ee.js","./CdbsBuAj.js","./CVTLoi1x.js","./MQQHOr6t.js","./D1G8Eyd0.js","./DoufSKVY.js","./C2v2DVBo.js","./CJ065kyh.js","./CBHwEl-h.js","./NaZjeulC.js","./Bq32Ib50.js","./CS4u6BN0.js","./BdzxMiqF.js","./z2DtoOqc.js","./DmOhjntr.js","./9WQ3_KK7.js","./a3BRrNy7.js","./DFCkoAt0.js","./B3ET6UEI.js","./rw3B94Nn.js","./DKfbaMv_.js","./BjuyRTuf.js","./BN4wKms4.js","./DZp9-0Vr.js","./COhXL2j5.js","./gCzRRYqs.js","./KwFSCwSw.js","./CBScmLtU.js","./DDypBbsr.js","./CBQDY4Xt.js","./DWEjkKwE.js","./DhklATIz.js","./DUscT8_e.js","./DrFpLmLT.js","./BUr7nv_Q.js","./20zFYYav.js","./B99PBNmD.js","./Clu-2soU.js","./M3x4Lh_Q.js","./7J551kPP.js","./B_MMOk-B.js","./CpwjBdJ8.js","./DF1D4yzP.js","./DJmovFwm.js","./DwlnHHdT.js","./CrYqgRhB.js","./X2_3JEYv.js","./D7_pHyrU.js","./5SJSRKJd.js","./Buns02Qr.js","./BN534TAF.js","./DarXAbpB.js","./T2LMbqY-.js","./DqJ417ri.js","./Ca_zR6E0.js","./DWU58icv.js","./BddmPBPz.js","./DhZ9Tcuj.js","./CSe5h3pl.js","./DtNZ0N1F.js"])))=>i.map(i=>d[i]);
import{t}from"./BAez0f87.js";import{i as e,n as a,r,t as i}from"./6Z2aRNIp.js";import{i as o,n,o as s,r as c}from"./CNhlA6P5.js";import{a as l,n as d,r as g}from"./B5w2ur4S.js";var p={attribute:!0,type:String,converter:r,reflect:!1,hasChanged:a},u=(t=p,e,a)=>{const{kind:r,metadata:i}=a;let o=globalThis.litPropertyMetadata.get(i);if(void 0===o&&globalThis.litPropertyMetadata.set(i,o=new Map),"setter"===r&&((t=Object.create(t)).wrapped=!0),o.set(a.name,t),"accessor"===r){const{name:r}=a;return{set(a){const i=e.get.call(this);e.set.call(this,a),this.requestUpdate(r,i,t)},init(e){return void 0!==e&&this.C(r,void 0,t,e),e}}}if("setter"===r){const{name:r}=a;return function(a){const i=this[r];e.call(this,a),this.requestUpdate(r,i,t)}}throw Error("Unsupported decorator location: "+r)};function h(t){return(e,a)=>"object"==typeof a?u(t,e,a):((t,e,a)=>{const r=e.hasOwnProperty(a);return e.constructor.createProperty(a,t),r?Object.getOwnPropertyDescriptor(e,a):void 0})(t,e,a)}function f(t){return h({...t,state:!0,attribute:!1})}var m={getSpacingStyles:(t,e)=>Array.isArray(t)?t[e]?`var(--wui-spacing-${t[e]})`:void 0:"string"==typeof t?`var(--wui-spacing-${t})`:void 0,getFormattedDate:t=>new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}).format(t),getHostName(t){try{return new URL(t).hostname}catch(e){return""}},getTruncateString:({string:t,charsStart:e,charsEnd:a,truncate:r})=>t.length<=e+a?t:"end"===r?`${t.substring(0,e)}...`:"start"===r?`...${t.substring(t.length-a)}`:`${t.substring(0,Math.floor(e))}...${t.substring(t.length-Math.floor(a))}`,generateAvatarColors(t){const e=t.toLowerCase().replace(/^0x/iu,"").replace(/[^a-f0-9]/gu,"").substring(0,6).padEnd(6,"0"),a=this.hexToRgb(e),r=getComputedStyle(document.documentElement).getPropertyValue("--w3m-border-radius-master"),i=100-3*Number(r?.replace("px","")),o=`${i}% ${i}% at 65% 40%`,n=[];for(let s=0;s<5;s+=1){const t=this.tintColor(a,.15*s);n.push(`rgb(${t[0]}, ${t[1]}, ${t[2]})`)}return`\n    --local-color-1: ${n[0]};\n    --local-color-2: ${n[1]};\n    --local-color-3: ${n[2]};\n    --local-color-4: ${n[3]};\n    --local-color-5: ${n[4]};\n    --local-radial-circle: ${o}\n   `},hexToRgb(t){const e=parseInt(t,16);return[e>>16&255,e>>8&255,255&e]},tintColor(t,e){const[a,r,i]=t;return[Math.round(a+(255-a)*e),Math.round(r+(255-r)*e),Math.round(i+(255-i)*e)]},isNumber:t=>/^[0-9]+$/u.test(t),getColorTheme:t=>t||("undefined"!=typeof window&&window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)")?.matches?"dark":"light":"dark"),splitBalance(t){const e=t.split(".");return 2===e.length?[e[0],e[1]]:["0","00"]},roundNumber:(t,e,a)=>t.toString().length>=e?Number(t).toFixed(a):t,formatNumberToLocalString:(t,e=2)=>void 0===t?"0.00":"number"==typeof t?t.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e}):parseFloat(t).toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e})};function v(t){return function(e){return"function"==typeof e?function(t,e){return customElements.get(t)||customElements.define(t,e),e}(t,e):function(t,e){const{kind:a,elements:r}=e;return{kind:a,elements:r,finisher(e){customElements.get(t)||customElements.define(t,e)}}}(t,e)}}var w=e`
  :host {
    display: flex;
    width: inherit;
    height: inherit;
  }
`,_=function(t,e,a,r){var i,o=arguments.length,n=o<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(i=t[s])&&(n=(o<3?i(n):o>3?i(e,a,n):i(e,a))||n);return o>3&&n&&Object.defineProperty(e,a,n),n},y=class extends i{render(){return this.style.cssText=`\n      flex-direction: ${this.flexDirection};\n      flex-wrap: ${this.flexWrap};\n      flex-basis: ${this.flexBasis};\n      flex-grow: ${this.flexGrow};\n      flex-shrink: ${this.flexShrink};\n      align-items: ${this.alignItems};\n      justify-content: ${this.justifyContent};\n      column-gap: ${this.columnGap&&`var(--wui-spacing-${this.columnGap})`};\n      row-gap: ${this.rowGap&&`var(--wui-spacing-${this.rowGap})`};\n      gap: ${this.gap&&`var(--wui-spacing-${this.gap})`};\n      padding-top: ${this.padding&&m.getSpacingStyles(this.padding,0)};\n      padding-right: ${this.padding&&m.getSpacingStyles(this.padding,1)};\n      padding-bottom: ${this.padding&&m.getSpacingStyles(this.padding,2)};\n      padding-left: ${this.padding&&m.getSpacingStyles(this.padding,3)};\n      margin-top: ${this.margin&&m.getSpacingStyles(this.margin,0)};\n      margin-right: ${this.margin&&m.getSpacingStyles(this.margin,1)};\n      margin-bottom: ${this.margin&&m.getSpacingStyles(this.margin,2)};\n      margin-left: ${this.margin&&m.getSpacingStyles(this.margin,3)};\n    `,s`<slot></slot>`}};y.styles=[l,w],_([h()],y.prototype,"flexDirection",void 0),_([h()],y.prototype,"flexWrap",void 0),_([h()],y.prototype,"flexBasis",void 0),_([h()],y.prototype,"flexGrow",void 0),_([h()],y.prototype,"flexShrink",void 0),_([h()],y.prototype,"alignItems",void 0),_([h()],y.prototype,"justifyContent",void 0),_([h()],y.prototype,"columnGap",void 0),_([h()],y.prototype,"rowGap",void 0),_([h()],y.prototype,"gap",void 0),_([h()],y.prototype,"padding",void 0),_([h()],y.prototype,"margin",void 0),y=_([v("wui-flex")],y);var b=t=>t??n,{I:S}=o,E=1,$=2,x=t=>(...e)=>({_$litDirective$:t,values:e}),j=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,a){this._$Ct=t,this._$AM=e,this._$Ci=a}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},P=(t,e)=>{const a=t._$AN;if(void 0===a)return!1;for(const r of a)r._$AO?.(e,!1),P(r,e);return!0},R=t=>{let e,a;do{if(void 0===(e=t._$AM))break;a=e._$AN,a.delete(t),t=e}while(0===a?.size)},A=t=>{for(let e;e=t._$AM;t=e){let a=e._$AN;if(void 0===a)e._$AN=a=new Set;else if(a.has(t))break;a.add(t),k(e)}};function T(t){void 0!==this._$AN?(R(this),this._$AM=t,A(this)):this._$AM=t}function O(t,e=!1,a=0){const r=this._$AH,i=this._$AN;if(void 0!==i&&0!==i.size)if(e)if(Array.isArray(r))for(let o=a;o<r.length;o++)P(r[o],!1),R(r[o]);else null!=r&&(P(r,!1),R(r));else P(this,t)}var k=t=>{t.type==$&&(t._$AP??=O,t._$AQ??=T)},L=class extends j{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,a){super._$AT(t,e,a),A(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(P(this,t),R(this))}setValue(t){if((t=>void 0===t.strings)(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}},D=class{constructor(t){this.G=t}disconnect(){this.G=void 0}reconnect(t){this.G=t}deref(){return this.G}},C=class{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){this.Y??=new Promise(t=>this.Z=t)}resume(){this.Z?.(),this.Y=this.Z=void 0}},I=t=>!(t=>null===t||"object"!=typeof t&&"function"!=typeof t)(t)&&"function"==typeof t.then,z=1073741823,V=x(class extends L{constructor(){super(...arguments),this._$Cwt=z,this._$Cbt=[],this._$CK=new D(this),this._$CX=new C}render(...t){return t.find(t=>!I(t))??c}update(t,e){const a=this._$Cbt;let r=a.length;this._$Cbt=e;const i=this._$CK,o=this._$CX;this.isConnected||this.disconnected();for(let n=0;n<e.length&&!(n>this._$Cwt);n++){const t=e[n];if(!I(t))return this._$Cwt=n,t;n<r&&t===a[n]||(this._$Cwt=z,r=0,Promise.resolve(t).then(async e=>{for(;o.get();)await o.get();const a=i.deref();if(void 0!==a){const r=a._$Cbt.indexOf(t);r>-1&&r<a._$Cwt&&(a._$Cwt=r,a.setValue(e))}}))}return c}disconnected(){this._$CK.disconnect(),this._$CX.pause()}reconnected(){this._$CK.reconnect(this),this._$CX.resume()}}),B=new class{constructor(){this.cache=new Map}set(t,e){this.cache.set(t,e)}get(t){return this.cache.get(t)}has(t){return this.cache.has(t)}delete(t){this.cache.delete(t)}clear(){this.cache.clear()}},H=e`
  :host {
    display: flex;
    aspect-ratio: var(--local-aspect-ratio);
    color: var(--local-color);
    width: var(--local-width);
  }

  svg {
    width: inherit;
    height: inherit;
    object-fit: contain;
    object-position: center;
  }

  .fallback {
    width: var(--local-width);
    height: var(--local-height);
  }
`,M=function(t,e,a,r){var i,o=arguments.length,n=o<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(i=t[s])&&(n=(o<3?i(n):o>3?i(e,a,n):i(e,a))||n);return o>3&&n&&Object.defineProperty(e,a,n),n},N={add:async()=>(await t(async()=>{const{addSvg:t}=await import("./BYsyFia-.js");return{addSvg:t}},__vite__mapDeps([0,1,2]),import.meta.url)).addSvg,allWallets:async()=>(await t(async()=>{const{allWalletsSvg:t}=await import("./CQRl6WFc.js");return{allWalletsSvg:t}},__vite__mapDeps([3,1,2]),import.meta.url)).allWalletsSvg,arrowBottomCircle:async()=>(await t(async()=>{const{arrowBottomCircleSvg:t}=await import("./CGXiz91S.js");return{arrowBottomCircleSvg:t}},__vite__mapDeps([4,1,2]),import.meta.url)).arrowBottomCircleSvg,appStore:async()=>(await t(async()=>{const{appStoreSvg:t}=await import("./Bozo-Uaw.js");return{appStoreSvg:t}},__vite__mapDeps([5,1,2]),import.meta.url)).appStoreSvg,apple:async()=>(await t(async()=>{const{appleSvg:t}=await import("./CWfTWHdu.js");return{appleSvg:t}},__vite__mapDeps([6,1,2]),import.meta.url)).appleSvg,arrowBottom:async()=>(await t(async()=>{const{arrowBottomSvg:t}=await import("./kIijOhUy.js");return{arrowBottomSvg:t}},__vite__mapDeps([7,1,2]),import.meta.url)).arrowBottomSvg,arrowLeft:async()=>(await t(async()=>{const{arrowLeftSvg:t}=await import("./DRHtxmyR.js");return{arrowLeftSvg:t}},__vite__mapDeps([8,1,2]),import.meta.url)).arrowLeftSvg,arrowRight:async()=>(await t(async()=>{const{arrowRightSvg:t}=await import("./762-BIzh.js");return{arrowRightSvg:t}},__vite__mapDeps([9,1,2]),import.meta.url)).arrowRightSvg,arrowTop:async()=>(await t(async()=>{const{arrowTopSvg:t}=await import("./DxH0_0q-.js");return{arrowTopSvg:t}},__vite__mapDeps([10,1,2]),import.meta.url)).arrowTopSvg,bank:async()=>(await t(async()=>{const{bankSvg:t}=await import("./Dp2I24Ty.js");return{bankSvg:t}},__vite__mapDeps([11,1,2]),import.meta.url)).bankSvg,browser:async()=>(await t(async()=>{const{browserSvg:t}=await import("./CQsKLQOT.js");return{browserSvg:t}},__vite__mapDeps([12,1,2]),import.meta.url)).browserSvg,card:async()=>(await t(async()=>{const{cardSvg:t}=await import("./DTPexrW8.js");return{cardSvg:t}},__vite__mapDeps([13,1,2]),import.meta.url)).cardSvg,checkmark:async()=>(await t(async()=>{const{checkmarkSvg:t}=await import("./BRhC7Fhp.js");return{checkmarkSvg:t}},__vite__mapDeps([14,1,2]),import.meta.url)).checkmarkSvg,checkmarkBold:async()=>(await t(async()=>{const{checkmarkBoldSvg:t}=await import("./vS-iZkHG.js");return{checkmarkBoldSvg:t}},__vite__mapDeps([15,1,2]),import.meta.url)).checkmarkBoldSvg,chevronBottom:async()=>(await t(async()=>{const{chevronBottomSvg:t}=await import("./CZlte1Ee.js");return{chevronBottomSvg:t}},__vite__mapDeps([16,1,2]),import.meta.url)).chevronBottomSvg,chevronLeft:async()=>(await t(async()=>{const{chevronLeftSvg:t}=await import("./CdbsBuAj.js");return{chevronLeftSvg:t}},__vite__mapDeps([17,1,2]),import.meta.url)).chevronLeftSvg,chevronRight:async()=>(await t(async()=>{const{chevronRightSvg:t}=await import("./CVTLoi1x.js");return{chevronRightSvg:t}},__vite__mapDeps([18,1,2]),import.meta.url)).chevronRightSvg,chevronTop:async()=>(await t(async()=>{const{chevronTopSvg:t}=await import("./MQQHOr6t.js");return{chevronTopSvg:t}},__vite__mapDeps([19,1,2]),import.meta.url)).chevronTopSvg,chromeStore:async()=>(await t(async()=>{const{chromeStoreSvg:t}=await import("./D1G8Eyd0.js");return{chromeStoreSvg:t}},__vite__mapDeps([20,1,2]),import.meta.url)).chromeStoreSvg,clock:async()=>(await t(async()=>{const{clockSvg:t}=await import("./DoufSKVY.js");return{clockSvg:t}},__vite__mapDeps([21,1,2]),import.meta.url)).clockSvg,close:async()=>(await t(async()=>{const{closeSvg:t}=await import("./C2v2DVBo.js");return{closeSvg:t}},__vite__mapDeps([22,1,2]),import.meta.url)).closeSvg,compass:async()=>(await t(async()=>{const{compassSvg:t}=await import("./CJ065kyh.js");return{compassSvg:t}},__vite__mapDeps([23,1,2]),import.meta.url)).compassSvg,coinPlaceholder:async()=>(await t(async()=>{const{coinPlaceholderSvg:t}=await import("./CBHwEl-h.js");return{coinPlaceholderSvg:t}},__vite__mapDeps([24,1,2]),import.meta.url)).coinPlaceholderSvg,copy:async()=>(await t(async()=>{const{copySvg:t}=await import("./NaZjeulC.js");return{copySvg:t}},__vite__mapDeps([25,1,2]),import.meta.url)).copySvg,cursor:async()=>(await t(async()=>{const{cursorSvg:t}=await import("./Bq32Ib50.js");return{cursorSvg:t}},__vite__mapDeps([26,1,2]),import.meta.url)).cursorSvg,cursorTransparent:async()=>(await t(async()=>{const{cursorTransparentSvg:t}=await import("./CS4u6BN0.js");return{cursorTransparentSvg:t}},__vite__mapDeps([27,1,2]),import.meta.url)).cursorTransparentSvg,desktop:async()=>(await t(async()=>{const{desktopSvg:t}=await import("./BdzxMiqF.js");return{desktopSvg:t}},__vite__mapDeps([28,1,2]),import.meta.url)).desktopSvg,disconnect:async()=>(await t(async()=>{const{disconnectSvg:t}=await import("./z2DtoOqc.js");return{disconnectSvg:t}},__vite__mapDeps([29,1,2]),import.meta.url)).disconnectSvg,discord:async()=>(await t(async()=>{const{discordSvg:t}=await import("./DmOhjntr.js");return{discordSvg:t}},__vite__mapDeps([30,1,2]),import.meta.url)).discordSvg,etherscan:async()=>(await t(async()=>{const{etherscanSvg:t}=await import("./9WQ3_KK7.js");return{etherscanSvg:t}},__vite__mapDeps([31,1,2]),import.meta.url)).etherscanSvg,extension:async()=>(await t(async()=>{const{extensionSvg:t}=await import("./a3BRrNy7.js");return{extensionSvg:t}},__vite__mapDeps([32,1,2]),import.meta.url)).extensionSvg,externalLink:async()=>(await t(async()=>{const{externalLinkSvg:t}=await import("./DFCkoAt0.js");return{externalLinkSvg:t}},__vite__mapDeps([33,1,2]),import.meta.url)).externalLinkSvg,facebook:async()=>(await t(async()=>{const{facebookSvg:t}=await import("./B3ET6UEI.js");return{facebookSvg:t}},__vite__mapDeps([34,1,2]),import.meta.url)).facebookSvg,farcaster:async()=>(await t(async()=>{const{farcasterSvg:t}=await import("./rw3B94Nn.js");return{farcasterSvg:t}},__vite__mapDeps([35,1,2]),import.meta.url)).farcasterSvg,filters:async()=>(await t(async()=>{const{filtersSvg:t}=await import("./DKfbaMv_.js");return{filtersSvg:t}},__vite__mapDeps([36,1,2]),import.meta.url)).filtersSvg,github:async()=>(await t(async()=>{const{githubSvg:t}=await import("./BjuyRTuf.js");return{githubSvg:t}},__vite__mapDeps([37,1,2]),import.meta.url)).githubSvg,google:async()=>(await t(async()=>{const{googleSvg:t}=await import("./BN4wKms4.js");return{googleSvg:t}},__vite__mapDeps([38,1,2]),import.meta.url)).googleSvg,helpCircle:async()=>(await t(async()=>{const{helpCircleSvg:t}=await import("./DZp9-0Vr.js");return{helpCircleSvg:t}},__vite__mapDeps([39,1,2]),import.meta.url)).helpCircleSvg,image:async()=>(await t(async()=>{const{imageSvg:t}=await import("./COhXL2j5.js");return{imageSvg:t}},__vite__mapDeps([40,1,2]),import.meta.url)).imageSvg,id:async()=>(await t(async()=>{const{idSvg:t}=await import("./gCzRRYqs.js");return{idSvg:t}},__vite__mapDeps([41,1,2]),import.meta.url)).idSvg,infoCircle:async()=>(await t(async()=>{const{infoCircleSvg:t}=await import("./KwFSCwSw.js");return{infoCircleSvg:t}},__vite__mapDeps([42,1,2]),import.meta.url)).infoCircleSvg,lightbulb:async()=>(await t(async()=>{const{lightbulbSvg:t}=await import("./CBScmLtU.js");return{lightbulbSvg:t}},__vite__mapDeps([43,1,2]),import.meta.url)).lightbulbSvg,mail:async()=>(await t(async()=>{const{mailSvg:t}=await import("./DDypBbsr.js");return{mailSvg:t}},__vite__mapDeps([44,1,2]),import.meta.url)).mailSvg,mobile:async()=>(await t(async()=>{const{mobileSvg:t}=await import("./CBQDY4Xt.js");return{mobileSvg:t}},__vite__mapDeps([45,1,2]),import.meta.url)).mobileSvg,more:async()=>(await t(async()=>{const{moreSvg:t}=await import("./DWEjkKwE.js");return{moreSvg:t}},__vite__mapDeps([46,1,2]),import.meta.url)).moreSvg,networkPlaceholder:async()=>(await t(async()=>{const{networkPlaceholderSvg:t}=await import("./DhklATIz.js");return{networkPlaceholderSvg:t}},__vite__mapDeps([47,1,2]),import.meta.url)).networkPlaceholderSvg,nftPlaceholder:async()=>(await t(async()=>{const{nftPlaceholderSvg:t}=await import("./DUscT8_e.js");return{nftPlaceholderSvg:t}},__vite__mapDeps([48,1,2]),import.meta.url)).nftPlaceholderSvg,off:async()=>(await t(async()=>{const{offSvg:t}=await import("./DrFpLmLT.js");return{offSvg:t}},__vite__mapDeps([49,1,2]),import.meta.url)).offSvg,playStore:async()=>(await t(async()=>{const{playStoreSvg:t}=await import("./BUr7nv_Q.js");return{playStoreSvg:t}},__vite__mapDeps([50,1,2]),import.meta.url)).playStoreSvg,plus:async()=>(await t(async()=>{const{plusSvg:t}=await import("./20zFYYav.js");return{plusSvg:t}},__vite__mapDeps([51,1,2]),import.meta.url)).plusSvg,qrCode:async()=>(await t(async()=>{const{qrCodeIcon:t}=await import("./B99PBNmD.js");return{qrCodeIcon:t}},__vite__mapDeps([52,1,2]),import.meta.url)).qrCodeIcon,recycleHorizontal:async()=>(await t(async()=>{const{recycleHorizontalSvg:t}=await import("./Clu-2soU.js");return{recycleHorizontalSvg:t}},__vite__mapDeps([53,1,2]),import.meta.url)).recycleHorizontalSvg,refresh:async()=>(await t(async()=>{const{refreshSvg:t}=await import("./M3x4Lh_Q.js");return{refreshSvg:t}},__vite__mapDeps([54,1,2]),import.meta.url)).refreshSvg,search:async()=>(await t(async()=>{const{searchSvg:t}=await import("./7J551kPP.js");return{searchSvg:t}},__vite__mapDeps([55,1,2]),import.meta.url)).searchSvg,send:async()=>(await t(async()=>{const{sendSvg:t}=await import("./B_MMOk-B.js");return{sendSvg:t}},__vite__mapDeps([56,1,2]),import.meta.url)).sendSvg,swapHorizontal:async()=>(await t(async()=>{const{swapHorizontalSvg:t}=await import("./CpwjBdJ8.js");return{swapHorizontalSvg:t}},__vite__mapDeps([57,1,2]),import.meta.url)).swapHorizontalSvg,swapHorizontalMedium:async()=>(await t(async()=>{const{swapHorizontalMediumSvg:t}=await import("./DF1D4yzP.js");return{swapHorizontalMediumSvg:t}},__vite__mapDeps([58,1,2]),import.meta.url)).swapHorizontalMediumSvg,swapHorizontalBold:async()=>(await t(async()=>{const{swapHorizontalBoldSvg:t}=await import("./DJmovFwm.js");return{swapHorizontalBoldSvg:t}},__vite__mapDeps([59,1,2]),import.meta.url)).swapHorizontalBoldSvg,swapHorizontalRoundedBold:async()=>(await t(async()=>{const{swapHorizontalRoundedBoldSvg:t}=await import("./DwlnHHdT.js");return{swapHorizontalRoundedBoldSvg:t}},__vite__mapDeps([60,1,2]),import.meta.url)).swapHorizontalRoundedBoldSvg,swapVertical:async()=>(await t(async()=>{const{swapVerticalSvg:t}=await import("./CrYqgRhB.js");return{swapVerticalSvg:t}},__vite__mapDeps([61,1,2]),import.meta.url)).swapVerticalSvg,telegram:async()=>(await t(async()=>{const{telegramSvg:t}=await import("./X2_3JEYv.js");return{telegramSvg:t}},__vite__mapDeps([62,1,2]),import.meta.url)).telegramSvg,threeDots:async()=>(await t(async()=>{const{threeDotsSvg:t}=await import("./D7_pHyrU.js");return{threeDotsSvg:t}},__vite__mapDeps([63,1,2]),import.meta.url)).threeDotsSvg,twitch:async()=>(await t(async()=>{const{twitchSvg:t}=await import("./5SJSRKJd.js");return{twitchSvg:t}},__vite__mapDeps([64,1,2]),import.meta.url)).twitchSvg,twitter:async()=>(await t(async()=>{const{xSvg:t}=await import("./Buns02Qr.js");return{xSvg:t}},__vite__mapDeps([65,1,2]),import.meta.url)).xSvg,twitterIcon:async()=>(await t(async()=>{const{twitterIconSvg:t}=await import("./BN534TAF.js");return{twitterIconSvg:t}},__vite__mapDeps([66,1,2]),import.meta.url)).twitterIconSvg,verify:async()=>(await t(async()=>{const{verifySvg:t}=await import("./DarXAbpB.js");return{verifySvg:t}},__vite__mapDeps([67,1,2]),import.meta.url)).verifySvg,verifyFilled:async()=>(await t(async()=>{const{verifyFilledSvg:t}=await import("./T2LMbqY-.js");return{verifyFilledSvg:t}},__vite__mapDeps([68,1,2]),import.meta.url)).verifyFilledSvg,wallet:async()=>(await t(async()=>{const{walletSvg:t}=await import("./DqJ417ri.js");return{walletSvg:t}},__vite__mapDeps([69,1,2]),import.meta.url)).walletSvg,walletConnect:async()=>(await t(async()=>{const{walletConnectSvg:t}=await import("./Ca_zR6E0.js");return{walletConnectSvg:t}},__vite__mapDeps([70,1,2]),import.meta.url)).walletConnectSvg,walletConnectLightBrown:async()=>(await t(async()=>{const{walletConnectLightBrownSvg:t}=await import("./Ca_zR6E0.js");return{walletConnectLightBrownSvg:t}},__vite__mapDeps([70,1,2]),import.meta.url)).walletConnectLightBrownSvg,walletConnectBrown:async()=>(await t(async()=>{const{walletConnectBrownSvg:t}=await import("./Ca_zR6E0.js");return{walletConnectBrownSvg:t}},__vite__mapDeps([70,1,2]),import.meta.url)).walletConnectBrownSvg,walletPlaceholder:async()=>(await t(async()=>{const{walletPlaceholderSvg:t}=await import("./DWU58icv.js");return{walletPlaceholderSvg:t}},__vite__mapDeps([71,1,2]),import.meta.url)).walletPlaceholderSvg,warningCircle:async()=>(await t(async()=>{const{warningCircleSvg:t}=await import("./BddmPBPz.js");return{warningCircleSvg:t}},__vite__mapDeps([72,1,2]),import.meta.url)).warningCircleSvg,x:async()=>(await t(async()=>{const{xSvg:t}=await import("./Buns02Qr.js");return{xSvg:t}},__vite__mapDeps([65,1,2]),import.meta.url)).xSvg,info:async()=>(await t(async()=>{const{infoSvg:t}=await import("./DhZ9Tcuj.js");return{infoSvg:t}},__vite__mapDeps([73,1,2]),import.meta.url)).infoSvg,exclamationTriangle:async()=>(await t(async()=>{const{exclamationTriangleSvg:t}=await import("./CSe5h3pl.js");return{exclamationTriangleSvg:t}},__vite__mapDeps([74,1,2]),import.meta.url)).exclamationTriangleSvg,reown:async()=>(await t(async()=>{const{reownSvg:t}=await import("./DtNZ0N1F.js");return{reownSvg:t}},__vite__mapDeps([75,1,2]),import.meta.url)).reownSvg};var F=class extends i{constructor(){super(...arguments),this.size="md",this.name="copy",this.color="fg-300",this.aspectRatio="1 / 1"}render(){return this.style.cssText=`\n      --local-color: var(--wui-color-${this.color});\n      --local-width: var(--wui-icon-size-${this.size});\n      --local-aspect-ratio: ${this.aspectRatio}\n    `,s`${V(async function(t){if(B.has(t))return B.get(t);const e=(N[t]??N.copy)();return B.set(t,e),e}(this.name),s`<div class="fallback"></div>`)}`}};F.styles=[l,d,H],M([h()],F.prototype,"size",void 0),M([h()],F.prototype,"name",void 0),M([h()],F.prototype,"color",void 0),M([h()],F.prototype,"aspectRatio",void 0),F=M([v("wui-icon")],F);var G=x(class extends j{constructor(t){if(super(t),t.type!==E||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const a=t.element.classList;for(const r of this.st)r in e||(a.remove(r),this.st.delete(r));for(const r in e){const t=!!e[r];t===this.st.has(r)||this.nt?.has(r)||(t?(a.add(r),this.st.add(r)):(a.remove(r),this.st.delete(r)))}return c}}),U=e`
  :host {
    display: inline-flex !important;
  }

  slot {
    width: 100%;
    display: inline-block;
    font-style: normal;
    font-family: var(--wui-font-family);
    font-feature-settings:
      'tnum' on,
      'lnum' on,
      'case' on;
    line-height: 130%;
    font-weight: var(--wui-font-weight-regular);
    overflow: inherit;
    text-overflow: inherit;
    text-align: var(--local-align);
    color: var(--local-color);
  }

  .wui-line-clamp-1 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
  }

  .wui-line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .wui-font-medium-400 {
    font-size: var(--wui-font-size-medium);
    font-weight: var(--wui-font-weight-light);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-medium-600 {
    font-size: var(--wui-font-size-medium);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-title-600 {
    font-size: var(--wui-font-size-title);
    letter-spacing: var(--wui-letter-spacing-title);
  }

  .wui-font-title-6-600 {
    font-size: var(--wui-font-size-title-6);
    letter-spacing: var(--wui-letter-spacing-title-6);
  }

  .wui-font-mini-700 {
    font-size: var(--wui-font-size-mini);
    letter-spacing: var(--wui-letter-spacing-mini);
    text-transform: uppercase;
  }

  .wui-font-large-500,
  .wui-font-large-600,
  .wui-font-large-700 {
    font-size: var(--wui-font-size-large);
    letter-spacing: var(--wui-letter-spacing-large);
  }

  .wui-font-2xl-500,
  .wui-font-2xl-600,
  .wui-font-2xl-700 {
    font-size: var(--wui-font-size-2xl);
    letter-spacing: var(--wui-letter-spacing-2xl);
  }

  .wui-font-paragraph-400,
  .wui-font-paragraph-500,
  .wui-font-paragraph-600,
  .wui-font-paragraph-700 {
    font-size: var(--wui-font-size-paragraph);
    letter-spacing: var(--wui-letter-spacing-paragraph);
  }

  .wui-font-small-400,
  .wui-font-small-500,
  .wui-font-small-600 {
    font-size: var(--wui-font-size-small);
    letter-spacing: var(--wui-letter-spacing-small);
  }

  .wui-font-tiny-400,
  .wui-font-tiny-500,
  .wui-font-tiny-600 {
    font-size: var(--wui-font-size-tiny);
    letter-spacing: var(--wui-letter-spacing-tiny);
  }

  .wui-font-micro-700,
  .wui-font-micro-600 {
    font-size: var(--wui-font-size-micro);
    letter-spacing: var(--wui-letter-spacing-micro);
    text-transform: uppercase;
  }

  .wui-font-tiny-400,
  .wui-font-small-400,
  .wui-font-medium-400,
  .wui-font-paragraph-400 {
    font-weight: var(--wui-font-weight-light);
  }

  .wui-font-large-700,
  .wui-font-paragraph-700,
  .wui-font-micro-700,
  .wui-font-mini-700 {
    font-weight: var(--wui-font-weight-bold);
  }

  .wui-font-medium-600,
  .wui-font-medium-title-600,
  .wui-font-title-6-600,
  .wui-font-large-600,
  .wui-font-paragraph-600,
  .wui-font-small-600,
  .wui-font-tiny-600,
  .wui-font-micro-600 {
    font-weight: var(--wui-font-weight-medium);
  }

  :host([disabled]) {
    opacity: 0.4;
  }
`,q=function(t,e,a,r){var i,o=arguments.length,n=o<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(i=t[s])&&(n=(o<3?i(n):o>3?i(e,a,n):i(e,a))||n);return o>3&&n&&Object.defineProperty(e,a,n),n},W=class extends i{constructor(){super(...arguments),this.variant="paragraph-500",this.color="fg-300",this.align="left",this.lineClamp=void 0}render(){const t={[`wui-font-${this.variant}`]:!0,[`wui-color-${this.color}`]:!0,[`wui-line-clamp-${this.lineClamp}`]:!!this.lineClamp};return this.style.cssText=`\n      --local-align: ${this.align};\n      --local-color: var(--wui-color-${this.color});\n    `,s`<slot class=${G(t)}></slot>`}};W.styles=[l,U],q([h()],W.prototype,"variant",void 0),q([h()],W.prototype,"color",void 0),q([h()],W.prototype,"align",void 0),q([h()],W.prototype,"lineClamp",void 0),W=q([v("wui-text")],W);var Y=e`
  :host {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    background-color: var(--wui-color-gray-glass-020);
    border-radius: var(--local-border-radius);
    border: var(--local-border);
    box-sizing: content-box;
    width: var(--local-size);
    height: var(--local-size);
    min-height: var(--local-size);
    min-width: var(--local-size);
  }

  @supports (background: color-mix(in srgb, white 50%, black)) {
    :host {
      background-color: color-mix(in srgb, var(--local-bg-value) var(--local-bg-mix), transparent);
    }
  }
`,K=function(t,e,a,r){var i,o=arguments.length,n=o<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(i=t[s])&&(n=(o<3?i(n):o>3?i(e,a,n):i(e,a))||n);return o>3&&n&&Object.defineProperty(e,a,n),n},X=class extends i{constructor(){super(...arguments),this.size="md",this.backgroundColor="accent-100",this.iconColor="accent-100",this.background="transparent",this.border=!1,this.borderColor="wui-color-bg-125",this.icon="copy"}render(){const t=this.iconSize||this.size,e="lg"===this.size,a="xl"===this.size,r=e?"12%":"16%",i=e?"xxs":a?"s":"3xl",o="gray"===this.background,n="opaque"===this.background,c="accent-100"===this.backgroundColor&&n||"success-100"===this.backgroundColor&&n||"error-100"===this.backgroundColor&&n||"inverse-100"===this.backgroundColor&&n;let l=`var(--wui-color-${this.backgroundColor})`;return c?l=`var(--wui-icon-box-bg-${this.backgroundColor})`:o&&(l=`var(--wui-color-gray-${this.backgroundColor})`),this.style.cssText=`\n       --local-bg-value: ${l};\n       --local-bg-mix: ${c||o?"100%":r};\n       --local-border-radius: var(--wui-border-radius-${i});\n       --local-size: var(--wui-icon-box-size-${this.size});\n       --local-border: ${"wui-color-bg-125"===this.borderColor?"2px":"1px"} solid ${this.border?`var(--${this.borderColor})`:"transparent"}\n   `,s` <wui-icon color=${this.iconColor} size=${t} name=${this.icon}></wui-icon> `}};X.styles=[l,g,Y],K([h()],X.prototype,"size",void 0),K([h()],X.prototype,"backgroundColor",void 0),K([h()],X.prototype,"iconColor",void 0),K([h()],X.prototype,"iconSize",void 0),K([h()],X.prototype,"background",void 0),K([h({type:Boolean})],X.prototype,"border",void 0),K([h()],X.prototype,"borderColor",void 0),K([h()],X.prototype,"icon",void 0),X=K([v("wui-icon-box")],X);var Z=e`
  :host {
    display: block;
    width: var(--local-width);
    height: var(--local-height);
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    border-radius: inherit;
  }
`,Q=function(t,e,a,r){var i,o=arguments.length,n=o<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(i=t[s])&&(n=(o<3?i(n):o>3?i(e,a,n):i(e,a))||n);return o>3&&n&&Object.defineProperty(e,a,n),n},J=class extends i{constructor(){super(...arguments),this.src="./path/to/image.jpg",this.alt="Image",this.size=void 0}render(){return this.style.cssText=`\n      --local-width: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};\n      --local-height: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};\n      `,s`<img src=${this.src} alt=${this.alt} @error=${this.handleImageError} />`}handleImageError(){this.dispatchEvent(new CustomEvent("onLoadError",{bubbles:!0,composed:!0}))}};J.styles=[l,d,Z],Q([h()],J.prototype,"src",void 0),Q([h()],J.prototype,"alt",void 0),Q([h()],J.prototype,"size",void 0),J=Q([v("wui-image")],J);var tt=e`
  :host {
    display: flex;
    justify-content: center;
    align-items: center;
    height: var(--wui-spacing-m);
    padding: 0 var(--wui-spacing-3xs) !important;
    border-radius: var(--wui-border-radius-5xs);
    transition:
      border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1),
      background-color var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: border-radius, background-color;
  }

  :host > wui-text {
    transform: translateY(5%);
  }

  :host([data-variant='main']) {
    background-color: var(--wui-color-accent-glass-015);
    color: var(--wui-color-accent-100);
  }

  :host([data-variant='shade']) {
    background-color: var(--wui-color-gray-glass-010);
    color: var(--wui-color-fg-200);
  }

  :host([data-variant='success']) {
    background-color: var(--wui-icon-box-bg-success-100);
    color: var(--wui-color-success-100);
  }

  :host([data-variant='error']) {
    background-color: var(--wui-icon-box-bg-error-100);
    color: var(--wui-color-error-100);
  }

  :host([data-size='lg']) {
    padding: 11px 5px !important;
  }

  :host([data-size='lg']) > wui-text {
    transform: translateY(2%);
  }
`,et=function(t,e,a,r){var i,o=arguments.length,n=o<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(i=t[s])&&(n=(o<3?i(n):o>3?i(e,a,n):i(e,a))||n);return o>3&&n&&Object.defineProperty(e,a,n),n},at=class extends i{constructor(){super(...arguments),this.variant="main",this.size="lg"}render(){this.dataset.variant=this.variant,this.dataset.size=this.size;const t="md"===this.size?"mini-700":"micro-700";return s`
      <wui-text data-variant=${this.variant} variant=${t} color="inherit">
        <slot></slot>
      </wui-text>
    `}};at.styles=[l,tt],et([h()],at.prototype,"variant",void 0),et([h()],at.prototype,"size",void 0),at=et([v("wui-tag")],at);var rt=e`
  :host {
    display: flex;
  }

  :host([data-size='sm']) > svg {
    width: 12px;
    height: 12px;
  }

  :host([data-size='md']) > svg {
    width: 16px;
    height: 16px;
  }

  :host([data-size='lg']) > svg {
    width: 24px;
    height: 24px;
  }

  :host([data-size='xl']) > svg {
    width: 32px;
    height: 32px;
  }

  svg {
    animation: rotate 2s linear infinite;
  }

  circle {
    fill: none;
    stroke: var(--local-color);
    stroke-width: 4px;
    stroke-dasharray: 1, 124;
    stroke-dashoffset: 0;
    stroke-linecap: round;
    animation: dash 1.5s ease-in-out infinite;
  }

  :host([data-size='md']) > svg > circle {
    stroke-width: 6px;
  }

  :host([data-size='sm']) > svg > circle {
    stroke-width: 8px;
  }

  @keyframes rotate {
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: 1, 124;
      stroke-dashoffset: 0;
    }

    50% {
      stroke-dasharray: 90, 124;
      stroke-dashoffset: -35;
    }

    100% {
      stroke-dashoffset: -125;
    }
  }
`,it=function(t,e,a,r){var i,o=arguments.length,n=o<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(i=t[s])&&(n=(o<3?i(n):o>3?i(e,a,n):i(e,a))||n);return o>3&&n&&Object.defineProperty(e,a,n),n},ot=class extends i{constructor(){super(...arguments),this.color="accent-100",this.size="lg"}render(){return this.style.cssText="--local-color: "+("inherit"===this.color?"inherit":`var(--wui-color-${this.color})`),this.dataset.size=this.size,s`<svg viewBox="25 25 50 50">
      <circle r="20" cy="50" cx="50"></circle>
    </svg>`}};ot.styles=[l,rt],it([h()],ot.prototype,"color",void 0),it([h()],ot.prototype,"size",void 0),ot=it([v("wui-loading-spinner")],ot);export{v as a,h as c,b as i,L as n,m as o,x as r,f as s,G as t};