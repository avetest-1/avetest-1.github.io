//# allFunctionsCalledOnLoad
import"./CgKLQpMv.js";import"./CzOOKyTZ.js";import{Ct as e,D as t,On as n,Yt as r,_ as i,b as a,bt as o,k as s,mt as c,o as l,qt as u,rr as d,v as f}from"./BE8L_o33.js";import{w as p}from"./DZvp9A6U.js";import{t as m}from"./BgOgIi5U.js";import{n as h,t as g}from"./YoY-OnoP.js";import{n as _}from"./DjOeMw3U.js";import{Rt as v}from"./DEG762i8.js";import{t as y}from"./BmP83cE4.js";var b={class:`social-preview-mock`},x={class:`social-preview-mock__token`},S={class:`social-preview-mock__icons`},C=[`href`],w={class:`social-preview-mock__row`},T=y(s({__name:`social-preview`,setup(s){{let e=window.fetch.bind(window),t={author_id:`1`,username:`ave_ai`,name:`Ave.ai`,profile_pic:``,verified:!0},n={1001:{post_id:`1001`,type:`post`,author:t,content:`$BNB 今天突破新高 #BinanceSquare`,created_at:Math.floor(Date.now()/1e3)-3600,metrics:{view_count:5070,like_count:120,comment_count:8,share_count:null}},1002:{post_id:`1002`,type:`quote`,author:t,content:`很长的正文。`.repeat(60),created_at:Math.floor(Date.now()/1e3)-259200,metrics:{view_count:12e5,like_count:3400},quoted_post:{post_id:`999`,content:`被引用的原帖内容，最多显示三行。`.repeat(8),author:{...t,username:`orig`,name:`原作者`},created_at:Math.floor(Date.now()/1e3)-345600}},1003:{exists:!1},1004:{post_id:`1004`,type:`post`,card_type:`BUZZ_VIDEO`,lang:`en`,title:`Gacha is live.

Open a pack to reveal a real, professionally graded collectible card. Browse the card pool and check the odds before you open.

Pick a pack. Reveal your card. Open Binance App → Wallet → Markets → Gacha

*Gacha is provided by Renaiss`,author:{...t,username:`BinanceWallet`,name:`Binance Wallet`},content:`Gacha is live.

Open a pack to reveal a real, professionally graded collectible card. Browse the card pool and check the odds before you open.

Pick a pack. Reveal your card. Open Binance App → Wallet → Markets → Gacha

*Gacha is provided by Renaiss`,content_zh:`Gacha已上线。

打开卡包，即可获得一张经过专业评级的收藏卡。开包前，您可以先浏览卡池并查看概率。

选择一个卡包，揭晓您的卡片。

打开币安App → 钱包 → 市场 → Gacha

*Gacha由Renaiss提供`,content_en:`Gacha is live.

Open a pack to reveal a real, professionally graded collectible card. Browse the card pool and check the odds before you open.

Pick a pack. Reveal your card. Open Binance App → Wallet → Markets → Gacha

*Gacha is provided by Renaiss`,like_count:0,view_count:3,comment_count:0,created_at:`1795586421`}};window.fetch=(async(t,r)=>{let i=typeof t==`string`?t:t?.url||``,a=e=>new Response(JSON.stringify({status:1,msg:`ok`,data:e}),{headers:{"content-type":`application/json`}}),o=i.match(/token_id=bsq(\d+)/)?.[1];return i.includes(`/bn_square/v1/post/detail`)&&o?a(n[o]):i.includes(`/youtube/info`)?a({video_id:`dQw4w9WgXcQ`,published_at:`2009-10-25T06:57:33Z`,title:``}):e(t,r)})}let y=[{token:`RICKROLL（YouTube 视频，带开始时间）`,medias:[{name:`Youtube`,icon:`youtube`,url:`https://youtu.be/dQw4w9WgXcQ?t=42`},{name:`Tiktok`,icon:`tiktok`,url:`https://www.tiktok.com/@bread/video/7300000000000000000`},{name:`Instagram`,icon:`instagram`,url:`https://www.instagram.com/reel/C8abc123/`}]},{token:`币安广场帖子（正常 / 长正文+引用 / 已删除，接口由本页 mock）`,medias:[{name:`Binance Square`,icon:`binance-square`,url:`https://www.binance.com/en/square/post/1001`},{name:`Binance Square`,icon:`binance-square`,url:`https://www.binance.com/en/square/post/1002`},{name:`Binance Square`,icon:`binance-square`,url:`https://www.binance.com/en/square/post/1003`},{name:`Binance Square`,icon:`binance-square`,url:`https://www.binance.com/en/square/post/1004`}]},{token:`不弹预览的链接（频道 / 仓库，保留文字提示）`,medias:[{name:`Youtube`,icon:`youtube`,url:`https://www.youtube.com/@ave_ai`},{name:`Github`,icon:`github`,url:`https://github.com/zauthx402/repo`},{name:`Website`,icon:`web`,url:`https://example.com`}]}];return(s,T)=>{let E=e(`tooltip`);return c(),a(`div`,b,[T[2]||=i(`h1`,{class:`social-preview-mock__title`},` 社媒悬停预览（mock） `,-1),(c(),a(l,null,o(y,e=>i(`div`,{key:e.token,class:`social-preview-mock__row`},[i(`div`,x,d(e.token),1),i(`div`,S,[(c(!0),a(l,null,o(e.medias,(e,i)=>(c(),f(g,{key:`${e.icon}-${i}`,url:e.url,"token-id":`bsq${e.url.match(/post\/(\d+)/)?.[1]??0}-bsc`},{default:u(()=>[r((c(),a(`a`,{href:e.url,target:`_blank`,class:`social-preview-mock__link`,onClick:T[0]||=p(()=>{},[`stop`])},[t(m,{name:n(_)(e.icon),class:`social-preview-mock__icon`},null,8,[`name`])],8,C)),[[E,n(v)(e.url)?``:e.url]])]),_:2},1032,[`url`,`token-id`]))),128))])])),64)),i(`div`,w,[T[1]||=i(`div`,{class:`social-preview-mock__token`},` 「帖子不存在」态（SocialPreviewEmpty，尚未接入任何链接） `,-1),t(h,{title:`帖子不存在`,desc:`帖子已删除或暂时无法获取`})])])}}}),[[`__scopeId`,`data-v-1db6fc53`]]);export{T as default};