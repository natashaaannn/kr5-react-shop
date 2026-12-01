import{n as e}from"./rolldown-runtime-WkwZ5CU-.js";import{B as t,H as n,M as r,V as i,b as a,ct as o,d as s,it as c,rt as l,t as u,tt as d,x as f,y as p}from"./Button-Dj0x3N9t.js";import{r as m}from"./useShop-CEfJ5X0g.js";import{i as h}from"./index-C1Ng8mNZ.js";function g(e){return String(e).match(/[\d.\-+]*\s*(.*)/)[1]||``}function _(e){return parseFloat(e)}var v=e(o(),1);function y(e){return i(`MuiSkeleton`,e)}t(`MuiSkeleton`,[`root`,`text`,`rectangular`,`rounded`,`circular`,`pulse`,`wave`,`withChildren`,`fitContent`,`heightAuto`]);var b=d(),x=e=>{let{classes:t,variant:n,animation:i,hasChildren:a,width:o,height:s}=e;return r({root:[`root`,n,i,a&&`withChildren`,a&&!o&&`fitContent`,a&&!s&&`heightAuto`]},y,t)},S=c`
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }

  100% {
    opacity: 1;
  }
`,C=c`
  0% {
    transform: translateX(-100%);
  }

  50% {
    /* +0.5s of delay between each loop */
    transform: translateX(100%);
  }

  100% {
    transform: translateX(100%);
  }
`,w=typeof S==`string`?null:l`
        animation: ${S} 2s ease-in-out 0.5s infinite;
      `,T=typeof C==`string`?null:l`
        &::after {
          animation: ${C} 2s linear 0.5s infinite;
        }
      `,E=f(`span`,{name:`MuiSkeleton`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],n.animation!==!1&&t[n.animation],n.hasChildren&&t.withChildren,n.hasChildren&&!n.width&&t.fitContent,n.hasChildren&&!n.height&&t.heightAuto]}})(a(({theme:e})=>{let t=g(e.shape.borderRadius)||`px`,n=_(e.shape.borderRadius),r=s(e,{animation:`none`}),i=s(e,{"&::after":{animation:`none`,display:`none`}});return{display:`block`,backgroundColor:e.vars?e.vars.palette.Skeleton.bg:e.alpha(e.palette.text.primary,e.palette.mode===`light`?.11:.13),height:`1.2em`,variants:[{props:{variant:`text`},style:{marginTop:0,marginBottom:0,height:`auto`,transformOrigin:`0 55%`,transform:`scale(1, 0.60)`,borderRadius:`${n}${t}/${Math.round(n/.6*10)/10}${t}`,"&:empty:before":{content:`"\\00a0"`}}},{props:{variant:`circular`},style:{borderRadius:`50%`}},{props:{variant:`rounded`},style:{borderRadius:(e.vars||e).shape.borderRadius}},{props:({ownerState:e})=>e.hasChildren,style:{"& > *":{visibility:`hidden`}}},{props:({ownerState:e})=>e.hasChildren&&!e.width,style:{maxWidth:`fit-content`}},{props:({ownerState:e})=>e.hasChildren&&!e.height,style:{height:`auto`}},{props:{animation:`pulse`},style:w||{animation:`${S} 2s ease-in-out 0.5s infinite`}},...r?[{props:{animation:`pulse`},style:r}]:[],{props:{animation:`wave`},style:{position:`relative`,overflow:`hidden`,WebkitMaskImage:`-webkit-radial-gradient(white, black)`,"&::after":{background:`linear-gradient(
                90deg,
                transparent,
                ${(e.vars||e).palette.action.hover},
                transparent
              )`,content:`""`,position:`absolute`,transform:`translateX(-100%)`,bottom:0,left:0,right:0,top:0}}},{props:{animation:`wave`},style:T||{"&::after":{animation:`${C} 2s linear 0.5s infinite`}}},...i?[{props:{animation:`wave`},style:i}]:[]]}})),D=v.forwardRef(function(e,t){let r=p({props:e,name:`MuiSkeleton`}),{animation:i=`pulse`,className:a,component:o=`span`,height:s,style:c,variant:l=`text`,width:u,...d}=r,f={...r,animation:i,component:o,variant:l,hasChildren:!!d.children},m=x(f);return(0,b.jsx)(E,{as:o,ref:t,className:n(m.root,a),ownerState:f,...d,style:{width:u,height:s,...c}})});async function O(e,t){let n=await fetch(e,{signal:t});if(!n.ok)throw Error(`Не удалось загрузить товары (HTTP ${n.status}).`);return n.json()}async function k(e){let t=await O(m(`products.json`),e);if(!Array.isArray(t)||t.some(e=>!e||!Number.isInteger(e.id)||typeof e.title!=`string`||typeof e.price!=`number`))throw Error(`Некорректный формат каталога.`);return t}async function A(e,t){return(await k(t)).find(t=>t.id===Number(e))??null}function j(e){let[t,n]=(0,v.useState)(0),[r,i]=(0,v.useState)({key:``,data:null,error:``}),a=`${e??`all`}:${t}`;return(0,v.useEffect)(()=>{let t=new AbortController;return(e===void 0?k(t.signal):A(e,t.signal)).then(e=>{t.signal.aborted||i({key:a,data:e,error:``})}).catch(e=>{t.signal.aborted||i({key:a,data:null,error:e.message||`Ошибка загрузки.`})}),()=>t.abort()},[e,t,a]),{data:r.key===a?r.data:null,isLoading:r.key!==a,error:r.key===a?r.error:``,retry:()=>n(e=>e+1)}}function M({isLoading:e,error:t,retry:n}){return t?(0,b.jsx)(h,{severity:`error`,action:(0,b.jsx)(u,{onClick:n,color:`inherit`,children:`Повторить`}),children:t}):e?(0,b.jsxs)(`div`,{role:`status`,"aria-label":`Загрузка товаров`,className:`loading-state`,children:[(0,b.jsx)(`p`,{children:`Загрузка товаров…`}),(0,b.jsx)(`div`,{className:`products-grid`,children:[1,2,3].map(e=>(0,b.jsx)(D,{variant:`rounded`,height:330},e))})]}):null}export{j as n,M as t};