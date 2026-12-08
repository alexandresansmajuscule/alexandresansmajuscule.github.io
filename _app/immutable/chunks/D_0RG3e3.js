import"./7skWQdpP.js";import{J as e,M as t,T as n,V as r,a as i,d as a,g as o,i as s,o as c,tt as l,v as u,w as d}from"./Dh1qxzjR.js";var f=new Set([`$$slots`,`$$events`,`$$legacy`,`as`,`padding`,`margin`,`width`,`height`,`display`,`style`,`children`]);function p(e,t){let c=s(t,`as`,3,`div`),p=i(t,f);var m=n(),h=r(m);o(h,c,!1,(e,i)=>{a(e,()=>({style:`
		${t.padding?`padding: var(--size-${t.padding});`:``}
		${t.margin?`margin: var(--size-${t.margin});`:``}
		${t.width?`width:${t.width};`:``}
		${t.height?`height:${t.height};`:``}
		${t.display?`display:${t.display};`:``}
		${t.style??``}
	`,...p}));var o=n(),s=r(o);u(s,()=>t.children??l),d(i,o)}),d(e,m)}var m=new Set([`$$slots`,`$$events`,`$$legacy`,`margin`,`padding`,`direction`,`align`,`justify`,`gap`,`wrap`,`style`,`children`]);function h(a,o){let f=s(o,`direction`,3,`row`),h=s(o,`align`,3,`stretch`),g=s(o,`justify`,3,`flex-start`),_=s(o,`gap`,3,`md`),v=s(o,`wrap`,3,!0),y=i(o,m);{let i=e(()=>`
        ${o.padding?`padding: var(--size-${o.padding});`:``}
        ${o.margin?`margin: var(--size-${o.margin});`:``}
        flex-direction:${f()};
        align-items:${h()};
        justify-content:${g()};
        max-width: 100%;
        min-width: 0;
        ${_()?`gap:var(--size-${_()});`:``}
        flex-wrap:${v()?`wrap`:`nowrap`};
        ${o.style??``}
    `);p(a,c({display:`flex`,get style(){return t(i)}},()=>y,{children:(e,t)=>{var i=n(),a=r(i);u(a,()=>o.children??l),d(e,i)},$$slots:{default:!0}}))}}export{h as t};