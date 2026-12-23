(()=>{var IM=Object.defineProperty;var UM=(s,e,t)=>e in s?IM(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Mt=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(i){throw t=[i],i}};var FM=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var He=(s,e,t)=>UM(s,typeof e!="symbol"?e+"":e,t);function cr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Qd(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var Ji,ca,rf,yi,Ot,xn,Rt,Ju,PM,NM,Vd,LM,OM,oi,jt,ur,jl,Wn,Xi,sf,Nl,Yd,Ri,zM,kM,Pd,of,fs,Gu,af,HM,GM,Gt,Vn,Ku,lf,an,kl,Wd,jd,Xl,ha,Xd,ua,QM,Ll,VM,cf,Nr,qu,Jd,Wi,Qu,Nd,Ol,hf,uf,Lr,ff,Oi,Xt,Ht,As,YM,Hl,Af,Kd,qd,Zd,ln,WM,Vs,Ld,Gl,oa,jM,$d,Jl,Or,cs,XM,Zu,JM,Od,Ys,Ql,Kl,ql,ep,Yn,tp,ip,KM,Vl,qM,ZM,Ws,zd,$M,vn,aa,zr,pa,wi,ev,$u,np,tv,_n,ef,rp,sp,tf,op,ap,iv,nv,rv,lp,sv,ov,Xs,cp,av,kd,on,ra,Qs,hp,up,Ut,sa,Vu,fp,Ap,Hd,hr,lv,df,fa,ji,js,vt,cv,hv,uv,fv,Av,dv,hs,ds,dp,Yu,Wu,pf,Aa,Di,pv,mf,mv,gf,Pr,nf,Mf,gv,Mv,vv,la,Yl,pp,qt,vf,mp,xv,_v,Zl,gp,Ev,xf,_f,yv,wv,Sv,Ef,zi,us,zl,Tv,Gd,bv,ju,da,Mp,Cv,Wl,Dv,Rv,Xu,Bi,Bv,Iv,Uv,Fv,Pv,Nv,Lv,Ov,zv,kv,Hv,Gv,Qv,Vv,Yv,Wv,jv,Xv,yf=Mt(()=>{Ji={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ca={duration:.5,overwrite:!1,delay:0},xn=1e8,Rt=1/xn,Ju=Math.PI*2,PM=Ju/4,NM=0,Vd=Math.sqrt,LM=Math.cos,OM=Math.sin,oi=function(e){return typeof e=="string"},jt=function(e){return typeof e=="function"},ur=function(e){return typeof e=="number"},jl=function(e){return typeof e>"u"},Wn=function(e){return typeof e=="object"},Xi=function(e){return e!==!1},sf=function(){return typeof window<"u"},Nl=function(e){return jt(e)||oi(e)},Yd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ri=Array.isArray,zM=/random\([^)]+\)/g,kM=/,\s*/g,Pd=/(?:-?\.?\d|\.)+/gi,of=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,fs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Gu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,af=/[+-]=-?[.\d]+/,HM=/[^,'"\[\]\s]+/gi,GM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,an={},kl={},jd=function(e){return(kl=Vs(e,an))&&Bi},Xl=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ha=function(e,t){return!t&&console.warn(e)},Xd=function(e,t){return e&&(an[e]=t)&&kl&&(kl[e]=t)||an},ua=function(){return 0},QM={suppressEvents:!0,isStart:!0,kill:!1},Ll={suppressEvents:!0,kill:!1},VM={suppressEvents:!0},cf={},Nr=[],qu={},Wi={},Qu={},Nd=30,Ol=[],hf="",uf=function(e){var t=e[0],i,n;if(Wn(t)||jt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=Ol.length;n--&&!Ol[n].targetTest(t););i=Ol[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new pf(e[n],i)))||e.splice(n,1);return e},Lr=function(e){return e._gsap||uf(_n(e))[0]._gsap},ff=function(e,t,i){return(i=e[t])&&jt(i)?e[t]():jl(i)&&e.getAttribute&&e.getAttribute(t)||i},Oi=function(e,t){return(e=e.split(",")).forEach(t)||e},Xt=function(e){return Math.round(e*1e5)/1e5||0},Ht=function(e){return Math.round(e*1e7)/1e7||0},As=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},YM=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},Hl=function(){var e=Nr.length,t=Nr.slice(0),i,n;for(qu={},Nr.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Af=function(e){return!!(e._initted||e._startAt||e.add)},Kd=function(e,t,i,n){Nr.length&&!yi&&Hl(),e.render(t,i,n||!!(yi&&t<0&&Af(e))),Nr.length&&!yi&&Hl()},qd=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(HM).length<2?t:oi(e)?e.trim():e},Zd=function(e){return e},ln=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},WM=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},Vs=function(e,t){for(var i in t)e[i]=t[i];return e},Ld=function s(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Wn(t[i])?s(e[i]||(e[i]={}),t[i]):t[i]);return e},Gl=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},oa=function(e){var t=e.parent||Gt,i=e.keyframes?WM(Ri(e.keyframes)):ln;if(Xi(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},jM=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},$d=function(e,t,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=e[n],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=o,t.parent=t._dp=e,t},Jl=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=t._prev,o=t._next;r?r._next=o:e[i]===t&&(e[i]=o),o?o._prev=r:e[n]===t&&(e[n]=r),t._next=t._prev=t.parent=null},Or=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},cs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},XM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Zu=function(e,t,i,n){return e._startAt&&(yi?e._startAt.revert(Ll):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},JM=function s(e){return!e||e._ts&&s(e.parent)},Od=function(e){return e._repeat?Ys(e._tTime,e=e.duration()+e._rDelay)*e:0},Ys=function(e,t){var i=Math.floor(e=Ht(e/t));return e&&i===e?i-1:i},Ql=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Kl=function(e){return e._end=Ht(e._start+(e._tDur/Math.abs(e._ts||e._rts||Rt)||0))},ql=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ht(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Kl(e),i._dirty||cs(i,e)),e},ep=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Ql(e.rawTime(),t),(!t._dur||pa(0,t.totalDuration(),i)-t._tTime>Rt)&&t.render(i,!0)),cs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Rt}},Yn=function(e,t,i,n){return t.parent&&Or(t),t._start=Ht((ur(i)?i:!i&&Vl(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Gt?vn(e,i,t):e._time)+t._delay),t._end=Ht(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),$d(e,t,"_first","_last",e._sort?"_start":0),Vl(t)||(e._recent=t),n||ep(e,t),e._ts<0&&ql(e,e._tTime),e},tp=function(e,t){return(an.ScrollTrigger||Xl("scrollTrigger",t))&&an.ScrollTrigger.create(t,e)},ip=function(e,t,i,n,r){if(Mf(e,t,r),!e._initted)return 1;if(!i&&e._pt&&!yi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Jd!==ji.frame)return Nr.push(e),e._lazy=[r,n],1},KM=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Vl=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},qM=function(e,t,i,n){var r=e.ratio,o=t<0||!t&&(!e._start&&KM(e)&&!(!e._initted&&Vl(e))||(e._ts<0||e._dp._ts<0)&&!Vl(e))?0:1,a=e._rDelay,l=0,c,h,u;if(a&&e._repeat&&(l=pa(0,e._tDur,t),h=Ys(l,a),e._yoyo&&h&1&&(o=1-o),h!==Ys(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||yi||n||e._zTime===Rt||!t&&e._zTime){if(!e._initted&&ip(e,t,n,i,l))return;for(u=e._zTime,e._zTime=t||(i?Rt:0),i||(i=t&&!u),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Zu(e,t,i,!0),e._onUpdate&&!i&&on(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&on(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Or(e,1),!i&&!yi&&(on(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},ZM=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},Ws=function(e,t,i,n){var r=e._repeat,o=Ht(t)||0,a=e._tTime/e._tDur;return a&&!n&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:Ht(o*(r+1)+e._rDelay*r):o,a>0&&!n&&ql(e,e._tTime=e._tDur*a),e.parent&&Kl(e),i||cs(e.parent,e),e},zd=function(e){return e instanceof Di?cs(e):Ws(e,e._dur)},$M={_start:0,endTime:ua,totalDuration:ua},vn=function s(e,t,i){var n=e.labels,r=e._recent||$M,o=e.duration()>=xn?r.endTime(!1):e._dur,a,l,c;return oi(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:i).totalDuration()/100:1)):a<0?(t in n||(n[t]=o),n[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(Ri(i)?i[0]:i).totalDuration()),a>1?s(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},aa=function(e,t,i){var n=ur(t[1]),r=(n?2:1)+(e<2?0:1),o=t[r],a,l;if(n&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Xi(l.vars.inherit)&&l.parent;o.immediateRender=Xi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new qt(t[0],o,t[r+1])},zr=function(e,t){return e||e===0?t(e):t},pa=function(e,t,i){return i<e?e:i>t?t:i},wi=function(e,t){return!oi(e)||!(t=GM.exec(e))?"":t[1]},ev=function(e,t,i){return zr(i,function(n){return pa(e,t,n)})},$u=[].slice,np=function(e,t){return e&&Wn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Wn(e[0]))&&!e.nodeType&&e!==Vn},tv=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var r;return oi(n)&&!t||np(n,1)?(r=i).push.apply(r,_n(n)):i.push(n)})||i},_n=function(e,t,i){return Ot&&!t&&Ot.selector?Ot.selector(e):oi(e)&&!i&&(Ku||!js())?$u.call((t||lf).querySelectorAll(e),0):Ri(e)?tv(e,i):np(e)?$u.call(e,0):e?[e]:[]},ef=function(e){return e=_n(e)[0]||ha("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return _n(t,i.querySelectorAll?i:i===e?ha("Invalid scope")||lf.createElement("div"):e)}},rp=function(e){return e.sort(function(){return .5-Math.random()})},sp=function(e){if(jt(e))return e;var t=Wn(e)?e:{each:e},i=hs(t.ease),n=t.from||0,r=parseFloat(t.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=t.axis,h=n,u=n;return oi(n)?h=u={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],u=n[1]),function(f,A,m){var d=(m||t).length,p=o[d],g,v,E,x,w,y,M,_,S;if(!p){if(S=t.grid==="auto"?0:(t.grid||[1,xn])[1],!S){for(M=-xn;M<(M=m[S++].getBoundingClientRect().left)&&S<d;);S<d&&S--}for(p=o[d]=[],g=l?Math.min(S,d)*h-.5:n%S,v=S===xn?0:l?d*u/S-.5:n/S|0,M=0,_=xn,y=0;y<d;y++)E=y%S-g,x=v-(y/S|0),p[y]=w=c?Math.abs(c==="y"?x:E):Vd(E*E+x*x),w>M&&(M=w),w<_&&(_=w);n==="random"&&rp(p),p.max=M-_,p.min=_,p.v=d=(parseFloat(t.amount)||parseFloat(t.each)*(S>d?d-1:c?c==="y"?d/S:S:Math.max(S,d/S))||0)*(n==="edges"?-1:1),p.b=d<0?r-d:r,p.u=wi(t.amount||t.each)||0,i=i&&d<0?dv(i):i}return d=(p[f]-p.min)/p.max||0,Ht(p.b+(i?i(d):d)*p.v)+p.u}},tf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=Ht(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(ur(i)?0:wi(i))}},op=function(e,t){var i=Ri(e),n,r;return!i&&Wn(e)&&(n=i=e.radius||xn,e.values?(e=_n(e.values),(r=!ur(e[0]))&&(n*=n)):e=tf(e.increment)),zr(t,i?jt(e)?function(o){return r=e(o),Math.abs(r-o)<=n?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=xn,h=0,u=e.length,f,A;u--;)r?(f=e[u].x-a,A=e[u].y-l,f=f*f+A*A):f=Math.abs(e[u]-a),f<c&&(c=f,h=u);return h=!n||c<=n?e[h]:o,r||h===o||ur(o)?h:h+wi(o)}:tf(e))},ap=function(e,t,i,n){return zr(Ri(e)?!t:i===!0?!!(i=0):!n,function(){return Ri(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},iv=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(r,o){return o(r)},n)}},nv=function(e,t){return function(i){return e(parseFloat(i))+(t||wi(i))}},rv=function(e,t,i){return cp(e,t,0,1,i)},lp=function(e,t,i){return zr(i,function(n){return e[~~t(n)]})},sv=function s(e,t,i){var n=t-e;return Ri(e)?lp(e,s(0,e.length),t):zr(i,function(r){return(n+(r-e)%n)%n+e})},ov=function s(e,t,i){var n=t-e,r=n*2;return Ri(e)?lp(e,s(0,e.length-1),t):zr(i,function(o){return o=(r+(o-e)%r)%r||0,e+(o>n?r-o:o)})},Xs=function(e){return e.replace(zM,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(kM);return ap(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},cp=function(e,t,i,n,r){var o=t-e,a=n-i;return zr(r,function(l){return i+((l-e)/o*a||0)})},av=function s(e,t,i,n){var r=isNaN(e+t)?0:function(A){return(1-A)*e+A*t};if(!r){var o=oi(e),a={},l,c,h,u,f;if(i===!0&&(n=1)&&(i=null),o)e={p:e},t={p:t};else if(Ri(e)&&!Ri(t)){for(h=[],u=e.length,f=u-2,c=1;c<u;c++)h.push(s(e[c-1],e[c]));u--,r=function(m){m*=u;var d=Math.min(f,~~m);return h[d](m-d)},i=t}else n||(e=Vs(Ri(e)?[]:{},e));if(!h){for(l in t)mf.call(a,e,l,"get",t[l]);r=function(m){return _f(m,a)||(o?e.p:e)}}}return zr(i,r)},kd=function(e,t,i){var n=e.labels,r=xn,o,a,l;for(o in n)a=n[o]-t,a<0==!!i&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},on=function(e,t,i){var n=e.vars,r=n[t],o=Ot,a=e._ctx,l,c,h;if(r)return l=n[t+"Params"],c=n.callbackScope||e,i&&Nr.length&&Hl(),a&&(Ot=a),h=l?r.apply(c,l):r.call(c),Ot=o,h},ra=function(e){return Or(e),e.scrollTrigger&&e.scrollTrigger.kill(!!yi),e.progress()<1&&on(e,"onInterrupt"),e},hp=[],up=function(e){if(e)if(e=!e.name&&e.default||e,sf()||e.headless){var t=e.name,i=jt(e),n=t&&!i&&e.init?function(){this._props=[]}:e,r={init:ua,render:_f,add:mf,kill:wv,modifier:yv,rawVars:0},o={targetTest:0,get:0,getSetter:Zl,aliases:{},register:0};if(js(),e!==n){if(Wi[t])return;ln(n,ln(Gl(e,r),o)),Vs(n.prototype,Vs(r,Gl(e,o))),Wi[n.prop=t]=n,e.targetTest&&(Ol.push(n),cf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Xd(t,n),e.register&&e.register(Bi,n,zi)}else hp.push(e)},Ut=255,sa={aqua:[0,Ut,Ut],lime:[0,Ut,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ut],navy:[0,0,128],white:[Ut,Ut,Ut],olive:[128,128,0],yellow:[Ut,Ut,0],orange:[Ut,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ut,0,0],pink:[Ut,192,203],cyan:[0,Ut,Ut],transparent:[Ut,Ut,Ut,0]},Vu=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ut+.5|0},fp=function(e,t,i){var n=e?ur(e)?[e>>16,e>>8&Ut,e&Ut]:0:sa.black,r,o,a,l,c,h,u,f,A,m;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),sa[e])n=sa[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Ut,n&Ut,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Ut,e&Ut]}else if(e.substr(0,3)==="hsl"){if(n=m=e.match(Pd),!t)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,n.length>3&&(n[3]*=1),n[0]=Vu(l+1/3,r,o),n[1]=Vu(l,r,o),n[2]=Vu(l-1/3,r,o);else if(~e.indexOf("="))return n=e.match(of),i&&n.length<4&&(n[3]=1),n}else n=e.match(Pd)||sa.transparent;n=n.map(Number)}return t&&!m&&(r=n[0]/Ut,o=n[1]/Ut,a=n[2]/Ut,u=Math.max(r,o,a),f=Math.min(r,o,a),h=(u+f)/2,u===f?l=c=0:(A=u-f,c=h>.5?A/(2-u-f):A/(u+f),l=u===r?(o-a)/A+(o<a?6:0):u===o?(a-r)/A+2:(r-o)/A+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},Ap=function(e){var t=[],i=[],n=-1;return e.split(hr).forEach(function(r){var o=r.match(fs)||[];t.push.apply(t,o),i.push(n+=o.length+1)}),t.c=i,t},Hd=function(e,t,i){var n="",r=(e+n).match(hr),o=t?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return e;if(r=r.map(function(f){return(f=fp(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(h=Ap(e),l=i.c,l.join(n)!==h.c.join(n)))for(c=e.replace(hr,"1").split(fs),u=c.length-1;a<u;a++)n+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:i).shift());if(!c)for(c=e.split(hr),u=c.length-1;a<u;a++)n+=c[a]+r[a];return n+c[u]},hr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in sa)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),lv=/hsl[a]?\(/,df=function(e){var t=e.join(" "),i;if(hr.lastIndex=0,hr.test(t))return i=lv.test(t),e[1]=Hd(e[1],i),e[0]=Hd(e[0],i,Ap(e[1])),!0},ji=(function(){var s=Date.now,e=500,t=33,i=s(),n=i,r=1e3/240,o=r,a=[],l,c,h,u,f,A,m=function d(p){var g=s()-n,v=p===!0,E,x,w,y;if((g>e||g<0)&&(i+=g-t),n+=g,w=n-i,E=w-o,(E>0||v)&&(y=++u.frame,f=w-u.time*1e3,u.time=w=w/1e3,o+=E+(E>=r?0:r-E),x=1),v||(l=c(d)),x)for(A=0;A<a.length;A++)a[A](w,f,y,p)};return u={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Wd&&(!Ku&&sf()&&(Vn=Ku=window,lf=Vn.document||{},an.gsap=Bi,(Vn.gsapVersions||(Vn.gsapVersions=[])).push(Bi.version),jd(kl||Vn.GreenSockGlobals||!Vn.gsap&&Vn||{}),hp.forEach(up)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(p){return setTimeout(p,o-u.time*1e3+1|0)},fa=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),fa=0,c=ua},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){r=1e3/(p||240),o=u.time*1e3+r},add:function(p,g,v){var E=g?function(x,w,y,M){p(x,w,y,M),u.remove(E)}:p;return u.remove(p),a[v?"unshift":"push"](E),js(),E},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&A>=g&&A--},_listeners:a},u})(),js=function(){return!fa&&ji.wake()},vt={},cv=/^[\d.\-M][\d.\-,\s]/,hv=/["']/g,uv=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],r=1,o=i.length,a,l,c;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[n]=isNaN(c)?c.replace(hv,"").trim():+c,n=l.substr(a+1).trim();return t},fv=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},Av=function(e){var t=(e+"").split("("),i=vt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[uv(t[1])]:fv(e).split(",").map(qd)):vt._CE&&cv.test(e)?vt._CE("",e):i},dv=function(e){return function(t){return 1-e(1-t)}},hs=function(e,t){return e&&(jt(e)?e:vt[e]||Av(e))||t},ds=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:i,easeInOut:n},o;return Oi(e,function(a){vt[a]=an[a]=r,vt[o=a.toLowerCase()]=i;for(var l in r)vt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=vt[a+"."+l]=r[l]}),r},dp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Yu=function s(e,t,i){var n=t>=1?t:1,r=(i||(e?.3:.45))/(t<1?t:1),o=r/Ju*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*OM((h-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:dp(a);return r=Ju/r,l.config=function(c,h){return s(e,c,h)},l},Wu=function s(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},n=e==="out"?i:e==="in"?function(r){return 1-i(1-r)}:dp(i);return n.config=function(r){return s(e,r)},n};Oi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;ds(s+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});vt.Linear.easeNone=vt.none=vt.Linear.easeIn;ds("Elastic",Yu("in"),Yu("out"),Yu());(function(s,e){var t=1/e,i=2*t,n=2.5*t,r=function(a){return a<t?s*a*a:a<i?s*Math.pow(a-1.5/e,2)+.75:a<n?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};ds("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);ds("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});ds("Circ",function(s){return-(Vd(1-s*s)-1)});ds("Sine",function(s){return s===1?1:-LM(s*PM)+1});ds("Back",Wu("in"),Wu("out"),Wu());vt.SteppedEase=vt.steps=an.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),r=t?1:0,o=1-Rt;return function(a){return((n*pa(0,o,a)|0)+r)*i}}};ca.ease=vt["quad.out"];Oi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return hf+=s+","+s+"Params,"});pf=function(e,t){this.id=NM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ff,this.set=t?t.getSetter:Zl},Aa=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ws(this,+t.duration,1,1),this.data=t.data,Ot&&(this._ctx=Ot,Ot.data.push(this)),fa||ji.wake()}var e=s.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Ws(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(js(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(ql(this,i),!r._dp||r.parent||ep(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Yn(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Rt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Kd(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Od(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Od(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?Ys(this._tTime,r)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-Rt?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Ql(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Rt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(pa(-Math.abs(this._delay),a,r),n!==!1),Kl(this),XM(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{js(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Rt,o;if(r)for(this._tTime-=Rt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+Rt){r=!1;break}o=o._next}this.totalTime(n,r)}return this},e.startTime=function(i){if(arguments.length){this._start=Ht(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&Yn(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Xi(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ql(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=VM);var n=yi;return yi=i,Af(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),yi=n,this},e.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,zd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,zd(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(vn(this,i),Xi(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,Xi(n)),this._dur||(this._zTime=-Rt),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Rt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Rt,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-Rt)},e.eventCallback=function(i,n,r){var o=this.vars;return arguments.length>1?(n?(o[i]=n,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},e.then=function(i){var n=this,r=n._prom;return new Promise(function(o){var a=jt(i)?i:Zd,l=function(){var h=n.then;n.then=null,r&&r(),jt(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){ra(this)},s})();ln(Aa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Rt,_prom:0,_ps:!1,_rts:1});Di=(function(s){Qd(e,s);function e(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=Xi(i.sortChildren),Gt&&Yn(i.parent||Gt,cr(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&tp(cr(r),i.scrollTrigger),r}var t=e.prototype;return t.to=function(n,r,o){return aa(0,arguments,this),this},t.from=function(n,r,o){return aa(1,arguments,this),this},t.fromTo=function(n,r,o,a){return aa(2,arguments,this),this},t.set=function(n,r,o){return r.duration=0,r.parent=this,oa(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new qt(n,r,vn(this,o),1),this},t.call=function(n,r,o){return Yn(this,qt.delayedCall(0,n,r),o)},t.staggerTo=function(n,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new qt(n,o,vn(this,l)),this},t.staggerFrom=function(n,r,o,a,l,c,h){return o.runBackwards=1,oa(o).immediateRender=Xi(o.immediateRender),this.staggerTo(n,r,o,a,l,c,h)},t.staggerFromTo=function(n,r,o,a,l,c,h,u){return a.startAt=o,oa(a).immediateRender=Xi(a.immediateRender),this.staggerTo(n,r,a,l,c,h,u)},t.render=function(n,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:Ht(n),u=this._zTime<0!=n<0&&(this._initted||!c),f,A,m,d,p,g,v,E,x,w,y,M;if(this!==Gt&&h>l&&n>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),f=h,x=this._start,E=this._ts,g=!E,u&&(c||(a=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(y=this._yoyo,p=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(p*100+n,r,o);if(f=Ht(h%p),h===l?(d=this._repeat,f=c):(w=Ht(h/p),d=~~w,d&&d===w&&(f=c,d--),f>c&&(f=c)),w=Ys(this._tTime,p),!a&&this._tTime&&w!==d&&this._tTime-w*p-this._dur<=0&&(w=d),y&&d&1&&(f=c-f,M=1),d!==w&&!this._lock){var _=y&&w&1,S=_===(y&&d&1);if(d<w&&(_=!_),a=_?0:h%c?c:h,this._lock=1,this.render(a||(M?0:Ht(d*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&on(this,"onRepeat"),this.vars.repeatRefresh&&!M&&(this.invalidate()._lock=1,w=d),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=_?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!M&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=ZM(this,Ht(a),Ht(f)),v&&(h-=f-(f=v._start))),this._tTime=h,this._time=f,this._act=!!E,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!r&&!w&&(on(this,"onStart"),this._tTime!==h))return this;if(f>=a&&n>=0)for(A=this._first;A;){if(m=A._next,(A._act||f>=A._start)&&A._ts&&v!==A){if(A.parent!==this)return this.render(n,r,o);if(A.render(A._ts>0?(f-A._start)*A._ts:(A._dirty?A.totalDuration():A._tDur)+(f-A._start)*A._ts,r,o),f!==this._time||!this._ts&&!g){v=0,m&&(h+=this._zTime=-Rt);break}}A=m}else{A=this._last;for(var T=n<0?n:f;A;){if(m=A._prev,(A._act||T<=A._end)&&A._ts&&v!==A){if(A.parent!==this)return this.render(n,r,o);if(A.render(A._ts>0?(T-A._start)*A._ts:(A._dirty?A.totalDuration():A._tDur)+(T-A._start)*A._ts,r,o||yi&&Af(A)),f!==this._time||!this._ts&&!g){v=0,m&&(h+=this._zTime=T?-Rt:Rt);break}}A=m}}if(v&&!r&&(this.pause(),v.render(f>=a?0:-Rt)._zTime=f>=a?1:-1,this._ts))return this._start=x,Kl(this),this.render(n,r,o);this._onUpdate&&!r&&on(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(x===this._start||Math.abs(E)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Or(this,1),!r&&!(n<0&&!a)&&(h||a||!l)&&(on(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,r){var o=this;if(ur(r)||(r=vn(this,r,n)),!(n instanceof Aa)){if(Ri(n))return n.forEach(function(a){return o.add(a,r)}),this;if(oi(n))return this.addLabel(n,r);if(jt(n))n=qt.delayedCall(0,n);else return this}return this!==n?Yn(this,n,r):this},t.getChildren=function(n,r,o,a){n===void 0&&(n=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-xn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof qt?r&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(n){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===n)return r[o]},t.remove=function(n){return oi(n)?this.removeLabel(n):jt(n)?this.killTweensOf(n):(n.parent===this&&Jl(this,n),n===this._recent&&(this._recent=this._last),cs(this))},t.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ht(ji.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},t.addLabel=function(n,r){return this.labels[n]=vn(this,r),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,r,o){var a=qt.delayedCall(0,r||ua,o);return a.data="isPause",this._hasPause=1,Yn(this,a,vn(this,n))},t.removePause=function(n){var r=this._first;for(n=vn(this,n);r;)r._start===n&&r.data==="isPause"&&Or(r),r=r._next},t.killTweensOf=function(n,r,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)Pr!==a[l]&&a[l].kill(n,r);return this},t.getTweensOf=function(n,r){for(var o=[],a=_n(n),l=this._first,c=ur(r),h;l;)l instanceof qt?YM(l._targets,a)&&(c?(!Pr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},t.tweenTo=function(n,r){r=r||{};var o=this,a=vn(o,n),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,A,m=qt.to(o,ln({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Rt,onStart:function(){if(o.pause(),!A){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&Ws(m,p,0,1).render(m._time,!0,!0),A=1}h&&h.apply(m,u||[])}},r));return f?m.render(0):m},t.tweenFromTo=function(n,r,o){return this.tweenTo(r,ln({startAt:{time:vn(this,n)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),kd(this,vn(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),kd(this,vn(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Rt)},t.shiftChildren=function(n,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=Ht(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=n);return cs(this)},t.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),cs(this)},t.totalDuration=function(n){var r=0,o=this,a=o._last,l=xn,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Yn(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Ht(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Ws(o,o===Gt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(n){if(Gt._ts&&(Kd(Gt,Ql(n,Gt)),Jd=ji.frame),ji.frame>=Nd){Nd+=Ji.autoSleep||120;var r=Gt._first;if((!r||!r._ts)&&Ji.autoSleep&&ji._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ji.sleep()}}},e})(Aa);ln(Di.prototype,{_lock:0,_hasPause:0,_forcing:0});pv=function(e,t,i,n,r,o,a){var l=new zi(this._pt,e,t,0,1,xf,null,r),c=0,h=0,u,f,A,m,d,p,g,v;for(l.b=i,l.e=n,i+="",n+="",(g=~n.indexOf("random("))&&(n=Xs(n)),o&&(v=[i,n],o(v,e,t),i=v[0],n=v[1]),f=i.match(Gu)||[];u=Gu.exec(n);)m=u[0],d=n.substring(c,u.index),A?A=(A+1)%5:d.substr(-5)==="rgba("&&(A=1),m!==f[h++]&&(p=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:d||h===1?d:",",s:p,c:m.charAt(1)==="="?As(p,m)-p:parseFloat(m)-p,m:A&&A<4?Math.round:0},c=Gu.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(af.test(n)||g)&&(l.e=0),this._pt=l,l},mf=function(e,t,i,n,r,o,a,l,c,h){jt(n)&&(n=n(r||0,e,o));var u=e[t],f=i!=="get"?i:jt(u)?c?e[t.indexOf("set")||!jt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():u,A=jt(u)?c?xv:mp:vf,m;if(oi(n)&&(~n.indexOf("random(")&&(n=Xs(n)),n.charAt(1)==="="&&(m=As(f,n)+(wi(f)||0),(m||m===0)&&(n=m))),!h||f!==n||nf)return!isNaN(f*n)&&n!==""?(m=new zi(this._pt,e,t,+f||0,n-(f||0),typeof u=="boolean"?Ev:gp,0,A),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!u&&!(t in e)&&Xl(t,n),pv.call(this,e,t,f,n,A,l||Ji.stringFilter,c))},mv=function(e,t,i,n,r){if(jt(e)&&(e=la(e,r,t,i,n)),!Wn(e)||e.style&&e.nodeType||Ri(e)||Yd(e))return oi(e)?la(e,r,t,i,n):e;var o={},a;for(a in e)o[a]=la(e[a],r,t,i,n);return o},gf=function(e,t,i,n,r,o){var a,l,c,h;if(Wi[e]&&(a=new Wi[e]).init(r,a.rawVars?t[e]:mv(t[e],n,r,o,i),i,n,o)!==!1&&(i._pt=l=new zi(i._pt,r,e,0,1,a.render,a,0,a.priority),i!==Qs))for(c=i._ptLookup[i._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Mf=function s(e,t,i){var n=e.vars,r=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,u=n.yoyoEase,f=n.keyframes,A=n.autoRevert,m=e._dur,d=e._startAt,p=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:p,E=e._overwrite==="auto"&&!rf,x=e.timeline,w=n.easeReverse||u,y,M,_,S,T,P,R,B,D,N,O,G,J;if(x&&(!f||!r)&&(r="none"),e._ease=hs(r,ca.ease),e._rEase=w&&(hs(w)||e._ease),e._from=!x&&!!n.runBackwards,e._from&&(e.ratio=1),!x||f&&!n.stagger){if(B=p[0]?Lr(p[0]).harness:0,G=B&&n[B.prop],y=Gl(n,cf),d&&(d._zTime<0&&d.progress(1),t<0&&h&&a&&!A?d.render(-1,!0):d.revert(h&&m?Ll:QM),d._lazy=0),o){if(Or(e._startAt=qt.set(p,ln({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!d&&Xi(l),startAt:null,delay:0,onUpdate:c&&function(){return on(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yi||!a&&!A)&&e._startAt.revert(Ll),a&&m&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(h&&m&&!d){if(t&&(a=!1),_=ln({overwrite:!1,data:"isFromStart",lazy:a&&!d&&Xi(l),immediateRender:a,stagger:0,parent:g},y),G&&(_[B.prop]=G),Or(e._startAt=qt.set(p,_)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yi?e._startAt.revert(Ll):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Rt,Rt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Xi(l)||l&&!m,M=0;M<p.length;M++){if(T=p[M],R=T._gsap||uf(p)[M]._gsap,e._ptLookup[M]=N={},qu[R.id]&&Nr.length&&Hl(),O=v===p?M:v.indexOf(T),B&&(D=new B).init(T,G||y,e,O,v)!==!1&&(e._pt=S=new zi(e._pt,T,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(H){N[H]=S}),D.priority&&(P=1)),!B||G)for(_ in y)Wi[_]&&(D=gf(_,y,e,O,T,v))?D.priority&&(P=1):N[_]=S=mf.call(e,T,_,"get",y[_],O,v,0,n.stringFilter);e._op&&e._op[M]&&e.kill(T,e._op[M]),E&&e._pt&&(Pr=e,Gt.killTweensOf(T,N,e.globalTime(t)),J=!e.parent,Pr=0),e._pt&&l&&(qu[R.id]=1)}P&&Ef(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!J,f&&t<=0&&x.render(xn,!0,!0)},gv=function(e,t,i,n,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,u,f,A;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,A=e._targets.length;A--;){if(h=f[A][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return nf=1,e.vars[t]="+=0",Mf(e,a),nf=0,l?ha(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(A=c.length;A--;)u=c[A],h=u._pt||u,h.s=(n||n===0)&&!r?n:h.s+(n||0)+o*h.c,h.c=i-h.s,u.e&&(u.e=Xt(i)+wi(u.e)),u.b&&(u.b=h.s+wi(u.b))},Mv=function(e,t){var i=e[0]?Lr(e[0]).harness:0,n=i&&i.aliases,r,o,a,l;if(!n)return t;r=Vs({},t);for(o in n)if(o in r)for(l=n[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},vv=function(e,t,i,n){var r=t.ease||n||"power1.inOut",o,a;if(Ri(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},la=function(e,t,i,n,r){return jt(e)?e.call(t,i,n,r):oi(e)&&~e.indexOf("random(")?Xs(e):e},Yl=hf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",pp={};Oi(Yl+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return pp[s]=1});Yl=Yl.split(",");qt=(function(s){Qd(e,s);function e(i,n,r,o){var a;typeof n=="number"&&(r.duration=n,n=r,r=null),a=s.call(this,o?n:oa(n))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,A=l.overwrite,m=l.keyframes,d=l.defaults,p=l.scrollTrigger,g=n.parent||Gt,v=(Ri(i)||Yd(i)?ur(i[0]):"length"in n)?[i]:_n(i),E,x,w,y,M,_,S,T;if(a._targets=v.length?uf(v):ha("GSAP target "+i+" not found. https://gsap.com",!Ji.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=A,m||f||Nl(c)||Nl(h)){n=a.vars;var P=n.easeReverse||n.yoyoEase;if(E=a.timeline=new Di({data:"nested",defaults:d||{},targets:g&&g.data==="nested"?g.vars.targets:v}),E.kill(),E.parent=E._dp=cr(a),E._start=0,f||Nl(c)||Nl(h)){if(y=v.length,S=f&&sp(f),Wn(f))for(M in f)~Yl.indexOf(M)&&(T||(T={}),T[M]=f[M]);for(x=0;x<y;x++)w=Gl(n,pp),w.stagger=0,P&&(w.easeReverse=P),T&&Vs(w,T),_=v[x],w.duration=+la(c,cr(a),x,_,v),w.delay=(+la(h,cr(a),x,_,v)||0)-a._delay,!f&&y===1&&w.delay&&(a._delay=h=w.delay,a._start+=h,w.delay=0),E.to(_,w,S?S(x,_,v):0),E._ease=vt.none;E.duration()?c=h=0:a.timeline=0}else if(m){oa(ln(E.vars.defaults,{ease:"none"})),E._ease=hs(m.ease||n.ease||"none");var R=0,B,D,N;if(Ri(m))m.forEach(function(O){return E.to(v,O,">")}),E.duration();else{w={};for(M in m)M==="ease"||M==="easeEach"||vv(M,m[M],w,m.easeEach);for(M in w)for(B=w[M].sort(function(O,G){return O.t-G.t}),R=0,x=0;x<B.length;x++)D=B[x],N={ease:D.e,duration:(D.t-(x?B[x-1].t:0))/100*c},N[M]=D.v,E.to(v,N,R),R+=N.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||a.duration(c=E.duration())}else a.timeline=0;return A===!0&&!rf&&(Pr=cr(a),Gt.killTweensOf(v),Pr=0),Yn(g,cr(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(u||!c&&!m&&a._start===Ht(g._time)&&Xi(u)&&JM(cr(a))&&g.data!=="nested")&&(a._tTime=-Rt,a.render(Math.max(0,-h)||0)),p&&tp(cr(a),p),a}var t=e.prototype;return t.render=function(n,r,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,u=n>l-Rt&&!h?l:n<Rt?0:n,f,A,m,d,p,g,v,E;if(!c)qM(this,n,r,o);else if(u!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=u,E=this.timeline,this._repeat){if(d=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(d*100+n,r,o);if(f=Ht(u%d),u===l?(m=this._repeat,f=c):(p=Ht(u/d),m=~~p,m&&m===p?(f=c,m--):f>c&&(f=c)),g=this._yoyo&&m&1,g&&(f=c-f),p=Ys(this._tTime,d),f===a&&!o&&this._initted&&m===p)return this._tTime=u,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==d&&this._initted&&(this._lock=o=1,this.render(Ht(d*m),!0).invalidate()._lock=0)}if(!this._initted){if(ip(this,h?n:f,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(n,r,o)}if(this._rEase){var x=f<a;if(x!==this._inv){var w=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(x?-1:1)/w:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!p&&(on(this,"onStart"),this._tTime!==u))return this;for(A=this._pt;A;)A.r(v,A.d),A=A._next;E&&E.render(n<0?n:E._dur*E._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(h&&Zu(this,n,r,o),on(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&on(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&Zu(this,n,!0,!0),(n||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Or(this,1),!r&&!(h&&!a)&&(u||a||g)&&(on(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},t.resetTo=function(n,r,o,a,l){fa||ji.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Mf(this,c),h=this._ease(c/this._dur),gv(this,n,r,o,a,h,c,l)?this.resetTo(n,r,o,a,1):(ql(this,0),this.parent||$d(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?ra(this):this.scrollTrigger&&this.scrollTrigger.kill(!!yi),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,Pr&&Pr.vars.overwrite!==!0)._first||ra(this),this.parent&&o!==this.timeline.totalDuration()&&Ws(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?_n(n):a,c=this._ptLookup,h=this._pt,u,f,A,m,d,p,g;if((!r||r==="all")&&jM(a,l))return r==="all"&&(this._pt=0),ra(this);for(u=this._op=this._op||[],r!=="all"&&(oi(r)&&(d={},Oi(r,function(v){return d[v]=1}),r=d),r=Mv(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){f=c[g],r==="all"?(u[g]=r,m=f,A={}):(A=u[g]=u[g]||{},m=r);for(d in m)p=f&&f[d],p&&((!("kill"in p.d)||p.d.kill(d)===!0)&&Jl(this,p,"_pt"),delete f[d]),A!=="all"&&(A[d]=1)}return this._initted&&!this._pt&&h&&ra(this),this},e.to=function(n,r){return new e(n,r,arguments[2])},e.from=function(n,r){return aa(1,arguments)},e.delayedCall=function(n,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(n,r,o){return aa(2,arguments)},e.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(n,r)},e.killTweensOf=function(n,r,o){return Gt.killTweensOf(n,r,o)},e})(Aa);ln(qt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Oi("staggerTo,staggerFrom,staggerFromTo",function(s){qt[s]=function(){var e=new Di,t=$u.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});vf=function(e,t,i){return e[t]=i},mp=function(e,t,i){return e[t](i)},xv=function(e,t,i,n){return e[t](n.fp,i)},_v=function(e,t,i){return e.setAttribute(t,i)},Zl=function(e,t){return jt(e[t])?mp:jl(e[t])&&e.setAttribute?_v:vf},gp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Ev=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},xf=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},_f=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},yv=function(e,t,i,n){for(var r=this._pt,o;r;)o=r._next,r.p===n&&r.modifier(e,t,i),r=o},wv=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?Jl(this,t,"_pt"):t.dep||(i=1),t=n;return!i},Sv=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},Ef=function(e){for(var t=e._pt,i,n,r,o;t;){for(i=t._next,n=r;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:o)?t._prev._next=t:r=t,(t._next=n)?n._prev=t:o=t,t=i}e._pt=r},zi=(function(){function s(t,i,n,r,o,a,l,c,h){this.t=i,this.s=r,this.c=o,this.p=n,this.r=a||gp,this.d=l||this,this.set=c||vf,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=Sv,this.m=i,this.mt=r,this.tween=n},s})();Oi(hf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return cf[s]=1});an.TweenMax=an.TweenLite=qt;an.TimelineLite=an.TimelineMax=Di;Gt=new Di({sortChildren:!1,defaults:ca,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ji.stringFilter=df;us=[],zl={},Tv=[],Gd=0,bv=0,ju=function(e){return(zl[e]||Tv).map(function(t){return t()})},da=function(){var e=Date.now(),t=[];e-Gd>2&&(ju("matchMediaInit"),us.forEach(function(i){var n=i.queries,r=i.conditions,o,a,l,c;for(a in n)o=Vn.matchMedia(n[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),ju("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Gd=e,ju("matchMedia"))},Mp=(function(){function s(t,i){this.selector=i&&ef(i),this.data=[],this._r=[],this.isReverted=!1,this.id=bv++,t&&this.add(t)}var e=s.prototype;return e.add=function(i,n,r){jt(i)&&(r=n,n=i,i=jt);var o=this,a=function(){var c=Ot,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=ef(r)),Ot=o,u=n.apply(o,arguments),jt(u)&&o._r.push(u),Ot=c,o.selector=h,o.isReverted=!1,u};return o.last=a,i===jt?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var n=Ot;Ot=null,i(this),Ot=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof qt&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var r=this;if(i?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof Di?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof qt)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=us.length;o--;)us[o].id===this.id&&us.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(da):a.removeEventListener("change",da)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},s})(),Cv=(function(){function s(t){this.contexts=[],this.scope=t,Ot&&Ot.data.push(this)}var e=s.prototype;return e.add=function(i,n,r){Wn(i)||(i={matches:i});var o=new Mp(0,r||this.scope),a=o.conditions={},l,c,h;Ot&&!o.selector&&(o.selector=Ot.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=Vn.matchMedia(i[c]),l&&(us.indexOf(o)<0&&us.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(da):l.addEventListener("change",da),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(u){return o.add(null,u)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),Wl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return up(n)})},timeline:function(e){return new Di(e)},getTweensOf:function(e,t){return Gt.getTweensOf(e,t)},getProperty:function(e,t,i,n){oi(e)&&(e=_n(e)[0]);var r=Lr(e||{}).get,o=i?Zd:qd;return i==="native"&&(i=""),e&&(t?o((Wi[t]&&Wi[t].get||r)(e,t,i,n)):function(a,l,c){return o((Wi[a]&&Wi[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=_n(e),e.length>1){var n=e.map(function(h){return Bi.quickSetter(h,t,i)}),r=n.length;return function(h){for(var u=r;u--;)n[u](h)}}e=e[0]||{};var o=Wi[t],a=Lr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(h){var u=new o;Qs._pt=0,u.init(e,i?h+i:h,Qs,0,[e]),u.render(1,u),Qs._pt&&_f(1,Qs)}:a.set(e,l);return o?c:function(h){return c(e,l,i?h+i:h,a,1)}},quickTo:function(e,t,i){var n,r=Bi.to(e,ln((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return r.resetTo(t,l,c,h)};return o.tween=r,o},isTweening:function(e){return Gt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=hs(e.ease,ca.ease)),Ld(ca,e||{})},config:function(e){return Ld(Ji,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,r=e.defaults,o=e.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!Wi[a]&&!an[a]&&ha(t+" effect requires "+a+" plugin.")}),Qu[t]=function(a,l,c){return i(_n(a),ln(l||{},r),c)},o&&(Di.prototype[t]=function(a,l,c){return this.add(Qu[t](a,Wn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){vt[e]=hs(t)},parseEase:function(e,t){return arguments.length?hs(e,t):vt},getById:function(e){return Gt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Di(e),n,r;for(i.smoothChildTiming=Xi(e.smoothChildTiming),Gt.remove(i),i._dp=0,i._time=i._tTime=Gt._time,n=Gt._first;n;)r=n._next,(t||!(!n._dur&&n instanceof qt&&n.vars.onComplete===n._targets[0]))&&Yn(i,n,n._start-n._delay),n=r;return Yn(Gt,i,0),i},context:function(e,t){return e?new Mp(e,t):Ot},matchMedia:function(e){return new Cv(e)},matchMediaRefresh:function(){return us.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||da()},addEventListener:function(e,t){var i=zl[e]||(zl[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=zl[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:sv,wrapYoyo:ov,distribute:sp,random:ap,snap:op,normalize:rv,getUnit:wi,clamp:ev,splitColor:fp,toArray:_n,selector:ef,mapRange:cp,pipe:iv,unitize:nv,interpolate:av,shuffle:rp},install:jd,effects:Qu,ticker:ji,updateRoot:Di.updateRoot,plugins:Wi,globalTimeline:Gt,core:{PropTween:zi,globals:Xd,Tween:qt,Timeline:Di,Animation:Aa,getCache:Lr,_removeLinkedListItem:Jl,reverting:function(){return yi},context:function(e){return e&&Ot&&(Ot.data.push(e),e._ctx=Ot),Ot},suppressOverwrites:function(e){return rf=e}}};Oi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Wl[s]=qt[s]});ji.add(Di.updateRoot);Qs=Wl.to({},{duration:0});Dv=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},Rv=function(e,t){var i=e._targets,n,r,o;for(n in t)for(r=i.length;r--;)o=e._ptLookup[r][n],o&&(o=o.d)&&(o._pt&&(o=Dv(o,n)),o&&o.modifier&&o.modifier(t[n],e,i[r],n))},Xu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,r,o){o._onInit=function(a){var l,c;if(oi(r)&&(l={},Oi(r,function(h){return l[h]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}Rv(a,r)}}}},Bi=Wl.registerPlugin({name:"attr",init:function(e,t,i,n,r){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],n,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)yi?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Xu("roundProps",tf),Xu("modifiers"),Xu("snap",op))||Wl;qt.version=Di.version=Bi.version="3.15.1";Wd=1;sf()&&js();Bv=vt.Power0,Iv=vt.Power1,Uv=vt.Power2,Fv=vt.Power3,Pv=vt.Power4,Nv=vt.Linear,Lv=vt.Quad,Ov=vt.Cubic,zv=vt.Quart,kv=vt.Quint,Hv=vt.Strong,Gv=vt.Elastic,Qv=vt.Back,Vv=vt.SteppedEase,Yv=vt.Bounce,Wv=vt.Sine,jv=vt.Expo,Xv=vt.Circ});var vp,kr,Ks,Df,Ms,Jv,xp,Rf,Kv,Ar,gs,qs,Js,_p,Bf,qv,Zv,jn,Sf,$v,ex,tx,ix,Dp,Rp,nx,rx,sx,ox,ax,lx,Qt,Ki,cx,Bp,hx,Ip,Up,Tf,cn,Ep,Zs,bf,yp,wp,Fp,Pp,Gr,Hr,Sp,ux,Qr,fr,fx,Tp,Ax,dx,$l,ga,Np,Lp,bp,If,Cf,Ma,ec,wf,px,ps,ma,ms,Op,mx,gx,Cp,Mx,Uf,zp=Mt(()=>{yf();Kv=function(){return typeof window<"u"},Ar={},gs=180/Math.PI,qs=Math.PI/180,Js=Math.atan2,_p=1e8,Bf=/([A-Z])/g,qv=/(left|right|width|margin|padding|x)/i,Zv=/[\s,\(]\S/,jn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Sf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},$v=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ex=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},tx=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ix=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Dp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Rp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},nx=function(e,t,i){return e.style[t]=i},rx=function(e,t,i){return e.style.setProperty(t,i)},sx=function(e,t,i){return e._gsap[t]=i},ox=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},ax=function(e,t,i,n,r){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},lx=function(e,t,i,n,r){var o=e._gsap;o[t]=i,o.renderTransform(r,o)},Qt="transform",Ki=Qt+"Origin",cx=function s(e,t){var i=this,n=this.target,r=n.style,o=n._gsap;if(e in Ar&&r){if(this.tfm=this.tfm||{},e!=="transform")e=jn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=fr(n,a)}):this.tfm[e]=o.x?o[e]:fr(n,e),e===Ki&&(this.tfm.zOrigin=o.zOrigin);else return jn.transform.split(",").forEach(function(a){return s.call(i,a,t)});if(this.props.indexOf(Qt)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(Ki,t,"")),e=Qt}(r||t)&&this.props.push(e,t,r[e])},Bp=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},hx=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?i[e[r]]=e[r+2]:i.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Bf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Rf(),(!r||!r.isStart)&&!i[Qt]&&(Bp(i),n.zOrigin&&i[Ki]&&(i[Ki]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},Ip=function(e,t){var i={target:e,props:[],revert:hx,save:cx};return e._gsap||Bi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},Tf=function(e,t){var i=kr.createElementNS?kr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):kr.createElement(e);return i&&i.style?i:kr.createElement(e)},cn=function s(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(Bf,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&s(e,Zs(t)||t,1)||""},Ep="O,Moz,ms,Ms,Webkit".split(","),Zs=function(e,t,i){var n=t||Ms,r=n.style,o=5;if(e in r&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Ep[o]+e in r););return o<0?null:(o===3?"ms":o>=0?Ep[o]:"")+e},bf=function(){Kv()&&window.document&&(vp=window,kr=vp.document,Ks=kr.documentElement,Ms=Tf("div")||{style:{}},Jv=Tf("div"),Qt=Zs(Qt),Ki=Qt+"Origin",Ms.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Up=!!Zs("perspective"),Rf=Bi.core.reverting,Df=1)},yp=function(e){var t=e.ownerSVGElement,i=Tf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),r;n.style.display="block",i.appendChild(n),Ks.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),Ks.removeChild(i),r},wp=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Fp=function(e){var t,i;try{t=e.getBBox()}catch{t=yp(e),i=1}return t&&(t.width||t.height)||i||(t=yp(e)),t&&!t.width&&!t.x&&!t.y?{x:+wp(e,["x","cx","x1"])||0,y:+wp(e,["y","cy","y1"])||0,width:0,height:0}:t},Pp=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Fp(e))},Gr=function(e,t){if(t){var i=e.style,n;t in Ar&&t!==Ki&&(t=Qt),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(Bf,"-$1").toLowerCase())):i.removeAttribute(t)}},Hr=function(e,t,i,n,r,o){var a=new zi(e._pt,t,i,0,1,o?Rp:Dp);return e._pt=a,a.b=n,a.e=r,e._props.push(i),a},Sp={deg:1,rad:1,turn:1},ux={grid:1,flex:1},Qr=function s(e,t,i,n){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=Ms.style,l=qv.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=n==="px",A=n==="%",m,d,p,g;if(n===o||!r||Sp[n]||Sp[o])return r;if(o!=="px"&&!f&&(r=s(e,t,i,"px")),g=e.getCTM&&Pp(e),(A||o==="%")&&(Ar[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[h],Xt(A?r/m*u:r/100*m);if(a[l?"width":"height"]=u+(f?o:n),d=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(d=(e.ownerSVGElement||{}).parentNode),(!d||d===kr||!d.appendChild)&&(d=kr.body),p=d._gsap,p&&A&&p.width&&l&&p.time===ji.time&&!p.uncache)return Xt(r/p.width*u);if(A&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=u+n,m=e[h],v?e.style[t]=v:Gr(e,t)}else(A||o==="%")&&!ux[cn(d,"display")]&&(a.position=cn(e,"position")),d===e&&(a.position="static"),d.appendChild(Ms),m=Ms[h],d.removeChild(Ms),a.position="absolute";return l&&A&&(p=Lr(d),p.time=ji.time,p.width=d[h]),Xt(f?m*r/u:m&&r?u/m*r:0)},fr=function(e,t,i,n){var r;return Df||bf(),t in jn&&t!=="transform"&&(t=jn[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ar[t]&&t!=="transform"?(r=Ma(e,n),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:ec(cn(e,Ki))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=$l[t]&&$l[t](e,t,i)||cn(e,t)||ff(e,t)||(t==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?Qr(e,t,r,i)+i:r},fx=function(e,t,i,n){if(!i||i==="none"){var r=Zs(t,e,1),o=r&&cn(e,r,1);o&&o!==i?(t=r,i=o):t==="borderColor"&&(i=cn(e,"borderTopColor"))}var a=new zi(this._pt,e.style,t,0,1,xf),l=0,c=0,h,u,f,A,m,d,p,g,v,E,x,w;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=cn(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(d=e.style[t],e.style[t]=n,n=cn(e,t)||n,d?e.style[t]=d:Gr(e,t)),h=[i,n],df(h),i=h[0],n=h[1],f=i.match(fs)||[],w=n.match(fs)||[],w.length){for(;u=fs.exec(n);)p=u[0],v=n.substring(l,u.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(d=f[c++]||"")&&(A=parseFloat(d)||0,x=d.substr((A+"").length),p.charAt(1)==="="&&(p=As(A,p)+x),g=parseFloat(p),E=p.substr((g+"").length),l=fs.lastIndex-E.length,E||(E=E||Ji.units[t]||x,l===n.length&&(n+=E,a.e+=E)),x!==E&&(A=Qr(e,t,d,E)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:A,c:g-A,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=t==="display"&&n==="none"?Rp:Dp;return af.test(n)&&(a.e=0),this._pt=a,a},Tp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ax=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=Tp[i]||i,t[1]=Tp[n]||n,t.join(" ")},dx=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,r=t.u,o=i._gsap,a,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ar[a]&&(l=1,a=a==="transformOrigin"?Ki:Qt),Gr(i,a);l&&(Gr(i,Qt),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",Ma(i,1),o.uncache=1,Bp(n)))}},$l={clearProps:function(e,t,i,n,r){if(r.data!=="isFromStart"){var o=e._pt=new zi(e._pt,t,i,0,0,dx);return o.u=n,o.pr=-10,o.tween=r,e._props.push(i),1}}},ga=[1,0,0,1,0,0],Np={},Lp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},bp=function(e){var t=cn(e,Qt);return Lp(t)?ga:t.substr(7).match(of).map(Xt)},If=function(e,t){var i=e._gsap||Lr(e),n=e.style,r=bp(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ga:r):(r===ga&&!e.offsetParent&&e!==Ks&&!i.svg&&(l=n.display,n.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Ks.appendChild(e)),r=bp(e),l?n.display=l:Gr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ks.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Cf=function(e,t,i,n,r,o){var a=e._gsap,l=r||If(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,f=a.yOffset||0,A=l[0],m=l[1],d=l[2],p=l[3],g=l[4],v=l[5],E=t.split(" "),x=parseFloat(E[0])||0,w=parseFloat(E[1])||0,y,M,_,S;i?l!==ga&&(M=A*p-m*d)&&(_=x*(p/M)+w*(-d/M)+(d*v-p*g)/M,S=x*(-m/M)+w*(A/M)-(A*v-m*g)/M,x=_,w=S):(y=Fp(e),x=y.x+(~E[0].indexOf("%")?x/100*y.width:x),w=y.y+(~(E[1]||E[0]).indexOf("%")?w/100*y.height:w)),n||n!==!1&&a.smooth?(g=x-c,v=w-h,a.xOffset=u+(g*A+v*d)-g,a.yOffset=f+(g*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=w,a.smooth=!!n,a.origin=t,a.originIsAbsolute=!!i,e.style[Ki]="0px 0px",o&&(Hr(o,a,"xOrigin",c,x),Hr(o,a,"yOrigin",h,w),Hr(o,a,"xOffset",u,a.xOffset),Hr(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+w)},Ma=function(e,t){var i=e._gsap||new pf(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=cn(e,Ki)||"0",h,u,f,A,m,d,p,g,v,E,x,w,y,M,_,S,T,P,R,B,D,N,O,G,J,H,z,I,U,W,L,V;return h=u=f=d=p=g=v=E=x=0,A=m=1,i.svg=!!(e.getCTM&&Pp(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Qt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Qt]!=="none"?l[Qt]:"")),n.scale=n.rotate=n.translate="none"),M=If(e,i.svg),i.svg&&(i.uncache?(J=e.getBBox(),c=i.xOrigin-J.x+"px "+(i.yOrigin-J.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),Cf(e,G||c,!!G||i.originIsAbsolute,i.smooth!==!1,M)),w=i.xOrigin||0,y=i.yOrigin||0,M!==ga&&(P=M[0],R=M[1],B=M[2],D=M[3],h=N=M[4],u=O=M[5],M.length===6?(A=Math.sqrt(P*P+R*R),m=Math.sqrt(D*D+B*B),d=P||R?Js(R,P)*gs:0,v=B||D?Js(B,D)*gs+d:0,v&&(m*=Math.abs(Math.cos(v*qs))),i.svg&&(h-=w-(w*P+y*B),u-=y-(w*R+y*D))):(V=M[6],W=M[7],z=M[8],I=M[9],U=M[10],L=M[11],h=M[12],u=M[13],f=M[14],_=Js(V,U),p=_*gs,_&&(S=Math.cos(-_),T=Math.sin(-_),G=N*S+z*T,J=O*S+I*T,H=V*S+U*T,z=N*-T+z*S,I=O*-T+I*S,U=V*-T+U*S,L=W*-T+L*S,N=G,O=J,V=H),_=Js(-B,U),g=_*gs,_&&(S=Math.cos(-_),T=Math.sin(-_),G=P*S-z*T,J=R*S-I*T,H=B*S-U*T,L=D*T+L*S,P=G,R=J,B=H),_=Js(R,P),d=_*gs,_&&(S=Math.cos(_),T=Math.sin(_),G=P*S+R*T,J=N*S+O*T,R=R*S-P*T,O=O*S-N*T,P=G,N=J),p&&Math.abs(p)+Math.abs(d)>359.9&&(p=d=0,g=180-g),A=Xt(Math.sqrt(P*P+R*R+B*B)),m=Xt(Math.sqrt(O*O+V*V)),_=Js(N,O),v=Math.abs(_)>2e-4?_*gs:0,x=L?1/(L<0?-L:L):0),i.svg&&(G=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Lp(cn(e,Qt)),G&&e.setAttribute("transform",G))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(A*=-1,v+=d<=0?180:-180,d+=d<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=h-((i.xPercent=h&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=u-((i.yPercent=u&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=Xt(A),i.scaleY=Xt(m),i.rotation=Xt(d)+a,i.rotationX=Xt(p)+a,i.rotationY=Xt(g)+a,i.skewX=v+a,i.skewY=E+a,i.transformPerspective=x+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[Ki]=ec(c)),i.xOffset=i.yOffset=0,i.force3D=Ji.force3D,i.renderTransform=i.svg?mx:Up?Op:px,i.uncache=0,i},ec=function(e){return(e=e.split(" "))[0]+" "+e[1]},wf=function(e,t,i){var n=wi(t);return Xt(parseFloat(t)+parseFloat(Qr(e,"x",i+"px",n)))+n},px=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Op(e,t)},ps="0deg",ma="0px",ms=") ",Op=function(e,t){var i=t||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,u=i.rotationX,f=i.skewX,A=i.skewY,m=i.scaleX,d=i.scaleY,p=i.transformPerspective,g=i.force3D,v=i.target,E=i.zOrigin,x="",w=g==="auto"&&e&&e!==1||g===!0;if(E&&(u!==ps||h!==ps)){var y=parseFloat(h)*qs,M=Math.sin(y),_=Math.cos(y),S;y=parseFloat(u)*qs,S=Math.cos(y),o=wf(v,o,M*S*-E),a=wf(v,a,-Math.sin(y)*-E),l=wf(v,l,_*S*-E+E)}p!==ma&&(x+="perspective("+p+ms),(n||r)&&(x+="translate("+n+"%, "+r+"%) "),(w||o!==ma||a!==ma||l!==ma)&&(x+=l!==ma||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ms),c!==ps&&(x+="rotate("+c+ms),h!==ps&&(x+="rotateY("+h+ms),u!==ps&&(x+="rotateX("+u+ms),(f!==ps||A!==ps)&&(x+="skew("+f+", "+A+ms),(m!==1||d!==1)&&(x+="scale("+m+", "+d+ms),v.style[Qt]=x||"translate(0, 0)"},mx=function(e,t){var i=t||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,u=i.scaleX,f=i.scaleY,A=i.target,m=i.xOrigin,d=i.yOrigin,p=i.xOffset,g=i.yOffset,v=i.forceCSS,E=parseFloat(o),x=parseFloat(a),w,y,M,_,S;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=qs,c*=qs,w=Math.cos(l)*u,y=Math.sin(l)*u,M=Math.sin(l-c)*-f,_=Math.cos(l-c)*f,c&&(h*=qs,S=Math.tan(c-h),S=Math.sqrt(1+S*S),M*=S,_*=S,h&&(S=Math.tan(h),S=Math.sqrt(1+S*S),w*=S,y*=S)),w=Xt(w),y=Xt(y),M=Xt(M),_=Xt(_)):(w=u,_=f,y=M=0),(E&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(E=Qr(A,"x",o,"px"),x=Qr(A,"y",a,"px")),(m||d||p||g)&&(E=Xt(E+m-(m*w+d*M)+p),x=Xt(x+d-(m*y+d*_)+g)),(n||r)&&(S=A.getBBox(),E=Xt(E+n/100*S.width),x=Xt(x+r/100*S.height)),S="matrix("+w+","+y+","+M+","+_+","+E+","+x+")",A.setAttribute("transform",S),v&&(A.style[Qt]=S)},gx=function(e,t,i,n,r){var o=360,a=oi(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?gs:1),c=l-n,h=n+c+"deg",u,f;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*_p)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*_p)%o-~~(c/o)*o)),e._pt=f=new zi(e._pt,t,i,n,c,$v),f.e=h,f.u="deg",e._props.push(i),f},Cp=function(e,t){for(var i in t)e[i]=t[i];return e},Mx=function(e,t,i){var n=Cp({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,u,f,A,m;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Qt]=t,a=Ma(i,1),Gr(i,Qt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Qt],o[Qt]=t,a=Ma(i,1),o[Qt]=c);for(l in Ar)c=n[l],h=a[l],c!==h&&r.indexOf(l)<0&&(A=wi(c),m=wi(h),u=A!==m?Qr(i,l,c,m):parseFloat(c),f=parseFloat(h),e._pt=new zi(e._pt,a,l,u,f-u,Sf),e._pt.u=m||0,e._props.push(l));Cp(a,n)};Oi("padding,margin,Width,Radius",function(s,e){var t="Top",i="Right",n="Bottom",r="Left",o=(e<3?[t,i,n,r]:[t+r,t+i,n+i,n+r]).map(function(a){return e<2?s+a:"border"+a+s});$l[e>1?"border"+s:s]=function(a,l,c,h,u){var f,A;if(arguments.length<4)return f=o.map(function(m){return fr(a,m,c)}),A=f.join(" "),A.split(f[0]).length===5?f[0]:A;f=(h+"").split(" "),A={},o.forEach(function(m,d){return A[m]=f[d]=f[d]||f[(d-1)/2|0]}),a.init(l,A,u)}});Uf={name:"css",register:bf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,r){var o=this._props,a=e.style,l=i.vars.startAt,c,h,u,f,A,m,d,p,g,v,E,x,w,y,M,_,S;Df||bf(),this.styles=this.styles||Ip(e),_=this.styles.props,this.tween=i;for(d in t)if(d!=="autoRound"&&(h=t[d],!(Wi[d]&&gf(d,t,i,n,e,r)))){if(A=typeof h,m=$l[d],A==="function"&&(h=h.call(i,n,e,r),A=typeof h),A==="string"&&~h.indexOf("random(")&&(h=Xs(h)),m)m(this,e,d,h,i)&&(M=1);else if(d.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(d)+"").trim(),h+="",hr.lastIndex=0,hr.test(c)||(p=wi(c),g=wi(h),g?p!==g&&(c=Qr(e,d,c,g)+g):p&&(h+=p)),this.add(a,"setProperty",c,h,n,r,0,0,d),o.push(d),_.push(d,0,a[d]);else if(A!=="undefined"){if(l&&d in l?(c=typeof l[d]=="function"?l[d].call(i,n,e,r):l[d],oi(c)&&~c.indexOf("random(")&&(c=Xs(c)),wi(c+"")||c==="auto"||(c+=Ji.units[d]||wi(fr(e,d))||""),(c+"").charAt(1)==="="&&(c=fr(e,d))):c=fr(e,d),f=parseFloat(c),v=A==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),d in jn&&(d==="autoAlpha"&&(f===1&&fr(e,"visibility")==="hidden"&&u&&(f=0),_.push("visibility",0,a.visibility),Hr(this,a,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),d!=="scale"&&d!=="transform"&&(d=jn[d],~d.indexOf(",")&&(d=d.split(",")[0]))),E=d in Ar,E){if(this.styles.save(d),S=h,A==="string"&&h.substring(0,6)==="var(--"){if(h=cn(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var T=e.style.perspective;e.style.perspective=h,h=cn(e,"perspective"),T?e.style.perspective=T:Gr(e,"perspective")}u=parseFloat(h)}if(x||(w=e._gsap,w.renderTransform&&!t.parseTransform||Ma(e,t.parseTransform),y=t.smoothOrigin!==!1&&w.smooth,x=this._pt=new zi(this._pt,a,Qt,0,1,w.renderTransform,w,0,-1),x.dep=1),d==="scale")this._pt=new zi(this._pt,w,"scaleY",w.scaleY,(v?As(w.scaleY,v+u):u)-w.scaleY||0,Sf),this._pt.u=0,o.push("scaleY",d),d+="X";else if(d==="transformOrigin"){_.push(Ki,0,a[Ki]),h=Ax(h),w.svg?Cf(e,h,0,y,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==w.zOrigin&&Hr(this,w,"zOrigin",w.zOrigin,g),Hr(this,a,d,ec(c),ec(h)));continue}else if(d==="svgOrigin"){Cf(e,h,1,y,0,this);continue}else if(d in Np){gx(this,w,d,f,v?As(f,v+h):h);continue}else if(d==="smoothOrigin"){Hr(this,w,"smooth",w.smooth,h);continue}else if(d==="force3D"){w[d]=h;continue}else if(d==="transform"){Mx(this,h,e);continue}}else d in a||(d=Zs(d)||d);if(E||(u||u===0)&&(f||f===0)&&!Zv.test(h)&&d in a)p=(c+"").substr((f+"").length),u||(u=0),g=wi(h)||(d in Ji.units?Ji.units[d]:p),p!==g&&(f=Qr(e,d,c,g)),this._pt=new zi(this._pt,E?w:a,d,f,(v?As(f,v+u):u)-f,!E&&(g==="px"||d==="zIndex")&&t.autoRound!==!1?ix:Sf),this._pt.u=g||0,E&&S!==h?(this._pt.b=c,this._pt.e=S,this._pt.r=tx):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=ex);else if(d in a)fx.call(this,e,d,c,v?v+h:h);else if(d in e)this.add(e,d,c||e[d],v?v+h:h,n,r);else if(d!=="parseTransform"){Xl(d,h);continue}E||(d in a?_.push(d,0,a[d]):typeof e[d]=="function"?_.push(d,2,e[d]()):_.push(d,1,c||e[d])),o.push(d)}}M&&Ef(this)},render:function(e,t){if(t.tween._time||!Rf())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:fr,aliases:jn,getSetter:function(e,t,i){var n=jn[t];return n&&n.indexOf(",")<0&&(t=n),t in Ar&&t!==Ki&&(e._gsap.x||fr(e,"x"))?i&&xp===i?t==="scale"?ox:sx:(xp=i||{})&&(t==="scale"?ax:lx):e.style&&!jl(e.style[t])?nx:~t.indexOf("-")?rx:Zl(e,t)},core:{_removeProperty:Gr,_getMatrix:If}};Bi.utils.checkPrefix=Zs;Bi.core.getStyleSaver=Ip;(function(s,e,t,i){var n=Oi(s+","+e+","+t,function(r){Ar[r]=1});Oi(e,function(r){Ji.units[r]="deg",Np[r]=1}),jn[n[13]]=s+","+e,Oi(i,function(r){var o=r.split(":");jn[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Oi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Ji.units[s]="px"});Bi.registerPlugin(Uf)});var Un,LT,kp=Mt(()=>{yf();zp();Un=Bi.registerPlugin(Uf)||Bi,LT=Un.core.Tween});function Wp(s,e,t){return Math.max(s,Math.min(e,t))}function vx(s,e,t){return(1-t)*s+t*e}function xx(s,e,t,i){return vx(s,e,1-Math.exp(-t*i))}function Gp(s,e){return(s%e+e)%e}function yx(s,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,i)},e)}}function bx(s,e){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&Tx.has(s.type)?e===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function Cx({key:s,shiftKey:e},t,i,n){if(e&&s!==" ")return;let r=t*Sx;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:Qp};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:Qp,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:e?-r:r};if(s==="Home")return{deltaX:0,deltaY:-i};if(s==="End")return{deltaX:0,deltaY:n-i}}function Vp(s,e){return s===1?Dx:s===2?e:1}var Hp,_x,Ex,wx,jp,Qp,Sx,Tx,Dx,Vr,Rx,Yp,va,Xp,Kp=Mt(()=>{Hp="1.3.32";_x=.05,Ex=class{constructor(){He(this,"isRunning",!1);He(this,"value",0);He(this,"from",0);He(this,"to",0);He(this,"currentTime",0);He(this,"lerp");He(this,"duration");He(this,"easing");He(this,"onUpdate")}advance(s){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;let t=Wp(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=xx(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<_x&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:i,easing:n,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};wx=class{constructor(s,e,{autoResize:t=!0,debounce:i=250}={}){He(this,"wrapper");He(this,"content");He(this,"width",0);He(this,"height",0);He(this,"scrollHeight",0);He(this,"scrollWidth",0);He(this,"debouncedResize");He(this,"wrapperResizeObserver");He(this,"contentResizeObserver");He(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});He(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});He(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=e,t&&(this.debouncedResize=yx(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},jp=class{constructor(){He(this,"events",{})}emit(s,...e){let t=this.events[s]||[];for(let i=0,n=t.length;i<n;i++)t[i]?.(...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{this.events[s]=this.events[s]?.filter(t=>e!==t)}}off(s,e){this.events[s]=this.events[s]?.filter(t=>e!==t)}destroy(){this.events={}}},Qp=40,Sx=.875,Tx=new Set(["button","checkbox","image","reset","submit"]);Dx=100/6,Vr={passive:!1};Rx=class{constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){He(this,"element");He(this,"options");He(this,"touchStart",{x:0,y:0});He(this,"lastDelta",{x:0,y:0});He(this,"window",{width:0,height:0});He(this,"emitter",new jp);He(this,"onTouchStart",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});He(this,"onTouchMove",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,i=-(e-this.touchStart.x)*this.options.touchMultiplier,n=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:s})});He(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});He(this,"onWheel",s=>{let{deltaMode:e}=s,{deltaX:t,deltaY:i}=s,n=Vp(e,this.window.width),r=Vp(e,this.window.height);t*=n,i*=r,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:s})});He(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Vr),this.element.addEventListener("touchstart",this.onTouchStart,Vr),this.element.addEventListener("touchmove",this.onTouchMove,Vr),this.element.addEventListener("touchend",this.onTouchEnd,Vr)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Vr),this.element.removeEventListener("touchstart",this.onTouchStart,Vr),this.element.removeEventListener("touchmove",this.onTouchMove,Vr),this.element.removeEventListener("touchend",this.onTouchEnd,Vr)}},Yp=s=>Math.min(1,1.001-2**(-10*s)),va=new WeakMap,Xp=class Jp{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:A=f==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:d=1,autoResize:p=!0,prevent:g,virtualScroll:v,overscroll:E=!0,autoRaf:x=!1,anchors:w=!1,autoToggle:y=!1,allowNestedScroll:M=!1,__experimental__naiveDimensions:_=!1,naiveDimensions:S=_,stopInertiaOnNavigate:T=!1,respectReducedMotion:P=!0,smoothKeyboard:R=!1}={}){He(this,"_isScrolling",!1);He(this,"_isStopped",!1);He(this,"_isLocked",!1);He(this,"_isManuallyLocked",!1);He(this,"_preventNextNativeScrollEvent",!1);He(this,"_resetVelocityTimeout",null);He(this,"_rafId",null);He(this,"_isDraggingSelection",!1);He(this,"_pressedNode",null);He(this,"nestedInstances",new Set);He(this,"_nestedSweepFrame",0);He(this,"_adopter",null);He(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));He(this,"isTouching");He(this,"isIos");He(this,"time",0);He(this,"userData",{});He(this,"lastVelocity",0);He(this,"velocity",0);He(this,"direction",0);He(this,"options");He(this,"targetScroll");He(this,"animatedScroll");He(this,"animate",new Ex);He(this,"emitter",new jp);He(this,"dimensions");He(this,"virtualScroll");He(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});He(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});He(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});He(this,"onClick",e=>{let t=e.composedPath().flatMap(n=>{if(!(n instanceof HTMLAnchorElement&&n.href))return[];try{return[new URL(n.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let n=t.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(n){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=n,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}});He(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});He(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});He(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});He(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(bx(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let r=i;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let n=Cx(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Gp(this.targetScroll,this.limit):this.targetScroll,this.limit);n&&this.onVirtualScroll({...n,event:e},t)});He(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:n,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=i===0&&n===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&i===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let f=Math.abs(i)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let A=t.slice(0,t.indexOf(this.rootElement)),m=this.options.prevent,d=y=>typeof m=="function"&&m?.(y)||y.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||o&&y.hasAttribute?.("data-lenis-prevent-touch")||a&&y.hasAttribute?.("data-lenis-prevent-wheel")||l&&y.hasAttribute?.("data-lenis-prevent-keyboard"),p=A.find(y=>y instanceof HTMLElement&&(d(y)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(y,{deltaX:i,deltaY:n})));if(p){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!A.slice(A.indexOf(p)).some(y=>y instanceof HTMLElement&&d(y))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(h)return;let g=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,v=!g&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!v){r.cancelable&&r.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let E=n;this.options.gestureOrientation==="both"?E=Math.abs(n)>Math.abs(i)?n:i:this.options.gestureOrientation==="horizontal"&&(E=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?E:n)>0||this.animatedScroll===this.limit&&(this._adopter?E:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let x=o&&this.options.syncTouch,w=o&&r.type==="touchend";w&&(E=Math.sign(E)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+E,{programmatic:!1,...x?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});He(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});He(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Hp,window.lenis||(window.lenis={}),window.lenis.version=Hp,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Yp:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:n,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:A,orientation:f,touchMultiplier:m,wheelMultiplier:d,autoResize:p,prevent:g,virtualScroll:v,overscroll:E,autoRaf:x,anchors:w,autoToggle:y,allowNestedScroll:M,naiveDimensions:S,stopInertiaOnNavigate:T,respectReducedMotion:P,smoothKeyboard:R},this.dimensions=new wx(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Rx(i,{touchMultiplier:m,wheelMultiplier:d}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),va.set(this.rootElement,this)}static get(e){return va.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),va.get(this.rootElement)===this&&va.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let n=t.getRangeAt(0).getClientRects();if(n.length===0)return!1;let r=n[0],o=n[n.length-1],a=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:n=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let A=e,m=t;if(typeof A=="string"&&["top","left","start","#"].includes(A))A=0;else if(typeof A=="string"&&["bottom","right","end"].includes(A))A=this.limit;else{let d=null;if(typeof A=="string"?(d=A.startsWith("#")?document.getElementById(A.slice(1)):document.querySelector(A),d||(A==="#top"?A=0:console.warn("Lenis: Target not found",A))):A instanceof Element&&(d=A),d){if(this.options.wrapper!==window){let w=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?w.left:w.top}let p=d.getBoundingClientRect(),g=getComputedStyle(d),v=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),E=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);A=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(x)?0:x)}}if(typeof A=="number"){if(A+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let d=A-this.animatedScroll;d>this.limit/2?A-=this.limit:d<-this.limit/2&&(A+=this.limit)}}else A=Wp(0,A,this.limit);if(A===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},i){this.animatedScroll=this.targetScroll=A,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=A),typeof a=="number"&&typeof l!="function"?l=Yp:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,A,{duration:a,easing:l,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(d,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),r&&(this.targetScroll=d),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(va.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),n=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,o=n&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Jp({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let n=Date.now();e._lenis||(e._lenis={});let r=e._lenis,o,a,l,c,h,u,f,A,m,d;if(n-(r.time??0)>2e3){r.time=Date.now();let M=window.getComputedStyle(e);if(r.computedStyle=M,o=["auto","overlay","scroll"].includes(M.overflowX),a=["auto","overlay","scroll"].includes(M.overflowY),h=["auto"].includes(M.overscrollBehaviorX),u=["auto"].includes(M.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,A=e.scrollHeight,m=e.clientWidth,d=e.clientHeight,l=f>m,c=A>d,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=A,r.clientWidth=m,r.clientHeight=d,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,A=r.scrollHeight,m=r.clientWidth,d=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",g,v,E,x,w,y;if(p==="horizontal")g=Math.round(e.scrollLeft),v=f-m,E=t,x=o,w=l,y=h;else if(p==="vertical")g=Math.round(e.scrollTop),v=A-d,E=i,x=a,w=c,y=u;else return!1;return!y&&(g>=v||g<=0)?!0:(E>0?g<v:g>0)&&x&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Gp(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}}});function Bx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ux(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lg(){let s=Ia("canvas");return s.style.display="block",s}function Ua(...s){let e="THREE."+s.shift();_o?_o("log",e,...s):console.log(e,...s)}function cg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ot(...s){s=cg(s);let e="THREE."+s.shift();if(_o)_o("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function rt(...s){s=cg(s);let e="THREE."+s.shift();if(_o)_o("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function wn(...s){let e=s.join(" ");e in qp||(qp[e]=!0,ot(...s))}function hg(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Us(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ii[s&255]+Ii[s>>8&255]+Ii[s>>16&255]+Ii[s>>24&255]+"-"+Ii[e&255]+Ii[e>>8&255]+"-"+Ii[e>>16&15|64]+Ii[e>>24&255]+"-"+Ii[t&63|128]+Ii[t>>8&255]+"-"+Ii[t>>16&255]+Ii[t>>24&255]+Ii[i&255]+Ii[i>>8&255]+Ii[i>>16&255]+Ii[i>>24&255]).toLowerCase()}function ft(s,e,t){return Math.max(e,Math.min(t,s))}function Fx(s,e){return(s%e+e)%e}function Pf(s,e,t){return(1-t)*s+t*e}function Xh(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Jh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fg(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Ag(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function Px(){let s={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(n.r=Mo(n.r),n.g=Mo(n.g),n.b=Mo(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===wr?Ba:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ra]:{primaries:e,whitePoint:i,transfer:Ba,toXYZ:$p,fromXYZ:em,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:$p,fromXYZ:em,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),s}function vr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Mo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Of(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}function Qf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function qf(s,e,t,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){_s.fromArray(s,r);let a=n.x*Math.abs(_s.x)+n.y*Math.abs(_s.y)+n.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function cm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Us()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function uc(s,e,t,i,n,r){fo.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(Sa.x=r*fo.x-n*fo.y,Sa.y=n*fo.x+r*fo.y):Sa.copy(fo),s.copy(e),s.x+=Sa.x,s.y+=Sa.y,s.applyMatrix4(pg)}function Zx(s,e,t,i,n,r,o,a){let l;if(e.side===Jt?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,e.side===kn,a),l===null)return null;Ec.copy(a),Ec.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ec);return c<t.near||c>t.far?null:{distance:c,point:Ec.clone(),object:s}}function yc(s,e,t,i,n,r,o,a,l,c){s.getVertexAttribute("position",a,pc),s.getVertexAttribute("position",l,mc),s.getVertexAttribute("position",c,gc);let h=Zx(s,e,t,i,pc,mc,gc,gm);if(h){let u=new Y;So.getBarycoord(gm,pc,mc,gc,u),n&&(s.getVertexAttribute("uv",a,Mc),s.getVertexAttribute("uv",l,vc),s.getVertexAttribute("uv",c,xc),h.uv=new Ce().addScaledVector(Mc,u.x).addScaledVector(vc,u.y).addScaledVector(xc,u.z)),r&&(s.getVertexAttribute("uv1",a,Mc),s.getVertexAttribute("uv1",l,vc),s.getVertexAttribute("uv1",c,xc),h.uv1=new Ce().addScaledVector(Mc,u.x).addScaledVector(vc,u.y).addScaledVector(xc,u.z)),o&&(s.getVertexAttribute("normal",a,dm),s.getVertexAttribute("normal",l,pm),s.getVertexAttribute("normal",c,mm),h.normal=new Y().addScaledVector(dm,u.x).addScaledVector(pm,u.y).addScaledVector(mm,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Y,materialIndex:0};So.getNormal(pc,mc,gc,f.normal),h.face=f,h.barycoord=u}return h}function Em(s,e,t,i,n,r,o){let a=cA.distanceSqToPoint(s);if(a<t){let l=new Y;cA.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Fs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(ym(n))n.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(ym(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Pi(s){let e={};for(let t=0;t<s.length;t++){let i=Fs(s[t]);for(let n in i)e[n]=i[n]}return e}function ym(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function t_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function FA(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}function po(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Cc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function mg(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function r_(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function s_(s,e,t,i,n){let r=(s-e)/(n-e);for(let o=0;o<8;o++){let a=mg(r,e,t,i,n)-s;if(Math.abs(a)<1e-10)break;let l=r_(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function wm(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function Sm(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}function o_(){this._document.hidden===!1&&this.reset()}function Bm(s,e){return s.distance-e.distance}function AA(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)AA(r[o],e,t,!0)}}function LA(s,e,t,i){let n=p_(i);switch(t){case TA:return s*e;case Ah:return s*e/n.components*n.byteLength;case dh:return s*e/n.components*n.byteLength;case ts:return s*e*2/n.components*n.byteLength;case ph:return s*e*2/n.components*n.byteLength;case bA:return s*e*3/n.components*n.byteLength;case Tn:return s*e*4/n.components*n.byteLength;case mh:return s*e*4/n.components*n.byteLength;case ll:case cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hl:case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mh:case xh:return Math.max(s,16)*Math.max(e,8)/4;case gh:case vh:return Math.max(s,8)*Math.max(e,8)/2;case _h:case Eh:case wh:case Sh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yh:case fl:case Th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ph:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case kh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Hh:case Gh:case Qh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Vh:case Yh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Al:case Wh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p_(s){switch(s){case qi:case EA:return{byteLength:1,components:1};case Oo:case yA:case hi:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case Hn:case hh:case Zi:return{byteLength:4,components:1};case wA:case SA:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Im,pA,Um,Cs,Fm,No,kn,Jt,Kt,Er,Lo,Gi,mA,gA,ah,Ds,Pm,Nm,Lm,Om,zm,lh,km,Hm,MA,$a,Gm,Qm,Vm,Ym,Wm,jm,Xm,Jm,Km,Fc,Pc,Nc,vo,Lc,Oc,zc,kc,vA,qm,Zm,ir,el,tl,il,Rs,nl,rl,sl,xA,yr,es,ol,al,qn,Kn,Hc,Vt,ch,_A,gi,$m,Bs,qi,EA,yA,Oo,hh,Hn,Zi,hi,uh,fh,Is,wA,SA,TA,bA,Tn,Zn,nr,Ah,dh,ts,ph,mh,ll,cl,hl,ul,gh,Mh,vh,xh,_h,Eh,yh,wh,Sh,fl,Th,bh,Ch,Dh,Rh,Bh,Ih,Uh,Fh,Ph,Nh,Lh,Oh,zh,kh,Hh,Gh,Qh,Vh,Yh,Al,Wh,Da,Gc,Ic,sA,oA,aA,lA,eg,CA,jh,tg,wr,Zt,Ra,Ba,wt,Uc,ig,ng,rg,sg,DA,og,ag,RA,BA,IA,is,UA,yn,xo,Ix,qp,_o,ug,$n,Ii,Ff,Qc,OA,Ce,ai,zA,Y,Nf,Zp,kA,at,Lf,$p,em,ut,$s,Vc,Nx,Eo,Lx,zf,li,HA,St,Yc,$t,Fa,Wc,oh,At,eo,Fn,Ox,zx,Yr,tc,hn,tm,im,xr,yo,kx,nm,to,dr,ic,xa,Hx,Gx,rm,sm,om,am,Qx,io,kf,Hf,Gf,Fi,Bt,Vx,wo,dg,Pn,vs,Be,Ui,Pa,Jr,Nn,pr,Vf,mr,no,ro,lm,Yf,Wf,jf,Xf,Jf,Kf,So,fn,gr,Ln,nc,so,oo,ao,Wr,jr,xs,_a,rc,sc,_s,Yx,ii,oc,Wx,mi,Na,La,bt,jx,Ea,Zf,On,Xx,En,$f,lo,un,ya,Xn,ac,lc,Yt,jc,ki,Oa,eA,Jx,Kx,Hi,qx,er,To,co,wa,ho,uo,fo,Sa,pg,cc,Ta,hc,hm,tA,um,za,Mr,iA,fc,Ac,bo,Mi,fm,Es,dc,Am,pc,mc,gc,dm,pm,mm,Mc,vc,xc,nA,_c,gm,Ec,Pe,Co,tr,Ao,Mm,wc,vm,$x,ba,Ca,ka,ys,e_,Sc,Kr,xm,Xc,Do,_m,cA,Tc,bc,ws,Ha,Ss,_r,Ga,Qa,ni,Va,ci,Ya,ei,zn,dn,i_,n_,gt,Ro,vi,Sn,Bo,Io,qr,Jc,Kc,qc,Zc,An,Zr,$c,eh,th,Wa,$r,ih,nh,gg,rh,Uo,ja,rA,Tm,bm,Xa,Dc,Rc,Jn,Ja,Xr,Cm,Dm,Si,hA,Ka,Ts,uA,Fo,bs,mo,go,Po,sh,qa,PA,a_,NA,l_,c_,h_,u_,f_,A_,d_,Bc,fA,Nt,YT,Rm,Za,GA,dA,QA=Mt(()=>{Im=0,pA=1,Um=2,Cs=1,Fm=2,No=3,kn=0,Jt=1,Kt=2,Er=0,Lo=1,Gi=2,mA=3,gA=4,ah=5,Ds=100,Pm=101,Nm=102,Lm=103,Om=104,zm=200,lh=201,km=202,Hm=203,MA=204,$a=205,Gm=206,Qm=207,Vm=208,Ym=209,Wm=210,jm=211,Xm=212,Jm=213,Km=214,Fc=0,Pc=1,Nc=2,vo=3,Lc=4,Oc=5,zc=6,kc=7,vA=0,qm=1,Zm=2,ir=0,el=1,tl=2,il=3,Rs=4,nl=5,rl=6,sl=7,xA=300,yr=301,es=302,ol=303,al=304,qn=1e3,Kn=1001,Hc=1002,Vt=1003,ch=1004,_A=1005,gi=1006,$m=1007,Bs=1008,qi=1009,EA=1010,yA=1011,Oo=1012,hh=1013,Hn=1014,Zi=1015,hi=1016,uh=1017,fh=1018,Is=1020,wA=35902,SA=35899,TA=1021,bA=1022,Tn=1023,Zn=1026,nr=1027,Ah=1028,dh=1029,ts=1030,ph=1031,mh=1033,ll=33776,cl=33777,hl=33778,ul=33779,gh=35840,Mh=35841,vh=35842,xh=35843,_h=36196,Eh=37492,yh=37496,wh=37488,Sh=37489,fl=37490,Th=37491,bh=37808,Ch=37809,Dh=37810,Rh=37811,Bh=37812,Ih=37813,Uh=37814,Fh=37815,Ph=37816,Nh=37817,Lh=37818,Oh=37819,zh=37820,kh=37821,Hh=36492,Gh=36494,Qh=36495,Vh=36283,Yh=36284,Al=36285,Wh=36286,Da=2300,Gc=2301,Ic=2302,sA=2303,oA=2400,aA=2401,lA=2402,eg=3200,CA=3201,jh=0,tg=1,wr="",Zt="srgb",Ra="srgb-linear",Ba="linear",wt="srgb",Uc=7680,ig=519,ng=512,rg=513,sg=514,DA=515,og=516,ag=517,RA=518,BA=519,IA=35044,is=35048,UA="300 es",yn=2e3,xo=2001;Ix={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ix.Float16Array=Float16Array);qp={},_o=null;ug={[Fc]:Fc,[Nc]:zc,[Lc]:Lc,[vo]:Oc,[Pc]:Pc,[zc]:Nc,[kc]:kc,[Oc]:vo},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,e);e.target=null}}},Ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=Math.PI/180,Qc=180/Math.PI;OA=class OA{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*n+e.x,this.y=r*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};OA.prototype.isVector2=!0;Ce=OA,ai=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],A=r[o+1],m=r[o+2],d=r[o+3];if(u!==d||l!==f||c!==A||h!==m){let p=l*f+c*A+h*m+u*d;p<0&&(f=-f,A=-A,m=-m,d=-d,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E,l=l*g+f*a,c=c*g+A*a,h=h*g+m*a,u=u*g+d*a}else{l=l*g+f*a,c=c*g+A*a,h=h*g+m*a,u=u*g+d*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],A=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*A-c*f,e[t+1]=l*m+h*f+c*u-a*A,e[t+2]=c*m+h*A+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),A=l(n/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*A*m,this._y=c*A*u-f*h*m,this._z=c*h*m+f*A*u,this._w=c*h*u-f*A*m;break;case"YXZ":this._x=f*h*u+c*A*m,this._y=c*A*u-f*h*m,this._z=c*h*m-f*A*u,this._w=c*h*u+f*A*m;break;case"ZXY":this._x=f*h*u-c*A*m,this._y=c*A*u+f*h*m,this._z=c*h*m+f*A*u,this._w=c*h*u-f*A*m;break;case"ZYX":this._x=f*h*u-c*A*m,this._y=c*A*u+f*h*m,this._z=c*h*m-f*A*u,this._w=c*h*u+f*A*m;break;case"YZX":this._x=f*h*u+c*A*m,this._y=c*A*u+f*h*m,this._z=c*h*m-f*A*u,this._w=c*h*u-f*A*m;break;case"XZY":this._x=f*h*u-c*A*m,this._y=c*A*u-f*h*m,this._z=c*h*m+f*A*u,this._w=c*h*u+f*A*m;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let A=.5/Math.sqrt(f+1);this._w=.25/A,this._x=(h-l)*A,this._y=(r-c)*A,this._z=(o-n)*A}else if(i>a&&i>u){let A=2*Math.sqrt(1+i-a-u);this._w=(h-l)/A,this._x=.25*A,this._y=(n+o)/A,this._z=(r+c)/A}else if(a>u){let A=2*Math.sqrt(1+a-i-u);this._w=(r-c)/A,this._x=(n+o)/A,this._y=.25*A,this._z=(l+h)/A}else{let A=2*Math.sqrt(1+u-i-a);this._w=(o-n)/A,this._x=(r+c)/A,this._y=(l+h)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zA=class zA{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),h=2*(a*t-r*n),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nf.copy(this).projectOnVector(e),this.sub(Nf)}reflect(e){return this.sub(Nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zA.prototype.isVector3=!0;Y=zA,Nf=new Y,Zp=new ai,kA=class kA{constructor(e,t,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,l,c)}set(e,t,i,n,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],A=i[5],m=i[8],d=n[0],p=n[3],g=n[6],v=n[1],E=n[4],x=n[7],w=n[2],y=n[5],M=n[8];return r[0]=o*d+a*v+l*w,r[3]=o*p+a*E+l*y,r[6]=o*g+a*x+l*M,r[1]=c*d+h*v+u*w,r[4]=c*p+h*E+u*y,r[7]=c*g+h*x+u*M,r[2]=f*d+A*v+m*w,r[5]=f*p+A*E+m*y,r[8]=f*g+A*x+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,A=c*r-o*l,m=t*u+i*f+n*A;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/m;return e[0]=u*d,e[1]=(n*c-h*i)*d,e[2]=(a*i-n*o)*d,e[3]=f*d,e[4]=(h*t-n*l)*d,e[5]=(n*r-a*t)*d,e[6]=A*d,e[7]=(i*l-c*t)*d,e[8]=(o*t-i*r)*d,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lf.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lf.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kA.prototype.isMatrix3=!0;at=kA,Lf=new at,$p=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),em=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut=Px();Vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=Ia("canvas")),$s.width=e.width,$s.height=e.height;let n=$s.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=vr(r[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vr(t[i]/255)*255):t[i]=vr(t[i]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nx=0,Eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Of(n[o].image)):r.push(Of(n[o]))}else r=Of(n);i.url=r}return t||(e.images[this.uuid]=i),i}};Lx=0,zf=new Y,li=class s extends $n{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Kn,n=Kn,r=gi,o=Bs,a=Tn,l=qi,c=s.DEFAULT_ANISOTROPY,h=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Us(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zf).x}get height(){return this.source.getSize(zf).y}get depth(){return this.source.getSize(zf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xA)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=xA;li.DEFAULT_ANISOTROPY=1;HA=class HA{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],A=l[5],m=l[9],d=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-d)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+d)<.1&&Math.abs(m+p)<.1&&Math.abs(c+A+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(A+1)/2,w=(g+1)/2,y=(h+f)/4,M=(u+d)/4,_=(m+p)/4;return E>x&&E>w?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=y/i,r=M/i):x>w?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=y/n,r=_/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=M/r,n=_/r),this.set(i,n,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-d)*(u-d)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-d)/v,this.z=(f-h)/v,this.w=Math.acos((c+A+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};HA.prototype.isVector4=!0;St=HA,Yc=class extends $n{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new li({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Eo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Yc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends li{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wc=class extends li{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},oh=class oh{constructor(e,t,i,n,r,o,a,l,c,h,u,f,A,m,d,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,l,c,h,u,f,A,m,d,p)}set(e,t,i,n,r,o,a,l,c,h,u,f,A,m,d,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=A,g[7]=m,g[11]=d,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/eo.setFromMatrixColumn(e,0).length(),r=1/eo.setFromMatrixColumn(e,1).length(),o=1/eo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,A=o*u,m=a*h,d=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=A+m*c,t[5]=f-d*c,t[9]=-a*l,t[2]=d-f*c,t[6]=m+A*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,A=l*u,m=c*h,d=c*u;t[0]=f+d*a,t[4]=m*a-A,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=A*a-m,t[6]=d+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,A=l*u,m=c*h,d=c*u;t[0]=f-d*a,t[4]=-o*u,t[8]=m+A*a,t[1]=A+m*a,t[5]=o*h,t[9]=d-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,A=o*u,m=a*h,d=a*u;t[0]=l*h,t[4]=m*c-A,t[8]=f*c+d,t[1]=l*u,t[5]=d*c+f,t[9]=A*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,A=o*c,m=a*l,d=a*c;t[0]=l*h,t[4]=d-f*u,t[8]=m*u+A,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=A*u+m,t[10]=f-d*u}else if(e.order==="XZY"){let f=o*l,A=o*c,m=a*l,d=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+d,t[5]=o*h,t[9]=A*u-m,t[2]=m*u-A,t[6]=a*h,t[10]=d*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ox,e,zx)}lookAt(e,t,i){let n=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Yr.crossVectors(i,hn),Yr.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Yr.crossVectors(i,hn)),Yr.normalize(),tc.crossVectors(hn,Yr),n[0]=Yr.x,n[4]=tc.x,n[8]=hn.x,n[1]=Yr.y,n[5]=tc.y,n[9]=hn.y,n[2]=Yr.z,n[6]=tc.z,n[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],A=i[13],m=i[2],d=i[6],p=i[10],g=i[14],v=i[3],E=i[7],x=i[11],w=i[15],y=n[0],M=n[4],_=n[8],S=n[12],T=n[1],P=n[5],R=n[9],B=n[13],D=n[2],N=n[6],O=n[10],G=n[14],J=n[3],H=n[7],z=n[11],I=n[15];return r[0]=o*y+a*T+l*D+c*J,r[4]=o*M+a*P+l*N+c*H,r[8]=o*_+a*R+l*O+c*z,r[12]=o*S+a*B+l*G+c*I,r[1]=h*y+u*T+f*D+A*J,r[5]=h*M+u*P+f*N+A*H,r[9]=h*_+u*R+f*O+A*z,r[13]=h*S+u*B+f*G+A*I,r[2]=m*y+d*T+p*D+g*J,r[6]=m*M+d*P+p*N+g*H,r[10]=m*_+d*R+p*O+g*z,r[14]=m*S+d*B+p*G+g*I,r[3]=v*y+E*T+x*D+w*J,r[7]=v*M+E*P+x*N+w*H,r[11]=v*_+E*R+x*O+w*z,r[15]=v*S+E*B+x*G+w*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],A=e[14],m=e[3],d=e[7],p=e[11],g=e[15],v=l*A-c*f,E=a*A-c*u,x=a*f-l*u,w=o*A-c*h,y=o*f-l*h,M=o*u-a*h;return t*(d*v-p*E+g*x)-i*(m*v-p*w+g*y)+n*(m*E-d*w+g*M)-r*(m*x-d*y+p*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],A=e[11],m=e[12],d=e[13],p=e[14],g=e[15],v=t*a-i*o,E=t*l-n*o,x=t*c-r*o,w=i*l-n*a,y=i*c-r*a,M=n*c-r*l,_=h*d-u*m,S=h*p-f*m,T=h*g-A*m,P=u*p-f*d,R=u*g-A*d,B=f*g-A*p,D=v*B-E*R+x*P+w*T-y*S+M*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=(a*B-l*R+c*P)*N,e[1]=(n*R-i*B-r*P)*N,e[2]=(d*M-p*y+g*w)*N,e[3]=(f*y-u*M-A*w)*N,e[4]=(l*T-o*B-c*S)*N,e[5]=(t*B-n*T+r*S)*N,e[6]=(p*x-m*M-g*E)*N,e[7]=(h*M-f*x+A*E)*N,e[8]=(o*R-a*T+c*_)*N,e[9]=(i*T-t*R-r*_)*N,e[10]=(m*y-d*x+g*v)*N,e[11]=(u*x-h*y-A*v)*N,e[12]=(a*S-o*P-l*_)*N,e[13]=(t*P-i*S+n*_)*N,e[14]=(d*E-m*w-p*v)*N,e[15]=(h*w-u*E+f*v)*N,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,o){return this.set(1,i,r,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,A=r*h,m=r*u,d=o*h,p=o*u,g=a*u,v=l*c,E=l*h,x=l*u,w=i.x,y=i.y,M=i.z;return n[0]=(1-(d+g))*w,n[1]=(A+x)*w,n[2]=(m-E)*w,n[3]=0,n[4]=(A-x)*y,n[5]=(1-(f+g))*y,n[6]=(p+v)*y,n[7]=0,n[8]=(m+E)*M,n[9]=(p-v)*M,n[10]=(1-(f+d))*M,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=eo.set(n[0],n[1],n[2]).length(),a=eo.set(n[4],n[5],n[6]).length(),l=eo.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Fn.copy(this);let c=1/o,h=1/a,u=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,n,r,o,a=yn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),f=(t+e)/(t-e),A=(i+n)/(i-n),m,d;if(l)m=r/(o-r),d=o*r/(o-r);else if(a===yn)m=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===xo)m=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=A,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,o,a=yn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),f=-(t+e)/(t-e),A=-(i+n)/(i-n),m,d;if(l)m=1/(o-r),d=o/(o-r);else if(a===yn)m=-2/(o-r),d=-(o+r)/(o-r);else if(a===xo)m=-1/(o-r),d=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=A,c[2]=0,c[6]=0,c[10]=m,c[14]=d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};oh.prototype.isMatrix4=!0;At=oh,eo=new Y,Fn=new At,Ox=new Y(0,0,0),zx=new Y(1,1,1),Yr=new Y,tc=new Y,hn=new Y,tm=new At,im=new ai,xr=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],A=n[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,A),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,A),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,A),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,A),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return im.setFromEuler(this),this.setFromQuaternion(im,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER="XYZ";yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kx=0,nm=new Y,to=new ai,dr=new At,ic=new Y,xa=new Y,Hx=new Y,Gx=new ai,rm=new Y(1,0,0),sm=new Y(0,1,0),om=new Y(0,0,1),am={type:"added"},Qx={type:"removed"},io={type:"childadded",child:null},kf={type:"childremoved",child:null},Hf=!0,Gf=!0,Fi=class s extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new Y,t=new xr,i=new ai,n=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new At},normalMatrix:{value:new at}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Hf,this.matrixWorldAutoUpdate=Gf,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(rm,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(om,e)}translateOnAxis(e,t){return nm.copy(e).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rm,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(om,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ic.copy(e):ic.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(xa,ic,this.up):dr.lookAt(ic,xa,this.up),this.quaternion.setFromRotationMatrix(dr),n&&(dr.extractRotation(n.matrixWorld),to.setFromRotationMatrix(dr),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(am),io.child=e,this.dispatchEvent(io),io.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qx),kf.child=e,this.dispatchEvent(kf),kf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(am),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,Hx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));n.material=a}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),A=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),A.length>0&&(i.animations=A),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gf=e}};Fi.DEFAULT_UP=new Y(0,1,0);Bt=class extends Fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vx={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let d of e.hand.values()){let p=t.getJointPose(d,i),g=this._getHandJoint(c,d);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),A=.02,m=.005;c.inputState.pinching&&f>A+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=A-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vx)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},vs={h:0,s:0,l:0};Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=ut.workingColorSpace){if(e=Fx(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Qf(o,r,e+1/3),this.g=Qf(o,r,e),this.b=Qf(o,r,e-1/3)}return ut.colorSpaceToWorking(this,n),this}setStyle(e,t=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=dg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ut.workingToColorSpace(Ui.copy(this),e),Math.round(ft(Ui.r*255,0,255))*65536+Math.round(ft(Ui.g*255,0,255))*256+Math.round(ft(Ui.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Ui.copy(this),t);let i=Ui.r,n=Ui.g,r=Ui.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Ui.copy(this),t),e.r=Ui.r,e.g=Ui.g,e.b=Ui.b,e}getStyle(e=Zt){ut.workingToColorSpace(Ui.copy(this),e);let t=Ui.r,i=Ui.g,n=Ui.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(vs),Pn.s===0&&(Pn.h=vs.h),vs.s===0&&(vs.h=Pn.h);let i=Pf(Pn.h,vs.h,t),n=Pf(Pn.s,vs.s,t),r=Pf(Pn.l,vs.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ui=new Be;Be.NAMES=dg;Pa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Jr=class extends Fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new Y,pr=new Y,Vf=new Y,mr=new Y,no=new Y,ro=new Y,lm=new Y,Yf=new Y,Wf=new Y,jf=new Y,Xf=new St,Jf=new St,Kf=new St,So=class s{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Nn.subVectors(e,t),n.cross(Nn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Nn.subVectors(n,t),pr.subVectors(i,t),Vf.subVectors(e,t);let o=Nn.dot(Nn),a=Nn.dot(pr),l=Nn.dot(Vf),c=pr.dot(pr),h=pr.dot(Vf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,A=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-A-m,m,A)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,i,n,r,o,a,l){return this.getBarycoord(e,t,i,n,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mr.x),l.addScaledVector(o,mr.y),l.addScaledVector(a,mr.z),l)}static getInterpolatedAttribute(e,t,i,n,r,o){return Xf.setScalar(0),Jf.setScalar(0),Kf.setScalar(0),Xf.fromBufferAttribute(e,t),Jf.fromBufferAttribute(e,i),Kf.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Xf,r.x),o.addScaledVector(Jf,r.y),o.addScaledVector(Kf,r.z),o}static isFrontFacing(e,t,i,n){return Nn.subVectors(i,t),pr.subVectors(e,t),Nn.cross(pr).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Nn.cross(pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,o,a;no.subVectors(n,i),ro.subVectors(r,i),Yf.subVectors(e,i);let l=no.dot(Yf),c=ro.dot(Yf);if(l<=0&&c<=0)return t.copy(i);Wf.subVectors(e,n);let h=no.dot(Wf),u=ro.dot(Wf);if(h>=0&&u<=h)return t.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(no,o);jf.subVectors(e,r);let A=no.dot(jf),m=ro.dot(jf);if(m>=0&&A<=m)return t.copy(r);let d=A*c-l*m;if(d<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(ro,a);let p=h*m-A*u;if(p<=0&&u-h>=0&&A-m>=0)return lm.subVectors(r,n),a=(u-h)/(u-h+(A-m)),t.copy(n).addScaledVector(lm,a);let g=1/(p+d+f);return o=d*g,a=f*g,t.copy(i).addScaledVector(no,o).addScaledVector(ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nc.copy(i.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}let n=e.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),rc.subVectors(this.max,_a),so.subVectors(e.a,_a),oo.subVectors(e.b,_a),ao.subVectors(e.c,_a),!qf(Yx,so,oo,ao,rc)))return!1;Wr.subVectors(oo,so),jr.subVectors(ao,oo),xs.subVectors(so,ao);let t=[0,-Wr.z,Wr.y,0,-jr.z,jr.y,0,-xs.z,xs.y,Wr.z,0,-Wr.x,jr.z,0,-jr.x,xs.z,0,-xs.x,-Wr.y,Wr.x,0,-jr.y,jr.x,0,-xs.y,xs.x,0];return qf(t,so,oo,ao,rc)?(sc.crossVectors(Wr,jr),t=[sc.x,sc.y,sc.z],qf(t,so,oo,ao,rc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gr=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ln=new Y,nc=new fn,so=new Y,oo=new Y,ao=new Y,Wr=new Y,jr=new Y,xs=new Y,_a=new Y,rc=new Y,sc=new Y,_s=new Y,Yx=[1,0,0,0,1,0,0,0,1];ii=new Y,oc=new Ce,Wx=0,mi=class extends $n{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=IA,this.updateRanges=[],this.gpuType=Zi,this.version=0,this._normalizationScale=e!==void 0?Jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix3(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ag(e,this.array)}},Na=class extends mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},La=class extends mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},bt=class extends mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},jx=new fn,Ea=new Y,Zf=new Y,On=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jx.setFromPoints(e).getCenter(i);let n=0;for(let r=0,o=e.length;r<o;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ea,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(Zf)),this.expandByPoint(Ea.copy(e.center).sub(Zf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xx=0,En=new At,$f=new Fi,lo=new Y,un=new fn,ya=new fn,Xn=new Y,ac=new Y,lc=new Y,Yt=class s extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bx(e)?La:Na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return $f.lookAt(e),$f.updateMatrix(),this.applyMatrix4($f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(ac.addVectors(this.boundingBox.min,un.min),lc.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ac),this.boundingBox.expandByPoint(lc)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(ac.addVectors(un.min,ya.min),lc.addVectors(un.max,ya.max),un.expandByPoint(ac),un.expandByPoint(lc)):(un.expandByPoint(ya.min),un.expandByPoint(ya.max))}un.getCenter(i);let n=0;for(let r=0,o=e.count;r<o;r++)Xn.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xn.fromBufferAttribute(a,c),l&&(lo.fromBufferAttribute(e,c),Xn.add(lo)),n=Math.max(n,i.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let S=0;S<i.count;S++)a[S]=new Y,l[S]=new Y;let h=new Y,u=new Y,f=new Y,A=new Ce,m=new Ce,d=new Ce,p=new Y,g=new Y;function v(S,T,P){c[S]=c[T]=c[P]=1,h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,P),A.fromBufferAttribute(r,S),m.fromBufferAttribute(r,T),d.fromBufferAttribute(r,P),u.sub(h),f.sub(h),m.sub(A),d.sub(A);let R=1/(m.x*d.y-d.x*m.y);isFinite(R)&&(p.copy(u).multiplyScalar(d.y).addScaledVector(f,-m.y).multiplyScalar(R),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-d.x).multiplyScalar(R),a[S].add(p),a[T].add(p),a[P].add(p),l[S].add(g),l[T].add(g),l[P].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let S=0,T=E.length;S<T;++S){let P=E[S],R=P.start,B=P.count;for(let D=R,N=Math.min(e.count,R+B);D<N;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new Y,w=new Y,y=new Y,M=new Y;function _(S){y.fromBufferAttribute(n,S),M.copy(y);let T=a[S];x.copy(T),x.sub(y.multiplyScalar(y.dot(T))).normalize(),x.lengthSq()===0&&(Math.abs(M.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(M,x).normalize()),w.crossVectors(M,T);let R=w.dot(l[S])<0?-1:1;o.setXYZW(S,x.x,x.y,x.z,R)}for(let S=0,T=i.count;S<T;++S)c[S]&&_(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,A=i.count;f<A;f++)i.setXYZ(f,0,0,0);let n=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,u=new Y;if(e)for(let f=0,A=e.count;f<A;f+=3){let m=e.getX(f+0),d=e.getX(f+1),p=e.getX(f+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,d),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,d),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(d,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,A=t.count;f<A;f+=3)n.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),A=0,m=0;for(let d=0,p=l.length;d<p;d++){a.isInterleavedBufferAttribute?A=l[d]*a.data.stride+a.offset:A=l[d]*h;for(let g=0;g<h;g++)f[m++]=c[A++]}return new mi(f,h,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],A=e(f,i);l.push(A)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let A=c[u];h.push(A.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,A=u.length;f<A;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=IA,this.updateRanges=[],this.version=0,this.uuid=Us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};ki=new Y,Oa=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?Jh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ki.fromBufferAttribute(this,t),ki.applyMatrix4(e),this.setXYZ(t,ki.x,ki.y,ki.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ki.fromBufferAttribute(this,t),ki.applyNormalMatrix(e),this.setXYZ(t,ki.x,ki.y,ki.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ki.fromBufferAttribute(this,t),ki.transformDirection(e),this.setXYZ(t,ki.x,ki.y,ki.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new mi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ag(e,this.data.array)}},eA=new Y,Jx=new Y,Kx=new at,Hi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=eA.subVectors(i,t).cross(Jx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(eA),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Kx.getNormalMatrix(e),n=this.coplanarPoint(eA).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qx=0,er=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Lo,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=MA,this.blendDst=$a,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ig,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uc,this.stencilZFail=Uc,this.stencilZPass=Uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=n(e.textures),o=n(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},To=class extends er{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wa=new Y,ho=new Y,uo=new Y,fo=new Ce,Sa=new Ce,pg=new At,cc=new Y,Ta=new Y,hc=new Y,hm=new Ce,tA=new Ce,um=new Ce,za=class extends Fi{constructor(e=new To){if(super(),this.isSprite=!0,this.type="Sprite",co===void 0){co=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jc(t,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new Oa(i,3,0,!1)),co.setAttribute("uv",new Oa(i,2,3,!1))}this.geometry=co,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),pg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),uo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-uo.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;uc(cc.set(-.5,-.5,0),uo,o,ho,n,r),uc(Ta.set(.5,-.5,0),uo,o,ho,n,r),uc(hc.set(.5,.5,0),uo,o,ho,n,r),hm.set(0,0),tA.set(1,0),um.set(1,1);let a=e.ray.intersectTriangle(cc,Ta,hc,!1,wa);if(a===null&&(uc(Ta.set(-.5,.5,0),uo,o,ho,n,r),tA.set(0,1),a=e.ray.intersectTriangle(cc,hc,Ta,!1,wa),a===null))return;let l=e.ray.origin.distanceTo(wa);l<e.near||l>e.far||t.push({distance:l,point:wa.clone(),uv:So.getInterpolation(wa,cc,Ta,hc,hm,tA,um,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Mr=new Y,iA=new Y,fc=new Y,Ac=new Y,bo=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){iA.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),Ac.copy(this.origin).sub(iA);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fc),a=Ac.dot(this.direction),l=-Ac.dot(fc),c=Ac.lengthSq(),h=Math.abs(1-o*o),u,f,A,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let d=1/h;u*=d,f*=d,A=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),A=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),A=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),A=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),A=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),A=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),A=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(iA).addScaledVector(fc,f),A}intersectSphere(e,t){if(e.radius<0)return null;Mr.subVectors(e.center,this.origin);let i=Mr.dot(this.direction),n=Mr.dot(Mr)-i*i,r=e.radius*e.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,A=e.z-o.z,m=t.x-o.x,d=t.y-o.y,p=t.z-o.z,g=i.x-o.x,v=i.y-o.y,E=i.z-o.z,x=Math.abs(l),w=Math.abs(c),y=Math.abs(h),M,_,S,T,P,R,B,D,N,O,G,J;if(x>=w&&x>=y?(S=l,R=u,N=m,J=g,l>=0?(M=c,_=h,T=f,P=A,B=d,D=p,O=v,G=E):(M=h,_=c,T=A,P=f,B=p,D=d,O=E,G=v)):w>=y?(S=c,R=f,N=d,J=v,c>=0?(M=h,_=l,T=A,P=u,B=p,D=m,O=E,G=g):(M=l,_=h,T=u,P=A,B=m,D=p,O=g,G=E)):(S=h,R=A,N=p,J=E,h>=0?(M=l,_=c,T=u,P=f,B=m,D=d,O=g,G=v):(M=c,_=l,T=f,P=u,B=d,D=m,O=v,G=g)),S===0)return null;let H=M/S,z=_/S,I=1/S,U=T-H*R,W=P-z*R,L=B-H*N,V=D-z*N,Z=O-H*J,K=G-z*J,q=Z*V-K*L,de=U*K-W*Z,Ie=L*W-V*U;if(n){if(q<0||de<0||Ie<0)return null}else if((q<0||de<0||Ie<0)&&(q>0||de>0||Ie>0))return null;let ue=q+de+Ie;if(ue===0)return null;let pe=I*(q*R+de*N+Ie*J);return(ue>0?pe<0:pe>0)?null:this.at(pe/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=vA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fm=new At,Es=new bo,dc=new On,Am=new Y,pc=new Y,mc=new Y,gc=new Y,dm=new Y,pm=new Y,mm=new Y,Mc=new Ce,vc=new Ce,xc=new Ce,nA=new St,_c=new St,gm=new Y,Ec=new Y,Pe=class extends Fi{constructor(e=new Yt,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,r=n.attributes[e],o=n.morphAttributes[e],a=n.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){_c.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(nA.fromBufferAttribute(o[c],t),a?_c.addScaledVector(nA,u):_c.addScaledVector(nA.sub(i),u))}i.add(_c)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dc.copy(i.boundingSphere),dc.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(dc.containsPoint(Es.origin)===!1&&(Es.intersectSphere(dc,Am)===null||Es.origin.distanceToSquared(Am)>(e.far-e.near)**2))&&(fm.copy(r).invert(),Es.copy(e.ray).applyMatrix4(fm),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,A=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,d=f.length;m<d;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,A.start),E=Math.min(a.count,Math.min(p.start+p.count,A.start+A.count));for(let x=v,w=E;x<w;x+=3){let y=a.getX(x),M=a.getX(x+1),_=a.getX(x+2);n=yc(this,g,e,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,A.start),d=Math.min(a.count,A.start+A.count);for(let p=m,g=d;p<g;p+=3){let v=a.getX(p),E=a.getX(p+1),x=a.getX(p+2);n=yc(this,o,e,i,c,h,u,v,E,x),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,d=f.length;m<d;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,A.start),E=Math.min(l.count,Math.min(p.start+p.count,A.start+A.count));for(let x=v,w=E;x<w;x+=3){let y=x,M=x+1,_=x+2;n=yc(this,g,e,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,A.start),d=Math.min(l.count,A.start+A.count);for(let p=m,g=d;p<g;p+=3){let v=p,E=p+1,x=p+2;n=yc(this,o,e,i,c,h,u,v,E,x),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};Co=class extends li{constructor(e=null,t=1,i=1,n,r,o,a,l,c=Vt,h=Vt,u,f){super(null,o,a,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tr=class extends mi{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ao=new At,Mm=new At,wc=[],vm=new fn,$x=new At,ba=new Pe,Ca=new On,ka=class extends Pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,$x)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ao),vm.copy(e.boundingBox).applyMatrix4(Ao),this.boundingBox.union(vm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ao),Ca.copy(e.boundingSphere).applyMatrix4(Ao),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),e.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ao),Mm.multiplyMatrices(i,Ao),ba.matrixWorld=Mm,ba.raycast(e,wc);for(let o=0,a=wc.length;o<a;o++){let l=wc[o];l.instanceId=r,l.object=this,t.push(l)}wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(n*this.count),n,this.count,Ah,Zi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new On,e_=new Ce(.5,.5),Sc=new Y,Kr=class{constructor(e=new Hi,t=new Hi,i=new Hi,n=new Hi,r=new Hi,o=new Hi){this.planes=[e,t,i,n,r,o]}set(e,t,i,n,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yn,i=!1){let n=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],A=r[7],m=r[8],d=r[9],p=r[10],g=r[11],v=r[12],E=r[13],x=r[14],w=r[15];if(n[0].setComponents(c-o,A-h,g-m,w-v).normalize(),n[1].setComponents(c+o,A+h,g+m,w+v).normalize(),n[2].setComponents(c+a,A+u,g+d,w+E).normalize(),n[3].setComponents(c-a,A-u,g-d,w-E).normalize(),i)n[4].setComponents(l,f,p,x).normalize(),n[5].setComponents(c-l,A-f,g-p,w-x).normalize();else if(n[4].setComponents(c-l,A-f,g-p,w-x).normalize(),t===yn)n[5].setComponents(c+l,A+f,g+p,w+x).normalize();else if(t===xo)n[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=e_.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Sc.x=n.normal.x>0?e.max.x:e.min.x,Sc.y=n.normal.y>0?e.max.y:e.min.y,Sc.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xm=new At,Xc=class s{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];xm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Kr),i[n].setFromProjectionMatrix(xm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Kr),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}},Do=class extends er{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_m=new At,cA=new bo,Tc=new On,bc=new Y,ws=class extends Fi{constructor(e=new Yt,t=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(n),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;_m.copy(n).invert(),cA.copy(e.ray).applyMatrix4(_m);let a=r/n.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),A=Math.min(c.count,o.start+o.count);for(let m=f,d=A;m<d;m++){let p=c.getX(m);bc.fromBufferAttribute(u,p),Em(bc,p,l,n,e,t,this)}}else{let f=Math.max(0,o.start),A=Math.min(u.count,o.start+o.count);for(let m=f,d=A;m<d;m++)bc.fromBufferAttribute(u,m),Em(bc,m,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ha=class extends li{constructor(e=[],t=yr,i,n,r,o,a,l,c,h){super(e,t,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends li{constructor(e,t,i,n,r,o,a,l,c){super(e,t,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_r=class extends li{constructor(e,t,i=Hn,n,r,o,a=Vt,l=Vt,c,h=Zn,u=1){if(h!==Zn&&h!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ga=class extends _r{constructor(e,t=Hn,i=yr,n,r,o=Vt,a=Vt,l,c=Zn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ni=class s extends Yt{constructor(e=1,t=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,A=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,n,o,2),m("x","z","y",1,-1,e,i,-t,n,o,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function m(d,p,g,v,E,x,w,y,M,_,S){let T=x/M,P=w/_,R=x/2,B=w/2,D=y/2,N=M+1,O=_+1,G=0,J=0,H=new Y;for(let z=0;z<O;z++){let I=z*P-B;for(let U=0;U<N;U++){let W=U*T-R;H[d]=W*v,H[p]=I*E,H[g]=D,c.push(H.x,H.y,H.z),H[d]=0,H[p]=0,H[g]=y>0?1:-1,h.push(H.x,H.y,H.z),u.push(U/M),u.push(1-z/_),G+=1}}for(let z=0;z<_;z++)for(let I=0;I<M;I++){let U=f+I+N*z,W=f+I+N*(z+1),L=f+(I+1)+N*(z+1),V=f+(I+1)+N*z;l.push(U,W,V),l.push(W,L,V),J+=6}a.addGroup(A,J,S),A+=J,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Va=class s extends Yt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new Y,h=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let A=i+u/t*n;c.x=e*Math.cos(A),c.y=e*Math.sin(A),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ci=class s extends Yt{constructor(e=1,t=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],A=[],m=0,d=[],p=i/2,g=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(A,2));function v(){let x=new Y,w=new Y,y=0,M=(t-e)/i;for(let _=0;_<=r;_++){let S=[],T=_/r,P=T*(t-e)+e;for(let R=0;R<=n;R++){let B=R/n,D=B*l+a,N=Math.sin(D),O=Math.cos(D);w.x=P*N,w.y=-T*i+p,w.z=P*O,u.push(w.x,w.y,w.z),x.set(N,M,O).normalize(),f.push(x.x,x.y,x.z),A.push(B,1-T),S.push(m++)}d.push(S)}for(let _=0;_<n;_++)for(let S=0;S<r;S++){let T=d[S][_],P=d[S+1][_],R=d[S+1][_+1],B=d[S][_+1];(e>0||S!==0)&&(h.push(T,P,B),y+=3),(t>0||S!==r-1)&&(h.push(P,R,B),y+=3)}c.addGroup(g,y,0),g+=y}function E(x){let w=m,y=new Ce,M=new Y,_=0,S=x===!0?e:t,T=x===!0?1:-1;for(let R=1;R<=n;R++)u.push(0,p*T,0),f.push(0,T,0),A.push(.5,.5),m++;let P=m;for(let R=0;R<=n;R++){let D=R/n*l+a,N=Math.cos(D),O=Math.sin(D);M.x=S*O,M.y=p*T,M.z=S*N,u.push(M.x,M.y,M.z),f.push(0,T,0),y.x=N*.5+.5,y.y=O*.5*T+.5,A.push(y.x,y.y),m++}for(let R=0;R<n;R++){let B=w+R,D=P+R;x===!0?h.push(D,D+1,B):h.push(D+1,D,B),_+=3}c.addGroup(g,_,x===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ya=class s extends Yt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ft(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new Y,f=new Ce,A=new Y,m=new Y,d=new Y,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,A.x=g*1,A.y=-p,A.z=g*0,d.copy(A),A.normalize(),l.push(A.x,A.y,A.z);break;case e.length-1:d.normalize(),l.push(d.x,d.y,d.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,A.x=g*1,A.y=-p,A.z=g*0,m.copy(A),A.x+=d.x,A.y+=d.y,A.z+=d.z,A.normalize(),l.push(A.x,A.y,A.z),d.copy(m)}for(let v=0;v<=t;v++){let E=i+v*h*n,x=Math.sin(E),w=Math.cos(E);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*x,u.y=e[y].y,u.z=e[y].x*w,o.push(u.x,u.y,u.z),f.x=v/t,f.y=y/(e.length-1),a.push(f.x,f.y);let M=l[3*y+0]*x,_=l[3*y+1],S=l[3*y+0]*w;c.push(M,_,S)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let x=E+v*e.length,w=x,y=x+e.length,M=x+e.length+1,_=x+1;r.push(w,y,_),r.push(M,_,y)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},ei=class s extends Yt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=e/a,f=t/l,A=[],m=[],d=[],p=[];for(let g=0;g<h;g++){let v=g*f-o;for(let E=0;E<c;E++){let x=E*u-r;m.push(x,-v,0),d.push(0,0,1),p.push(E/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let E=v+c*g,x=v+c*(g+1),w=v+1+c*(g+1),y=v+1+c*g;A.push(E,x,y),A.push(x,w,y)}this.setIndex(A),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},zn=class s extends Yt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new Y,f=new Y,A=[],m=[],d=[],p=[];for(let g=0;g<=i;g++){let v=[],E=g/i,x=o+E*a,w=e*Math.cos(x),y=Math.sqrt(e*e-w*w),M=0;g===0&&o===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let _=0;_<=t;_++){let S=_/t,T=n+S*r;u.x=-y*Math.cos(T),u.y=w,u.z=y*Math.sin(T),m.push(u.x,u.y,u.z),f.copy(u).normalize(),d.push(f.x,f.y,f.z),p.push(S+M,1-E),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let E=h[g][v+1],x=h[g][v],w=h[g+1][v],y=h[g+1][v+1];(g!==0||o>0)&&A.push(E,x,y),(g!==i-1||l<Math.PI)&&A.push(x,w,y)}this.setIndex(A),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};dn={clone:Fs,merge:Pi},i_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=t_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(n.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(n.value);break;case"v4":this.uniforms[i].value=new St().fromArray(n.value);break;case"m3":this.uniforms[i].value=new at().fromArray(n.value);break;case"m4":this.uniforms[i].value=new At().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ro=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vi=class extends er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Bo=class extends er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};qr=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];e:{t:{let o;i:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=t[++i],e<n)break t}o=t.length;break i}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break t}o=i,i=0;break i}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let o=0;o!==n;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jc=class extends qr{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oA,endingEnd:oA}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,o=e+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case aA:r=e,a=2*t-i;break;case lA:r=n.length-2,a=t+n[r]-n[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case aA:o=e,l=2*i-t;break;case lA:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,A=this._weightNext,m=(i-t)/(n-t),d=m*m,p=d*m,g=-f*p+2*f*d-f*m,v=(1+f)*p+(-1.5-2*f)*d+(-.5+f)*m+1,E=(-1-A)*p+(1.5+A)*d+.5*m,x=A*p-A*d;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+v*o[c+w]+E*o[l+w]+x*o[u+w];return r}},Kc=class extends qr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(n-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},qc=class extends qr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Zc=class extends qr{interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(n-t),d=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*m;return r}let f=a*2,A=e-1;for(let m=0;m!==a;++m){let d=o[c+m],p=o[l+m],g=A*f+m*2,v=u[g],E=u[g+1],x=e*f+m*2,w=h[x],y=h[x+1],M=s_(i,t,v,w,n);r[m]=mg(M,d,E,y,p)}return r}};An=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=po(t,this.TimeBufferType),this.values=po(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:po(e.times,Array),values:po(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Cc(e.settings)&&(i.settings={inTangents:po(e.settings.inTangents,Array),outTangents:po(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case Gc:t=this.InterpolantFactoryMethodLinear;break;case Ic:t=this.InterpolantFactoryMethodSmooth;break;case sA:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ot("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Ic;case this.InterpolantFactoryMethodBezier:return sA}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Cc(this.settings)&&(wm(this.settings.inTangents,e),wm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Cc(this.settings)&&(Sm(this.settings.inTangents,e),Sm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&Ux(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ic,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(n)l=!0;else{let u=a*i,f=u-i,A=u+i;for(let m=0;m!==i;++m){let d=t[u+m];if(d!==t[f+m]||d!==t[A+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let A=0;A!==i;++A)t[f+A]=t[u+A]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Gc;Zr=class extends An{constructor(e,t,i){super(e,t,i)}};Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Da;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;$c=class extends An{constructor(e,t,i,n){super(e,t,i,n)}};$c.prototype.ValueTypeName="color";eh=class extends An{constructor(e,t,i,n){super(e,t,i,n)}};eh.prototype.ValueTypeName="number";th=class extends qr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let h=c+a;c!==h;c+=4)ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wa=class extends An{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;$r=class extends An{constructor(e,t,i){super(e,t,i)}};$r.prototype.ValueTypeName="string";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Da;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;ih=class extends An{constructor(e,t,i,n){super(e,t,i,n)}};ih.prototype.ValueTypeName="vector";nh=class{constructor(e,t,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let A=c[u],m=c[u+1];if(A.global&&(A.lastIndex=0),A.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gg=new nh,rh=class{constructor(e){this.manager=e!==void 0?e:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rh.DEFAULT_MATERIAL_NAME="__DEFAULT";Uo=class extends Fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ja=class extends Uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rA=new At,Tm=new Y,bm=new Y,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tm),bm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){rA.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rA,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===xo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(rA)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dc=new Y,Rc=new ai,Jn=new Y,Ja=class extends Fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dc,Rc,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Rc,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Dc,Rc,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Rc,Jn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Xr=new Y,Cm=new Ce,Dm=new Ce,Si=class extends Ja{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ff*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qc*2*Math.atan(Math.tan(Ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,Dm),t.subVectors(Dm,Cm)}setViewOffset(e,t,i,n,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ff*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hA=class extends Xa{constructor(){super(new Si(90,1,.5,500)),this.isPointLightShadow=!0}},Ka=class extends Uo{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new hA}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends Ja{constructor(e=-1,t=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uA=class extends Xa{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fi.DEFAULT_UP),this.updateMatrix(),this.target=new Fi,this.shadow=new uA}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bs=class extends Yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},mo=-90,go=1,Po=class extends Fi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Si(mo,go,e,t);n.layers=this.layers,this.add(n);let r=new Si(mo,go,e,t);r.layers=this.layers,this.add(r);let o=new Si(mo,go,e,t);o.layers=this.layers,this.add(o);let a=new Si(mo,go,e,t);a.layers=this.layers,this.add(a);let l=new Si(mo,go,e,t);l.layers=this.layers,this.add(l);let c=new Si(mo,go,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let d=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=d,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,A),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},sh=class extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=o_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};PA="\\[\\]\\.:\\/",a_=new RegExp("["+PA+"]","g"),NA="[^"+PA+"]",l_="[^"+PA.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",NA),h_=/(WCOD+)?/.source.replace("WCOD",l_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",NA),f_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",NA),A_=new RegExp("^"+c_+h_+u_+f_+"$"),d_=["material","materials","bones","map"],Bc=["__proto__","constructor","prototype"],fA=class{constructor(e,t,i){let n=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a_,"")}static parseTrackName(e){let t=A_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);d_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bc.includes(i)||Bc.includes(t.objectIndex)||Bc.includes(n)||Bc.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=fA;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];YT=new Float32Array(1),Rm=new At,Za=class{constructor(e,t,i=0,n=1/0){this.ray=new bo(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rm),this}intersectObject(e,t=!0,i=[]){return AA(e,this,i,t),i.sort(Bm),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)AA(e[n],this,i,t);return i.sort(Bm),i}};GA=class GA{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};GA.prototype.isMatrix2=!0;dA=GA;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function zg(){let s=null,e=!1,t=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function x_(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,A=s.createBuffer();s.bindBuffer(c,A),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:A,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(n);let A=0;for(let m=1;m<f.length;m++){let d=f[A],p=f[m];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++A,f[A]=p)}f.length=A+1;for(let m=0,d=f.length;m<d;m++){let p=f[m];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function $h(s,e,t){return new ml(s,{minFilter:Bs,generateMipmaps:e,type:hi,colorSpace:Ra,depthBuffer:t})}function Ho(s,e,t){return new gt({name:s,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Jt,blending:Er,depthTest:!1,depthWrite:!1})}function Mg(s){return Ho(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vg(s){return Ho(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function iy(){return Ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function ry(s,e,t,i,n,r){let o=new Be(0),a=n===!0?0:1,l,c,h=null,u=0,f=null,A=new WeakMap,m=null;function d(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let M=y.mapping;(M===yr||M===es||M===ol||M===al)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(w):y=e.get(y)}return y}function p(w){let y=w.background,M=A.get(w);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},A.set(w,M));let _=w.backgroundBlurriness;if(M.texture!==y||M.version!==y.pmremVersion||M.blurriness!==_){let S=y.image;if(!(S&&(y.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;m===null&&(m=new WA(s)),M.renderTarget=m.fromTexture(y,_,M.renderTarget),M.texture!==y&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),y.addEventListener("dispose",M.onTextureDispose),M.texture=y),M.version=y.pmremVersion,M.blurriness=_}return M.renderTarget.texture}function g(w){let y=!1,M=d(w);M===null?E(o,a):M&&M.isColor&&(E(M,1),y=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,y){let M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new Pe(new ni(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Fs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kg),c.material.toneMapped=ut.getTransfer(M.colorSpace)!==wt,(h!==M||u!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Pe(new ei(2,2),new gt({name:"BackgroundMaterial",uniforms:Fs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,y){w.getRGB(Kh,FA(s)),t.buffers.color.setClear(Kh.r,Kh.g,Kh.b,y,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:g,addToRenderList:v,dispose:x}}function sy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(P,R,B,D,N){let O=!1,G=u(P,D,B,R);r!==G&&(r=G,c(r.object)),O=A(P,D,B,N),O&&m(P,D,B,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(P,R,B,D),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,R,B,D){let N=D.wireframe===!0,O=i[R.id];O===void 0&&(O={},i[R.id]=O);let G=P.isInstancedMesh===!0?P.id:0,J=O[G];J===void 0&&(J={},O[G]=J);let H=J[B.id];H===void 0&&(H={},J[B.id]=H);let z=H[N];return z===void 0&&(z=f(l()),H[N]=z),z}function f(P){let R=[],B=[],D=[];for(let N=0;N<t;N++)R[N]=0,B[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:D,object:P,attributes:{},index:null}}function A(P,R,B,D){let N=r.attributes,O=R.attributes,G=0,J=B.getAttributes();for(let H in J)if(J[H].location>=0){let I=N[H],U=O[H];if(U===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),I===void 0||I.attribute!==U||U&&I.data!==U.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function m(P,R,B,D){let N={},O=R.attributes,G=0,J=B.getAttributes();for(let H in J)if(J[H].location>=0){let I=O[H];I===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(I=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(I=P.instanceColor));let U={};U.attribute=I,I&&I.data&&(U.data=I.data),N[H]=U,G++}r.attributes=N,r.attributesNum=G,r.index=D}function d(){let P=r.newAttributes;for(let R=0,B=P.length;R<B;R++)P[R]=0}function p(P){g(P,0)}function g(P,R){let B=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;B[P]=1,D[P]===0&&(s.enableVertexAttribArray(P),D[P]=1),N[P]!==R&&(s.vertexAttribDivisor(P,R),N[P]=R)}function v(){let P=r.newAttributes,R=r.enabledAttributes;for(let B=0,D=R.length;B<D;B++)R[B]!==P[B]&&(s.disableVertexAttribArray(B),R[B]=0)}function E(P,R,B,D,N,O,G){G===!0?s.vertexAttribIPointer(P,R,B,N,O):s.vertexAttribPointer(P,R,B,D,N,O)}function x(P,R,B,D){d();let N=D.attributes,O=B.getAttributes(),G=R.defaultAttributeValues;for(let J in O){let H=O[J];if(H.location>=0){let z=N[J];if(z===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),z!==void 0){let I=z.normalized,U=z.itemSize,W=e.get(z);if(W===void 0)continue;let L=W.buffer,V=W.type,Z=W.bytesPerElement,K=V===s.INT||V===s.UNSIGNED_INT||z.gpuType===hh;if(z.isInterleavedBufferAttribute){let q=z.data,de=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Ie=z.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)g(H.location+ue,q.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ue=0;ue<H.locationSize;ue++)p(H.location+ue);s.bindBuffer(s.ARRAY_BUFFER,L);for(let ue=0;ue<H.locationSize;ue++)E(H.location+ue,U/H.locationSize,V,I,de*Z,(Ie+U/H.locationSize*ue)*Z,K)}else{if(z.isInstancedBufferAttribute){for(let q=0;q<H.locationSize;q++)g(H.location+q,z.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let q=0;q<H.locationSize;q++)p(H.location+q);s.bindBuffer(s.ARRAY_BUFFER,L);for(let q=0;q<H.locationSize;q++)E(H.location+q,U/H.locationSize,V,I,U*Z,U/H.locationSize*q*Z,K)}}else if(G!==void 0){let I=G[J];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(H.location,I);break;case 3:s.vertexAttrib3fv(H.location,I);break;case 4:s.vertexAttrib4fv(H.location,I);break;default:s.vertexAttrib1fv(H.location,I)}}}}v()}function w(){S();for(let P in i){let R=i[P];for(let B in R){let D=R[B];for(let N in D){let O=D[N];for(let G in O)h(O[G].object),delete O[G];delete D[N]}}delete i[P]}}function y(P){if(i[P.id]===void 0)return;let R=i[P.id];for(let B in R){let D=R[B];for(let N in D){let O=D[N];for(let G in O)h(O[G].object),delete O[G];delete D[N]}}delete i[P.id]}function M(P){for(let R in i){let B=i[R];for(let D in B){let N=B[D];if(N[P.id]===void 0)continue;let O=N[P.id];for(let G in O)h(O[G].object),delete O[G];delete N[P.id]}}}function _(P){for(let R in i){let B=i[R],D=P.isInstancedMesh===!0?P.id:0,N=B[D];if(N!==void 0){for(let O in N){let G=N[O];for(let J in G)h(G[J].object),delete G[J];delete N[O]}delete B[D],Object.keys(B).length===0&&delete i[R]}}}function S(){T(),o=!0,r!==n&&(r=n,c(r.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:S,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:M,initAttributes:d,enableAttribute:p,disableUnusedAttributes:v}}function oy(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let A=0;A<h;A++)f+=c[A];t.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ay(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(M){return!(M!==Tn&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let _=M===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==qi&&M!==Zi&&!_&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let A=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:A,maxVertexTextures:m,maxTextureSize:d,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:x,maxSamples:w,samples:y}}function ly(s){let e=this,t=null,i=0,n=!1,r=!1,o=new Hi,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let A=u.length!==0||f||i!==0||n;return n=f,i=u.length,A},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,A){let m=u.clippingPlanes,d=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,E=v*4,x=g.clippingState||null;l.value=x,x=h(m,f,E,A);for(let w=0;w!==E;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,A,m){let d=u!==null?u.length:0,p=null;if(d!==0){if(p=l.value,m!==!0||p===null){let g=A+d*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,x=A;E!==d;++E,x+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,p}}function dy(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function py(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function my(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gy(s){let e=new WeakMap,t=new WeakMap,i=null;function n(f,A=!1){return f==null?null:A?o(f):r(f)}function r(f){if(f&&f.isTexture){let A=f.mapping;if(A===ol||A===al)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let d=new ml(m.height);return d.fromEquirectangularTexture(s,f),e.set(f,d),f.addEventListener("dispose",c),a(d.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let A=f.mapping,m=A===ol||A===al,d=A===yr||A===es;if(m||d){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new ko(s)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||d&&v&&l(v)?(i===null&&(i=new ko(s)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,A){return A===ol?f.mapping=yr:A===al&&(f.mapping=es),f}function l(f){let A=0,m=6;for(let d=0;d<m;d++)f[d]!==void 0&&A++;return A===m}function c(f){let A=f.target;A.removeEventListener("dispose",c);let m=e.get(A);m!==void 0&&(e.delete(A),m.dispose())}function h(f){let A=f.target;A.removeEventListener("dispose",h);let m=t.get(A);m!==void 0&&(t.delete(A),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function My(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&wn("WebGLRenderer: "+i+" extension not supported."),n}}}function vy(s,e,t,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let d=r.get(m);d&&(e.remove(d),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,d){return n[d.id]!==void 0||(d.addEventListener("dispose",a),n[d.id]=new WeakRef(d),o.register(d,d.id,d),t.memory.geometries++),d}function h(m){let d=m.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER)}function u(m){let d=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=d!==null?d.count:p.count-1,E=p.count>=65535?La:Na,x=new E(Math.ceil(v/3)*6,1),w=x.array;if(d!==null){let M=d.array;g=d.version;for(let _=0,S=0;_<v;_+=3){let T=M[_+0],P=M[_+1],R=M[_+2];w[S++]=T,w[S++]=P,w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=T}}else{g=p.version;for(let M=0,_=0;M<v;M+=3){let S=M+0,T=M+1,P=M+2;w[_++]=S,w[_++]=T,w[_++]=T,w[_++]=P,w[_++]=P,w[_++]=S}}x.version=g;let y=r.get(m);y&&e.remove(y),r.set(m,x)}function f(m){let d=r.get(m);if(d){let p=m.index;p!==null&&d.version<p.version&&u(m)}else u(m);return r.get(m)}function A(){for(let m in n){let d=n[m].deref();d!==void 0&&l(d)}}return{get:c,update:h,getWireframeAttribute:f,dispose:A}}function xy(s,e,t){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,A){A!==0&&(s.drawElementsInstanced(i,f,r,u*o,A),t.update(f,i,A))}function h(u,f,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,A);let d=0;for(let p=0;p<A;p++)d+=f[p];t.update(d,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _y(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Ey(s,e,t){let i=new WeakMap,n=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let A=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;A===!0&&(E=1),m===!0&&(E=2),d===!0&&(E=3);let x=a.attributes.position.count*E,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let y=new Float32Array(x*w*4*u),M=new Fa(y,x,w,u);M.type=Zi,M.needsUpdate=!0;let _=E*4;for(let T=0;T<u;T++){let P=p[T],R=g[T],B=v[T],D=x*w*4*T;for(let N=0;N<P.count;N++){let O=N*_;A===!0&&(n.fromBufferAttribute(P,N),y[D+O+0]=n.x,y[D+O+1]=n.y,y[D+O+2]=n.z,y[D+O+3]=0),m===!0&&(n.fromBufferAttribute(R,N),y[D+O+4]=n.x,y[D+O+5]=n.y,y[D+O+6]=n.z,y[D+O+7]=0),d===!0&&(n.fromBufferAttribute(B,N),y[D+O+8]=n.x,y[D+O+9]=n.y,y[D+O+10]=n.z,y[D+O+11]=B.itemSize===4?n.w:1)}}f={count:u,texture:M,size:new Ce(x,w)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let A=0;for(let d=0;d<c.length;d++)A+=c[d];let m=a.morphTargetsRelative?1:1-A;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function yy(s,e,t,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let A=c.skeleton;r.get(A)!==h&&(A.update(),r.set(A,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function Sy(s,e,t,i,n,r){let o=new $t(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Yt;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let u=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Pe(h,u),A=new Ts(-1,1,1,-1,0,1),m=null,d=null,p=!1,g,v=null,E=[],x=!1,w=performance.now();this.setSize=function(y,M){o.setSize(y,M),a!==null&&a.setSize(y,M),l!==null&&l.setSize(y,M);for(let _=0;_<E.length;_++){let S=E[_];S.setSize&&S.setSize(y,M)}},this.setEffects=function(y){E=y,x=E.length>0&&E[0].isRenderPass===!0;let M=o.width,_=o.height;E.length>0&&a===null&&(a=new $t(M,_,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new $t(M,_,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&E.some(T=>T.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new _r(M,_),r===!0&&(c.format=nr,c.type=Is)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let T=0;T<E.length;T++){let P=E[T];P.setSize&&P.setSize(M,_),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(y,M){if(p||y.toneMapping===ir&&E.length===0)return!1;if(v=M,M!==null){let _=M.width,S=M.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return x===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=ir,!0},this.hasRenderPass=function(){return x},this.end=function(y){y.toneMapping=g,p=!0;let M=performance.now(),_=(M-w)/1e3;w=M;let S=o,T=a;for(let P=0;P<E.length;P++){let R=E[P];R.enabled!==!1&&(R.render(y,T,S,_),R.needsSwap!==!1&&(S=T,T=T===a?l:a))}if(m!==y.outputColorSpace||d!==y.toneMapping){m=y.outputColorSpace,d=y.toneMapping,u.defines={},ut.getTransfer(m)===wt&&(u.defines.SRGB_TRANSFER="");let P=wy[d];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(v),y.render(f,A),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Go(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Eg[n];if(r===void 0&&(r=new Float32Array(n),Eg[n]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function ui(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function fi(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function tu(s,e){let t=yg[e];t===void 0&&(t=new Int32Array(e),yg[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Ty(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function by(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ui(t,e))return;s.uniform2fv(this.addr,e),fi(t,e)}}function Cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ui(t,e))return;s.uniform3fv(this.addr,e),fi(t,e)}}function Dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ui(t,e))return;s.uniform4fv(this.addr,e),fi(t,e)}}function Ry(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(ui(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fi(t,e)}else{if(ui(t,i))return;Tg.set(i),s.uniformMatrix2fv(this.addr,!1,Tg),fi(t,i)}}function By(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(ui(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fi(t,e)}else{if(ui(t,i))return;Sg.set(i),s.uniformMatrix3fv(this.addr,!1,Sg),fi(t,i)}}function Iy(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(ui(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fi(t,e)}else{if(ui(t,i))return;wg.set(i),s.uniformMatrix4fv(this.addr,!1,wg),fi(t,i)}}function Uy(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ui(t,e))return;s.uniform2iv(this.addr,e),fi(t,e)}}function Py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ui(t,e))return;s.uniform3iv(this.addr,e),fi(t,e)}}function Ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ui(t,e))return;s.uniform4iv(this.addr,e),fi(t,e)}}function Ly(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Oy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ui(t,e))return;s.uniform2uiv(this.addr,e),fi(t,e)}}function zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ui(t,e))return;s.uniform3uiv(this.addr,e),fi(t,e)}}function ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ui(t,e))return;s.uniform4uiv(this.addr,e),fi(t,e)}}function iu(s){return s.version===0&&(s.compareFunction=BA,s.needsUpdate=!0),s}function Hy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=iu(Vg):r=Qg,t.setTexture2D(e||r,n)}function Gy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||jg,n)}function Qy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=iu(Yg):r=Xg,t.setTextureCube(e||r,n)}function Vy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Wg,n)}function Yy(s){switch(s){case 5126:return Ty;case 35664:return by;case 35665:return Cy;case 35666:return Dy;case 35674:return Ry;case 35675:return By;case 35676:return Iy;case 5124:case 35670:return Uy;case 35667:case 35671:return Fy;case 35668:case 35672:return Py;case 35669:case 35673:return Ny;case 5125:return Ly;case 36294:return Oy;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return Vy}}function Wy(s,e){s.uniform1fv(this.addr,e)}function jy(s,e){let t=Go(e,this.size,2);s.uniform2fv(this.addr,t)}function Xy(s,e){let t=Go(e,this.size,3);s.uniform3fv(this.addr,t)}function Jy(s,e){let t=Go(e,this.size,4);s.uniform4fv(this.addr,t)}function Ky(s,e){let t=Go(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function qy(s,e){let t=Go(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Zy(s,e){let t=Go(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function $y(s,e){s.uniform1iv(this.addr,e)}function ew(s,e){s.uniform2iv(this.addr,e)}function tw(s,e){s.uniform3iv(this.addr,e)}function iw(s,e){s.uniform4iv(this.addr,e)}function nw(s,e){s.uniform1uiv(this.addr,e)}function rw(s,e){s.uniform2uiv(this.addr,e)}function sw(s,e){s.uniform3uiv(this.addr,e)}function ow(s,e){s.uniform4uiv(this.addr,e)}function aw(s,e,t){let i=this.cache,n=e.length,r=tu(t,n);ui(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=iu(Vg):o=Qg;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,r[a])}function lw(s,e,t){let i=this.cache,n=e.length,r=tu(t,n);ui(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||jg,r[o])}function cw(s,e,t){let i=this.cache,n=e.length,r=tu(t,n);ui(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=iu(Yg):o=Xg;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,r[a])}function hw(s,e,t){let i=this.cache,n=e.length,r=tu(t,n);ui(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||Wg,r[o])}function uw(s){switch(s){case 5126:return Wy;case 35664:return jy;case 35665:return Xy;case 35666:return Jy;case 35674:return Ky;case 35675:return qy;case 35676:return Zy;case 5124:case 35670:return $y;case 35667:case 35671:return ew;case 35668:case 35672:return tw;case 35669:case 35673:return iw;case 5125:return nw;case 36294:return rw;case 36295:return sw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return aw;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return hw}}function bg(s,e){s.seq.push(e),s.map[e.id]=e}function fw(s,e,t){let i=s.name,n=i.length;for(VA.lastIndex=0;;){let r=VA.exec(i),o=VA.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){bg(t,c===void 0?new jA(a,s,e):new XA(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new JA(a),bg(t,u)),t=u}}}function Cg(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}function pw(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function mw(s){ut._getMatrix(Dg,ut.workingColorSpace,s);let e=`mat3( ${Dg.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case Ba:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rg(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pw(s.getShaderSource(e),a)}else return r}function gw(s,e){let t=mw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function vw(s,e){let t=Mw[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function xw(){ut.getLuminanceCoefficients(qh);let s=qh.x.toFixed(4),e=qh.y.toFixed(4),t=qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _w(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function Ew(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yw(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function pl(s){return s!==""}function Bg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ig(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function KA(s){return s.replace(ww,Sw)}function Sw(s,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return KA(t)}function Ug(s){return s.replace(Tw,bw)}function bw(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Fg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Dw(s){return Cw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Bw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Rw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Uw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Iw[s.combine]||"ENVMAP_BLENDING_NONE"}function Fw(s,e,t,i){let n=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Dw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bw(t),u=Uw(t),f=_w(t),A=Ew(r),m=n.createProgram(),d,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(pl).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(pl).join(`
`),p.length>0&&(p+=`
`)):(d=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),p=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?ct.tonemapping_pars_fragment:"",t.toneMapping!==ir?vw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,gw("linearToOutputTexel",t.outputColorSpace),xw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pl).join(`
`)),o=KA(o),o=Bg(o,t),o=Ig(o,t),a=KA(a),a=Bg(a,t),a=Ig(a,t),o=Ug(o),a=Ug(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===UA?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===UA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+d+o,E=g+p+a,x=Cg(n,n.VERTEX_SHADER,v),w=Cg(n,n.FRAGMENT_SHADER,E);n.attachShader(m,x),n.attachShader(m,w),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function y(T){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(m)||"",R=n.getShaderInfoLog(x)||"",B=n.getShaderInfoLog(w)||"",D=P.trim(),N=R.trim(),O=B.trim(),G=!0,J=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,x,w);else{let H=Rg(n,x,"vertex"),z=Rg(n,w,"fragment");rt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+H+`
`+z)}else D!==""?ot("WebGLProgram: Program Info Log:",D):(N===""||O==="")&&(J=!1);J&&(T.diagnostics={runnable:G,programLog:D,vertexShader:{log:N,prefix:d},fragmentShader:{log:O,prefix:p}})}n.deleteShader(x),n.deleteShader(w),M=new zo(n,m),_=yw(n,m)}let M;this.getUniforms=function(){return M===void 0&&y(this),M};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(m,Aw)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dw++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=w,this}function Nw(s){return s===ts||s===fl||s===Al}function Lw(s,e,t,i,n,r){let o=new yo,a=new qA,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,_,S,T,P,R){let B=T.fog,D=P.geometry,N=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,G=e.get(M.envMap||N,O),J=f[M.type],H=i.precision;M.precision!==null&&(H=i.getMaxPrecision(M.precision),H!==M.precision&&ot("WebGLProgram.getParameters:",M.precision,"not supported, using",H,"instead."));let z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,I=z!==void 0?z.length:0,U=0;D.morphAttributes.position!==void 0&&(U=1),D.morphAttributes.normal!==void 0&&(U=2),D.morphAttributes.color!==void 0&&(U=3);let W,L,V,Z;if(J){let xe=Gn[J];W=xe.vertexShader,L=xe.fragmentShader}else{W=M.vertexShader,L=M.fragmentShader;let xe=a.getVertexShaderStage(M),Ke=a.getFragmentShaderStage(M);a.update(M,xe,Ke),V=xe.id,Z=Ke.id}let K=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),de=P.isInstancedMesh===!0,Ie=P.isBatchedMesh===!0,ue=!!M.map,pe=!!M.matcap,je=!!G,De=je&&G.isPMREMTexture===!0,Re=!!M.aoMap,Te=!!M.lightMap,Ge=!!M.bumpMap&&M.wireframe===!1,Ae=!!M.normalMap,Ve=!!M.displacementMap,be=!!M.emissiveMap,me=!!M.metalnessMap,st=!!M.roughnessMap,Le=M.anisotropy>0,Q=M.clearcoat>0,Ue=M.diffuseRoughness>0,tt=M.dispersion>0,Xe=M.retroreflectivity>0,ae=M.iridescence>0,et=M.sheen>0,Oe=M.transmission>0,Ye=Le&&!!M.anisotropyMap,F=Q&&!!M.clearcoatMap,b=Q&&!!M.clearcoatNormalMap,X=Q&&!!M.clearcoatRoughnessMap,$=Ue&&!!M.diffuseRoughnessMap,ne=ae&&!!M.iridescenceMap,fe=ae&&!!M.iridescenceThicknessMap,ge=et&&!!M.sheenColorMap,ie=et&&!!M.sheenRoughnessMap,re=!!M.specularMap,Me=!!M.specularColorMap,ze=!!M.specularIntensityMap,k=Oe&&!!M.transmissionMap,oe=Oe&&!!M.thicknessMap,he=!!M.gradientMap,ve=!!M.alphaMap,_e=M.alphaTest>0,ye=!!M.alphaHash,Qe=!!M.extensions,le=ir;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(le=s.toneMapping);let ke=De?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ee={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:W,fragmentShader:L,defines:M.defines,customVertexShaderID:V,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:H,batching:Ie,batchingColor:Ie&&P._colorsTexture!==null,instancing:de,instancingColor:de&&P.instanceColor!==null,instancingMorph:de&&P.morphTexture!==null,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ue,matcap:pe,envMap:je,envMapMode:je&&G.mapping,envMapPMREM:De,envMapMaxLod:De?ke.length-1:null,envMapSize:De?ke[0].width:null,aoMap:Re,lightMap:Te,bumpMap:Ge,normalMap:Ae,displacementMap:Ve,emissiveMap:be,normalMapObjectSpace:Ae&&M.normalMapType===tg,normalMapTangentSpace:Ae&&M.normalMapType===jh,packedNormalMap:Ae&&M.normalMapType===jh&&Nw(M.normalMap.format),metalnessMap:me,roughnessMap:st,anisotropy:Le,anisotropyMap:Ye,clearcoat:Q,clearcoatMap:F,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:Ue,diffuseRoughnessMap:$,dispersion:tt,retroreflection:Xe,iridescence:ae,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:et,sheenColorMap:ge,sheenRoughnessMap:ie,specularMap:re,specularColorMap:Me,specularIntensityMap:ze,transmission:Oe,transmissionMap:k,thicknessMap:oe,gradientMap:he,opaque:M.transparent===!1&&M.blending===Lo&&M.alphaToCoverage===!1,alphaMap:ve,alphaTest:_e,alphaHash:ye,combine:M.combine,mapUv:ue&&A(M.map.channel),aoMapUv:Re&&A(M.aoMap.channel),lightMapUv:Te&&A(M.lightMap.channel),bumpMapUv:Ge&&A(M.bumpMap.channel),normalMapUv:Ae&&A(M.normalMap.channel),displacementMapUv:Ve&&A(M.displacementMap.channel),emissiveMapUv:be&&A(M.emissiveMap.channel),metalnessMapUv:me&&A(M.metalnessMap.channel),roughnessMapUv:st&&A(M.roughnessMap.channel),anisotropyMapUv:Ye&&A(M.anisotropyMap.channel),clearcoatMapUv:F&&A(M.clearcoatMap.channel),clearcoatNormalMapUv:b&&A(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&A(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&A(M.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&A(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&A(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&A(M.sheenColorMap.channel),sheenRoughnessMapUv:ie&&A(M.sheenRoughnessMap.channel),specularMapUv:re&&A(M.specularMap.channel),specularColorMapUv:Me&&A(M.specularColorMap.channel),specularIntensityMapUv:ze&&A(M.specularIntensityMap.channel),transmissionMapUv:k&&A(M.transmissionMap.channel),thicknessMapUv:oe&&A(M.thicknessMap.channel),alphaMapUv:ve&&A(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ae||Le),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(ue||ve),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Ae===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:U,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&ut.getTransfer(M.map.colorSpace)===wt,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&ut.getTransfer(M.emissiveMap.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===Jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Qe&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&M.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function d(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)_.push(S),_.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(p(_,M),g(_,M)),_.push(M.customProgramCacheKey),_.join()}function p(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapPMREM),M.push(_.envMapMaxLod),M.push(_.envMapSize),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.diffuseRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.numSunLights),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numSunLightShadows),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbeGrids),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function g(M,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){let _=f[M.type],S;if(_){let T=Gn[_];S=dn.clone(T.uniforms)}else S=M.uniforms;return S}function E(M,_){let S=h.get(_);return S!==void 0?++S.usedTimes:(S=new Fw(s,_,M,n),c.push(S),h.set(_,S)),S}function x(M){if(--M.usedTimes===0){let _=c.indexOf(M);c[_]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:E,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:y}}function Ow(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function zw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Pg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ng(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function o(f){let A=0;return f.isInstancedMesh&&(A+=2),f.isSkinnedMesh&&(A+=1),A}function a(f,A,m,d,p,g){let v=s[e];return v===void 0?(v={id:f.id,object:f,geometry:A,material:m,materialVariant:o(f),groupOrder:d,renderOrder:f.renderOrder,z:p,group:g},s[e]=v):(v.id=f.id,v.object=f,v.geometry=A,v.material=m,v.materialVariant=o(f),v.groupOrder=d,v.renderOrder=f.renderOrder,v.z=p,v.group=g),e++,v}function l(f,A,m,d,p,g,v){v.reversedDepth===!0&&(p=-p);let E=a(f,A,m,d,p,g);m.transmission>0?i.push(E):m.transparent===!0?n.push(E):t.push(E)}function c(f,A,m,d,p,g){let v=a(f,A,m,d,p,g);m.transmission>0?i.unshift(v):m.transparent===!0?n.unshift(v):t.unshift(v)}function h(f,A){t.length>1&&t.sort(f||zw),i.length>1&&i.sort(A||Pg),n.length>1&&n.sort(A||Pg)}function u(){for(let f=e,A=s.length;f<A;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function kw(){let s=new WeakMap;function e(i,n){let r=s.get(i),o;return r===void 0?(o=new Ng,s.set(i,[o])):n>=r.length?(o=new Ng,r.push(o)):o=r[n],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Hw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Be};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[e.id]=t,t}}}function Gw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function Vw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Yw(s){let e=new Hw,t=Gw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new Y,r=new At,o=new At;function a(c){let h=0,u=0,f=0,A=0,m=0,d=0,p=0,g=0,v=0,E=0,x=0,w=0,y=0,M=0,_=0,S=0;c.sort(Vw);for(let P=0,R=c.length;P<R;P++){let B=c[P],D=B.color,N=B.intensity,O=B.distance,G=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ts?G=B.shadow.map.texture:G=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(B.isSunLight){let J=e.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,z=t.get(B);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=z,i.sunShadowMap[m]=G;let I=H.getViewportCount();for(let U=0;U<I;U++)i.sunShadowMatrix[d+U]=H.getMatrix(U),i.sunShadowCascade[d+U]=H._cascadeData[U];d+=I,m++}i.sun[A]=J,A++}else if(B.isDirectionalLight){let J=e.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,z=t.get(B);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=B.shadow.matrix,w++}i.directional[p]=J,p++}else if(B.isSpotLight){let J=e.get(B);J.position.setFromMatrixPosition(B.matrixWorld),J.color.copy(D).multiplyScalar(N),J.distance=O,J.coneCos=Math.cos(B.angle),J.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),J.decay=B.decay,i.spot[v]=J;let H=B.shadow;if(B.map&&(i.spotLightMap[_]=B.map,_++,H.updateMatrices(B),B.castShadow&&S++),i.spotLightMatrix[v]=H.matrix,B.castShadow){let z=t.get(B);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=G,M++}v++}else if(B.isRectAreaLight){let J=e.get(B);J.color.copy(D).multiplyScalar(N),J.halfWidth.set(B.width*.5,0,0),J.halfHeight.set(0,B.height*.5,0),i.rectArea[E]=J,E++}else if(B.isPointLight){let J=e.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),J.distance=B.distance,J.decay=B.decay,B.castShadow){let H=B.shadow,z=t.get(B);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=B.shadow.matrix,y++}i.point[g]=J,g++}else if(B.isHemisphereLight){let J=e.get(B);J.skyColor.copy(B.color).multiplyScalar(N),J.groundColor.copy(B.groundColor).multiplyScalar(N),i.hemi[x]=J,x++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.sunLength!==A||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==E||T.hemiLength!==x||T.numSunShadows!==m||T.numDirectionalShadows!==w||T.numPointShadows!==y||T.numSpotShadows!==M||T.numSpotMaps!==_)&&(i.sun.length=A,i.directional.length=p,i.spot.length=v,i.rectArea.length=E,i.point.length=g,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=d,i.sunShadowCascade.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,T.sunLength=A,T.directionalLength=p,T.pointLength=g,T.spotLength=v,T.rectAreaLength=E,T.hemiLength=x,T.numSunShadows=m,T.numDirectionalShadows=w,T.numPointShadows=y,T.numSpotShadows=M,T.numSpotMaps=_,i.version=Qw++)}function l(c,h){let u=0,f=0,A=0,m=0,d=0,p=0,g=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let x=c[v];if(x.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),f++}else if(x.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),m++}else if(x.isRectAreaLight){let w=i.rectArea[d];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),d++}else if(x.isPointLight){let w=i.point[A];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),A++}else if(x.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Lg(s){let e=new Yw(s),t=[],i=[],n=[];function r(u){h.camera=u,t.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ww(s){let e=new WeakMap;function t(n,r=0){let o=e.get(n),a;return o===void 0?(a=new Lg(s),e.set(n,[a])):r>=o.length?(a=new Lg(s),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function qw(s,e,t){let i=new Kr,n=new Ce,r=new Ce,o=new St,a=new Bo,l=new Io,c={},h=t.maxTextureSize,u={[kn]:Jt,[Jt]:kn,[Kt]:Kt},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:jw,fragmentShader:Xw}),A=f.clone();A.defines.HORIZONTAL_PASS=1;let m=new Yt;m.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new Pe(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let g=this.type;this.render=function(y,M,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Fm&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let S=s.getRenderTarget(),T=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Er),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let B=g!==this.type;B&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=y.length;D<N;D++){let O=y[D],G=O.shadow;if(G===void 0){ot("WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let J=G.getFrameExtents();n.multiply(J),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/J.x),n.x=r.x*J.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/J.y),n.y=r.y*J.y,G.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||B===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===No){if(O.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new $t(n.x,n.y,{format:ts,type:hi,minFilter:gi,magFilter:gi,generateMipmaps:!1}),G.map.texture.name=O.name+".shadowMap",G.map.depthTexture=new _r(n.x,n.y,Zi),G.map.depthTexture.name=O.name+".shadowMapDepth",G.map.depthTexture.format=Zn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Vt,G.map.depthTexture.magFilter=Vt}else O.isPointLight?(G.map=new ml(n.x),G.map.depthTexture=new Ga(n.x,Hn)):(G.map=new $t(n.x,n.y),G.map.depthTexture=new _r(n.x,n.y,Hn)),G.map.depthTexture.name=O.name+".shadowMap",G.map.depthTexture.format=Zn,this.type===Cs?(G.map.depthTexture.compareFunction=H?RA:DA,G.map.depthTexture.minFilter=gi,G.map.depthTexture.magFilter=gi):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Vt,G.map.depthTexture.magFilter=Vt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();O.isPointLight!==!0&&G.updateMatrices(O,_);let I=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:_.layers;for(let U=0;U<z;U++){let W=G.getCamera(U);if(O.isPointLight){let L=G.camera,V=G.matrix,Z=O.distance||L.far;Z!==L.far&&(L.far=Z,L.updateProjectionMatrix()),dl.setFromMatrixPosition(O.matrixWorld),L.position.copy(dl),YA.copy(L.position),YA.add(Jw[U]),L.up.copy(Kw[U]),L.lookAt(YA),L.updateMatrixWorld(),V.makeTranslation(-dl.x,-dl.y,-dl.z),Og.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Og,L.coordinateSystem,L.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,U),s.clear();else{U===0&&(s.setRenderTarget(G.map),s.clear());let L=G.getViewport(U);o.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),R.viewport(o)}i=G.getFrustum(U),x(M,_,W,O,I,this.type)}G.isPointLightShadow!==!0&&this.type===No&&v(G,_),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(S,T,P)};function v(y,M){let _=e.update(d);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,A.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,A.needsUpdate=!0),y.mapPass===null?y.mapPass=new $t(n.x,n.y,{format:ts,type:hi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(M,null,_,f,d,null),A.uniforms.shadow_pass.value=y.mapPass.texture,A.uniforms.resolution.value.set(y.map.width,y.map.height),A.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(M,null,_,A,d,null)}function E(y,M,_,S){let T=null,P=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)T=P;else if(T=_.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let R=T.uuid,B=M.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let N=D[B];N===void 0&&(N=T.clone(),D[B]=N,M.addEventListener("dispose",w)),T=N}if(T.visible=M.visible,T.wireframe=M.wireframe,S===No?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:u[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=s.properties.get(T);R.light=_}return T}function x(y,M,_,S,T,P){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===No)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);let D=e.update(y),N=y.material;if(Array.isArray(N)){let O=D.groups;for(let G=0,J=O.length;G<J;G++){let H=O[G],z=N[H.materialIndex];if(z&&z.visible){let I=E(y,z,S,P);y.onBeforeShadow(s,y,M,_,D,I,H),s.renderBufferDirect(_,null,D,I,y,H),y.onAfterShadow(s,y,M,_,D,I,H)}}}else if(N.visible){let O=E(y,N,S,P);y.onBeforeShadow(s,y,M,_,D,O,null),s.renderBufferDirect(_,null,D,O,y,null),y.onAfterShadow(s,y,M,_,D,O,null)}}let B=y.children;for(let D=0,N=B.length;D<N;D++)x(B[D],M,_,S,T,P)}function w(y){y.target.removeEventListener("dispose",w);for(let _ in c){let S=c[_],T=y.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function Zw(s,e){function t(){let k=!1,oe=new St,he=null,ve=new St(0,0,0,0);return{setMask:function(_e){he!==_e&&!k&&(s.colorMask(_e,_e,_e,_e),he=_e)},setLocked:function(_e){k=_e},setClear:function(_e,ye,Qe,le,ke){ke===!0&&(_e*=le,ye*=le,Qe*=le),oe.set(_e,ye,Qe,le),ve.equals(oe)===!1&&(s.clearColor(_e,ye,Qe,le),ve.copy(oe))},reset:function(){k=!1,he=null,ve.set(-1,0,0,0)}}}function i(){let k=!1,oe=!1,he=null,ve=null,_e=null;return{setReversed:function(ye){if(oe!==ye){let Qe=e.get("EXT_clip_control");ye?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),oe=ye;let le=_e;_e=null,this.setClear(le)}},getReversed:function(){return oe},setTest:function(ye){ye?q(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(ye){he!==ye&&!k&&(s.depthMask(ye),he=ye)},setFunc:function(ye){if(oe&&(ye=ug[ye]),ve!==ye){switch(ye){case Fc:s.depthFunc(s.NEVER);break;case Pc:s.depthFunc(s.ALWAYS);break;case Nc:s.depthFunc(s.LESS);break;case vo:s.depthFunc(s.LEQUAL);break;case Lc:s.depthFunc(s.EQUAL);break;case Oc:s.depthFunc(s.GEQUAL);break;case zc:s.depthFunc(s.GREATER);break;case kc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=ye}},setLocked:function(ye){k=ye},setClear:function(ye){_e!==ye&&(_e=ye,oe&&(ye=1-ye),s.clearDepth(ye))},reset:function(){k=!1,he=null,ve=null,_e=null,oe=!1}}}function n(){let k=!1,oe=null,he=null,ve=null,_e=null,ye=null,Qe=null,le=null,ke=null;return{setTest:function(Ee){k||(Ee?q(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(Ee){oe!==Ee&&!k&&(s.stencilMask(Ee),oe=Ee)},setFunc:function(Ee,xe,Ke){(he!==Ee||ve!==xe||_e!==Ke)&&(s.stencilFunc(Ee,xe,Ke),he=Ee,ve=xe,_e=Ke)},setOp:function(Ee,xe,Ke){(ye!==Ee||Qe!==xe||le!==Ke)&&(s.stencilOp(Ee,xe,Ke),ye=Ee,Qe=xe,le=Ke)},setLocked:function(Ee){k=Ee},setClear:function(Ee){ke!==Ee&&(s.clearStencil(Ee),ke=Ee)},reset:function(){k=!1,oe=null,he=null,ve=null,_e=null,ye=null,Qe=null,le=null,ke=null}}}let r=new t,o=new i,a=new n,l={},c=new WeakMap,h={},u={},f={},A=new WeakMap,m=[],d=null,p=!1,g=null,v=null,E=null,x=null,w=null,y=null,M=null,_=new Be(0,0,0),S=0,T=!1,P=null,R=null,B=null,D=null,N=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=J>=2);let z=null,I={},U=s.getParameter(s.SCISSOR_BOX),W=s.getParameter(s.VIEWPORT),L=new St().fromArray(U),V=new St().fromArray(W);function Z(k,oe,he,ve){let _e=new Uint8Array(4),ye=s.createTexture();s.bindTexture(k,ye),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<he;Qe++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(oe+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return ye}let K={};K[s.TEXTURE_2D]=Z(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=Z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=Z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=Z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(s.DEPTH_TEST),o.setFunc(vo),Ae(!1),Ve(pA),q(s.CULL_FACE),Te(Er);function q(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function de(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ie(k,oe){return k===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===oe&&f[s.READ_FRAMEBUFFER]===oe?!1:(s.bindFramebuffer(s.FRAMEBUFFER,oe),f[s.DRAW_FRAMEBUFFER]=oe,f[s.READ_FRAMEBUFFER]=oe,!0):f[k]===oe?!1:(s.bindFramebuffer(k,oe),f[k]=oe,!0)}function ue(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),f[k]||null}function pe(k,oe){let he=m,ve=!1;if(k){he=A.get(oe),he===void 0&&(he=[],A.set(oe,he));let _e=k.textures;if(he.length!==_e.length||he[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,Qe=_e.length;ye<Qe;ye++)he[ye]=s.COLOR_ATTACHMENT0+ye;he.length=_e.length,ve=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,ve=!0);ve&&s.drawBuffers(he)}function je(k){return d!==k?(s.useProgram(k),d=k,!0):!1}let De={[Ds]:s.FUNC_ADD,[Pm]:s.FUNC_SUBTRACT,[Nm]:s.FUNC_REVERSE_SUBTRACT};De[Lm]=s.MIN,De[Om]=s.MAX;let Re={[zm]:s.ZERO,[lh]:s.ONE,[km]:s.SRC_COLOR,[MA]:s.SRC_ALPHA,[Wm]:s.SRC_ALPHA_SATURATE,[Vm]:s.DST_COLOR,[Gm]:s.DST_ALPHA,[Hm]:s.ONE_MINUS_SRC_COLOR,[$a]:s.ONE_MINUS_SRC_ALPHA,[Ym]:s.ONE_MINUS_DST_COLOR,[Qm]:s.ONE_MINUS_DST_ALPHA,[jm]:s.CONSTANT_COLOR,[Xm]:s.ONE_MINUS_CONSTANT_COLOR,[Jm]:s.CONSTANT_ALPHA,[Km]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(k,oe,he,ve,_e,ye,Qe,le,ke,Ee){if(k===Er){p===!0&&(de(s.BLEND),p=!1);return}if(p===!1&&(q(s.BLEND),p=!0),k!==ah){if(k!==g||Ee!==T){if((v!==Ds||w!==Ds)&&(s.blendEquation(s.FUNC_ADD),v=Ds,w=Ds),Ee)switch(k){case Lo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gi:s.blendFunc(s.ONE,s.ONE);break;case mA:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gA:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:rt("WebGLState: Invalid blending: ",k);break}else switch(k){case Lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mA:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gA:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",k);break}E=null,x=null,y=null,M=null,_.set(0,0,0),S=0,g=k,T=Ee}return}_e=_e||oe,ye=ye||he,Qe=Qe||ve,(oe!==v||_e!==w)&&(s.blendEquationSeparate(De[oe],De[_e]),v=oe,w=_e),(he!==E||ve!==x||ye!==y||Qe!==M)&&(s.blendFuncSeparate(Re[he],Re[ve],Re[ye],Re[Qe]),E=he,x=ve,y=ye,M=Qe),(le.equals(_)===!1||ke!==S)&&(s.blendColor(le.r,le.g,le.b,ke),_.copy(le),S=ke),g=k,T=!1}function Ge(k,oe){k.side===Kt?de(s.CULL_FACE):q(s.CULL_FACE);let he=k.side===Jt;oe&&(he=!he),Ae(he),k.blending===Lo&&k.transparent===!1?Te(Er):Te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ve=k.stencilWrite;a.setTest(ve),ve&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),me(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(k){P!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),P=k)}function Ve(k){k!==Im?(q(s.CULL_FACE),k!==R&&(k===pA?s.cullFace(s.BACK):k===Um?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),R=k}function be(k){k!==B&&(G&&s.lineWidth(k),B=k)}function me(k,oe,he){k?(q(s.POLYGON_OFFSET_FILL),(D!==oe||N!==he)&&(D=oe,N=he,o.getReversed()&&(oe=-oe,he=-he),s.polygonOffset(oe,he))):de(s.POLYGON_OFFSET_FILL)}function st(k){k?q(s.SCISSOR_TEST):de(s.SCISSOR_TEST)}function Le(k){k===void 0&&(k=s.TEXTURE0+O-1),z!==k&&(s.activeTexture(k),z=k)}function Q(k,oe,he){he===void 0&&(z===null?he=s.TEXTURE0+O-1:he=z);let ve=I[he];ve===void 0&&(ve={type:void 0,texture:void 0},I[he]=ve),(ve.type!==k||ve.texture!==oe)&&(z!==he&&(s.activeTexture(he),z=he),s.bindTexture(k,oe||K[k]),ve.type=k,ve.texture=oe)}function Ue(){let k=I[z];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{s.compressedTexImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Xe(){try{s.compressedTexImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function ae(){try{s.texSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function et(){try{s.texSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function Oe(){try{s.compressedTexSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Ye(){try{s.compressedTexSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function F(){try{s.texStorage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function b(){try{s.texStorage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function X(){try{s.texImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function $(){try{s.texImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function ne(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function fe(k,oe){u[k]!==oe&&(s.pixelStorei(k,oe),u[k]=oe)}function ge(k){L.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),L.copy(k))}function ie(k){V.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function re(k,oe){let he=c.get(oe);he===void 0&&(he=new WeakMap,c.set(oe,he));let ve=he.get(k);ve===void 0&&(ve=s.getUniformBlockIndex(oe,k.name),s.uniformBlockBinding(oe,ve,ve),he.set(k,ve))}function Me(k,oe,he){let _e=c.get(oe).get(k);l[_e]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,_e,he),l[_e]=he)}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,I={},f={},l={},A=new WeakMap,m=[],d=null,p=!1,g=null,v=null,E=null,x=null,w=null,y=null,M=null,_=new Be(0,0,0),S=0,T=!1,P=null,R=null,B=null,D=null,N=null,L.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:de,bindFramebuffer:Ie,getBoundFramebuffer:ue,drawBuffers:pe,useProgram:je,setBlending:Te,setMaterial:Ge,setFlipSided:Ae,setCullFace:Ve,setLineWidth:be,setPolygonOffset:me,setScissorTest:st,activeTexture:Le,bindTexture:Q,unbindTexture:Ue,compressedTexImage2D:tt,compressedTexImage3D:Xe,texImage2D:X,texImage3D:$,pixelStorei:fe,getParameter:ne,updateUBOMapping:re,uniformBlockBinding:Me,texStorage2D:F,texStorage3D:b,texSubImage2D:ae,texSubImage3D:et,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ye,scissor:ge,viewport:ie,reset:ze}}function $w(s,e,t,i,n,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u=new Set,f,A=new WeakMap,m=new Set,d=new FinalizationRegistry(F=>m.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,b){return p?new OffscreenCanvas(F,b):Ia("canvas")}function v(F,b,X){let $=1,ne=Ye(F);if((ne.width>X||ne.height>X)&&($=X/Math.max(ne.width,ne.height)),$<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let fe=Math.floor($*ne.width),ge=Math.floor($*ne.height);f===void 0&&(f=g(fe,ge));let ie=b?g(fe,ge):f;return ie.width=fe,ie.height=ge,ie.getContext("2d").drawImage(F,0,0,fe,ge),ot("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+ge+")."),ie}else return"data"in F&&ot("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),F;return F}function E(F){return F.type===Zi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function x(F){s.generateMipmap(F)}function w(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(F,b,X,$,ne,fe=!1){if(F!==null){if(s[F]!==void 0)return s[F];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ge;$&&(ge=e.get("EXT_texture_norm16"),ge||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=b;if(b===s.RED&&(X===s.FLOAT&&(ie=s.R32F),X===s.HALF_FLOAT&&(ie=s.R16F),X===s.UNSIGNED_BYTE&&(ie=s.R8),X===s.UNSIGNED_SHORT&&ge&&(ie=ge.R16_EXT),X===s.SHORT&&ge&&(ie=ge.R16_SNORM_EXT)),b===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(ie=s.R8UI),X===s.UNSIGNED_SHORT&&(ie=s.R16UI),X===s.UNSIGNED_INT&&(ie=s.R32UI),X===s.BYTE&&(ie=s.R8I),X===s.SHORT&&(ie=s.R16I),X===s.INT&&(ie=s.R32I)),b===s.RG&&(X===s.FLOAT&&(ie=s.RG32F),X===s.HALF_FLOAT&&(ie=s.RG16F),X===s.UNSIGNED_BYTE&&(ie=s.RG8),X===s.UNSIGNED_SHORT&&ge&&(ie=ge.RG16_EXT),X===s.SHORT&&ge&&(ie=ge.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(ie=s.RG8UI),X===s.UNSIGNED_SHORT&&(ie=s.RG16UI),X===s.UNSIGNED_INT&&(ie=s.RG32UI),X===s.BYTE&&(ie=s.RG8I),X===s.SHORT&&(ie=s.RG16I),X===s.INT&&(ie=s.RG32I)),b===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),X===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),X===s.UNSIGNED_INT&&(ie=s.RGB32UI),X===s.BYTE&&(ie=s.RGB8I),X===s.SHORT&&(ie=s.RGB16I),X===s.INT&&(ie=s.RGB32I)),b===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),X===s.UNSIGNED_INT&&(ie=s.RGBA32UI),X===s.BYTE&&(ie=s.RGBA8I),X===s.SHORT&&(ie=s.RGBA16I),X===s.INT&&(ie=s.RGBA32I)),b===s.RGB&&(X===s.UNSIGNED_SHORT&&ge&&(ie=ge.RGB16_EXT),X===s.SHORT&&ge&&(ie=ge.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),b===s.RGBA){let re=fe?Ba:ut.getTransfer(ne);X===s.FLOAT&&(ie=s.RGBA32F),X===s.HALF_FLOAT&&(ie=s.RGBA16F),X===s.UNSIGNED_BYTE&&(ie=re===wt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&ge&&(ie=ge.RGBA16_EXT),X===s.SHORT&&ge&&(ie=ge.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function M(F,b){let X;return F?b===null||b===Hn||b===Is?X=s.DEPTH24_STENCIL8:b===Zi?X=s.DEPTH32F_STENCIL8:b===Oo&&(X=s.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hn||b===Is?X=s.DEPTH_COMPONENT24:b===Zi?X=s.DEPTH_COMPONENT32F:b===Oo&&(X=s.DEPTH_COMPONENT16),X}function _(F,b){return E(F)===!0||F.isFramebufferTexture&&F.minFilter!==Vt&&F.minFilter!==gi?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function S(F){let b=new WeakRef(F);i.get(F).__ref=b,m.add(b),d.register(F,b,b)}function T(F){let b=i.get(F).__ref;b!==void 0&&(m.delete(b),d.unregister(b))}function P(F){B(F.target)}function R(F){D(F.target)}function B(F){F.removeEventListener("dispose",P),T(F),O(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function D(F){F.removeEventListener("dispose",R),T(F),J(F)}function N(){for(let F of m){let b=F.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):B(b))}m.clear(),u.clear()}function O(F){let b=i.get(F);if(b.__webglInit===void 0)return;let X=F.source,$=A.get(X);if($){let ne=$[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&G(F),Object.keys($).length===0&&A.delete(X)}i.remove(F)}function G(F){let b=i.get(F);s.deleteTexture(b.__webglTexture);let X=F.source,$=A.get(X);delete $[b.__cacheKey],o.memory.textures--}function J(F){let b=i.get(F);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=F.depthTexture;if(X&&X.renderTarget===F&&B(X),F.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let fe=0;fe<b.__webglFramebuffer[ne].length;fe++)s.deleteFramebuffer(b.__webglFramebuffer[ne][fe]);else s.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)s.deleteFramebuffer(b.__webglFramebuffer[ne]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let $=F.textures;for(let ne=0,fe=$.length;ne<fe;ne++){let ge=i.get($[ne]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove($[ne])}i.remove(F)}let H=0;function z(){H=0}function I(){return H}function U(F){H=F}function W(){let F=H;return F>=n.maxTextures&&ot("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,F}function L(F){let b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.mipmapsAutoUpdate),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function V(F,b){let X=i.get(F);if(F.isVideoTexture&&et(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&X.__version!==F.version){let $=F.image;if($===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(X,F,b);return}}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+b)}function Z(F,b){let X=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){Te(X,F,b);return}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+b)}function K(F,b){let X=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){Te(X,F,b);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+b)}function q(F,b){let X=i.get(F);if(F.version>0&&X.__version!==F.version){Ge(X,F,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+b)}let de={[qn]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[Hc]:s.MIRRORED_REPEAT},Ie={[Vt]:s.NEAREST,[ch]:s.NEAREST_MIPMAP_NEAREST,[_A]:s.NEAREST_MIPMAP_LINEAR,[gi]:s.LINEAR,[$m]:s.LINEAR_MIPMAP_NEAREST,[Bs]:s.LINEAR_MIPMAP_LINEAR},ue={[ng]:s.NEVER,[BA]:s.ALWAYS,[rg]:s.LESS,[DA]:s.LEQUAL,[sg]:s.EQUAL,[RA]:s.GEQUAL,[og]:s.GREATER,[ag]:s.NOTEQUAL};function pe(F,b){let X=b.magFilter,$=b.minFilter;if(b.type===Zi&&b.format!==Zn&&b.format!==nr&&e.has("OES_texture_float_linear")===!1&&((X!==Vt||$!==Vt&&$!==ch)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Vt,$=$!==Vt&&$!==gi&&b.mipmaps.length>0?ch:Vt),s.texParameteri(F,s.TEXTURE_WRAP_S,de[b.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,de[b.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,de[b.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,Ie[X]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,Ie[$]),b.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,ue[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vt||b.minFilter!==_A&&b.minFilter!==Bs||b.type===Zi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function je(F,b){let X=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",P),S(b));let $=b.source,ne=A.get($);ne===void 0&&(ne={},A.set($,ne));let fe=L(b);if(fe!==F.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ne[fe].usedTimes++;let ge=ne[F.__cacheKey];ge!==void 0&&(ne[F.__cacheKey].usedTimes--,ge.usedTimes===0&&G(b)),F.__cacheKey=fe,F.__webglTexture=ne[fe].texture}return X}function De(F,b,X){return Math.floor(Math.floor(F/X)/b)}function Re(F,b,X,$){let fe=F.updateRanges;if(fe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,X,$,b.data);else{fe.sort((ze,k)=>ze.start-k.start);let ge=0;for(let ze=1;ze<fe.length;ze++){let k=fe[ge],oe=fe[ze],he=k.start+k.count,ve=De(oe.start,b.width,4),_e=De(k.start,b.width,4);oe.start<=he+1&&ve===_e&&De(oe.start+oe.count-1,b.width,4)===ve?k.count=Math.max(k.count,oe.start+oe.count-k.start):(++ge,fe[ge]=oe)}fe.length=ge+1;let ie=t.getParameter(s.UNPACK_ROW_LENGTH),re=t.getParameter(s.UNPACK_SKIP_PIXELS),Me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let ze=0,k=fe.length;ze<k;ze++){let oe=fe[ze],he=Math.floor(oe.start/4),ve=Math.ceil(oe.count/4),_e=he%b.width,ye=Math.floor(he/b.width),Qe=ve,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(s.TEXTURE_2D,0,_e,ye,Qe,le,X,$,b.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ie),t.pixelStorei(s.UNPACK_SKIP_PIXELS,re),t.pixelStorei(s.UNPACK_SKIP_ROWS,Me)}}function Te(F,b,X){let $=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=s.TEXTURE_3D);let ne=je(F,b),fe=b.source;t.bindTexture($,F.__webglTexture,s.TEXTURE0+X);let ge=i.get(fe);if(fe.version!==ge.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let le=ut.getPrimaries(ut.workingColorSpace),ke=b.colorSpace===wr?null:ut.getPrimaries(b.colorSpace),Ee=b.colorSpace===wr||le===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let re=v(b.image,!1,n.maxTextureSize);re=Oe(b,re);let Me=r.convert(b.format,b.colorSpace),ze=r.convert(b.type),k=y(b.internalFormat,Me,ze,b.normalized,b.colorSpace,b.isVideoTexture);pe($,b);let oe,he=b.mipmaps,ve=b.isVideoTexture!==!0,_e=ge.__version===void 0||ne===!0,ye=fe.dataReady,Qe=_(b,re);if(b.isDepthTexture)k=M(b.format===nr,b.type),_e&&(ve?t.texStorage2D(s.TEXTURE_2D,1,k,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,k,re.width,re.height,0,Me,ze,null));else if(b.isDataTexture)if(he.length>0){ve&&_e&&t.texStorage2D(s.TEXTURE_2D,Qe,k,he[0].width,he[0].height);for(let le=0,ke=he.length;le<ke;le++)oe=he[le],ve?ye&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,oe.width,oe.height,Me,ze,oe.data):t.texImage2D(s.TEXTURE_2D,le,k,oe.width,oe.height,0,Me,ze,oe.data);b.generateMipmaps=!1}else ve?(_e&&t.texStorage2D(s.TEXTURE_2D,Qe,k,re.width,re.height),ye&&Re(b,re,Me,ze)):t.texImage2D(s.TEXTURE_2D,0,k,re.width,re.height,0,Me,ze,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ve&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,k,he[0].width,he[0].height,re.depth);for(let le=0,ke=he.length;le<ke;le++)if(oe=he[le],b.format!==Tn)if(Me!==null)if(ve){if(ye)if(b.layerUpdates.size>0){let Ee=LA(oe.width,oe.height,b.format,b.type);for(let xe of b.layerUpdates){let Ke=oe.data.subarray(xe*Ee/oe.data.BYTES_PER_ELEMENT,(xe+1)*Ee/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,xe,oe.width,oe.height,1,Me,Ke)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,re.depth,Me,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,k,oe.width,oe.height,re.depth,0,oe.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,re.depth,Me,ze,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,k,oe.width,oe.height,re.depth,0,Me,ze,oe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ve&&_e&&t.texStorage2D(s.TEXTURE_2D,Qe,k,he[0].width,he[0].height);for(let le=0,ke=he.length;le<ke;le++)oe=he[le],b.format!==Tn?Me!==null?ve?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,oe.width,oe.height,Me,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,le,k,oe.width,oe.height,0,oe.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?ye&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,oe.width,oe.height,Me,ze,oe.data):t.texImage2D(s.TEXTURE_2D,le,k,oe.width,oe.height,0,Me,ze,oe.data)}else if(b.isDataArrayTexture)if(ve){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,k,re.width,re.height,re.depth),ye)if(b.layerUpdates.size>0){let le=LA(re.width,re.height,b.format,b.type);for(let ke of b.layerUpdates){let Ee=re.data.subarray(ke*le/re.data.BYTES_PER_ELEMENT,(ke+1)*le/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ke,re.width,re.height,1,Me,ze,Ee)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,ze,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,k,re.width,re.height,re.depth,0,Me,ze,re.data);else if(b.isData3DTexture)ve?(_e&&t.texStorage3D(s.TEXTURE_3D,Qe,k,re.width,re.height,re.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,ze,re.data)):t.texImage3D(s.TEXTURE_3D,0,k,re.width,re.height,re.depth,0,Me,ze,re.data);else if(b.isFramebufferTexture){if(_e)if(ve)t.texStorage2D(s.TEXTURE_2D,Qe,k,re.width,re.height);else{let le=re.width,ke=re.height;for(let Ee=0;Ee<Qe;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,k,le,ke,0,Me,ze,null),le>>=1,ke>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let le=s.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==le){le.appendChild(re),u.add(b),le.onpaint=Ke=>{let nt=Ke.changedElements;for(let _t of u)nt.includes(_t.image)&&(_t.needsUpdate=!0)},le.requestPaint();return}let ke;try{ke=le.getElementImageDefaultSize(re)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;le.requestPaint();return}let Ee=Math.ceil(ke.width),xe=Math.ceil(ke.height);if(Ee===0||xe===0)return;(_e||F.__width!==Ee||F.__height!==xe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ee,xe,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Ee,F.__height=xe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,re,{width:Ee,height:xe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(ve&&_e){let le=Ye(he[0]);t.texStorage2D(s.TEXTURE_2D,Qe,k,le.width,le.height)}for(let le=0,ke=he.length;le<ke;le++)oe=he[le],ve?ye&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Me,ze,oe):t.texImage2D(s.TEXTURE_2D,le,k,Me,ze,oe);b.generateMipmaps=!1}else if(ve){if(_e){let le=Ye(re);t.texStorage2D(s.TEXTURE_2D,Qe,k,le.width,le.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,ze,re)}else t.texImage2D(s.TEXTURE_2D,0,k,Me,ze,re);E(b)&&b.mipmapsAutoUpdate===!0&&x($),ge.__version=fe.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Ge(F,b,X){if(b.image.length!==6)return;let $=je(F,b),ne=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+X);let fe=i.get(ne);if(ne.version!==fe.__version||$===!0){t.activeTexture(s.TEXTURE0+X);let ge=ut.getPrimaries(ut.workingColorSpace),ie=b.colorSpace===wr?null:ut.getPrimaries(b.colorSpace),re=b.colorSpace===wr||ge===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Me=b.isCompressedTexture||b.image[0].isCompressedTexture,ze=b.image[0]&&b.image[0].isDataTexture,k=[];for(let xe=0;xe<6;xe++)!Me&&!ze?k[xe]=v(b.image[xe],!0,n.maxCubemapSize):k[xe]=ze?b.image[xe].image:b.image[xe],k[xe]=Oe(b,k[xe]);let oe=k[0],he=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),_e=y(b.internalFormat,he,ve,b.normalized,b.colorSpace),ye=b.isVideoTexture!==!0,Qe=fe.__version===void 0||$===!0,le=ne.dataReady,ke=_(b,oe);pe(s.TEXTURE_CUBE_MAP,b);let Ee;if(b.isDepthTexture){if(_e=M(b.format===nr,b.type),Qe)if(ye)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,_e,oe.width,oe.height);else for(let xe=0;xe<6;xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,oe.width,oe.height,0,he,ve,null)}else if(Me){ye&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,_e,oe.width,oe.height);for(let xe=0;xe<6;xe++){Ee=k[xe].mipmaps;for(let Ke=0;Ke<Ee.length;Ke++){let nt=Ee[Ke];b.format!==Tn?he!==null?ye?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,nt.width,nt.height,he,nt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,_e,nt.width,nt.height,0,nt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,nt.width,nt.height,he,ve,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,_e,nt.width,nt.height,0,he,ve,nt.data)}}}else{if(Ee=b.mipmaps,ye&&Qe){Ee.length>0&&ke++;let xe=Ye(k[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,_e,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(ze){ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,k[xe].width,k[xe].height,he,ve,k[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,k[xe].width,k[xe].height,0,he,ve,k[xe].data);for(let Ke=0;Ke<Ee.length;Ke++){let _t=Ee[Ke].image[xe].image;ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,_t.width,_t.height,he,ve,_t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,_e,_t.width,_t.height,0,he,ve,_t.data)}}else{ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he,ve,k[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,he,ve,k[xe]);for(let Ke=0;Ke<Ee.length;Ke++){let nt=Ee[Ke];ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,he,ve,nt.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,_e,he,ve,nt.image[xe])}}}E(b)&&b.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),fe.__version=ne.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Ae(F,b,X,$,ne,fe){let ge=r.convert(X.format,X.colorSpace),ie=r.convert(X.type),re=y(X.internalFormat,ge,ie,X.normalized,X.colorSpace),Me=i.get(b),ze=i.get(X);if(ze.__renderTarget=b,!Me.__hasExternalTextures){let k=Math.max(1,b.width>>fe),oe=Math.max(1,b.height>>fe);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,re,k,oe,b.depth,0,ge,ie,null):t.texImage2D(ne,fe,re,k,oe,0,ge,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),ae(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,ne,ze.__webglTexture,0,Xe(b)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,ne,ze.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(F,b,X){if(s.bindRenderbuffer(s.RENDERBUFFER,F),b.depthBuffer){let $=b.depthTexture,ne=$&&$.isDepthTexture?$.type:null,fe=M(b.stencilBuffer,ne),ge=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ae(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe(b),fe,b.width,b.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe(b),fe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,fe,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,F)}else{let $=b.textures;for(let ne=0;ne<$.length;ne++){let fe=$[ne],ge=r.convert(fe.format,fe.colorSpace),ie=r.convert(fe.type),re=y(fe.internalFormat,ge,ie,fe.normalized,fe.colorSpace);ae(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe(b),re,b.width,b.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe(b),re,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,re,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(F,b,X){let $=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(b.depthTexture);ne.__renderTarget=b;let fe=$?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||fe.width!==b.width||fe.height!==b.height)&&(fe.width=b.width,fe.height=b.height,b.depthTexture.needsUpdate=!0),$?q(b.depthTexture,0):V(b.depthTexture,0);let ge=ne.__webglTexture,ie=Xe(b),re=$?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,Me=b.depthTexture.format===nr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Zn)ae(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,re,ge,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Me,re,ge,0);else if(b.depthTexture.format===nr)ae(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,re,ge,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Me,re,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(F){let b=i.get(F),X=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){let $=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",ne)};$.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=$}if(F.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let $=0;$<6;$++)be(b.__webglFramebuffer[$],F,$);else F.texture.mipmaps.length>0?be(b.__webglFramebuffer[0],F,0):be(b.__webglFramebuffer,F,0);else if(X){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=s.createRenderbuffer(),Ve(b.__webglDepthbuffer[$],F,!1);else{let ne=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,fe)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ve(b.__webglDepthbuffer,F,!1);else{let ne=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,fe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function st(F,b,X){let $=i.get(F);b!==void 0&&Ae($.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&me(F)}function Le(F){let b=F.texture,X=i.get(F),$=i.get(b);F.addEventListener("dispose",R),S(F);let ne=F.textures,fe=F.isWebGLCubeRenderTarget===!0,ge=ne.length>1;if(ge||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=b.version,o.memory.textures++),fe){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let re=0;re<b.mipmaps.length;re++)X.__webglFramebuffer[ie][re]=s.createFramebuffer()}else X.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<b.mipmaps.length;ie++)X.__webglFramebuffer[ie]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(ge)for(let ie=0,re=ne.length;ie<re;ie++){let Me=i.get(ne[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&ae(F)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<ne.length;ie++){let re=ne[ie];X.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);let Me=r.convert(re.format,re.colorSpace),ze=r.convert(re.type),k=y(re.internalFormat,Me,ze,re.normalized,re.colorSpace,F.isXRRenderTarget===!0),oe=Xe(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,k,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Ve(X.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),pe(s.TEXTURE_CUBE_MAP,b);for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)Ae(X.__webglFramebuffer[ie][re],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else Ae(X.__webglFramebuffer[ie],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);E(b)?x(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ie=0,re=ne.length;ie<re;ie++){let Me=ne[ie],ze=i.get(Me),k=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(k=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(k,ze.__webglTexture),pe(k,Me),Ae(X.__webglFramebuffer,F,Me,s.COLOR_ATTACHMENT0+ie,k,0),E(Me)&&x(k)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ie=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,$.__webglTexture),pe(ie,b),b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)Ae(X.__webglFramebuffer[re],F,b,s.COLOR_ATTACHMENT0,ie,re);else Ae(X.__webglFramebuffer,F,b,s.COLOR_ATTACHMENT0,ie,0);E(b)?x(ie):b.mipmaps.length>0&&s.texParameteri(ie,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&me(F)}function Q(F){let b=F.textures;for(let X=0,$=b.length;X<$;X++){let ne=b[X];if(E(ne)&&ne.mipmapsAutoUpdate===!0){let fe=w(F),ge=i.get(ne).__webglTexture;t.bindTexture(fe,ge),x(fe),t.unbindTexture()}}}let Ue=[];function tt(F){if(F.samples>0){if(ae(F)===!1){let b=F.textures,X=F.width,$=F.height,ne=s.COLOR_BUFFER_BIT,fe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=i.get(F),ie=b.length>1;if(ie)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Me]);let ze=i.get(b[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ze,0)}s.blitFramebuffer(0,0,X,$,0,0,X,$,ne,s.NEAREST),l===!0&&(Ue.length=0,Ue.push(s.COLOR_ATTACHMENT0+Me),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Ue.push(fe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Me]);let ze=i.get(b[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let b=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Xe(F){return Math.min(n.maxSamples,F.samples)}function ae(F){let b=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function et(F){let b=o.render.frame;h.get(F)!==b&&(h.set(F,b),F.update())}function Oe(F,b){let X=F.colorSpace,$=F.format,ne=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||X!==Ra&&X!==wr&&(ut.getTransfer(X)===wt?($!==Tn||ne!==qi)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",X)),b}function Ye(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=z,this.getTextureUnits=I,this.setTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=Z,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=st,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ae,this.dispose=N}function eS(s,e){function t(i,n=wr){let r,o=ut.getTransfer(n);if(i===qi)return s.UNSIGNED_BYTE;if(i===uh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===fh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===wA)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===SA)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===EA)return s.BYTE;if(i===yA)return s.SHORT;if(i===Oo)return s.UNSIGNED_SHORT;if(i===hh)return s.INT;if(i===Hn)return s.UNSIGNED_INT;if(i===Zi)return s.FLOAT;if(i===hi)return s.HALF_FLOAT;if(i===TA)return s.ALPHA;if(i===bA)return s.RGB;if(i===Tn)return s.RGBA;if(i===Zn)return s.DEPTH_COMPONENT;if(i===nr)return s.DEPTH_STENCIL;if(i===Ah)return s.RED;if(i===dh)return s.RED_INTEGER;if(i===ts)return s.RG;if(i===ph)return s.RG_INTEGER;if(i===mh)return s.RGBA_INTEGER;if(i===ll||i===cl||i===hl||i===ul)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gh||i===Mh||i===vh||i===xh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_h||i===Eh||i===yh||i===wh||i===Sh||i===fl||i===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_h||i===Eh)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wh)return r.COMPRESSED_R11_EAC;if(i===Sh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fl)return r.COMPRESSED_RG11_EAC;if(i===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bh||i===Ch||i===Dh||i===Rh||i===Bh||i===Ih||i===Uh||i===Fh||i===Ph||i===Nh||i===Lh||i===Oh||i===zh||i===kh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ch)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ph)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hh||i===Gh||i===Qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Hh)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===Yh||i===Al||i===Wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}function rS(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,FA(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,v,E,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&A(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),d(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Jt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Jt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),E=v.envMap,x=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(nS.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Jg),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function A(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function d(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function sS(s,e,t,i){let n={},r={};function o(v,E){let x=E.program;i.uniformBlockBinding(v,x,n[v.id])}function a(v,E){let x=n[v.id];x===void 0&&(m(v),x=l(v),n[v.id]=x,v.addEventListener("dispose",p));let w=E.program;i.updateUBOMapping(v,w);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let E=s.createBuffer(),x=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,x,w),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(v){let E=n[v.id],x=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let y=0,M=x.length;y<M;y++){let _=x[y];if(Array.isArray(_))for(let S=0,T=_.length;S<T;S++)h(_[S],y,S,w);else h(_,y,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,E,x,w){if(f(v,E,x,w)===!0){let y=v.__offset,M=v.value;if(Array.isArray(M)){let _=0;for(let S=0;S<M.length;S++){let T=M[S],P=d(T,!0);u(T,v.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,v.__data)}}function u(v,E,x){typeof v=="number"||typeof v=="boolean"?E[x]=v:v.isMatrix3?(E[x]=v.elements[0],E[x+1]=v.elements[1],E[x+2]=v.elements[2],E[x+3]=0,E[x+4]=v.elements[3],E[x+5]=v.elements[4],E[x+6]=v.elements[5],E[x+7]=0,E[x+8]=v.elements[6],E[x+9]=v.elements[7],E[x+10]=v.elements[8],E[x+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-x),x):v.toArray(E,x)}function f(v,E,x,w){let y=v.value,M=E+"_"+x;if(Array.isArray(y)){w[M]===void 0&&(w[M]=[]);let _=w[M],S=!1;for(let T=0;T<y.length;T++)A(y[T],_,T)===!0&&(S=!0);return S}return A(y,w,M)}function A(v,E,x){if(E[x]===void 0)return typeof v=="number"||typeof v=="boolean"?E[x]=v:ArrayBuffer.isView(v)?E[x]=v.slice():E[x]=v.clone(),!0;{let w=E[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let E=v.uniforms,x=0,w=16;for(let M=0,_=E.length;M<_;M++){let S=Array.isArray(E[M])?E[M]:[E[M]];for(let T=0,P=S.length;T<P;T++){let R=S[T],B=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(E[M])||Array.isArray(R.value),N=x;for(let G=0,J=B.length;G<J;G++){let H=B[G],z=d(H,D),I=x%w,U=I%z.boundary,W=I+U;x+=U,W!==0&&w-W<z.storage&&(x+=w-W),G===0&&(N=x),x+=z.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((x-N)/Float32Array.BYTES_PER_ELEMENT),R.__offset=N}}let y=x%w;return y>0&&(x+=w-y),v.__size=x,v.__cache={},this}function d(v,E){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(v){let E=v.target;E.removeEventListener("dispose",p),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:o,update:a,dispose:g}}function aS(){return rr===null&&(rr=new Co(oS,16,16,ts,hi),rr.name="DFG_LUT",rr.minFilter=gi,rr.magFilter=gi,rr.wrapS=Kn,rr.wrapT=Kn,rr.generateMipmaps=!1,rr.needsUpdate=!0),rr}var __,E_,y_,w_,S_,T_,b_,C_,D_,R_,B_,I_,U_,F_,P_,N_,L_,O_,z_,k_,H_,G_,Q_,V_,Y_,W_,j_,X_,J_,K_,q_,Z_,$_,e1,t1,i1,n1,r1,s1,o1,a1,l1,c1,h1,u1,f1,A1,d1,p1,m1,g1,M1,v1,x1,_1,E1,y1,w1,S1,T1,b1,C1,D1,R1,B1,I1,U1,F1,P1,N1,L1,O1,z1,k1,H1,G1,Q1,V1,Y1,W1,j1,X1,J1,K1,q1,Z1,$1,eE,tE,iE,nE,rE,sE,oE,aE,lE,cE,hE,uE,fE,AE,dE,pE,mE,gE,ME,vE,xE,_E,EE,yE,wE,SE,TE,bE,CE,DE,RE,BE,IE,UE,FE,PE,NE,LE,OE,zE,kE,HE,GE,QE,VE,YE,WE,jE,XE,JE,KE,qE,ZE,$E,ct,ml,Zh,ey,xg,ty,WA,Ne,Gn,Kh,ny,kg,_g,cy,hy,Hg,Gg,uy,fy,Ay,ko,wy,Qg,Vg,Yg,Wg,jg,Xg,Eg,yg,wg,Sg,Tg,jA,XA,JA,VA,zo,Aw,dw,Dg,Mw,qh,ww,Tw,Cw,Rw,Iw,Pw,qA,ZA,Qw,jw,Xw,Jw,Kw,Og,dl,YA,tS,iS,$A,ed,nS,Jg,oS,rr,eu,ri=Mt(()=>{QA();QA();__=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,C_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,R_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,F_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,P_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,V_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Y_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K_="gl_FragColor = linearToOutputTexel( gl_FragColor );",q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,f1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,M1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,v1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,R1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,oE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ME=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_E=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,CE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,DE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,RE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,UE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,FE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,PE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,HE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,GE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,YE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,JE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,KE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ZE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$E=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:__,alphahash_pars_fragment:E_,alphamap_fragment:y_,alphamap_pars_fragment:w_,alphatest_fragment:S_,alphatest_pars_fragment:T_,aomap_fragment:b_,aomap_pars_fragment:C_,batching_pars_vertex:D_,batching_vertex:R_,begin_vertex:B_,beginnormal_vertex:I_,bsdfs:U_,iridescence_fragment:F_,bumpmap_pars_fragment:P_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:L_,clipping_planes_pars_vertex:O_,clipping_planes_vertex:z_,color_fragment:k_,color_pars_fragment:H_,color_pars_vertex:G_,color_vertex:Q_,common:V_,defaultnormal_vertex:Y_,displacementmap_pars_vertex:W_,displacementmap_vertex:j_,emissivemap_fragment:X_,emissivemap_pars_fragment:J_,colorspace_fragment:K_,colorspace_pars_fragment:q_,envmap_fragment:Z_,envmap_common_pars_fragment:$_,envmap_pars_fragment:e1,envmap_pars_vertex:t1,envmap_physical_pars_fragment:f1,envmap_vertex:i1,fog_vertex:n1,fog_pars_vertex:r1,fog_fragment:s1,fog_pars_fragment:o1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:l1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:h1,lights_pars_begin:u1,lights_toon_fragment:A1,lights_toon_pars_fragment:d1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:M1,lights_fragment_begin:v1,lights_fragment_maps:x1,lights_fragment_end:_1,lightprobes_pars_fragment:E1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:T1,map_fragment:b1,map_pars_fragment:C1,map_particle_fragment:D1,map_particle_pars_fragment:R1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:I1,morphinstance_vertex:U1,morphcolor_vertex:F1,morphnormal_vertex:P1,morphtarget_pars_vertex:N1,morphtarget_vertex:L1,normal_fragment_begin:O1,normal_fragment_maps:z1,normal_pars_fragment:k1,normal_pars_vertex:H1,normal_vertex:G1,normalmap_pars_fragment:Q1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:Y1,clearcoat_pars_fragment:W1,iridescence_pars_fragment:j1,opaque_fragment:X1,packing:J1,premultiplied_alpha_fragment:K1,project_vertex:q1,dithering_fragment:Z1,dithering_pars_fragment:$1,roughnessmap_fragment:eE,roughnessmap_pars_fragment:tE,shadowmap_pars_fragment:iE,shadowmap_pars_vertex:nE,shadowmap_vertex:rE,shadowmask_pars_fragment:sE,skinbase_vertex:oE,skinning_pars_vertex:aE,skinning_vertex:lE,skinnormal_vertex:cE,specularmap_fragment:hE,specularmap_pars_fragment:uE,tonemapping_fragment:fE,tonemapping_pars_fragment:AE,transmission_fragment:dE,transmission_pars_fragment:pE,uv_pars_fragment:mE,uv_pars_vertex:gE,uv_vertex:ME,worldpos_vertex:vE,background_vert:xE,background_frag:_E,backgroundCube_vert:EE,backgroundCube_frag:yE,cube_vert:wE,cube_frag:SE,depth_vert:TE,depth_frag:bE,distance_vert:CE,distance_frag:DE,equirect_vert:RE,equirect_frag:BE,linedashed_vert:IE,linedashed_frag:UE,meshbasic_vert:FE,meshbasic_frag:PE,meshlambert_vert:NE,meshlambert_frag:LE,meshmatcap_vert:OE,meshmatcap_frag:zE,meshnormal_vert:kE,meshnormal_frag:HE,meshphong_vert:GE,meshphong_frag:QE,meshphysical_vert:VE,meshphysical_frag:YE,meshtoon_vert:WE,meshtoon_frag:jE,points_vert:XE,points_frag:JE,shadow_vert:KE,shadow_frag:qE,sprite_vert:ZE,sprite_frag:$E},ml=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Ha(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new ni(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:Er});r.uniforms.tEquirect.value=t;let o=new Pe(n,r),a=t.minFilter;return t.minFilter===Bs&&(t.minFilter=gi),new Po(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(r)}},Zh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Po(1,10,null),this._boxMesh=new Pe(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===yr||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};ey=256,xg=256,ty=512,WA=class{constructor(e){this._cubeMapGenerator=new Zh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Xh(6/r),16),ey),a=Math.min(2*o,xg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=$h(o,!1,!1),i.texture.minFilter=gi);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=iy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===yr||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xh(n),xg),ty);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$h(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ne={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Gn={basic:{uniforms:Pi([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Pi([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Pi([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Pi([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Pi([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Be(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Pi([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Pi([Ne.points,Ne.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Pi([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Pi([Ne.common,Ne.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Pi([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Pi([Ne.sprite,Ne.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Pi([Ne.common,Ne.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Pi([Ne.lights,Ne.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Gn.physical={uniforms:Pi([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};Kh={r:0,b:0,g:0},ny=new At,kg=new at;kg.set(-1,0,0,0,1,0,0,0,1);_g=256,cy=3,hy=20,Hg=256,Gg=16,uy=3,fy=new Y,Ay=new Be,ko=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:o=256,position:a=fy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,A=l.autoClearDepth,m=l.autoClearStencil,d=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,d===null&&(e.background=l.getClearColor(Ay));let p=new Po(i,n,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=A,l.autoClearStencil=m,e.background=d,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_g,Xh(e))}_fromTexture(e,t){e.mapping===yr||e.mapping===es?this._setSize(e.image.length===0?_g:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$h(e,!1,!1),i=Math.log2(e)-cy;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$h(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dy(),this._integrationMaterial=py());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gg);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-uy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Hg*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=my());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};wy={[el]:"LINEAR_TONE_MAPPING",[tl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[rl]:"AGX_TONE_MAPPING",[sl]:"NEUTRAL_TONE_MAPPING",[nl]:"CUSTOM_TONE_MAPPING"};Qg=new li,Vg=new _r(1,1),Yg=new Ga(1),Wg=new Fa,jg=new Wc,Xg=new Ha,Eg=[],yg=[],wg=new Float32Array(16),Sg=new Float32Array(9),Tg=new Float32Array(4);jA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yy(t.type)}},XA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uw(t.type)}},JA=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(e,t[a.id],i)}}},VA=/(\w+)(\])?(\[|\.)?/g;zo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);fw(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let o=e[n];o.id in t&&i.push(o)}return i}};Aw=37297,dw=0;Dg=new at;Mw={[el]:"Linear",[tl]:"Reinhard",[il]:"Cineon",[Rs]:"ACESFilmic",[rl]:"AgX",[sl]:"Neutral",[nl]:"Custom"};qh=new Y;ww=/^[ \t]*#include +<([\w\d./]+)>/gm;Tw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Cw={[Cs]:"SHADOWMAP_TYPE_PCF",[No]:"SHADOWMAP_TYPE_VSM"};Rw={[es]:"ENVMAP_MODE_REFRACTION"};Iw={[vA]:"ENVMAP_BLENDING_MULTIPLY",[qm]:"ENVMAP_BLENDING_MIX",[Zm]:"ENVMAP_BLENDING_ADD"};Pw=0,qA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ZA(e),t.set(e,i)),i}},ZA=class{constructor(e){this.id=Pw++,this.code=e,this.usedTimes=0}};Qw=0;jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jw=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Kw=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Og=new At,dl=new Y,YA=new Y;tS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$A=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gt({vertexShader:tS,fragmentShader:iS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends $n{constructor(e,t){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,A=null,m=null,d=typeof XRWebGLBinding<"u",p=new $A,g={},v=t.getContextAttributes(),E=null,x=null,w=[],y=[],M=new Ce,_=null,S=null,T=new Si;T.viewport=new St;let P=new Si;P.viewport=new St;let R=[T,P],B=new sh,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let V=w[L];return V===void 0&&(V=new wo,w[L]=V),V.getTargetRaySpace()},this.getControllerGrip=function(L){let V=w[L];return V===void 0&&(V=new wo,w[L]=V),V.getGripSpace()},this.getHand=function(L){let V=w[L];return V===void 0&&(V=new wo,w[L]=V),V.getHandSpace()};function O(L){let V=y.indexOf(L.inputSource);if(V===-1)return;let Z=w[V];Z!==void 0&&(Z.update(L.inputSource,L.frame,c||o),Z.dispatchEvent({type:L.type,data:L.inputSource}))}function G(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",J);for(let L=0;L<w.length;L++){let V=y[L];V!==null&&(y[L]=null,w[L].disconnect(V))}D=null,N=null,p.reset();for(let L in g)delete g[L];if(e.setRenderTarget(E),A=null,f=null,u=null,n=null,x=null,W.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(M.width,M.height,!1),S!==null){let L=S.camera;L.fov=S.fov,L.zoom=S.zoom,L.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,i.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,i.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return f!==null?f:A},this.getBinding=function(){return u===null&&d&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(L){if(n=L,n!==null){if(E=e.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",G),n.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(M),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,K=null,q=null;v.depth&&(q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=v.stencil?nr:Zn,K=v.stencil?Is:Hn);let de={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(de),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new $t(f.textureWidth,f.textureHeight,{format:Tn,type:qi,depthTexture:new _r(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(n,t,Z),n.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),x=new $t(A.framebufferWidth,A.framebufferHeight,{format:Tn,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),W.setContext(n),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(L){for(let V=0;V<L.removed.length;V++){let Z=L.removed[V],K=y.indexOf(Z);K>=0&&(y[K]=null,w[K].disconnect(Z))}for(let V=0;V<L.added.length;V++){let Z=L.added[V],K=y.indexOf(Z);if(K===-1){for(let de=0;de<w.length;de++)if(de>=y.length){y.push(Z),K=de;break}else if(y[de]===null){y[de]=Z,K=de;break}if(K===-1)break}let q=w[K];q&&q.connect(Z)}}function H(L,V){V===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(V.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(n===null)return;let V=L.near,Z=L.far;p.texture!==null&&(p.depthNear>0&&(V=p.depthNear),p.depthFar>0&&(Z=p.depthFar)),B.near=P.near=T.near=V,B.far=P.far=T.far=Z,(D!==B.near||N!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,N=B.far),B.layers.mask=L.layers.mask|6,T.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let K=L.parent,q=B.cameras;H(B,K);for(let de=0;de<q.length;de++)H(q[de],K);B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),S===null&&L.isPerspectiveCamera&&(S={camera:L,fov:L.fov,zoom:L.zoom}),z(L,B,K)};function z(L,V,Z){Z===null?L.matrix.copy(V.matrixWorld):(L.matrix.copy(Z.matrixWorld),L.matrix.invert(),L.matrix.multiply(V.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(V.projectionMatrix),L.projectionMatrixInverse.copy(V.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Qc*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&A===null))return l},this.setFoveation=function(L){l=L,f!==null&&(f.fixedFoveation=L),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=L)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(L){return g[L]};let I=null;function U(L,V){if(h=V.getViewerPose(c||o),m=V,h!==null){let Z=h.views;A!==null&&(e.setRenderTargetFramebuffer(x,A.framebuffer),e.setRenderTarget(x));let K=!1;Z.length!==B.cameras.length&&(B.cameras.length=0,K=!0);for(let ue=0;ue<Z.length;ue++){let pe=Z[ue],je=null;if(A!==null)je=A.getViewport(pe);else{let Re=u.getViewSubImage(f,pe);je=Re.viewport,ue===0&&(e.setRenderTargetTextures(x,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(x))}let De=R[ue];De===void 0&&(De=new Si,De.layers.enable(ue),De.viewport=new St,R[ue]=De),De.matrix.fromArray(pe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(pe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(je.x,je.y,je.width,je.height),ue===0&&(B.matrix.copy(De.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),K===!0&&B.cameras.push(De)}let q=n.enabledFeatures;if(q&&q.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&d){u=i.getBinding();let ue=u.getDepthInformation(Z[0]);ue&&ue.isValid&&ue.texture&&p.init(ue,n.renderState)}if(q&&q.includes("camera-access")&&d){e.state.unbindTexture(),u=i.getBinding();for(let ue=0;ue<Z.length;ue++){let pe=Z[ue].camera;if(pe){let je=g[pe];je||(je=new Qa,g[pe]=je);let De=u.getCameraImage(pe);je.sourceTexture=De}}}}for(let Z=0;Z<w.length;Z++){let K=y[Z],q=w[Z];K!==null&&q!==void 0&&q.update(K,V,c||o)}I&&I(L,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),m=null}let W=new zg;W.setAnimationLoop(U),this.setAnimationLoop=function(L){I=L},this.dispose=function(){}}},nS=new At,Jg=new at;Jg.set(-1,0,0,0,1,0,0,0,1);oS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rr=null;eu=class{constructor(e={}){let{canvas:t=lg(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:A=qi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let d=A,p=new Set([mh,ph,dh]),g=new Set([qi,Hn,Oo,Is,uh,fh]),v=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,M=[],_=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,R=null,B=null,D=null,N=null;this._outputColorSpace=Zt;let O=0,G=0,J=null,H=-1,z=null,I=new St,U=new St,W=null,L=new Be(0),V=0,Z=t.width,K=t.height,q=1,de=null,Ie=null,ue=new St(0,0,Z,K),pe=new St(0,0,Z,K),je=!1,De=new Kr,Re=new Xc,Te=!1,Ge=!1,Ae=new At,Ve=new Y,be=new St,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function Le(){return J===null?q:1}let Q=i;function Ue(C,j){return t.getContext(C,j)}let tt,Xe,ae,et,Oe,Ye,F,b,X,$,ne,fe,ge,ie,re,Me,ze,k,oe,he,ve,_e,ye;try{let C={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",xe,!1),Q===null){let j="webgl2";if(Q=Ue(j,C),Q===null)throw Ue(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(C){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),rt("WebGLRenderer: "+C.message),C}function Qe(){tt=new My(Q),tt.init(),ve=new eS(Q,tt),Xe=new ay(Q,tt,e,ve),ae=new Zw(Q,tt),Xe.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),B=Q.createFramebuffer(),D=Q.createFramebuffer(),N=Q.createFramebuffer(),et=new _y(Q),Oe=new Ow,Ye=new $w(Q,tt,ae,Oe,Xe,ve,et),F=new gy(T),b=new x_(Q),_e=new sy(Q,b),X=new vy(Q,b,et,_e),$=new yy(Q,X,b,_e,et),k=new Ey(Q,Xe,Ye),re=new ly(Oe),ne=new Lw(T,F,tt,Xe,_e,re),fe=new rS(T,Oe),ge=new kw,ie=new Ww(tt),ze=new ry(T,F,ae,$,m,l),Me=new qw(T,$,Xe),ye=new sS(Q,et,Xe,ae),oe=new oy(Q,tt,et),he=new xy(Q,tt,et),et.programs=ne.programs,T.capabilities=Xe,T.extensions=tt,T.properties=Oe,T.renderLists=ge,T.shadowMap=Me,T.state=ae,T.info=et}d!==qi&&(S=new Sy(d,t.width,t.height,a,n,r));let le=new ed(T,Q);this.xr=le,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C===void 0||C===q||(q=C,this.setSize(Z,K,!1))},this.getSize=function(C){return C.set(Z,K)},this.setSize=function(C,j,se=!0){if(le.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=C,K=j,t.width=Math.floor(C*q),t.height=Math.floor(j*q),se===!0&&(t.style.width=C+"px",t.style.height=j+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(Z*q,K*q).floor()},this.setDrawingBufferSize=function(C,j,se){Z=C,K=j,q=se,t.width=Math.floor(C*se),t.height=Math.floor(j*se),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,C,j)},this.setEffects=function(C){if(d===qi){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let j=0;j<C.length;j++)if(C[j].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,j,se,ee){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,j,se,ee),ae.viewport(I.copy(ue).multiplyScalar(Le()).round())},this.getScissor=function(C){return C.copy(pe)},this.setScissor=function(C,j,se,ee){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,j,se,ee),ae.scissor(U.copy(pe).multiplyScalar(Le()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(C){ae.setScissorTest(je=C)},this.setOpaqueSort=function(C){de=C},this.setTransparentSort=function(C){Ie=C},this.getClearColor=function(C){return C.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,se=!0){let ee=0;if(C){let te=!1;if(J!==null){let we=J.texture.format;te=p.has(we)}if(te){let we=J.texture.type,We=g.has(we),Se=ze.getClearColor(),Fe=ze.getClearAlpha(),$e=Se.r,it=Se.g,ht=Se.b;We?(v[0]=$e,v[1]=it,v[2]=ht,v[3]=Fe,Q.clearBufferuiv(Q.COLOR,0,v)):(E[0]=$e,E[1]=it,E[2]=ht,E[3]=Fe,Q.clearBufferiv(Q.COLOR,0,E))}else ee|=Q.COLOR_BUFFER_BIT}j&&(ee|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&Q.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),S!==null&&S.dispose(),ze.dispose(),ge.dispose(),ie.dispose(),Ye.dispose(),Oe.dispose(),F.dispose(),$.dispose(),X.dispose(),_e.dispose(),ye.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",di),le.removeEventListener("sessionend",tn),Ei.stop()};function ke(C){C.preventDefault(),Ua("WebGLRenderer: Context Lost."),P=!0}function Ee(){Ua("WebGLRenderer: Context Restored."),P=!1;let C=et.autoReset,j=Me.enabled,se=Me.autoUpdate,ee=Me.needsUpdate,te=Me.type;Qe(),et.autoReset=C,Me.enabled=j,Me.autoUpdate=se,Me.needsUpdate=ee,Me.type=te}function xe(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ke(C){let j=C.target;j.removeEventListener("dispose",Ke),nt(j)}function nt(C){_t(C),Oe.remove(C)}function _t(C){let j=Oe.get(C).programs;j!==void 0&&(j.forEach(function(se){ne.releaseProgram(se)}),(C.isShaderMaterial||C.isNodeMaterial)&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,se,ee,te,we){j===null&&(j=me);let We=te.isMesh&&te.matrixWorld.determinantAffine()<0,Se=Uu(C,j,se,ee,te);ae.setMaterial(ee,We);let Fe=se.index,$e=1;if(ee.wireframe===!0){if(Fe=X.getWireframeAttribute(se),Fe===void 0)return;$e=2}let it=se.drawRange,ht=se.attributes.position,qe=it.start*$e,lt=(it.start+it.count)*$e;we!==null&&(qe=Math.max(qe,we.start*$e),lt=Math.min(lt,(we.start+we.count)*$e)),Fe!==null?(qe=Math.max(qe,0),lt=Math.min(lt,Fe.count)):ht!=null&&(qe=Math.max(qe,0),lt=Math.min(lt,ht.count));let xt=lt-qe;if(xt<0||xt===1/0)return;_e.setup(te,ee,Se,se,Fe);let Dt,Et=oe;if(Fe!==null&&(Dt=b.get(Fe),Et=he,Et.setIndex(Dt)),te.isMesh)ee.wireframe===!0?(ae.setLineWidth(ee.wireframeLinewidth*Le()),Et.setMode(Q.LINES)):Et.setMode(Q.TRIANGLES);else if(te.isLine){let Wt=ee.linewidth;Wt===void 0&&(Wt=1),ae.setLineWidth(Wt*Le()),te.isLineSegments?Et.setMode(Q.LINES):te.isLineLoop?Et.setMode(Q.LINE_LOOP):Et.setMode(Q.LINE_STRIP)}else te.isPoints?Et.setMode(Q.POINTS):te.isSprite&&Et.setMode(Q.TRIANGLES);if(te.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Et.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Wt=te._multiDrawStarts,Je=te._multiDrawCounts,ti=te._multiDrawCount,pt=Fe?b.get(Fe).bytesPerElement:1,Rn=Oe.get(ee).currentProgram.getUniforms();for(let si=0;si<ti;si++)Rn.setValue(Q,"_gl_DrawID",si),Et.render(Wt[si]/pt,Je[si])}else if(te.isInstancedMesh)Et.renderInstances(qe,xt,te.count);else if(se.isInstancedBufferGeometry){let Wt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Je=Math.min(se.instanceCount,Wt);Et.renderInstances(qe,xt,Je)}else Et.render(qe,xt)};function Lt(C,j,se,ee){R!==null&&C.isNodeMaterial&&R.setObject(ee,C),Te===!0&&re.setState(C,se,!1),C.transparent===!0&&C.side===Kt&&C.forceSinglePass===!1?(C.side=Jt,C.needsUpdate=!0,lr(C,j,ee),C.side=kn,C.needsUpdate=!0,lr(C,j,ee),C.side=Kt):lr(C,j,ee)}this.compile=function(C,j,se=null){se===null&&(se=C),R!==null&&R.renderStart(C,j,se),y=ie.get(se),y.init(j),_.push(y),se.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),C!==se&&C.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),y.setupLights(),R!==null&&R.updateLights(y.state.lightsArray),Ge=this.localClippingEnabled,Te=re.init(this.clippingPlanes,Ge),Te===!0&&re.setGlobalState(this.clippingPlanes,j),R!==null&&Me.render(y.state.shadowsArray,se,j);let ee=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let we=te.material;if(we)if(Array.isArray(we))for(let We=0;We<we.length;We++){let Se=we[We];Lt(Se,se,j,te),ee.add(Se)}else Lt(we,se,j,te),ee.add(we)}),y=_.pop(),R!==null&&R.renderEnd(),ee},this.compileAsync=function(C,j,se=null){let ee=this.compile(C,j,se);return new Promise(te=>{function we(){if(ee.forEach(function(We){let Fe=Oe.get(We).currentProgram;(Fe===void 0||Fe.isReady())&&ee.delete(We)}),ee.size===0){te(C);return}setTimeout(we,10)}tt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ct=null;function zt(C){Ct&&Ct(C)}function di(){Ei.stop()}function tn(){Ei.start()}let Ei=new zg;Ei.setAnimationLoop(zt),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(C){Ct=C,le.setAnimationLoop(C),C===null?Ei.stop():Ei.start()},le.addEventListener("sessionstart",di),le.addEventListener("sessionend",tn),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(C,j);let se=le.enabled===!0&&le.isPresenting===!0,ee=S!==null&&(J===null||se)&&S.begin(T,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(j),j=le.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,j,J),y=ie.get(C,_.length),y.init(j),y.state.textureUnits=Ye.getTextureUnits(),_.push(y),Ae.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Re.setFromArrayCamera(j):De.setFromProjectionMatrix(Ae,yn,j.reversedDepth),Ge=this.localClippingEnabled,Te=re.init(this.clippingPlanes,Ge),w=ge.get(C,M.length),w.init(),M.push(w),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let We=T.xr.getDepthSensingMesh();We!==null&&Cn(We,j,-1/0,T.sortObjects)}Cn(C,j,0,T.sortObjects),w.finish(),R!==null&&R.updateLights(y.state.lightsArray),T.sortObjects===!0&&w.sort(de,Ie),st=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,st&&ze.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),Te===!0&&re.beginShadows();let te=y.state.shadowsArray;if(Me.render(te,C,j),Te===!0&&re.endShadows(),(ee&&S.hasRenderPass())===!1){let We=w.opaque,Se=w.transmissive;if(y.setupLights(),j.isArrayCamera){let Fe=j.cameras;if(Se.length>0)for(let $e=0,it=Fe.length;$e<it;$e++){let ht=Fe[$e];Dn(We,Se,C,ht)}st&&ze.render(C);for(let $e=0,it=Fe.length;$e<it;$e++){let ht=Fe[$e];gn(w,C,ht,ht.viewport)}}else Se.length>0&&Dn(We,Se,C,j),st&&ze.render(C),gn(w,C,j)}J!==null&&G===0&&(Ye.updateMultisampleRenderTarget(J),Ye.updateRenderTargetMipmap(J)),ee&&S.end(T),C.isScene===!0&&C.onAfterRender(T,C,j),_e.resetDefaultState(),H=-1,z=null,_.pop(),_.length>0?(y=_[_.length-1],Ye.setTextureUnits(y.state.textureUnits),Te===!0&&re.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,R!==null&&R.renderEnd()};function Cn(C,j,se,ee){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let We=j.isArrayCamera?Re:De;if(!C.frustumCulled||C.intersectsFrustum(We)){ee&&be.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ae);let Se=$.update(C),Fe=C.material;Fe.visible&&w.push(C,Se,Fe,se,be.z,null,j)}}else if(C.isMesh||C.isLine||C.isPoints){let We=j.isArrayCamera?Re:De;if(!C.frustumCulled||C.intersectsFrustum(We)){let Se=$.update(C),Fe=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),be.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),be.copy(Se.boundingSphere.center)),be.applyMatrix4(C.matrixWorld).applyMatrix4(Ae)),Array.isArray(Fe)){let $e=Se.groups;for(let it=0,ht=$e.length;it<ht;it++){let qe=$e[it],lt=Fe[qe.materialIndex];lt&&lt.visible&&w.push(C,Se,lt,se,be.z,qe,j)}}else Fe.visible&&w.push(C,Se,Fe,se,be.z,null,j)}}}let we=C.children;for(let We=0,Se=we.length;We<Se;We++)Cn(we[We],j,se,ee)}function gn(C,j,se,ee){let{opaque:te,transmissive:we,transparent:We}=C;y.setupLightsView(se),Te===!0&&re.setGlobalState(T.clippingPlanes,se),ee&&ae.viewport(I.copy(ee)),te.length>0&&Li(te,j,se),we.length>0&&Li(we,j,se),We.length>0&&Li(We,j,se),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Dn(C,j,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ee.id]===void 0){let qe=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ee.id]=new $t(1,1,{generateMipmaps:!0,type:qe?hi:qi,minFilter:Bs,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let we=y.state.transmissionRenderTarget[ee.id],We=ee.viewport||I;we.setSize(We.z*T.transmissionResolutionScale,We.w*T.transmissionResolutionScale);let Se=T.getRenderTarget(),Fe=T.getActiveCubeFace(),$e=T.getActiveMipmapLevel();T.setRenderTarget(we),T.getClearColor(L),V=T.getClearAlpha(),V<1&&T.setClearColor(16777215,.5),T.clear(),st&&ze.render(se);let it=T.toneMapping;T.toneMapping=ir;let ht=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),y.setupLightsView(ee),Te===!0&&re.setGlobalState(T.clippingPlanes,ee),Li(C,se,ee),Ye.updateMultisampleRenderTarget(we),Ye.updateRenderTargetMipmap(we),tt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let lt=0,xt=j.length;lt<xt;lt++){let Dt=j[lt],{object:Et,geometry:Wt,material:Je,group:ti}=Dt;if(Je.side===Kt&&Et.layers.test(ee.layers)){let pt=Je.side;Je.side=Jt,Je.needsUpdate=!0,ar(Et,se,ee,Wt,Je,ti),Je.side=pt,Je.needsUpdate=!0,qe=!0}}qe===!0&&(Ye.updateMultisampleRenderTarget(we),Ye.updateRenderTargetMipmap(we))}T.setRenderTarget(Se,Fe,$e),T.setClearColor(L,V),ht!==void 0&&(ee.viewport=ht),T.toneMapping=it}function Li(C,j,se){let ee=j.isScene===!0?j.overrideMaterial:null;for(let te=0,we=C.length;te<we;te++){let We=C[te],{object:Se,geometry:Fe,group:$e}=We,it=We.material;it.allowOverride===!0&&ee!==null&&(it=ee),Se.layers.test(se.layers)&&ar(Se,j,se,Fe,it,$e)}}function ar(C,j,se,ee,te,we){R!==null&&te.isNodeMaterial&&R.setObject(C,te),C.onBeforeRender(T,j,se,ee,te,we),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(T,j,se,ee,C,we),te.transparent===!0&&te.side===Kt&&te.forceSinglePass===!1?(te.side=Jt,te.needsUpdate=!0,T.renderBufferDirect(se,j,ee,te,C,we),te.side=kn,te.needsUpdate=!0,T.renderBufferDirect(se,j,ee,te,C,we),te.side=Kt):T.renderBufferDirect(se,j,ee,te,C,we),C.onAfterRender(T,j,se,ee,te,we)}function as(C){let j=0;for(let se of C)se.texture!==null&&j++;return j}function lr(C,j,se){j.isScene!==!0&&(j=me);let ee=Oe.get(C),te=y.state.lights,we=y.state.shadowsArray,We=te.state.version,Se=ne.getParameters(C,te.state,we,j,se,y.state.lightProbeGridArray),Fe=ne.getProgramCacheKey(Se),$e=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?j.environment:null,ee.fog=j.fog;let it=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=F.get(C.envMap||ee.environment,it),ee.envMapRotation=ee.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",Ke),$e=new Map,ee.programs=$e,ee.programVariants=new Map);let ht=$e.get(Fe);if(ht!==void 0){if(ee.currentProgram===ht&&ee.lightsStateVersion===We)return Rr(C,Se),ht}else Se.uniforms=ne.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,se,Se),C.onBeforeCompile(Se,T),ht=ne.acquireProgram(Se,Fe),$e.set(Fe,ht),ee.uniforms=Se.uniforms;let qe=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=re.uniform),Rr(C,Se),ee.needsLights=Gs(C),ee.lightsStateVersion=We,ee.needsLights&&(qe.ambientLightColor.value=te.state.ambient,qe.sunLights.value=te.state.sun,qe.sunLightShadows.value=te.state.sunShadow,qe.directionalLights.value=te.state.directional,qe.directionalLightShadows.value=te.state.directionalShadow,qe.spotLights.value=te.state.spot,qe.spotLightShadows.value=te.state.spotShadow,qe.rectAreaLights.value=te.state.rectArea,qe.ltc_1.value=te.state.rectAreaLTC1,qe.ltc_2.value=te.state.rectAreaLTC2,qe.pointLights.value=te.state.point,qe.pointLightShadows.value=te.state.pointShadow,qe.hemisphereLights.value=te.state.hemi,qe.sunShadowMatrix.value=te.state.sunShadowMatrix,qe.sunShadowCascade.value=te.state.sunShadowCascade,qe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,qe.spotLightMatrix.value=te.state.spotLightMatrix,qe.spotLightMap.value=te.state.spotLightMap,qe.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=as(y.state.lightProbeGridArray),ee.currentProgram=ht,ee.uniformsList=null,ht}function Zo(C,j,se,ee,te){let we=Oe.get(C),We=we.currentProgram.id+","+ee+","+te,Se=we.programVariants.get(We);return Se===void 0?(Se=lr(C,j,se),we.programVariants.set(We,Se)):(we.currentProgram=Se,we.uniformsList=null,we.outputColorSpace=ee,we.toneMapping=te),Se}function Ze(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=zo.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function Rr(C,j){let se=Oe.get(C);se.outputColorSpace=j.outputColorSpace,se.batching=j.batching,se.batchingColor=j.batchingColor,se.instancing=j.instancing,se.instancingColor=j.instancingColor,se.instancingMorph=j.instancingMorph,se.skinning=j.skinning,se.morphTargets=j.morphTargets,se.morphNormals=j.morphNormals,se.morphColors=j.morphColors,se.morphTargetsCount=j.morphTargetsCount,se.numClippingPlanes=j.numClippingPlanes,se.numIntersection=j.numClipIntersection,se.vertexAlphas=j.vertexAlphas,se.vertexTangents=j.vertexTangents,se.toneMapping=j.toneMapping}function Uu(C,j,se,ee,te){j.isScene!==!0&&(j=me),Ye.resetTextureUnits();let we=j.fog,We=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?j.environment:null,Se=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ut.workingColorSpace,Fe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,$e=F.get(ee.envMap||We,Fe),it=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ht=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!se.morphAttributes.position,lt=!!se.morphAttributes.normal,xt=!!se.morphAttributes.color,Dt=ir;ee.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Dt=T.toneMapping);let Et=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Wt=Et!==void 0?Et.length:0,Je=Oe.get(ee),ti=y.state.lights;if(Te===!0&&(Ge===!0||C!==z)){let yt=C===z&&ee.id===H;re.setState(ee,C,yt)}let pt=!1,Rn=!1;ee.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==ti.state.version||te.isBatchedMesh&&Je.batching===!1||!te.isBatchedMesh&&Je.batching===!0||te.isBatchedMesh&&Je.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Je.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Je.instancing===!1||!te.isInstancedMesh&&Je.instancing===!0||te.isSkinnedMesh&&Je.skinning===!1||!te.isSkinnedMesh&&Je.skinning===!0||te.isInstancedMesh&&Je.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Je.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Je.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Je.instancingMorph===!1&&te.morphTexture!==null||Je.envMap!==$e||ee.fog===!0&&Je.fog!==we||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==re.numPlanes||Je.numIntersection!==re.numIntersection)||Je.vertexAlphas!==it||Je.vertexTangents!==ht||Je.morphTargets!==qe||Je.morphNormals!==lt||Je.morphColors!==xt||Je.morphTargetsCount!==Wt||Je.numLightProbeGrids!==as(y.state.lightProbeGridArray)?pt=!0:(Je.outputColorSpace!==Se||Je.toneMapping!==Dt)&&(Rn=!0):(pt=!0,Je.__version=ee.version);let si=Je.currentProgram;(pt===!0||Rn===!0)&&(si=Rn===!0?Zo(ee,j,te,Se,Dt):lr(ee,j,te),R&&ee.isNodeMaterial&&R.onUpdateProgram(ee,si,Je));let ls=!1,Mn=!1,nn=!1,mt=si.getUniforms(),kt=Je.uniforms;if(ae.useProgram(si.program)&&(ls=!0,Mn=!0,nn=!0),ee.id!==H&&(H=ee.id,Mn=!0),ls||z!==C){ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),mt.setValue(Q,"projectionMatrix",C.projectionMatrix),mt.setValue(Q,"viewMatrix",C.matrixWorldInverse);let Pt=mt.map.cameraPosition;Pt!==void 0&&Pt.setValue(Q,Ve.setFromMatrixPosition(C.matrixWorld)),Xe.logarithmicDepthBuffer&&mt.setValue(Q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&mt.setValue(Q,"isOrthographic",C.isOrthographicCamera===!0),z!==C&&(z=C,Mn=!0,nn=!0)}if(Je.needsLights&&(ti.state.sunShadowMap.length>0&&mt.setValue(Q,"sunShadowMap",ti.state.sunShadowMap,Ye),ti.state.directionalShadowMap.length>0&&mt.setValue(Q,"directionalShadowMap",ti.state.directionalShadowMap,Ye),ti.state.spotShadowMap.length>0&&mt.setValue(Q,"spotShadowMap",ti.state.spotShadowMap,Ye),ti.state.pointShadowMap.length>0&&mt.setValue(Q,"pointShadowMap",ti.state.pointShadowMap,Ye)),te.isSkinnedMesh){mt.setOptional(Q,te,"bindMatrix"),mt.setOptional(Q,te,"bindMatrixInverse");let yt=te.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),mt.setValue(Q,"boneTexture",yt.boneTexture,Ye))}te.isBatchedMesh&&(mt.setOptional(Q,te,"batchingTexture"),mt.setValue(Q,"batchingTexture",te._matricesTexture,Ye),mt.setOptional(Q,te,"batchingIdTexture"),mt.setValue(Q,"batchingIdTexture",te._indirectTexture,Ye),mt.setOptional(Q,te,"batchingColorTexture"),te._colorsTexture!==null&&mt.setValue(Q,"batchingColorTexture",te._colorsTexture,Ye));let pi=se.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&k.update(te,se,si),(Mn||Je.receiveShadow!==te.receiveShadow)&&(Je.receiveShadow=te.receiveShadow,mt.setValue(Q,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&j.environment!==null&&(kt.envMapIntensity.value=j.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=aS()),Mn){if(mt.setValue(Q,"toneMappingExposure",T.toneMappingExposure),Je.needsLights&&Br(kt,nn),we&&ee.fog===!0&&fe.refreshFogUniforms(kt,we),fe.refreshMaterialUniforms(kt,ee,q,K,y.state.transmissionRenderTarget[C.id]),Je.needsLights&&Je.numLightProbeGrids>0){let yt=x,Pt=0;for(let rn of y.state.lightProbeGridArray)rn.texture!==null&&(yt.textures[Pt]=rn.texture,yt.min[Pt]=rn.boundingBox.min,yt.max[Pt]=rn.boundingBox.max,yt.resolution[Pt]=rn.resolution,yt.intensity[Pt]=rn.intensity,Pt++);for(let rn in yt)yt[rn].length=Pt;kt.probesSH.value=yt.textures,kt.probesMin.value=yt.min,kt.probesMax.value=yt.max,kt.probesResolution.value=yt.resolution,kt.probesIntensity.value=yt.intensity}zo.upload(Q,Ze(Je),kt,Ye)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(zo.upload(Q,Ze(Je),kt,Ye),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&mt.setValue(Q,"center",te.center),mt.setValue(Q,"modelViewMatrix",te.modelViewMatrix),mt.setValue(Q,"normalMatrix",te.normalMatrix),mt.setValue(Q,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let yt=ee.uniformsGroups;for(let Pt=0,rn=yt.length;Pt<rn;Pt++){let Ir=yt[Pt];ye.update(Ir,si),ye.bind(Ir,si)}}return si}function Br(C,j){C.ambientLightColor.needsUpdate=j,C.sunLights.needsUpdate=j,C.sunLightShadows.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function Gs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,j,se){let ee=Oe.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Oe.get(C.texture).__webglTexture=j,Oe.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){let se=Oe.get(C);se.__webglFramebuffer=j,se.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,se=0){J=C,O=j,G=se;let ee=null,te=!1,we=!1;if(C){let Se=Oe.get(C);if(Se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(Q.FRAMEBUFFER,Se.__webglFramebuffer),I.copy(C.viewport),U.copy(C.scissor),W=C.scissorTest,ae.viewport(I),ae.scissor(U),ae.setScissorTest(W),H=-1;return}else if(Se.__webglFramebuffer===void 0)Ye.setupRenderTarget(C);else if(Se.__hasExternalTextures)Ye.rebindTextures(C,Oe.get(C.texture).__webglTexture,Oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let it=C.depthTexture;if(Se.__boundDepthTexture!==it){if(it!==null&&Oe.has(it)&&(C.width!==it.image.width||C.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(C)}}let Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(we=!0);let $e=Oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[j])?ee=$e[j][se]:ee=$e[j],te=!0):C.samples>0&&Ye.useMultisampledRTT(C)===!1?ee=Oe.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?ee=$e[se]:ee=$e,I.copy(C.viewport),U.copy(C.scissor),W=C.scissorTest}else I.copy(ue).multiplyScalar(q).round(),U.copy(pe).multiplyScalar(q).round(),W=je;if(se!==0&&(ee=B),ae.bindFramebuffer(Q.FRAMEBUFFER,ee)&&ae.drawBuffers(C,ee),ae.viewport(I),ae.scissor(U),ae.setScissorTest(W),te){let Se=Oe.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se.__webglTexture,se)}else if(we){let Se=j;for(let Fe=0;Fe<C.textures.length;Fe++){let $e=Oe.get(C.textures[Fe]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Fe,$e.__webglTexture,se,Se)}}else if(C!==null&&se!==0){let Se=Oe.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Se.__webglTexture,se)}H=-1};function $o(C){let j=Oe.get(C);return(j.__readFormat!==C.format||j.__readType!==C.type)&&(j.__readFormat=C.format,j.__readType=C.type,j.__formatReadable=Xe.textureFormatReadable(C.format),j.__typeReadable=Xe.textureTypeReadable(C.type)),j}this.readRenderTargetPixels=function(C,j,se,ee,te,we,We,Se=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let $e=ae.getBoundFramebuffer(Q.READ_FRAMEBUFFER);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,Fe);try{let it=C.textures[Se],ht=it.format,qe=it.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Se);let lt=$o(it);if(lt.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-ee&&se>=0&&se<=C.height-te&&Q.readPixels(j,se,ee,te,ve.convert(ht),ve.convert(qe),we)}finally{ae.bindFramebuffer(Q.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,j,se,ee,te,we,We,Se=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(j>=0&&j<=C.width-ee&&se>=0&&se<=C.height-te){let $e=ae.getBoundFramebuffer(Q.READ_FRAMEBUFFER);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,Fe);let it=C.textures[Se],ht=it.format,qe=it.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Se);let lt=$o(it);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,xt),Q.bufferData(Q.PIXEL_PACK_BUFFER,we.byteLength,Q.STREAM_READ),Q.readPixels(j,se,ee,te,ve.convert(ht),ve.convert(qe),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(Q.READ_FRAMEBUFFER,$e);let Dt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await hg(Q,Dt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,xt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,we),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(xt),Q.deleteSync(Dt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,se=0){let ee=Math.pow(2,-se),te=Math.floor(C.image.width*ee),we=Math.floor(C.image.height*ee),We=j!==null?j.x:0,Se=j!==null?j.y:0;Ye.setTexture2D(C,0),ae.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,se,0,0,We,Se,te,we),ae.unbindTexture()},this.copyTextureToTexture=function(C,j,se=null,ee=null,te=0,we=0){let We,Se,Fe,$e,it,ht,qe,lt,xt,Dt=C.isCompressedTexture?C.mipmaps[we]:C.image;if(se!==null)We=se.max.x-se.min.x,Se=se.max.y-se.min.y,Fe=se.isBox3?se.max.z-se.min.z:1,$e=se.min.x,it=se.min.y,ht=se.isBox3?se.min.z:0;else{let mt=Math.pow(2,-te);We=Math.floor(C.width*mt),Se=Math.floor(C.height*mt),C.isDataArrayTexture?Fe=Dt.depth:C.isData3DTexture?Fe=Math.floor(Dt.depth*mt):Fe=1,$e=0,it=0,ht=0}ee!==null?(qe=ee.x,lt=ee.y,xt=ee.z):(qe=0,lt=0,xt=0);let Et=ve.convert(j.format),Wt=ve.convert(j.type),Je;j.isData3DTexture?(Ye.setTexture3D(j,0),Je=Q.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Ye.setTexture2DArray(j,0),Je=Q.TEXTURE_2D_ARRAY):(Ye.setTexture2D(j,0),Je=Q.TEXTURE_2D),ae.activeTexture(Q.TEXTURE0),ae.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,j.flipY),ae.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),ae.pixelStorei(Q.UNPACK_ALIGNMENT,j.unpackAlignment);let ti=ae.getParameter(Q.UNPACK_ROW_LENGTH),pt=ae.getParameter(Q.UNPACK_IMAGE_HEIGHT),Rn=ae.getParameter(Q.UNPACK_SKIP_PIXELS),si=ae.getParameter(Q.UNPACK_SKIP_ROWS),ls=ae.getParameter(Q.UNPACK_SKIP_IMAGES);ae.pixelStorei(Q.UNPACK_ROW_LENGTH,Dt.width),ae.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Dt.height),ae.pixelStorei(Q.UNPACK_SKIP_PIXELS,$e),ae.pixelStorei(Q.UNPACK_SKIP_ROWS,it),ae.pixelStorei(Q.UNPACK_SKIP_IMAGES,ht);let Mn=C.isDataArrayTexture||C.isData3DTexture,nn=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){let mt=Oe.get(C),kt=Oe.get(j),pi=Oe.get(mt.__renderTarget),yt=Oe.get(kt.__renderTarget);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,pi.__webglFramebuffer),ae.bindFramebuffer(Q.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Pt=0;Pt<Fe;Pt++)Mn&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Oe.get(C).__webglTexture,te,ht+Pt),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Oe.get(j).__webglTexture,we,xt+Pt)),Q.blitFramebuffer($e,it,$e+We,it+Se,qe,lt,qe+We,lt+Se,Q.DEPTH_BUFFER_BIT,Q.NEAREST);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ae.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||Oe.has(C)){let mt=Oe.get(C),kt=Oe.get(j);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,D),ae.bindFramebuffer(Q.DRAW_FRAMEBUFFER,N);for(let pi=0;pi<Fe;pi++)Mn?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,mt.__webglTexture,te,ht+pi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,mt.__webglTexture,te),nn?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,kt.__webglTexture,we,xt+pi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,kt.__webglTexture,we),te!==0?Q.blitFramebuffer($e,it,$e+We,it+Se,qe,lt,qe+We,lt+Se,Q.COLOR_BUFFER_BIT,Q.NEAREST):nn?Q.copyTexSubImage3D(Je,we,qe,lt,xt+pi,$e,it,We,Se):Q.copyTexSubImage2D(Je,we,qe,lt,$e,it,We,Se);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ae.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else nn?C.isDataTexture||C.isData3DTexture?Q.texSubImage3D(Je,we,qe,lt,xt,We,Se,Fe,Et,Wt,Dt.data):j.isCompressedArrayTexture?Q.compressedTexSubImage3D(Je,we,qe,lt,xt,Dt.width,Dt.height,Fe,Et,Dt.data):Q.texSubImage3D(Je,we,qe,lt,xt,We,Se,Fe,Et,Wt,Dt):C.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,we,qe,lt,We,Se,Et,Wt,Dt.data):C.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,we,qe,lt,Dt.width,Dt.height,Et,Dt.data):Q.texSubImage2D(Q.TEXTURE_2D,we,qe,lt,We,Se,Et,Wt,Dt);ae.pixelStorei(Q.UNPACK_ROW_LENGTH,ti),ae.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,pt),ae.pixelStorei(Q.UNPACK_SKIP_PIXELS,Rn),ae.pixelStorei(Q.UNPACK_SKIP_ROWS,si),ae.pixelStorei(Q.UNPACK_SKIP_IMAGES,ls),we===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&Q.generateMipmap(Je),ae.unbindTexture()},this.initRenderTarget=function(C){Oe.get(C).__webglFramebuffer===void 0&&Ye.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ye.setTextureCube(C,0):C.isData3DTexture?Ye.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ye.setTexture2DArray(C,0):Ye.setTexture2D(C,0),ae.unbindTexture()},this.resetState=function(){O=0,G=0,J=null,ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}});var pn,lS,td,cS,ns,Qo=Mt(()=>{ri();pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lS=new Ts(-1,1,1,-1,0,1),td=class extends Yt{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}},cS=new td,ns=class{constructor(e){this._mesh=new Pe(cS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Vo,Kg=Mt(()=>{ri();Qo();Vo=class extends pn{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Be}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}}});var Zg,qg=Mt(()=>{Zg='<svg xmlns="http://www.w3.org/2000/svg" width="828" height="192" viewBox="0 0 207 48"><g transform="translate(-4 -4)"><path fill="#1e8f8e" fill-rule="evenodd" d="M23.33 50.37C23.06 50.23 22.61 49.95 22.32 49.73C22.03 49.52 21.19 48.95 20.46 48.47C19.73 47.99 18.63 47.26 18.00 46.84C17.37 46.43 16.62 45.92 16.32 45.70C16.02 45.49 15.15 44.88 14.38 44.34C13.60 43.81 12.32 42.92 11.53 42.37C10.74 41.82 9.88 41.24 9.62 41.08C9.37 40.92 8.47 40.32 7.62 39.74C4.45 37.55 4.36 37.48 4.15 36.83C3.97 36.27 3.96 14.02 4.15 13.54C4.40 12.89 4.76 12.90 5.76 13.61C7.00 14.48 9.32 16.05 11.50 17.50C13.62 18.91 14.26 19.34 15.21 20.03C15.70 20.37 16.46 20.91 16.91 21.21C17.35 21.51 18.06 22.00 18.48 22.30C20.00 23.38 22.94 25.31 23.47 25.57C23.91 25.78 24.44 25.81 24.77 25.65C24.98 25.54 25.45 25.22 28.09 23.41C28.99 22.79 30.14 22.01 30.66 21.67C31.17 21.33 31.80 20.91 32.06 20.73C34.32 19.22 35.29 18.55 36.09 17.97C38.02 16.57 38.50 16.24 39.73 15.43C40.42 14.97 41.40 14.32 41.89 13.98C43.33 13.01 43.89 12.98 44.13 13.88C44.28 14.45 44.17 36.68 44.01 37.04C43.81 37.47 43.50 37.76 42.44 38.46C41.17 39.29 40.45 39.78 39.82 40.23C39.52 40.45 38.82 40.94 38.25 41.32C37.68 41.71 36.97 42.21 36.66 42.44C36.35 42.67 35.71 43.10 35.25 43.40C34.42 43.94 34.25 44.06 32.69 45.11C32.26 45.40 31.68 45.78 31.41 45.95C31.13 46.12 30.55 46.52 30.12 46.84C29.70 47.16 29.08 47.59 28.75 47.81C28.42 48.03 28.03 48.31 27.88 48.44C27.24 48.96 25.14 50.34 24.67 50.55C24.31 50.70 23.86 50.65 23.33 50.37ZM24.75 45.81C24.90 45.74 25.34 45.45 25.73 45.15C26.12 44.86 26.79 44.39 27.23 44.10C27.67 43.81 28.17 43.48 28.34 43.36C28.52 43.24 29.43 42.63 30.37 42.00C31.31 41.38 32.34 40.67 32.65 40.44C32.96 40.21 33.57 39.79 34.00 39.50C34.43 39.21 35.08 38.76 35.44 38.50C35.80 38.24 36.44 37.80 36.86 37.53C40.09 35.43 40.11 35.41 40.19 33.70C40.32 31.02 39.75 30.34 38.30 31.46C37.64 31.96 36.80 32.55 35.72 33.27C35.10 33.68 34.37 34.17 34.09 34.35C33.82 34.54 33.14 34.99 32.58 35.36C32.02 35.73 31.12 36.35 30.58 36.73C27.65 38.82 25.01 40.59 24.64 40.72C23.92 40.96 23.73 40.88 21.55 39.39C19.11 37.73 17.41 36.59 16.56 36.05C16.17 35.80 15.49 35.33 15.06 35.00C14.29 34.42 11.76 32.67 10.77 32.02C10.48 31.84 10.10 31.57 9.92 31.43C8.53 30.32 8.00 30.76 8.00 33.02C8.00 35.02 8.12 35.28 9.45 36.23C10.50 36.97 13.13 38.77 13.50 39.00C14.01 39.31 16.65 41.12 17.62 41.81C20.06 43.55 20.09 43.57 22.50 45.16C23.77 46.00 24.11 46.10 24.75 45.81ZM24.74 35.51C25.06 35.39 25.60 35.04 26.22 34.56C26.43 34.40 26.85 34.10 27.16 33.90C27.47 33.69 28.11 33.24 28.59 32.89C29.07 32.54 30.04 31.88 30.73 31.43C32.33 30.37 34.66 28.80 35.75 28.03C36.21 27.70 37.20 27.02 37.94 26.51C40.15 25.00 40.30 24.75 40.21 22.53C40.13 20.31 39.74 20.22 37.34 21.85C36.69 22.30 35.96 22.78 35.72 22.93C35.48 23.08 35.08 23.34 34.84 23.51C34.60 23.68 33.65 24.34 32.72 24.99C31.79 25.63 30.82 26.32 30.56 26.51C30.30 26.70 29.71 27.10 29.25 27.40C28.79 27.70 28.20 28.09 27.94 28.27C24.10 30.87 24.08 30.88 22.57 29.84C21.12 28.85 20.79 28.62 19.94 27.99C19.44 27.63 18.69 27.11 18.28 26.85C16.85 25.94 12.94 23.28 11.22 22.06C8.12 19.86 8.03 19.88 8.03 22.78C8.03 24.90 8.15 25.18 9.44 25.96C9.66 26.10 10.36 26.56 11.00 27.00C11.64 27.43 12.41 27.95 12.72 28.14C13.03 28.34 13.58 28.72 13.94 29.00C14.30 29.28 14.85 29.67 15.16 29.88C15.47 30.08 16.04 30.46 16.42 30.73C18.13 31.92 19.23 32.66 20.28 33.35C20.90 33.75 21.67 34.27 22.00 34.50C23.48 35.56 24.06 35.77 24.74 35.51Z"></path><path fill="#FFFFFF" fill-rule="evenodd" d="M197.34 37.65C193.81 37.35 190.62 35.61 188.76 32.96C186.06 29.13 185.47 22.86 187.47 19.31C187.62 19.05 187.87 18.58 188.03 18.25C188.99 16.34 190.10 15.23 192.45 13.82C195.21 12.17 200.09 11.92 202.88 13.30C206.38 15.04 207.57 16.17 209.09 19.19C210.00 20.98 210.33 22.43 210.33 24.56C210.33 30.36 207.77 34.57 202.86 36.83C201.67 37.37 198.94 37.78 197.34 37.65ZM175.52 37.43C175.30 37.29 175.12 37.04 174.95 36.62C174.85 36.36 174.84 35.70 174.81 26.53C174.78 15.51 174.82 16.37 174.31 15.91C173.90 15.54 173.91 15.54 170.09 15.50C166.64 15.47 166.59 15.47 166.24 15.33C164.80 14.75 164.75 13.36 166.16 12.99C166.70 12.85 185.60 12.87 186.06 13.01C187.06 13.32 187.26 14.53 186.40 15.12C185.91 15.46 185.86 15.46 182.06 15.50C176.94 15.55 177.34 15.14 177.41 20.16C177.52 28.52 177.48 36.13 177.33 36.50C176.97 37.40 176.13 37.83 175.52 37.43ZM64.00 37.40C63.61 37.23 63.32 36.88 63.18 36.41C63.14 36.30 63.12 32.28 63.12 26.84C63.13 16.21 63.13 16.40 62.66 15.88C62.33 15.52 62.46 15.53 58.62 15.50C54.74 15.46 54.74 15.46 54.20 15.06C53.34 14.44 53.51 13.37 54.52 13.02C55.02 12.85 73.83 12.84 74.39 13.02C75.60 13.39 75.57 14.76 74.34 15.32C74.03 15.47 74.03 15.47 70.44 15.50C66.37 15.54 66.46 15.52 66.11 16.05C65.81 16.48 65.82 16.26 65.86 26.34C65.89 35.14 65.89 35.93 65.79 36.26C65.53 37.15 64.68 37.69 64.00 37.40ZM144.84 37.37C144.54 37.28 144.16 36.91 143.99 36.55C143.83 36.18 143.72 14.74 143.88 13.95C144.25 12.14 146.02 12.26 147.38 14.20C147.96 15.04 148.19 15.35 149.98 17.75C150.53 18.49 151.15 19.35 151.36 19.66C151.57 19.97 151.98 20.52 152.26 20.89C152.55 21.25 153.04 21.93 153.36 22.39C153.68 22.84 154.09 23.42 154.28 23.66C154.47 23.90 154.82 24.39 155.07 24.75C155.32 25.11 155.82 25.80 156.18 26.29C157.44 27.96 158.40 29.29 159.02 30.19C160.35 32.14 160.97 32.12 160.95 30.12C160.84 16.32 160.86 13.95 161.10 13.49C161.60 12.50 162.82 12.46 163.40 13.40C163.64 13.79 163.72 35.59 163.48 36.20C162.86 37.81 161.07 37.57 159.68 35.68C158.52 34.10 158.16 33.61 157.24 32.37C156.74 31.70 156.23 30.98 156.10 30.78C155.97 30.57 155.67 30.17 155.44 29.88C155.21 29.58 154.78 29.01 154.50 28.59C154.21 28.18 153.58 27.31 153.09 26.66C152.60 26.00 152.13 25.35 152.04 25.21C151.95 25.06 151.49 24.43 151.02 23.80C150.54 23.17 149.83 22.21 149.44 21.67C147.66 19.23 147.55 19.10 147.05 19.02C146.50 18.93 146.39 19.35 146.51 21.02C146.68 23.35 146.63 36.09 146.45 36.48C146.13 37.19 145.47 37.55 144.84 37.37ZM71.85 37.29C71.22 37.05 70.92 36.36 71.13 35.59C71.19 35.38 73.08 31.52 73.62 30.50C73.73 30.31 73.95 29.86 74.12 29.50C74.29 29.14 74.51 28.69 74.62 28.50C74.72 28.31 76.48 24.78 78.54 20.66C82.51 12.68 82.46 12.78 82.95 12.54C84.04 11.99 84.53 12.45 85.89 15.28C86.05 15.62 86.29 16.09 86.41 16.31C86.53 16.54 86.75 16.97 86.89 17.28C87.04 17.59 87.26 18.04 87.39 18.28C87.52 18.52 87.75 18.97 87.89 19.28C88.04 19.59 88.26 20.04 88.39 20.28C88.52 20.52 88.75 20.97 88.89 21.28C89.04 21.59 89.26 22.04 89.39 22.28C89.52 22.52 89.75 22.97 89.89 23.28C90.04 23.59 90.26 24.04 90.39 24.28C90.52 24.52 90.75 24.97 90.89 25.28C91.04 25.59 91.26 26.04 91.39 26.28C91.52 26.52 91.75 26.97 91.89 27.28C92.04 27.59 92.26 28.04 92.39 28.28C92.52 28.52 92.75 28.97 92.89 29.28C93.04 29.59 93.26 30.04 93.39 30.28C93.52 30.52 93.75 30.97 93.89 31.28C94.04 31.59 94.26 32.04 94.39 32.28C94.52 32.52 94.73 32.93 94.85 33.19C94.97 33.45 95.19 33.88 95.33 34.16C95.84 35.15 95.94 35.37 96.01 35.71C96.16 36.48 95.84 37.09 95.16 37.28C94.27 37.54 93.52 36.93 92.88 35.44C91.57 32.36 90.81 31.11 90.11 30.91C89.47 30.72 77.26 30.80 76.84 30.99C76.32 31.22 75.91 31.82 75.15 33.44C75.00 33.76 74.82 34.14 74.74 34.28C74.67 34.42 74.39 34.98 74.11 35.52C73.33 37.08 72.68 37.59 71.85 37.29ZM116.62 37.25C115.93 37.04 114.03 35.18 112.12 32.84C111.75 32.40 110.86 31.41 110.13 30.65C108.28 28.69 108.70 28.85 105.17 28.82C100.80 28.79 101.17 28.42 101.12 32.88C101.09 35.12 101.06 36.10 101.00 36.27C100.55 37.70 98.76 37.53 98.44 36.04C98.23 35.09 98.40 14.30 98.61 13.86C98.84 13.41 99.06 13.19 99.50 13.02C99.86 12.87 109.80 12.85 110.90 12.99C114.37 13.43 117.33 15.85 118.09 18.87C119.11 22.95 117.30 26.80 113.82 27.97C113.04 28.23 112.79 28.37 112.66 28.65C112.39 29.23 112.59 29.55 114.34 31.38C114.72 31.77 115.29 32.40 115.60 32.78C115.90 33.15 116.48 33.81 116.87 34.25C117.70 35.17 117.91 35.46 118.00 35.90C118.20 36.77 117.45 37.51 116.62 37.25ZM129.96 37.19C121.66 37.15 122.08 37.21 121.64 35.92C121.48 35.45 121.44 15.16 121.60 14.54C121.88 13.44 122.33 13.05 123.45 12.93C124.71 12.81 138.85 12.89 139.20 13.02C140.13 13.38 140.27 14.57 139.43 15.00C138.99 15.23 138.20 15.25 131.69 15.25C124.25 15.24 124.58 15.19 124.31 16.26C124.19 16.72 124.18 22.52 124.30 22.92C124.59 23.89 124.19 23.84 131.59 23.88C138.46 23.91 138.26 23.90 138.77 24.26C139.44 24.74 139.27 25.77 138.45 26.17C138.09 26.34 138.09 26.34 131.66 26.38C124.48 26.41 124.96 26.38 124.58 26.85C124.24 27.26 124.22 27.44 124.22 30.56C124.22 33.75 124.24 33.91 124.61 34.32C125.05 34.80 124.64 34.78 132.11 34.79C139.59 34.80 139.25 34.78 139.70 35.26C140.21 35.79 140.07 36.68 139.42 37.01C139.14 37.15 138.28 37.25 137.50 37.23C137.24 37.23 133.85 37.21 129.96 37.19ZM200.41 34.85C202.18 34.48 204.22 33.29 205.22 32.03C206.53 30.38 206.82 29.72 207.32 27.34C208.54 21.43 205.52 16.37 200.03 15.14C199.46 15.01 197.13 15.00 196.41 15.12C195.78 15.22 194.51 15.70 193.50 16.22C191.74 17.11 190.03 19.57 189.30 22.25C189.01 23.28 189.07 26.37 189.40 27.70C190.42 31.81 193.35 34.50 197.31 34.96C197.79 35.02 199.98 34.94 200.41 34.85ZM88.26 28.21C89.08 27.83 88.97 27.24 87.59 24.69C87.47 24.46 87.27 24.07 87.15 23.81C87.03 23.55 86.78 23.04 86.59 22.66C86.40 22.29 86.14 21.74 86.03 21.43C85.91 21.13 85.65 20.56 85.45 20.17C85.26 19.79 84.99 19.24 84.86 18.97C84.44 18.03 83.83 17.31 83.47 17.31C83.07 17.31 81.66 19.92 80.06 23.59C79.90 23.97 79.67 24.45 79.55 24.66C78.07 27.26 78.00 28.14 79.26 28.31C80.24 28.44 87.95 28.35 88.26 28.21ZM110.51 26.09C112.32 25.86 113.56 25.29 114.50 24.27C116.08 22.55 115.95 19.35 114.25 17.63C112.29 15.64 111.19 15.36 105.46 15.39C100.63 15.41 101.16 14.76 101.14 20.70C101.12 25.85 101.11 25.81 101.91 26.09C102.29 26.23 109.43 26.23 110.51 26.09ZM23.79 20.87C23.17 20.72 21.30 19.41 20.99 18.91C20.61 18.29 21.15 17.79 24.84 15.35C27.38 13.68 29.43 12.27 31.34 10.89C32.82 9.82 33.32 9.79 34.65 10.67C36.02 11.58 36.31 11.89 36.31 12.43C36.31 12.98 35.46 13.63 29.72 17.44C27.05 19.21 26.57 19.54 25.78 20.10C24.70 20.87 24.35 21.00 23.79 20.87ZM15.37 15.13C15.11 15.05 14.83 14.88 13.97 14.31C12.18 13.11 12.17 12.67 13.91 11.48C14.87 10.82 16.97 9.42 17.59 9.02C17.90 8.82 18.86 8.15 19.72 7.54C24.66 3.98 24.77 3.94 26.26 4.94C28.47 6.43 28.54 6.89 26.76 8.08C26.39 8.32 25.70 8.81 25.22 9.15C24.41 9.74 23.70 10.24 22.11 11.33C21.78 11.56 21.08 12.03 20.55 12.38C20.02 12.73 19.43 13.13 19.22 13.27C17.07 14.72 16.77 14.90 16.39 15.04C15.96 15.19 15.66 15.21 15.37 15.13Z"></path></g></svg>'});function br(s,{srgb:e=!0,repeat:t=!1,aniso:i=8}={}){let n=new Ss(s);return e&&(n.colorSpace=Zt),n.anisotropy=i,t&&(n.wrapS=n.wrapT=qn),n}function gl(s,e,t,i=4){let n=new Float32Array(s*e),r={},o=(a,l)=>{let c=a+","+l;return c in r||(r[c]=uS()),r[c]};for(let a=0;a<i;a++){let l=t/Math.pow(2,a),c=Math.pow(.5,a);for(let h=0;h<e;h++)for(let u=0;u<s;u++){let f=u/l,A=h/l,m=Math.floor(f),d=Math.floor(A),p=f-m,g=A-d,v=p*p*(3-2*p),E=g*g*(3-2*g),x=o(m+a*97,d),w=o(m+1+a*97,d),y=o(m+a*97,d+1),M=o(m+1+a*97,d+1);n[h*s+u]+=(x+(w-x)*v+(y+(M-y)*v-(x+(w-x)*v))*E)*c}}return n}function $g(){return new Promise(s=>{let e=Zg.replace(/#FFFFFF/gi,"#16114B"),t=new Image;t.onload=()=>{Ps=t,s()},t.onerror=()=>s(),t.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e)})}function nu({w:s=768,height:e=31,circ:t=11.6,livery:i="core",index:n=0}={}){let r=Math.round(s*e/t),[o,a]=Tr(s,r),[l,c]=Tr(s,r),h=r/e;a.fillStyle="#E9E6DF",a.fillRect(0,0,s,r);let u=gl(s>>3,(r>>3)+1,48,4),f=a.getImageData(0,0,s,r),A=f.data;for(let v=0;v<r;v++)for(let E=0;E<s;E++){let x=u[(v>>3)*(s>>3)+(E>>3)]-1,w=(v*s+E)*4,y=Math.pow(v/r,6)*.22;A[w]=Math.max(0,A[w]+x*10-y*120),A[w+1]=Math.max(0,A[w+1]+x*10-y*128),A[w+2]=Math.max(0,A[w+2]+x*9-y*130)}a.putImageData(f,0,0),c.fillStyle="#808080",c.fillRect(0,0,s,r);let m=2.3*h;for(let v=m*.5;v<r;v+=m){a.fillStyle="rgba(60,58,70,.22)",a.fillRect(0,v,s,2),c.fillStyle="#3a3a3a",c.fillRect(0,v-1,s,4);for(let E=0;E<s;E+=14)c.fillStyle="#b0b0b0",c.fillRect(E,v+7,3,3),c.fillRect(E,v-9,3,3)}for(let v=0;v<4;v++){let E=v/4*s+s*.125;a.fillStyle="rgba(60,58,70,.16)",a.fillRect(E,0,2,r),c.fillStyle="#404040",c.fillRect(E-1,0,4,r)}if(i==="core"){a.fillStyle="#16114B",a.fillRect(0,r*.035,s,.7*h),a.fillStyle="#EE7B30",a.fillRect(0,r*.035+.85*h,s,.22*h);let v=gl(128,128,18,3);for(let E=0;E<r*.36;E+=2)for(let x=0;x<s;x+=2){let w=v[(E*.25|0)%128*128+(x>>3)%128],y=Math.min(1,Math.min(E-r*.18,r*.36-E)/(r*.03));E>r*.18&&w>1.02-y*.15&&(a.fillStyle=`rgba(236,242,255,${Math.min(.55,(w-.85)*1.4)*y})`,a.fillRect(x,E,2,2),c.fillStyle=`rgba(200,200,200,${.3*y})`,c.fillRect(x,E,2,2))}if(Ps){let E=15.5*h,x=E*48/207;a.save(),a.translate(s*.5,r*.6),a.rotate(-Math.PI/2),a.drawImage(Ps,-E/2,-x/2,E,x),a.restore()}a.save(),a.translate(s*.22,r*.5),a.rotate(-Math.PI/2),a.fillStyle="#121019",a.font=`600 ${.95*h|0}px Lexend, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText("TRON 3.0",0,0),a.restore(),a.fillStyle="rgba(18,16,25,.75)",a.font=`500 ${.22*h|0}px Lexend, sans-serif`,a.textAlign="left",a.fillText("TRN-3 \xB7 AGENTIC OUTBOUND",s*.57,r*.9),a.fillText("FDE CREW ONLY",s*.57,r*.9+.32*h)}if(i==="booster"){if(a.fillStyle="#16114B",a.fillRect(0,r*.06,s,.55*h),Ps){let v=4.2*h,E=v*48/207;a.save(),a.translate(s*.5,r*.62),a.rotate(-Math.PI/2),a.drawImage(Ps,-v/2,-E/2,v,E),a.restore()}a.fillStyle="#121019",a.font=`600 ${.95*h|0}px Lexend, sans-serif`,a.textAlign="center",a.textBaseline="middle"}let d=i==="core"?.375:.5,p=br(o);p.wrapS=qn,p.offset.x=d;let g=br(l,{srgb:!1});return g.wrapS=qn,g.offset.x=d,{map:p,bump:g}}function e0(){let[s,e]=Tr(512,512);e.fillStyle="#17161c",e.fillRect(0,0,512,512);for(let i=0;i<512;i+=8)for(let n=0;n<512;n+=8){let r=(n+i)/8%2;e.fillStyle=r?"rgba(255,255,255,.035)":"rgba(0,0,0,.25)",e.fillRect(n,i,8,4)}let t=br(s,{repeat:!0});return t.repeat.set(6,2),t}function t0(){let[e,t]=Tr(512,512),[i,n]=Tr(512,512),r=gl(128,128,10,5),o=t.createImageData(512,512),a=n.createImageData(512,512);for(let l=0;l<512;l++)for(let c=0;c<512;c++){let h=r[(l>>2)*128+(c>>2)],u=(l*512+c)*4,f=Math.abs(Math.sin(h*5))*.5+.35;o.data[u]=170+f*50,o.data[u+1]=120+f*45,o.data[u+2]=45+f*20,o.data[u+3]=255;let A=f*255|0;a.data[u]=a.data[u+1]=a.data[u+2]=A,a.data[u+3]=255}return t.putImageData(o,0,0),n.putImageData(a,0,0),{map:br(e,{repeat:!0}),bump:br(i,{srgb:!1,repeat:!0})}}function i0(){let[e,t]=Tr(2048,2048),[i,n]=Tr(2048,2048);t.fillStyle="#1b1a22",t.fillRect(0,0,2048,2048);let r=gl(256,256,40,5),o=t.getImageData(0,0,2048,2048),a=n.createImageData(2048,2048);for(let h=0;h<2048;h++)for(let u=0;u<2048;u++){let f=r[(h>>3)*256+(u>>3)],A=(h*2048+u)*4;o.data[A]+=(f-1)*12,o.data[A+1]+=(f-1)*11,o.data[A+2]+=(f-1)*14;let m=70+Math.max(0,Math.min(1,(f-.85)*2.2))*140;a.data[A]=a.data[A+1]=a.data[A+2]=Math.max(20,Math.min(255,m)),a.data[A+3]=255}t.putImageData(o,0,0),n.putImageData(a,0,0),t.strokeStyle="rgba(0,0,0,.45)",t.lineWidth=3;for(let h=0;h<=2048;h+=2048/16)t.beginPath(),t.moveTo(h,0),t.lineTo(h,2048),t.stroke(),t.beginPath(),t.moveTo(0,h),t.lineTo(2048,h),t.stroke();t.strokeStyle="rgba(255,196,107,.55)",t.lineWidth=6,[.1,.13].forEach(h=>{t.beginPath(),t.arc(2048/2,2048/2,2048*h,0,Math.PI*2),t.stroke()});for(let h=0;h<72;h++){let u=h/72*Math.PI*2;t.save(),t.translate(2048/2+Math.cos(u)*2048*.115,2048/2+Math.sin(u)*2048*.115),t.rotate(u),t.fillStyle=h%2?"rgba(255,196,107,.5)":"rgba(0,0,0,0)",t.fillRect(-6,-26,12,52),t.restore()}if(Ps){t.globalAlpha=.28;let h=2048*.36,u=h*48/207;t.drawImage(Ps,2048*.5-h/2,2048*.72,h,u),t.globalAlpha=1}let l=br(e),c=br(i,{srgb:!1});return{map:l,rough:c}}function n0(){let[e,t]=Tr(256,256),i=gl(64,64,10,4),n=t.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=o/256-.5,l=r/256-.5,c=Math.sqrt(a*a+l*l)*2,h=i[(r>>2)*64+(o>>2)],u=Math.max(0,1-c)**1.8*(.55+.45*Math.min(1,Math.max(0,h-.3)*1.4)),f=(r*256+o)*4;n.data[f]=n.data[f+1]=n.data[f+2]=255,n.data[f+3]=u*255}return t.putImageData(n,0,0),br(e,{srgb:!1})}function r0(){let[e,t]=Tr(128,128),i=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.12,"rgba(255,240,220,.85)"),i.addColorStop(.4,"rgba(255,200,140,.18)"),i.addColorStop(1,"rgba(255,180,120,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),br(e,{srgb:!1})}var Tr,uS,Ps,Ml=Mt(()=>{ri();qg();Tr=(s,e)=>{let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]},uS=(s=>()=>(s=s*16807%2147483647)/2147483647)(7);Ps=null});function rs(s,e=64,t=0,i=Math.PI*2){return new Ya(s.map(n=>new Ce(n[0],n[1])),e,t,i)}function o0(s,e,t,i=18){let n=[];for(let r=0;r<=i;r++){let o=r/i;n.push([s+(e-s)*Math.pow(o,.62),-t*o])}return n}function id(s,e,t,i=22,n=.04){let r=[];for(let o=0;o<=i;o++){let a=o/i;r.push([Math.max(n*(1-a),s*Math.sqrt(1-Math.pow(a,1.9))),e+t*Math.pow(a,.92)])}return r.push([0,e+t+.04]),r}var $i,sr,s0,ru,a0=Mt(()=>{ri();Ml();$i=1.85,sr=1.05,s0=$i+sr+.1;ru=class{constructor({envMap:e}={}){this.root=new Bt,this.root.name="rocket",this.thrust={core:0,boosters:[0,0,0,0]};let t=nu({livery:"core"}),i=nu({livery:"plain",height:7,w:512}),n=e0();this.hullMat=new Sn({map:t.map,bumpMap:t.bump,bumpScale:.9,roughness:.42,clearcoat:.45,clearcoatRoughness:.32,sheen:.2,sheenColor:new Be("#d9d3ff")});let r=new Sn({map:i.map,bumpMap:i.bump,bumpScale:.6,roughness:.4,clearcoat:.45,clearcoatRoughness:.3}),o=new Sn({color:"#1a1920",map:n,roughness:.5,metalness:.25,clearcoat:.4,clearcoatRoughness:.4}),a=new vi({color:"#7d766f",metalness:1,roughness:.3});this.bellInner=new vi({color:"#2a201c",metalness:.6,roughness:.45,emissive:new Be("#ff7a2a"),emissiveIntensity:0,side:Jt});let l=new Sn({color:"#EEEBE5",roughness:.36,clearcoat:.55,clearcoatRoughness:.25,side:Kt}),c=new Sn({color:"#E2652A",roughness:.38,clearcoat:.7,clearcoatRoughness:.2,sheen:.4,sheenColor:new Be("#ffb960")});this.materials=[this.hullMat,r,o,a,this.bellInner,l,c];let h=new Bt;this.core=h,this.root.add(h),h.add(new Pe(rs([[$i+.14,0],[$i+.14,.32],[$i+.02,1.05],[$i,3.02]],96),o));let u=new Pe(new ci($i,$i,31,128,1,!0),this.hullMat);u.position.y=18.5,h.add(u);let f=new Pe(new ci($i,$i,4,96,1,!0),o);f.position.y=36,h.add(f);let A=new Pe(new ci($i,$i,7,96,1,!0),r);A.position.y=41.5,h.add(A);let m=new Pe(new ni(.24,30.5,.2),r);m.position.set(Math.sin(1.05)*($i+.08),18.6,Math.cos(1.05)*($i+.08)),m.rotation.y=1.05,h.add(m);let d=rs(o0(.24,.6,1.75),40),p=[[0,0]];for(let D=0;D<6;D++)p.push([Math.cos(D/6*Math.PI*2)*1.12,Math.sin(D/6*Math.PI*2)*1.12]);p.forEach(([D,N])=>{let O=new Pe(d,a),G=new Pe(d,this.bellInner);O.position.set(D,.05,N),G.position.copy(O.position),h.add(O,G)});let g=[[$i,44.98],[2.08,45.2],[2.08,49.4],...id(2.08,49.4,6.8).slice(1)];this.fairing=[0,1].map(D=>{let N=new Bt;N.position.set(D?2.08:-2.08,45,0);let O=new Pe(rs(g,64,D?0:Math.PI,Math.PI),l);return O.position.set(D?-2.08:2.08,-45,0),N.add(O),h.add(N),N});let v=new Pe(rs(id(.62,55,1.25),48),c);h.add(v),this.tip=v;let E=new Pe(new ci(2.1,2.1,.5,96,1,!0),o);E.position.y=45.25,h.add(E);let x=t0();x.map.repeat.set(2,2),x.bump.repeat.set(2,2);let w=new Sn({map:x.map,bumpMap:x.bump,bumpScale:1.2,metalness:1,roughness:.38,clearcoat:.3,envMapIntensity:.7});this.payload=new Bt,this.payload.position.y=46,h.add(this.payload);let y=new Pe(new ci(1.3,1.3,3.4,8),w);y.position.y=1.9,this.payload.add(y);let M=new Pe(new ci(1.32,1.32,.18,8),o);M.position.y=3.68,this.payload.add(M),this.prizeMat=new vi({color:"#2a1a08",emissive:new Be("#ffb960"),emissiveIntensity:.4,roughness:.25,metalness:.4});let _=new Pe(new ci(.16,.16,.5,16),this.prizeMat);_.position.set(-.6,3.95,-.4),this.payload.add(_),this.orb=_;let S=new Sn({color:"#1b1f4a",metalness:.6,roughness:.25,clearcoat:1,clearcoatRoughness:.1});[-1,1].forEach(D=>{let N=new Pe(new ni(.08,2.9,1.5),S);N.position.set(D*1.38,1.9,0),this.payload.add(N)});let T=new Pe(rs([[.02,0],[.5,.12],[.85,.34]],32),r);T.position.set(0,3.8,.9),T.rotation.x=.9,this.payload.add(T);let P=new Pe(new ci(1,1.6,.6,32),a);P.position.y=.3,this.payload.add(P),this.boosters=[];let R=[[-1,0],[1,0],[0,1],[0,-1]],B=rs(o0(.26,.66,1.9),40);R.forEach(([D,N],O)=>{let G=nu({livery:"booster",index:O,height:25.8,circ:Math.PI*2*sr,w:512}),J=new Sn({map:G.map,bumpMap:G.bump,bumpScale:.8,roughness:.42,clearcoat:.45,clearcoatRoughness:.32});this.materials.push(J);let H=new Bt;H.position.set(D*s0,0,N*s0);let z=new Bt;H.add(z),z.add(new Pe(rs([[sr+.12,0],[sr+.12,.3],[sr,1.2]],64),o));let I=new Pe(new ci(sr,sr,25.8,96,1,!0),J);I.position.y=14.1,z.add(I),z.add(new Pe(rs(id(sr,27,4.6),64),c));let U=new Pe(B,a),W=new Pe(B,this.bellInner);U.position.y=W.position.y=.05,z.add(U,W),[4.2,25.5].forEach(L=>{let V=new Pe(new ni(.5,.35,.5),o);V.position.set(-D*(sr+.05),L,-N*(sr+.05)),z.add(V)}),I.rotation.y=0,this.root.add(H),this.boosters.push({pivot:H,g:z,dir:new Y(D,0,N),sep:0})}),this.root.traverse(D=>{D.isMesh&&(D.castShadow=!0,D.receiveShadow=!0)}),this._v=new Y}setSeparation(e,t){let i=this.boosters[e];if(i.sep===t)return;i.sep=t;let n=.9*t+7*t*t,r=30*t*t,o=i.dir;i.g.position.set(o.x*n,-r,o.z*n),i.g.rotation.set(o.z*.55*Math.pow(t,1.4),t*.6,-o.x*.55*Math.pow(t,1.4)),i.pivot.visible=t<1.6}setFairing(e){let t=Math.pow(Math.min(e,1),1.3),i=Math.max(0,e-1);this.fairing[0].rotation.z=t*1.35+i*1.6,this.fairing[1].rotation.z=-(t*1.35+i*1.6),this.fairing[0].rotation.x=this.fairing[1].rotation.x=i*.9,this.fairing[0].position.x=-2.08-t*7-i*26,this.fairing[1].position.x=2.08+t*7+i*26,this.fairing[0].position.y=this.fairing[1].position.y=45-t*6-i*i*90,this.fairing.forEach(n=>{n.visible=e<2.2}),this.tip.visible=e<.02}setThrust(e,t,i){this.thrust.core=e,this.thrust.boosters=t;let n=1+.06*Math.sin(i*43)+.04*Math.sin(i*71);this.bellInner.emissiveIntensity=Math.min(6,4.5*Math.max(e,...t)*n)}setPrizeGlow(e){this.prizeMat.emissiveIntensity=e}nozzle(e,t){return e==="core"?this.core.localToWorld(t.set(0,-1.75,0)):this.boosters[e].g.localToWorld(t.set(0,-1.9,0))}boosterVisible(e){return this.boosters[e].pivot.visible&&this.boosters[e].sep<.15}}});function fS(){var s=Object.create(null);function e(n,r){var o=n.id,a=n.name,l=n.dependencies;l===void 0&&(l=[]);var c=n.init;c===void 0&&(c=function(){});var h=n.getTransferables;if(h===void 0&&(h=null),!s[o])try{l=l.map(function(f){return f&&f.isWorkerModule&&(e(f,function(A){if(A instanceof Error)throw A}),f=s[f.id].value),f}),c=i("<"+a+">.init",c),h&&(h=i("<"+a+">.getTransferables",h));var u=null;typeof c=="function"?u=c.apply(void 0,l):console.error("worker module init function failed to rehydrate"),s[o]={id:o,value:u,getTransferables:h},r(u)}catch(f){f&&f.noLog||console.error(f),r(f)}}function t(n,r){var o,a=n.id,l=n.args;(!s[a]||typeof s[a].value!="function")&&r(new Error("Worker module "+a+": not found or its 'init' did not return a function"));try{var c=(o=s[a]).value.apply(o,l);c&&typeof c.then=="function"?c.then(h,function(u){return r(u instanceof Error?u:new Error(""+u))}):h(c)}catch(u){r(u)}function h(u){try{var f=s[a].getTransferables&&s[a].getTransferables(u);(!f||!Array.isArray(f)||!f.length)&&(f=void 0),r(u,f)}catch(A){console.error(A),r(A)}}}function i(n,r){var o=void 0;self.troikaDefine=function(l){return o=l};var a=URL.createObjectURL(new Blob(["/** "+n.replace(/\*/g,"")+` **/

troikaDefine(
`+r+`
)`],{type:"application/javascript"}));try{importScripts(a)}catch(l){console.error(l)}return URL.revokeObjectURL(a),delete self.troikaDefine,o}self.addEventListener("message",function(n){var r=n.data,o=r.messageId,a=r.action,l=r.data;try{a==="registerModule"&&e(l,function(c){c instanceof Error?postMessage({messageId:o,success:!1,error:c.message}):postMessage({messageId:o,success:!0,result:{isCallable:typeof c=="function"}})}),a==="callModule"&&t(l,function(c,h){c instanceof Error?postMessage({messageId:o,success:!1,error:c.message}):postMessage({messageId:o,success:!0,result:c},h||void 0)})}catch(c){postMessage({messageId:o,success:!1,error:c.stack})}})}function AS(s){var e=function(){for(var t=[],i=arguments.length;i--;)t[i]=arguments[i];return e._getInitResult().then(function(n){if(typeof n=="function")return n.apply(void 0,t);throw new Error("Worker module function was called but `init` did not return a callable function")})};return e._getInitResult=function(){var t=s.dependencies,i=s.init;t=Array.isArray(t)?t.map(function(r){return r&&(r=r.onMainThread||r,r._getInitResult&&(r=r._getInitResult())),r}):[];var n=Promise.all(t).then(function(r){return i.apply(null,r)});return e._getInitResult=function(){return n},n},e}function Ns(s){if((!s||typeof s.init!="function")&&!nd)throw new Error("requires `options.init` function");var e=s.dependencies,t=s.init,i=s.getTransferables,n=s.workerId,r=AS(s);n==null&&(n="#default");var o="workerModule"+ ++dS,a=s.name||o,l=null;e=e&&e.map(function(h){return typeof h=="function"&&!h.workerModuleData&&(nd=!0,h=Ns({workerId:n,name:"<"+a+"> function dependency: "+h.name,init:`function(){return (
`+su(h)+`
)}`}),nd=!1),h&&h.workerModuleData&&(h=h.workerModuleData),h});function c(){for(var h=[],u=arguments.length;u--;)h[u]=arguments[u];if(!c0())return r.apply(void 0,h);if(!l){l=l0(n,"registerModule",c.workerModuleData);var f=function(){l=null,xl[n].delete(f)};(xl[n]||(xl[n]=new Set)).add(f)}return l.then(function(A){var m=A.isCallable;if(m)return l0(n,"callModule",{id:o,args:h});throw new Error("Worker module function was called but `init` did not return a callable function")})}return c.workerModuleData={isWorkerModule:!0,id:o,name:a,dependencies:e,init:su(t),getTransferables:i&&su(i)},c.onMainThread=r,c}function h0(s){xl[s]&&xl[s].forEach(function(e){e()}),vl[s]&&(vl[s].terminate(),delete vl[s])}function su(s){var e=s.toString();return!/^function/.test(e)&&/^\w+\s*\(/.test(e)&&(e="function "+e),e}function mS(s){var e=vl[s];if(!e){var t=su(fS);e=vl[s]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+s.replace(/\*/g,"")+` **/

;(`+t+")()"],{type:"application/javascript"}))),e.onmessage=function(i){var n=i.data,r=n.messageId,o=rd[r];if(!o)throw new Error("WorkerModule response with empty or unknown messageId");delete rd[r],o(n)}}return e}function l0(s,e,t){return new Promise(function(i,n){var r=++pS;rd[r]=function(o){o.success?i(o.result):n(new Error("Error in worker "+e+" call: "+o.error))},mS(s).postMessage({messageId:r,action:e,data:t})})}var c0,dS,pS,nd,vl,xl,rd,u0=Mt(()=>{c0=function(){var s=!1;if(typeof window<"u"&&typeof window.document<"u")try{var e=new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"})));e.terminate(),s=!0}catch(t){typeof process<"u",console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+t.message+"]")}return c0=function(){return s},s},dS=0,pS=0,nd=!1,vl=Object.create(null),xl=Object.create(null),rd=Object.create(null)});function sd(){var s=(function(e){function t(H,z,I,U,W,L,V,Z){var K=1-V;Z.x=K*K*H+2*K*V*I+V*V*W,Z.y=K*K*z+2*K*V*U+V*V*L}function i(H,z,I,U,W,L,V,Z,K,q){var de=1-K;q.x=de*de*de*H+3*de*de*K*I+3*de*K*K*W+K*K*K*V,q.y=de*de*de*z+3*de*de*K*U+3*de*K*K*L+K*K*K*Z}function n(H,z){for(var I=/([MLQCZ])([^MLQCZ]*)/g,U,W,L,V,Z;U=I.exec(H);){var K=U[2].replace(/^\s*|\s*$/g,"").split(/[,\s]+/).map(function(q){return parseFloat(q)});switch(U[1]){case"M":V=W=K[0],Z=L=K[1];break;case"L":(K[0]!==V||K[1]!==Z)&&z("L",V,Z,V=K[0],Z=K[1]);break;case"Q":{z("Q",V,Z,V=K[2],Z=K[3],K[0],K[1]);break}case"C":{z("C",V,Z,V=K[4],Z=K[5],K[0],K[1],K[2],K[3]);break}case"Z":(V!==W||Z!==L)&&z("L",V,Z,W,L);break}}}function r(H,z,I){I===void 0&&(I=16);var U={x:0,y:0};n(H,function(W,L,V,Z,K,q,de,Ie,ue){switch(W){case"L":z(L,V,Z,K);break;case"Q":{for(var pe=L,je=V,De=1;De<I;De++)t(L,V,q,de,Z,K,De/(I-1),U),z(pe,je,U.x,U.y),pe=U.x,je=U.y;break}case"C":{for(var Re=L,Te=V,Ge=1;Ge<I;Ge++)i(L,V,q,de,Ie,ue,Z,K,Ge/(I-1),U),z(Re,Te,U.x,U.y),Re=U.x,Te=U.y;break}}})}var o="precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",a="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}",l=new WeakMap,c={premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1,depth:!1};function h(H,z){var I=H.getContext?H.getContext("webgl",c):H,U=l.get(I);if(!U){let de=function(Re){var Te=L[Re];if(!Te&&(Te=L[Re]=I.getExtension(Re),!Te))throw new Error(Re+" not supported");return Te},Ie=function(Re,Te){var Ge=I.createShader(Te);return I.shaderSource(Ge,Re),I.compileShader(Ge),Ge},ue=function(Re,Te,Ge,Ae){if(!V[Re]){var Ve={},be={},me=I.createProgram();I.attachShader(me,Ie(Te,I.VERTEX_SHADER)),I.attachShader(me,Ie(Ge,I.FRAGMENT_SHADER)),I.linkProgram(me),V[Re]={program:me,transaction:function(Le){I.useProgram(me),Le({setUniform:function(Ue,tt){for(var Xe=[],ae=arguments.length-2;ae-- >0;)Xe[ae]=arguments[ae+2];var et=be[tt]||(be[tt]=I.getUniformLocation(me,tt));I["uniform"+Ue].apply(I,[et].concat(Xe))},setAttribute:function(Ue,tt,Xe,ae,et){var Oe=Ve[Ue];Oe||(Oe=Ve[Ue]={buf:I.createBuffer(),loc:I.getAttribLocation(me,Ue),data:null}),I.bindBuffer(I.ARRAY_BUFFER,Oe.buf),I.vertexAttribPointer(Oe.loc,tt,I.FLOAT,!1,0,0),I.enableVertexAttribArray(Oe.loc),W?I.vertexAttribDivisor(Oe.loc,ae):de("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(Oe.loc,ae),et!==Oe.data&&(I.bufferData(I.ARRAY_BUFFER,et,Xe),Oe.data=et)}})}}}V[Re].transaction(Ae)},pe=function(Re,Te){K++;try{I.activeTexture(I.TEXTURE0+K);var Ge=Z[Re];Ge||(Ge=Z[Re]=I.createTexture(),I.bindTexture(I.TEXTURE_2D,Ge),I.texParameteri(I.TEXTURE_2D,I.TEXTURE_MIN_FILTER,I.NEAREST),I.texParameteri(I.TEXTURE_2D,I.TEXTURE_MAG_FILTER,I.NEAREST)),I.bindTexture(I.TEXTURE_2D,Ge),Te(Ge,K)}finally{K--}},je=function(Re,Te,Ge){var Ae=I.createFramebuffer();q.push(Ae),I.bindFramebuffer(I.FRAMEBUFFER,Ae),I.activeTexture(I.TEXTURE0+Te),I.bindTexture(I.TEXTURE_2D,Re),I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re,0);try{Ge(Ae)}finally{I.deleteFramebuffer(Ae),I.bindFramebuffer(I.FRAMEBUFFER,q[--q.length-1]||null)}},De=function(){L={},V={},Z={},K=-1,q.length=0};var W=typeof WebGL2RenderingContext<"u"&&I instanceof WebGL2RenderingContext,L={},V={},Z={},K=-1,q=[];I.canvas.addEventListener("webglcontextlost",function(Re){De(),Re.preventDefault()},!1),l.set(I,U={gl:I,isWebGL2:W,getExtension:de,withProgram:ue,withTexture:pe,withTextureFramebuffer:je,handleContextLoss:De})}z(U)}function u(H,z,I,U,W,L,V,Z){V===void 0&&(V=15),Z===void 0&&(Z=null),h(H,function(K){var q=K.gl,de=K.withProgram,Ie=K.withTexture;Ie("copy",function(ue,pe){q.texImage2D(q.TEXTURE_2D,0,q.RGBA,W,L,0,q.RGBA,q.UNSIGNED_BYTE,z),de("copy",o,a,function(je){var De=je.setUniform,Re=je.setAttribute;Re("aUV",2,q.STATIC_DRAW,0,new Float32Array([0,0,2,0,0,2])),De("1i","image",pe),q.bindFramebuffer(q.FRAMEBUFFER,Z||null),q.disable(q.BLEND),q.colorMask(V&8,V&4,V&2,V&1),q.viewport(I,U,W,L),q.scissor(I,U,W,L),q.drawArrays(q.TRIANGLES,0,3)})})})}function f(H,z,I){var U=H.width,W=H.height;h(H,function(L){var V=L.gl,Z=new Uint8Array(U*W*4);V.readPixels(0,0,U,W,V.RGBA,V.UNSIGNED_BYTE,Z),H.width=z,H.height=I,u(V,Z,0,0,U,W)})}var A=Object.freeze({__proto__:null,withWebGLContext:h,renderImageData:u,resizeWebGLCanvasWithoutClearing:f});function m(H,z,I,U,W,L){L===void 0&&(L=1);var V=new Uint8Array(H*z),Z=U[2]-U[0],K=U[3]-U[1],q=[];r(I,function(Re,Te,Ge,Ae){q.push({x1:Re,y1:Te,x2:Ge,y2:Ae,minX:Math.min(Re,Ge),minY:Math.min(Te,Ae),maxX:Math.max(Re,Ge),maxY:Math.max(Te,Ae)})}),q.sort(function(Re,Te){return Re.maxX-Te.maxX});for(var de=0;de<H;de++)for(var Ie=0;Ie<z;Ie++){var ue=je(U[0]+Z*(de+.5)/H,U[1]+K*(Ie+.5)/z),pe=Math.pow(1-Math.abs(ue)/W,L)/2;ue<0&&(pe=1-pe),pe=Math.max(0,Math.min(255,Math.round(pe*255))),V[Ie*H+de]=pe}return V;function je(Re,Te){for(var Ge=1/0,Ae=1/0,Ve=q.length;Ve--;){var be=q[Ve];if(be.maxX+Ae<=Re)break;if(Re+Ae>be.minX&&Te-Ae<be.maxY&&Te+Ae>be.minY){var me=g(Re,Te,be.x1,be.y1,be.x2,be.y2);me<Ge&&(Ge=me,Ae=Math.sqrt(Ge))}}return De(Re,Te)&&(Ae=-Ae),Ae}function De(Re,Te){for(var Ge=0,Ae=q.length;Ae--;){var Ve=q[Ae];if(Ve.maxX<=Re)break;var be=Ve.y1>Te!=Ve.y2>Te&&Re<(Ve.x2-Ve.x1)*(Te-Ve.y1)/(Ve.y2-Ve.y1)+Ve.x1;be&&(Ge+=Ve.y1<Ve.y2?1:-1)}return Ge!==0}}function d(H,z,I,U,W,L,V,Z,K,q){L===void 0&&(L=1),Z===void 0&&(Z=0),K===void 0&&(K=0),q===void 0&&(q=0),p(H,z,I,U,W,L,V,null,Z,K,q)}function p(H,z,I,U,W,L,V,Z,K,q,de){L===void 0&&(L=1),K===void 0&&(K=0),q===void 0&&(q=0),de===void 0&&(de=0);for(var Ie=m(H,z,I,U,W,L),ue=new Uint8Array(Ie.length*4),pe=0;pe<Ie.length;pe++)ue[pe*4+de]=Ie[pe];u(V,ue,K,q,H,z,1<<3-de,Z)}function g(H,z,I,U,W,L){var V=W-I,Z=L-U,K=V*V+Z*Z,q=K?Math.max(0,Math.min(1,((H-I)*V+(z-U)*Z)/K)):0,de=H-(I+q*V),Ie=z-(U+q*Z);return de*de+Ie*Ie}var v=Object.freeze({__proto__:null,generate:m,generateIntoCanvas:d,generateIntoFramebuffer:p}),E="precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",x="precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}",w="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}",y=new Float32Array([0,0,2,0,0,2]),M=null,_=!1,S={},T=new WeakMap;function P(H){if(!_&&!N(H))throw new Error("WebGL generation not supported")}function R(H,z,I,U,W,L,V){if(L===void 0&&(L=1),V===void 0&&(V=null),!V&&(V=M,!V)){var Z=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1):typeof document<"u"?document.createElement("canvas"):null;if(!Z)throw new Error("OffscreenCanvas or DOM canvas not supported");V=M=Z.getContext("webgl",{depth:!1})}P(V);var K=new Uint8Array(H*z*4);h(V,function(ue){var pe=ue.gl,je=ue.withTexture,De=ue.withTextureFramebuffer;je("readable",function(Re,Te){pe.texImage2D(pe.TEXTURE_2D,0,pe.RGBA,H,z,0,pe.RGBA,pe.UNSIGNED_BYTE,null),De(Re,Te,function(Ge){D(H,z,I,U,W,L,pe,Ge,0,0,0),pe.readPixels(0,0,H,z,pe.RGBA,pe.UNSIGNED_BYTE,K)})})});for(var q=new Uint8Array(H*z),de=0,Ie=0;de<K.length;de+=4)q[Ie++]=K[de];return q}function B(H,z,I,U,W,L,V,Z,K,q){L===void 0&&(L=1),Z===void 0&&(Z=0),K===void 0&&(K=0),q===void 0&&(q=0),D(H,z,I,U,W,L,V,null,Z,K,q)}function D(H,z,I,U,W,L,V,Z,K,q,de){L===void 0&&(L=1),K===void 0&&(K=0),q===void 0&&(q=0),de===void 0&&(de=0),P(V);var Ie=[];r(I,function(ue,pe,je,De){Ie.push(ue,pe,je,De)}),Ie=new Float32Array(Ie),h(V,function(ue){var pe=ue.gl,je=ue.isWebGL2,De=ue.getExtension,Re=ue.withProgram,Te=ue.withTexture,Ge=ue.withTextureFramebuffer,Ae=ue.handleContextLoss;if(Te("rawDistances",function(Ve,be){(H!==Ve._lastWidth||z!==Ve._lastHeight)&&pe.texImage2D(pe.TEXTURE_2D,0,pe.RGBA,Ve._lastWidth=H,Ve._lastHeight=z,0,pe.RGBA,pe.UNSIGNED_BYTE,null),Re("main",E,x,function(me){var st=me.setAttribute,Le=me.setUniform,Q=!je&&De("ANGLE_instanced_arrays"),Ue=!je&&De("EXT_blend_minmax");st("aUV",2,pe.STATIC_DRAW,0,y),st("aLineSegment",4,pe.DYNAMIC_DRAW,1,Ie),Le.apply(void 0,["4f","uGlyphBounds"].concat(U)),Le("1f","uMaxDistance",W),Le("1f","uExponent",L),Ge(Ve,be,function(tt){pe.enable(pe.BLEND),pe.colorMask(!0,!0,!0,!0),pe.viewport(0,0,H,z),pe.scissor(0,0,H,z),pe.blendFunc(pe.ONE,pe.ONE),pe.blendEquationSeparate(pe.FUNC_ADD,je?pe.MAX:Ue.MAX_EXT),pe.clear(pe.COLOR_BUFFER_BIT),je?pe.drawArraysInstanced(pe.TRIANGLES,0,3,Ie.length/4):Q.drawArraysInstancedANGLE(pe.TRIANGLES,0,3,Ie.length/4)})}),Re("post",o,w,function(me){me.setAttribute("aUV",2,pe.STATIC_DRAW,0,y),me.setUniform("1i","tex",be),pe.bindFramebuffer(pe.FRAMEBUFFER,Z),pe.disable(pe.BLEND),pe.colorMask(de===0,de===1,de===2,de===3),pe.viewport(K,q,H,z),pe.scissor(K,q,H,z),pe.drawArrays(pe.TRIANGLES,0,3)})}),pe.isContextLost())throw Ae(),new Error("webgl context lost")})}function N(H){var z=!H||H===M?S:H.canvas||H,I=T.get(z);if(I===void 0){_=!0;var U=null;try{var W=[97,106,97,61,99,137,118,80,80,118,137,99,61,97,106,97],L=R(4,4,"M8,8L16,8L24,24L16,24Z",[0,0,32,32],24,1,H);I=L&&W.length===L.length&&L.every(function(V,Z){return V===W[Z]}),I||(U="bad trial run results",console.info(W,L))}catch(V){I=!1,U=V.message}U&&console.warn("WebGL SDF generation not supported:",U),_=!1,T.set(z,I)}return I}var O=Object.freeze({__proto__:null,generate:R,generateIntoCanvas:B,generateIntoFramebuffer:D,isSupported:N});function G(H,z,I,U,W,L){W===void 0&&(W=Math.max(U[2]-U[0],U[3]-U[1])/2),L===void 0&&(L=1);try{return R.apply(O,arguments)}catch(V){return console.info("WebGL SDF generation failed, falling back to JS",V),m.apply(v,arguments)}}function J(H,z,I,U,W,L,V,Z,K,q){W===void 0&&(W=Math.max(U[2]-U[0],U[3]-U[1])/2),L===void 0&&(L=1),Z===void 0&&(Z=0),K===void 0&&(K=0),q===void 0&&(q=0);try{return B.apply(O,arguments)}catch(de){return console.info("WebGL SDF generation failed, falling back to JS",de),d.apply(v,arguments)}}return e.forEachPathCommand=n,e.generate=G,e.generateIntoCanvas=J,e.javascript=v,e.pathToLineSegments=r,e.webgl=O,e.webglUtils=A,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return s}var f0=Mt(()=>{});function A0(){var s=(function(e){var t={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},i={},n={};i.L=1,n[1]="L",Object.keys(t).forEach(function(Ae,Ve){i[Ae]=1<<Ve+1,n[i[Ae]]=Ae}),Object.freeze(i);var r=i.LRI|i.RLI|i.FSI,o=i.L|i.R|i.AL,a=i.B|i.S|i.WS|i.ON|i.FSI|i.LRI|i.RLI|i.PDI,l=i.BN|i.RLE|i.LRE|i.RLO|i.LRO|i.PDF,c=i.S|i.WS|i.B|r|i.PDI|l,h=null;function u(){if(!h){h=new Map;var Ae=0;for(var Ve in t)if(t.hasOwnProperty(Ve))for(var be=t[Ve],me="",st=void 0,Le=!1,Q=0,Ue=0;Ue<=be.length+1;Ue+=1){var tt=be[Ue];if(tt!==","&&Ue!==be.length)tt==="+"?(Le=!0,Q=Ae=Q+parseInt(me,36),me=""):me+=tt;else{Le?st=Ae+parseInt(me,36):(Q=Ae=Q+parseInt(me,36),st=Ae),Le=!1,me="",Q=st;for(var Xe=Ae;Xe<st+1;Xe+=1)h.set(Xe,i[Ve])}}}}function f(Ae){return u(),h.get(Ae.codePointAt(0))||i.L}function A(Ae){return n[f(Ae)]}var m={pairs:"14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",canonical:"6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"};function d(Ae,Ve){var be=36,me=0,st=new Map,Le=Ve&&new Map,Q;return Ae.split(",").forEach(function Ue(tt){if(tt.indexOf("+")!==-1)for(var Xe=+tt;Xe--;)Ue(Q);else{Q=tt;var ae=tt.split(">"),et=ae[0],Oe=ae[1];et=String.fromCodePoint(me+=parseInt(et,be)),Oe=String.fromCodePoint(me+=parseInt(Oe,be)),st.set(et,Oe),Ve&&Le.set(Oe,et)}}),{map:st,reverseMap:Le}}var p,g,v;function E(){if(!p){var Ae=d(m.pairs,!0),Ve=Ae.map,be=Ae.reverseMap;p=Ve,g=be,v=d(m.canonical,!1).map}}function x(Ae){return E(),p.get(Ae)||null}function w(Ae){return E(),g.get(Ae)||null}function y(Ae){return E(),v.get(Ae)||null}var M=i.L,_=i.R,S=i.EN,T=i.ES,P=i.ET,R=i.AN,B=i.CS,D=i.B,N=i.S,O=i.ON,G=i.BN,J=i.NSM,H=i.AL,z=i.LRO,I=i.RLO,U=i.LRE,W=i.RLE,L=i.PDF,V=i.LRI,Z=i.RLI,K=i.FSI,q=i.PDI;function de(Ae,Ve){for(var be=125,me=new Uint32Array(Ae.length),st=0;st<Ae.length;st++)me[st]=f(Ae[st]);var Le=new Map;function Q(Vi,In){var Yi=me[Vi];me[Vi]=In,Le.set(Yi,Le.get(Yi)-1),Yi&a&&Le.set(a,Le.get(a)-1),Le.set(In,(Le.get(In)||0)+1),In&a&&Le.set(a,(Le.get(a)||0)+1)}for(var Ue=new Uint8Array(Ae.length),tt=new Map,Xe=[],ae=null,et=0;et<Ae.length;et++)ae||Xe.push(ae={start:et,end:Ae.length-1,level:Ve==="rtl"?1:Ve==="ltr"?0:Ud(et,!1)}),me[et]&D&&(ae.end=et,ae=null);for(var Oe=W|U|I|z|r|q|L|D,Ye=function(Vi){return Vi+(Vi&1?1:2)},F=function(Vi){return Vi+(Vi&1?2:1)},b=0;b<Xe.length;b++){ae=Xe[b];var X=[{_level:ae.level,_override:0,_isolate:0}],$=void 0,ne=0,fe=0,ge=0;Le.clear();for(var ie=ae.start;ie<=ae.end;ie++){var re=me[ie];if($=X[X.length-1],Le.set(re,(Le.get(re)||0)+1),re&a&&Le.set(a,(Le.get(a)||0)+1),re&Oe)if(re&(W|U)){Ue[ie]=$._level;var Me=(re===W?F:Ye)($._level);Me<=be&&!ne&&!fe?X.push({_level:Me,_override:0,_isolate:0}):ne||fe++}else if(re&(I|z)){Ue[ie]=$._level;var ze=(re===I?F:Ye)($._level);ze<=be&&!ne&&!fe?X.push({_level:ze,_override:re&I?_:M,_isolate:0}):ne||fe++}else if(re&r){re&K&&(re=Ud(ie+1,!0)===1?Z:V),Ue[ie]=$._level,$._override&&Q(ie,$._override);var k=(re===Z?F:Ye)($._level);k<=be&&ne===0&&fe===0?(ge++,X.push({_level:k,_override:0,_isolate:1,_isolInitIndex:ie})):ne++}else if(re&q){if(ne>0)ne--;else if(ge>0){for(fe=0;!X[X.length-1]._isolate;)X.pop();var oe=X[X.length-1]._isolInitIndex;oe!=null&&(tt.set(oe,ie),tt.set(ie,oe)),X.pop(),ge--}$=X[X.length-1],Ue[ie]=$._level,$._override&&Q(ie,$._override)}else re&L?(ne===0&&(fe>0?fe--:!$._isolate&&X.length>1&&(X.pop(),$=X[X.length-1])),Ue[ie]=$._level):re&D&&(Ue[ie]=ae.level);else Ue[ie]=$._level,$._override&&re!==G&&Q(ie,$._override)}for(var he=[],ve=null,_e=ae.start;_e<=ae.end;_e++){var ye=me[_e];if(!(ye&l)){var Qe=Ue[_e],le=ye&r,ke=ye===q;ve&&Qe===ve._level?(ve._end=_e,ve._endsWithIsolInit=le):he.push(ve={_start:_e,_end:_e,_level:Qe,_startsWithPDI:ke,_endsWithIsolInit:le})}}for(var Ee=[],xe=0;xe<he.length;xe++){var Ke=he[xe];if(!Ke._startsWithPDI||Ke._startsWithPDI&&!tt.has(Ke._start)){for(var nt=[ve=Ke],_t=void 0;ve&&ve._endsWithIsolInit&&(_t=tt.get(ve._end))!=null;)for(var Lt=xe+1;Lt<he.length;Lt++)if(he[Lt]._start===_t){nt.push(ve=he[Lt]);break}for(var Ct=[],zt=0;zt<nt.length;zt++)for(var di=nt[zt],tn=di._start;tn<=di._end;tn++)Ct.push(tn);for(var Ei=Ue[Ct[0]],Cn=ae.level,gn=Ct[0]-1;gn>=0;gn--)if(!(me[gn]&l)){Cn=Ue[gn];break}var Dn=Ct[Ct.length-1],Li=Ue[Dn],ar=ae.level;if(!(me[Dn]&r)){for(var as=Dn+1;as<=ae.end;as++)if(!(me[as]&l)){ar=Ue[as];break}}Ee.push({_seqIndices:Ct,_sosType:Math.max(Cn,Ei)%2?_:M,_eosType:Math.max(ar,Li)%2?_:M})}}for(var lr=0;lr<Ee.length;lr++){var Zo=Ee[lr],Ze=Zo._seqIndices,Rr=Zo._sosType,Uu=Zo._eosType,Br=Ue[Ze[0]]&1?_:M;if(Le.get(J))for(var Gs=0;Gs<Ze.length;Gs++){var $o=Ze[Gs];if(me[$o]&J){for(var C=Rr,j=Gs-1;j>=0;j--)if(!(me[Ze[j]]&l)){C=me[Ze[j]];break}Q($o,C&(r|q)?O:C)}}if(Le.get(S))for(var se=0;se<Ze.length;se++){var ee=Ze[se];if(me[ee]&S)for(var te=se-1;te>=-1;te--){var we=te===-1?Rr:me[Ze[te]];if(we&o){we===H&&Q(ee,R);break}}}if(Le.get(H))for(var We=0;We<Ze.length;We++){var Se=Ze[We];me[Se]&H&&Q(Se,_)}if(Le.get(T)||Le.get(B))for(var Fe=1;Fe<Ze.length-1;Fe++){var $e=Ze[Fe];if(me[$e]&(T|B)){for(var it=0,ht=0,qe=Fe-1;qe>=0&&(it=me[Ze[qe]],!!(it&l));qe--);for(var lt=Fe+1;lt<Ze.length&&(ht=me[Ze[lt]],!!(ht&l));lt++);it===ht&&(me[$e]===T?it===S:it&(S|R))&&Q($e,it)}}if(Le.get(S))for(var xt=0;xt<Ze.length;xt++){var Dt=Ze[xt];if(me[Dt]&S){for(var Et=xt-1;Et>=0&&me[Ze[Et]]&(P|l);Et--)Q(Ze[Et],S);for(xt++;xt<Ze.length&&me[Ze[xt]]&(P|l|S);xt++)me[Ze[xt]]!==S&&Q(Ze[xt],S)}}if(Le.get(P)||Le.get(T)||Le.get(B))for(var Wt=0;Wt<Ze.length;Wt++){var Je=Ze[Wt];if(me[Je]&(P|T|B)){Q(Je,O);for(var ti=Wt-1;ti>=0&&me[Ze[ti]]&l;ti--)Q(Ze[ti],O);for(var pt=Wt+1;pt<Ze.length&&me[Ze[pt]]&l;pt++)Q(Ze[pt],O)}}if(Le.get(S))for(var Rn=0,si=Rr;Rn<Ze.length;Rn++){var ls=Ze[Rn],Mn=me[ls];Mn&S?si===M&&Q(ls,M):Mn&o&&(si=Mn)}if(Le.get(a)){var nn=_|S|R,mt=nn|M,kt=[];{for(var pi=[],yt=0;yt<Ze.length;yt++)if(me[Ze[yt]]&a){var Pt=Ae[Ze[yt]],rn=void 0;if(x(Pt)!==null)if(pi.length<63)pi.push({char:Pt,seqIndex:yt});else break;else if((rn=w(Pt))!==null)for(var Ir=pi.length-1;Ir>=0;Ir--){var Fu=pi[Ir].char;if(Fu===rn||Fu===w(y(Pt))||x(y(Fu))===Pt){kt.push([pi[Ir].seqIndex,yt]),pi.length=Ir;break}}}kt.sort(function(Vi,In){return Vi[0]-In[0]})}for(var Pu=0;Pu<kt.length;Pu++){for(var Sd=kt[Pu],Ul=Sd[0],Nu=Sd[1],Td=!1,Bn=0,Lu=Ul+1;Lu<Nu;Lu++){var bd=Ze[Lu];if(me[bd]&mt){Td=!0;var Cd=me[bd]&nn?_:M;if(Cd===Br){Bn=Cd;break}}}if(Td&&!Bn){Bn=Rr;for(var Ou=Ul-1;Ou>=0;Ou--){var Dd=Ze[Ou];if(me[Dd]&mt){var Rd=me[Dd]&nn?_:M;Rd!==Br?Bn=Rd:Bn=Br;break}}}if(Bn){if(me[Ze[Ul]]=me[Ze[Nu]]=Bn,Bn!==Br){for(var ea=Ul+1;ea<Ze.length;ea++)if(!(me[Ze[ea]]&l)){f(Ae[Ze[ea]])&J&&(me[Ze[ea]]=Bn);break}}if(Bn!==Br){for(var ta=Nu+1;ta<Ze.length;ta++)if(!(me[Ze[ta]]&l)){f(Ae[Ze[ta]])&J&&(me[Ze[ta]]=Bn);break}}}}for(var Ur=0;Ur<Ze.length;Ur++)if(me[Ze[Ur]]&a){for(var Bd=Ur,zu=Ur,ku=Rr,ia=Ur-1;ia>=0;ia--)if(me[Ze[ia]]&l)Bd=ia;else{ku=me[Ze[ia]]&nn?_:M;break}for(var Id=Uu,na=Ur+1;na<Ze.length;na++)if(me[Ze[na]]&(a|l))zu=na;else{Id=me[Ze[na]]&nn?_:M;break}for(var Hu=Bd;Hu<=zu;Hu++)me[Ze[Hu]]=ku===Id?ku:Br;Ur=zu}}}for(var sn=ae.start;sn<=ae.end;sn++){var RM=Ue[sn],Fl=me[sn];if(RM&1?Fl&(M|S|R)&&Ue[sn]++:Fl&_?Ue[sn]++:Fl&(R|S)&&(Ue[sn]+=2),Fl&l&&(Ue[sn]=sn===0?ae.level:Ue[sn-1]),sn===ae.end||f(Ae[sn])&(N|D))for(var Pl=sn;Pl>=0&&f(Ae[Pl])&c;Pl--)Ue[Pl]=ae.level}}return{levels:Ue,paragraphs:Xe};function Ud(Vi,In){for(var Yi=Vi;Yi<Ae.length;Yi++){var Fr=me[Yi];if(Fr&(_|H))return 1;if(Fr&(D|M)||In&&Fr===q)return 0;if(Fr&r){var Fd=BM(Yi);Yi=Fd===-1?Ae.length:Fd}}return 0}function BM(Vi){for(var In=1,Yi=Vi+1;Yi<Ae.length;Yi++){var Fr=me[Yi];if(Fr&D)break;if(Fr&q){if(--In===0)return Yi}else Fr&r&&In++}return-1}}var Ie="14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",ue;function pe(){if(!ue){var Ae=d(Ie,!0),Ve=Ae.map,be=Ae.reverseMap;be.forEach(function(me,st){Ve.set(st,me)}),ue=Ve}}function je(Ae){return pe(),ue.get(Ae)||null}function De(Ae,Ve,be,me){var st=Ae.length;be=Math.max(0,be==null?0:+be),me=Math.min(st-1,me==null?st-1:+me);for(var Le=new Map,Q=be;Q<=me;Q++)if(Ve[Q]&1){var Ue=je(Ae[Q]);Ue!==null&&Le.set(Q,Ue)}return Le}function Re(Ae,Ve,be,me){var st=Ae.length;be=Math.max(0,be==null?0:+be),me=Math.min(st-1,me==null?st-1:+me);var Le=[];return Ve.paragraphs.forEach(function(Q){var Ue=Math.max(be,Q.start),tt=Math.min(me,Q.end);if(Ue<tt){for(var Xe=Ve.levels.slice(Ue,tt+1),ae=tt;ae>=Ue&&f(Ae[ae])&c;ae--)Xe[ae]=Q.level;for(var et=Q.level,Oe=1/0,Ye=0;Ye<Xe.length;Ye++){var F=Xe[Ye];F>et&&(et=F),F<Oe&&(Oe=F|1)}for(var b=et;b>=Oe;b--)for(var X=0;X<Xe.length;X++)if(Xe[X]>=b){for(var $=X;X+1<Xe.length&&Xe[X+1]>=b;)X++;X>$&&Le.push([$+Ue,X+Ue])}}}),Le}function Te(Ae,Ve,be,me){var st=Ge(Ae,Ve,be,me),Le=[].concat(Ae);return st.forEach(function(Q,Ue){Le[Ue]=(Ve.levels[Q]&1?je(Ae[Q]):null)||Ae[Q]}),Le.join("")}function Ge(Ae,Ve,be,me){for(var st=Re(Ae,Ve,be,me),Le=[],Q=0;Q<Ae.length;Q++)Le[Q]=Q;return st.forEach(function(Ue){for(var tt=Ue[0],Xe=Ue[1],ae=Le.slice(tt,Xe+1),et=ae.length;et--;)Le[Xe-et]=ae[et]}),Le}return e.closingToOpeningBracket=w,e.getBidiCharType=f,e.getBidiCharTypeName=A,e.getCanonicalBracket=y,e.getEmbeddingLevels=de,e.getMirroredCharacter=je,e.getMirroredCharactersMap=De,e.getReorderSegments=Re,e.getReorderedIndices=Ge,e.getReorderedString=Te,e.openingToClosingBracket=x,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return s}var d0=Mt(()=>{});function od(s){let e=/^[ \t]*#include +<([\w\d./]+)>/gm;function t(i,n){let r=ct[n];return r?od(r):i}return s.replace(e,t)}function gS(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ti[s&255]+Ti[s>>8&255]+Ti[s>>16&255]+Ti[s>>24&255]+"-"+Ti[e&255]+Ti[e>>8&255]+"-"+Ti[e>>16&15|64]+Ti[e>>24&255]+"-"+Ti[t&63|128]+Ti[t>>8&255]+"-"+Ti[t>>16&255]+Ti[t>>24&255]+Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]).toUpperCase()}function ou(s,e){let t=yS(e),i=p0.get(s);if(i||p0.set(s,i=Object.create(null)),i[t])return new i[t];let n=`_onBeforeCompile${t}`,r=function(c,h){s.onBeforeCompile.call(this,c,h);let u=this.customProgramCacheKey()+"|"+c.vertexShader+"|"+c.fragmentShader,f=m0[u];if(!f){let A=xS(this,c,e,t);f=m0[u]=A}c.vertexShader=f.vertexShader,c.fragmentShader=f.fragmentShader,Ls(c.uniforms,this.uniforms),e.timeUniform&&(c.uniforms[e.timeUniform]={get value(){return Date.now()-MS}}),this[n]&&this[n](c)},o=function(){return a(e.chained?s:s.clone())},a=function(c){let h=Object.create(c,l);return Object.defineProperty(h,"baseMaterial",{value:s}),Object.defineProperty(h,"id",{value:vS++}),h.uuid=gS(),h.uniforms=Ls({},c.uniforms,e.uniforms),h.defines=Ls({},c.defines,e.defines),h.defines[`TROIKA_DERIVED_MATERIAL_${t}`]="",h.extensions=Ls({},c.extensions,e.extensions),h._listeners=void 0,h},l={constructor:{value:o},isDerivedMaterial:{value:!0},type:{get:()=>s.type,set:c=>{s.type=c}},isDerivedFrom:{writable:!0,configurable:!0,value:function(c){let h=this.baseMaterial;return c===h||h.isDerivedMaterial&&h.isDerivedFrom(c)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return s.customProgramCacheKey()+"|"+t}},onBeforeCompile:{get(){return r},set(c){this[n]=c}},copy:{writable:!0,configurable:!0,value:function(c){return s.copy.call(this,c),!s.isShaderMaterial&&!s.isDerivedMaterial&&(Ls(this.extensions,c.extensions),Ls(this.defines,c.defines),Ls(this.uniforms,dn.clone(c.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){let c=new s.constructor;return a(c).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let c=this._depthMaterial;return c||(c=this._depthMaterial=ou(s.isDerivedMaterial?s.getDepthMaterial():new Bo({depthPacking:CA}),e),c.defines.IS_DEPTH_MATERIAL="",c.uniforms=this.uniforms),c}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let c=this._distanceMaterial;return c||(c=this._distanceMaterial=ou(s.isDerivedMaterial?s.getDistanceMaterial():new Io,e),c.defines.IS_DISTANCE_MATERIAL="",c.uniforms=this.uniforms),c}},dispose:{writable:!0,configurable:!0,value(){let{_depthMaterial:c,_distanceMaterial:h}=this;c&&c.dispose(),h&&h.dispose(),s.dispose.call(this)}}};return i[t]=o,new o}function xS(s,{vertexShader:e,fragmentShader:t},i,n){let{vertexDefs:r,vertexMainIntro:o,vertexMainOutro:a,vertexTransform:l,fragmentDefs:c,fragmentMainIntro:h,fragmentMainOutro:u,fragmentColorTransform:f,customRewriter:A,timeUniform:m}=i;if(r=r||"",o=o||"",a=a||"",c=c||"",h=h||"",u=u||"",(l||A)&&(e=od(e)),(f||A)&&(t=t.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),t=od(t)),A){let d=A({vertexShader:e,fragmentShader:t});e=d.vertexShader,t=d.fragmentShader}if(f){let d=[];t=t.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,p=>(d.push(p),"")),u=`${f}
${d.join(`
`)}
${u}`}if(m){let d=`
uniform float ${m};
`;r=d+r,c=d+c}return l&&(e=`vec3 troika_position_${n};
vec3 troika_normal_${n};
vec2 troika_uv_${n};
${e}
`,r=`${r}
void troikaVertexTransform${n}() {
  vec3 position = troika_position_${n};
  vec3 normal = troika_normal_${n};
  vec2 uv = troika_uv_${n};
  ${l}
  troika_position_${n} = position;
  troika_normal_${n} = normal;
  troika_uv_${n} = uv;
}
`,o=`
troika_position_${n} = vec3(position);
troika_normal_${n} = vec3(normal);
troika_uv_${n} = vec2(uv);
troikaVertexTransform${n}();
${o}
`,e=e.replace(/\b(position|normal|uv)\b/g,(d,p,g,v)=>/\battribute\s+vec[23]\s+$/.test(v.substr(0,g))?p:`troika_${p}_${n}`),s.map&&s.map.channel>0||(e=e.replace(/\bMAP_UV\b/g,`troika_uv_${n}`))),e=g0(e,n,r,o,a),t=g0(t,n,c,h,u),{vertexShader:e,fragmentShader:t}}function g0(s,e,t,i,n){return(i||n||t)&&(s=s.replace(ad,`
${t}
void troikaOrigMain${e}() {`),s+=`
void main() {
  ${i}
  troikaOrigMain${e}();
  ${n}
}`),s}function _S(s,e){return s==="uniforms"?void 0:typeof e=="function"?e.toString():e}function yS(s){let e=JSON.stringify(s,_S),t=M0.get(e);return t==null&&M0.set(e,t=++ES),t}var ad,Ti,Ls,MS,p0,m0,vS,ES,M0,v0=Mt(()=>{ri();ad=/\bvoid\s+main\s*\(\s*\)\s*{/g;Ti=[];for(let s=0;s<256;s++)Ti[s]=(s<16?"0":"")+s.toString(16);Ls=Object.assign||function(){let s=arguments[0];for(let e=1,t=arguments.length;e<t;e++){let i=arguments[e];if(i)for(let n in i)Object.prototype.hasOwnProperty.call(i,n)&&(s[n]=i[n])}return s},MS=Date.now(),p0=new WeakMap,m0=new Map,vS=1e10;ES=0,M0=new Map});function wS(){return typeof window>"u"&&(self.window=self),(function(s){var e={parse:function(n){var r=e._bin,o=new Uint8Array(n);if(r.readASCII(o,0,4)=="ttcf"){var a=4;r.readUshort(o,a),a+=2,r.readUshort(o,a),a+=2;var l=r.readUint(o,a);a+=4;for(var c=[],h=0;h<l;h++){var u=r.readUint(o,a);a+=4,c.push(e._readFont(o,u))}return c}return[e._readFont(o,0)]},_readFont:function(n,r){var o=e._bin,a=r;o.readFixed(n,r),r+=4;var l=o.readUshort(n,r);r+=2,o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2;for(var c=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],h={_data:n,_offset:a},u={},f=0;f<l;f++){var A=o.readASCII(n,r,4);r+=4,o.readUint(n,r),r+=4;var m=o.readUint(n,r);r+=4;var d=o.readUint(n,r);r+=4,u[A]={offset:m,length:d}}for(f=0;f<c.length;f++){var p=c[f];u[p]&&(h[p.trim()]=e[p.trim()].parse(n,u[p].offset,u[p].length,h))}return h},_tabOffset:function(n,r,o){for(var a=e._bin,l=a.readUshort(n,o+4),c=o+12,h=0;h<l;h++){var u=a.readASCII(n,c,4);c+=4,a.readUint(n,c),c+=4;var f=a.readUint(n,c);if(c+=4,a.readUint(n,c),c+=4,u==r)return f}return 0}};e._bin={readFixed:function(n,r){return(n[r]<<8|n[r+1])+(n[r+2]<<8|n[r+3])/65540},readF2dot14:function(n,r){return e._bin.readShort(n,r)/16384},readInt:function(n,r){return e._bin._view(n).getInt32(r)},readInt8:function(n,r){return e._bin._view(n).getInt8(r)},readShort:function(n,r){return e._bin._view(n).getInt16(r)},readUshort:function(n,r){return e._bin._view(n).getUint16(r)},readUshorts:function(n,r,o){for(var a=[],l=0;l<o;l++)a.push(e._bin.readUshort(n,r+2*l));return a},readUint:function(n,r){return e._bin._view(n).getUint32(r)},readUint64:function(n,r){return 4294967296*e._bin.readUint(n,r)+e._bin.readUint(n,r+4)},readASCII:function(n,r,o){for(var a="",l=0;l<o;l++)a+=String.fromCharCode(n[r+l]);return a},readUnicode:function(n,r,o){for(var a="",l=0;l<o;l++){var c=n[r++]<<8|n[r++];a+=String.fromCharCode(c)}return a},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(n,r,o){var a=e._bin._tdec;return a&&r==0&&o==n.length?a.decode(n):e._bin.readASCII(n,r,o)},readBytes:function(n,r,o){for(var a=[],l=0;l<o;l++)a.push(n[r+l]);return a},readASCIIArray:function(n,r,o){for(var a=[],l=0;l<o;l++)a.push(String.fromCharCode(n[r+l]));return a},_view:function(n){return n._dataView||(n._dataView=n.buffer?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(new Uint8Array(n).buffer))}},e._lctf={},e._lctf.parse=function(n,r,o,a,l){var c=e._bin,h={},u=r;c.readFixed(n,r),r+=4;var f=c.readUshort(n,r);r+=2;var A=c.readUshort(n,r);r+=2;var m=c.readUshort(n,r);return r+=2,h.scriptList=e._lctf.readScriptList(n,u+f),h.featureList=e._lctf.readFeatureList(n,u+A),h.lookupList=e._lctf.readLookupList(n,u+m,l),h},e._lctf.readLookupList=function(n,r,o){var a=e._bin,l=r,c=[],h=a.readUshort(n,r);r+=2;for(var u=0;u<h;u++){var f=a.readUshort(n,r);r+=2;var A=e._lctf.readLookupTable(n,l+f,o);c.push(A)}return c},e._lctf.readLookupTable=function(n,r,o){var a=e._bin,l=r,c={tabs:[]};c.ltype=a.readUshort(n,r),r+=2,c.flag=a.readUshort(n,r),r+=2;var h=a.readUshort(n,r);r+=2;for(var u=c.ltype,f=0;f<h;f++){var A=a.readUshort(n,r);r+=2;var m=o(n,u,l+A,c);c.tabs.push(m)}return c},e._lctf.numOfOnes=function(n){for(var r=0,o=0;o<32;o++)(n>>>o&1)!=0&&r++;return r},e._lctf.readClassDef=function(n,r){var o=e._bin,a=[],l=o.readUshort(n,r);if(r+=2,l==1){var c=o.readUshort(n,r);r+=2;var h=o.readUshort(n,r);r+=2;for(var u=0;u<h;u++)a.push(c+u),a.push(c+u),a.push(o.readUshort(n,r)),r+=2}if(l==2){var f=o.readUshort(n,r);for(r+=2,u=0;u<f;u++)a.push(o.readUshort(n,r)),r+=2,a.push(o.readUshort(n,r)),r+=2,a.push(o.readUshort(n,r)),r+=2}return a},e._lctf.getInterval=function(n,r){for(var o=0;o<n.length;o+=3){var a=n[o],l=n[o+1];if(n[o+2],a<=r&&r<=l)return o}return-1},e._lctf.readCoverage=function(n,r){var o=e._bin,a={};a.fmt=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);return r+=2,a.fmt==1&&(a.tab=o.readUshorts(n,r,l)),a.fmt==2&&(a.tab=o.readUshorts(n,r,3*l)),a},e._lctf.coverageIndex=function(n,r){var o=n.tab;if(n.fmt==1)return o.indexOf(r);if(n.fmt==2){var a=e._lctf.getInterval(o,r);if(a!=-1)return o[a+2]+(r-o[a])}return-1},e._lctf.readFeatureList=function(n,r){var o=e._bin,a=r,l=[],c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=o.readASCII(n,r,4);r+=4;var f=o.readUshort(n,r);r+=2;var A=e._lctf.readFeatureTable(n,a+f);A.tag=u.trim(),l.push(A)}return l},e._lctf.readFeatureTable=function(n,r){var o=e._bin,a=r,l={},c=o.readUshort(n,r);r+=2,c>0&&(l.featureParams=a+c);var h=o.readUshort(n,r);r+=2,l.tab=[];for(var u=0;u<h;u++)l.tab.push(o.readUshort(n,r+2*u));return l},e._lctf.readScriptList=function(n,r){var o=e._bin,a=r,l={},c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=o.readASCII(n,r,4);r+=4;var f=o.readUshort(n,r);r+=2,l[u.trim()]=e._lctf.readScriptTable(n,a+f)}return l},e._lctf.readScriptTable=function(n,r){var o=e._bin,a=r,l={},c=o.readUshort(n,r);r+=2,c>0&&(l.default=e._lctf.readLangSysTable(n,a+c));var h=o.readUshort(n,r);r+=2;for(var u=0;u<h;u++){var f=o.readASCII(n,r,4);r+=4;var A=o.readUshort(n,r);r+=2,l[f.trim()]=e._lctf.readLangSysTable(n,a+A)}return l},e._lctf.readLangSysTable=function(n,r){var o=e._bin,a={};o.readUshort(n,r),r+=2,a.reqFeature=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);return r+=2,a.features=o.readUshorts(n,r,l),a},e.CFF={},e.CFF.parse=function(n,r,o){var a=e._bin;(n=new Uint8Array(n.buffer,r,o))[r=0],n[++r],n[++r],n[++r],r++;var l=[];r=e.CFF.readIndex(n,r,l);for(var c=[],h=0;h<l.length-1;h++)c.push(a.readASCII(n,r+l[h],l[h+1]-l[h]));r+=l[l.length-1];var u=[];r=e.CFF.readIndex(n,r,u);var f=[];for(h=0;h<u.length-1;h++)f.push(e.CFF.readDict(n,r+u[h],r+u[h+1]));r+=u[u.length-1];var A=f[0],m=[];r=e.CFF.readIndex(n,r,m);var d=[];for(h=0;h<m.length-1;h++)d.push(a.readASCII(n,r+m[h],m[h+1]-m[h]));if(r+=m[m.length-1],e.CFF.readSubrs(n,r,A),A.CharStrings){r=A.CharStrings,m=[],r=e.CFF.readIndex(n,r,m);var p=[];for(h=0;h<m.length-1;h++)p.push(a.readBytes(n,r+m[h],m[h+1]-m[h]));A.CharStrings=p}if(A.ROS){r=A.FDArray;var g=[];for(r=e.CFF.readIndex(n,r,g),A.FDArray=[],h=0;h<g.length-1;h++){var v=e.CFF.readDict(n,r+g[h],r+g[h+1]);e.CFF._readFDict(n,v,d),A.FDArray.push(v)}r+=g[g.length-1],r=A.FDSelect,A.FDSelect=[];var E=n[r];if(r++,E!=3)throw E;var x=a.readUshort(n,r);for(r+=2,h=0;h<x+1;h++)A.FDSelect.push(a.readUshort(n,r),n[r+2]),r+=3}return A.Encoding&&(A.Encoding=e.CFF.readEncoding(n,A.Encoding,A.CharStrings.length)),A.charset&&(A.charset=e.CFF.readCharset(n,A.charset,A.CharStrings.length)),e.CFF._readFDict(n,A,d),A},e.CFF._readFDict=function(n,r,o){var a;for(var l in r.Private&&(a=r.Private[1],r.Private=e.CFF.readDict(n,a,a+r.Private[0]),r.Private.Subrs&&e.CFF.readSubrs(n,a+r.Private.Subrs,r.Private)),r)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(l)!=-1&&(r[l]=o[r[l]-426+35])},e.CFF.readSubrs=function(n,r,o){var a=e._bin,l=[];r=e.CFF.readIndex(n,r,l);var c,h=l.length;c=h<1240?107:h<33900?1131:32768,o.Bias=c,o.Subrs=[];for(var u=0;u<l.length-1;u++)o.Subrs.push(a.readBytes(n,r+l[u],l[u+1]-l[u]))},e.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],e.CFF.glyphByUnicode=function(n,r){for(var o=0;o<n.charset.length;o++)if(n.charset[o]==r)return o;return-1},e.CFF.glyphBySE=function(n,r){return r<0||r>255?-1:e.CFF.glyphByUnicode(n,e.CFF.tableSE[r])},e.CFF.readEncoding=function(n,r,o){e._bin;var a=[".notdef"],l=n[r];if(r++,l!=0)throw"error: unknown encoding format: "+l;var c=n[r];r++;for(var h=0;h<c;h++)a.push(n[r+h]);return a},e.CFF.readCharset=function(n,r,o){var a=e._bin,l=[".notdef"],c=n[r];if(r++,c==0)for(var h=0;h<o;h++){var u=a.readUshort(n,r);r+=2,l.push(u)}else{if(c!=1&&c!=2)throw"error: format: "+c;for(;l.length<o;){u=a.readUshort(n,r),r+=2;var f=0;for(c==1?(f=n[r],r++):(f=a.readUshort(n,r),r+=2),h=0;h<=f;h++)l.push(u),u++}}return l},e.CFF.readIndex=function(n,r,o){var a=e._bin,l=a.readUshort(n,r)+1,c=n[r+=2];if(r++,c==1)for(var h=0;h<l;h++)o.push(n[r+h]);else if(c==2)for(h=0;h<l;h++)o.push(a.readUshort(n,r+2*h));else if(c==3)for(h=0;h<l;h++)o.push(16777215&a.readUint(n,r+3*h-1));else if(l!=1)throw"unsupported offset size: "+c+", count: "+l;return(r+=l*c)-1},e.CFF.getCharString=function(n,r,o){var a=e._bin,l=n[r],c=n[r+1];n[r+2],n[r+3],n[r+4];var h=1,u=null,f=null;l<=20&&(u=l,h=1),l==12&&(u=100*l+c,h=2),21<=l&&l<=27&&(u=l,h=1),l==28&&(f=a.readShort(n,r+1),h=3),29<=l&&l<=31&&(u=l,h=1),32<=l&&l<=246&&(f=l-139,h=1),247<=l&&l<=250&&(f=256*(l-247)+c+108,h=2),251<=l&&l<=254&&(f=256*-(l-251)-c-108,h=2),l==255&&(f=a.readInt(n,r+1)/65535,h=5),o.val=f??"o"+u,o.size=h},e.CFF.readCharString=function(n,r,o){for(var a=r+o,l=e._bin,c=[];r<a;){var h=n[r],u=n[r+1];n[r+2],n[r+3],n[r+4];var f=1,A=null,m=null;h<=20&&(A=h,f=1),h==12&&(A=100*h+u,f=2),h!=19&&h!=20||(A=h,f=2),21<=h&&h<=27&&(A=h,f=1),h==28&&(m=l.readShort(n,r+1),f=3),29<=h&&h<=31&&(A=h,f=1),32<=h&&h<=246&&(m=h-139,f=1),247<=h&&h<=250&&(m=256*(h-247)+u+108,f=2),251<=h&&h<=254&&(m=256*-(h-251)-u-108,f=2),h==255&&(m=l.readInt(n,r+1)/65535,f=5),c.push(m??"o"+A),r+=f}return c},e.CFF.readDict=function(n,r,o){for(var a=e._bin,l={},c=[];r<o;){var h=n[r],u=n[r+1];n[r+2],n[r+3],n[r+4];var f=1,A=null,m=null;if(h==28&&(m=a.readShort(n,r+1),f=3),h==29&&(m=a.readInt(n,r+1),f=5),32<=h&&h<=246&&(m=h-139,f=1),247<=h&&h<=250&&(m=256*(h-247)+u+108,f=2),251<=h&&h<=254&&(m=256*-(h-251)-u-108,f=2),h==255)throw m=a.readInt(n,r+1)/65535,f=5,"unknown number";if(h==30){var d=[];for(f=1;;){var p=n[r+f];f++;var g=p>>4,v=15&p;if(g!=15&&d.push(g),v!=15&&d.push(v),v==15)break}for(var E="",x=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],w=0;w<d.length;w++)E+=x[d[w]];m=parseFloat(E)}h<=21&&(A=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][h],f=1,h==12&&(A=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][u],f=2)),A!=null?(l[A]=c.length==1?c[0]:c,c=[]):c.push(m),r+=f}return l},e.cmap={},e.cmap.parse=function(n,r,o){n=new Uint8Array(n.buffer,r,o),r=0;var a=e._bin,l={};a.readUshort(n,r),r+=2;var c=a.readUshort(n,r);r+=2;var h=[];l.tables=[];for(var u=0;u<c;u++){var f=a.readUshort(n,r);r+=2;var A=a.readUshort(n,r);r+=2;var m=a.readUint(n,r);r+=4;var d="p"+f+"e"+A,p=h.indexOf(m);if(p==-1){var g;p=l.tables.length,h.push(m);var v=a.readUshort(n,m);v==0?g=e.cmap.parse0(n,m):v==4?g=e.cmap.parse4(n,m):v==6?g=e.cmap.parse6(n,m):v==12?g=e.cmap.parse12(n,m):console.debug("unknown format: "+v,f,A,m),l.tables.push(g)}if(l[d]!=null)throw"multiple tables for one platform+encoding";l[d]=p}return l},e.cmap.parse0=function(n,r){var o=e._bin,a={};a.format=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);r+=2,o.readUshort(n,r),r+=2,a.map=[];for(var c=0;c<l-6;c++)a.map.push(n[r+c]);return a},e.cmap.parse4=function(n,r){var o=e._bin,a=r,l={};l.format=o.readUshort(n,r),r+=2;var c=o.readUshort(n,r);r+=2,o.readUshort(n,r),r+=2;var h=o.readUshort(n,r);r+=2;var u=h/2;l.searchRange=o.readUshort(n,r),r+=2,l.entrySelector=o.readUshort(n,r),r+=2,l.rangeShift=o.readUshort(n,r),r+=2,l.endCount=o.readUshorts(n,r,u),r+=2*u,r+=2,l.startCount=o.readUshorts(n,r,u),r+=2*u,l.idDelta=[];for(var f=0;f<u;f++)l.idDelta.push(o.readShort(n,r)),r+=2;for(l.idRangeOffset=o.readUshorts(n,r,u),r+=2*u,l.glyphIdArray=[];r<a+c;)l.glyphIdArray.push(o.readUshort(n,r)),r+=2;return l},e.cmap.parse6=function(n,r){var o=e._bin,a={};a.format=o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2,a.firstCode=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);r+=2,a.glyphIdArray=[];for(var c=0;c<l;c++)a.glyphIdArray.push(o.readUshort(n,r)),r+=2;return a},e.cmap.parse12=function(n,r){var o=e._bin,a={};a.format=o.readUshort(n,r),r+=2,r+=2,o.readUint(n,r),r+=4,o.readUint(n,r),r+=4;var l=o.readUint(n,r);r+=4,a.groups=[];for(var c=0;c<l;c++){var h=r+12*c,u=o.readUint(n,h+0),f=o.readUint(n,h+4),A=o.readUint(n,h+8);a.groups.push([u,f,A])}return a},e.glyf={},e.glyf.parse=function(n,r,o,a){for(var l=[],c=0;c<a.maxp.numGlyphs;c++)l.push(null);return l},e.glyf._parseGlyf=function(n,r){var o=e._bin,a=n._data,l=e._tabOffset(a,"glyf",n._offset)+n.loca[r];if(n.loca[r]==n.loca[r+1])return null;var c={};if(c.noc=o.readShort(a,l),l+=2,c.xMin=o.readShort(a,l),l+=2,c.yMin=o.readShort(a,l),l+=2,c.xMax=o.readShort(a,l),l+=2,c.yMax=o.readShort(a,l),l+=2,c.xMin>=c.xMax||c.yMin>=c.yMax)return null;if(c.noc>0){c.endPts=[];for(var h=0;h<c.noc;h++)c.endPts.push(o.readUshort(a,l)),l+=2;var u=o.readUshort(a,l);if(l+=2,a.length-l<u)return null;c.instructions=o.readBytes(a,l,u),l+=u;var f=c.endPts[c.noc-1]+1;for(c.flags=[],h=0;h<f;h++){var A=a[l];if(l++,c.flags.push(A),(8&A)!=0){var m=a[l];l++;for(var d=0;d<m;d++)c.flags.push(A),h++}}for(c.xs=[],h=0;h<f;h++){var p=(2&c.flags[h])!=0,g=(16&c.flags[h])!=0;p?(c.xs.push(g?a[l]:-a[l]),l++):g?c.xs.push(0):(c.xs.push(o.readShort(a,l)),l+=2)}for(c.ys=[],h=0;h<f;h++)p=(4&c.flags[h])!=0,g=(32&c.flags[h])!=0,p?(c.ys.push(g?a[l]:-a[l]),l++):g?c.ys.push(0):(c.ys.push(o.readShort(a,l)),l+=2);var v=0,E=0;for(h=0;h<f;h++)v+=c.xs[h],E+=c.ys[h],c.xs[h]=v,c.ys[h]=E}else{var x;c.parts=[];do{x=o.readUshort(a,l),l+=2;var w={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(c.parts.push(w),w.glyphIndex=o.readUshort(a,l),l+=2,1&x){var y=o.readShort(a,l);l+=2;var M=o.readShort(a,l);l+=2}else y=o.readInt8(a,l),l++,M=o.readInt8(a,l),l++;2&x?(w.m.tx=y,w.m.ty=M):(w.p1=y,w.p2=M),8&x?(w.m.a=w.m.d=o.readF2dot14(a,l),l+=2):64&x?(w.m.a=o.readF2dot14(a,l),l+=2,w.m.d=o.readF2dot14(a,l),l+=2):128&x&&(w.m.a=o.readF2dot14(a,l),l+=2,w.m.b=o.readF2dot14(a,l),l+=2,w.m.c=o.readF2dot14(a,l),l+=2,w.m.d=o.readF2dot14(a,l),l+=2)}while(32&x);if(256&x){var _=o.readUshort(a,l);for(l+=2,c.instr=[],h=0;h<_;h++)c.instr.push(a[l]),l++}}return c},e.GDEF={},e.GDEF.parse=function(n,r,o,a){var l=r;r+=4;var c=e._bin.readUshort(n,r);return{glyphClassDef:c===0?null:e._lctf.readClassDef(n,l+c)}},e.GPOS={},e.GPOS.parse=function(n,r,o,a){return e._lctf.parse(n,r,o,a,e.GPOS.subt)},e.GPOS.subt=function(n,r,o,a){var l=e._bin,c=o,h={};if(h.fmt=l.readUshort(n,o),o+=2,r==1||r==2||r==3||r==7||r==8&&h.fmt<=2){var u=l.readUshort(n,o);o+=2,h.coverage=e._lctf.readCoverage(n,u+c)}if(r==1&&h.fmt==1){var f=l.readUshort(n,o);o+=2,f!=0&&(h.pos=e.GPOS.readValueRecord(n,o,f))}else if(r==2&&h.fmt>=1&&h.fmt<=2){f=l.readUshort(n,o),o+=2;var A=l.readUshort(n,o);o+=2;var m=e._lctf.numOfOnes(f),d=e._lctf.numOfOnes(A);if(h.fmt==1){h.pairsets=[];var p=l.readUshort(n,o);o+=2;for(var g=0;g<p;g++){var v=c+l.readUshort(n,o);o+=2;var E=l.readUshort(n,v);v+=2;for(var x=[],w=0;w<E;w++){var y=l.readUshort(n,v);v+=2,f!=0&&(R=e.GPOS.readValueRecord(n,v,f),v+=2*m),A!=0&&(B=e.GPOS.readValueRecord(n,v,A),v+=2*d),x.push({gid2:y,val1:R,val2:B})}h.pairsets.push(x)}}if(h.fmt==2){var M=l.readUshort(n,o);o+=2;var _=l.readUshort(n,o);o+=2;var S=l.readUshort(n,o);o+=2;var T=l.readUshort(n,o);for(o+=2,h.classDef1=e._lctf.readClassDef(n,c+M),h.classDef2=e._lctf.readClassDef(n,c+_),h.matrix=[],g=0;g<S;g++){var P=[];for(w=0;w<T;w++){var R=null,B=null;f!=0&&(R=e.GPOS.readValueRecord(n,o,f),o+=2*m),A!=0&&(B=e.GPOS.readValueRecord(n,o,A),o+=2*d),P.push({val1:R,val2:B})}h.matrix.push(P)}}}else if(r==4&&h.fmt==1)h.markCoverage=e._lctf.readCoverage(n,l.readUshort(n,o)+c),h.baseCoverage=e._lctf.readCoverage(n,l.readUshort(n,o+2)+c),h.markClassCount=l.readUshort(n,o+4),h.markArray=e.GPOS.readMarkArray(n,l.readUshort(n,o+6)+c),h.baseArray=e.GPOS.readBaseArray(n,l.readUshort(n,o+8)+c,h.markClassCount);else if(r==6&&h.fmt==1)h.mark1Coverage=e._lctf.readCoverage(n,l.readUshort(n,o)+c),h.mark2Coverage=e._lctf.readCoverage(n,l.readUshort(n,o+2)+c),h.markClassCount=l.readUshort(n,o+4),h.mark1Array=e.GPOS.readMarkArray(n,l.readUshort(n,o+6)+c),h.mark2Array=e.GPOS.readBaseArray(n,l.readUshort(n,o+8)+c,h.markClassCount);else{if(r==9&&h.fmt==1){var D=l.readUshort(n,o);o+=2;var N=l.readUint(n,o);if(o+=4,a.ltype==9)a.ltype=D;else if(a.ltype!=D)throw"invalid extension substitution";return e.GPOS.subt(n,a.ltype,c+N)}console.debug("unsupported GPOS table LookupType",r,"format",h.fmt)}return h},e.GPOS.readValueRecord=function(n,r,o){var a=e._bin,l=[];return l.push(1&o?a.readShort(n,r):0),r+=1&o?2:0,l.push(2&o?a.readShort(n,r):0),r+=2&o?2:0,l.push(4&o?a.readShort(n,r):0),r+=4&o?2:0,l.push(8&o?a.readShort(n,r):0),r+=8&o?2:0,l},e.GPOS.readBaseArray=function(n,r,o){var a=e._bin,l=[],c=r,h=a.readUshort(n,r);r+=2;for(var u=0;u<h;u++){for(var f=[],A=0;A<o;A++)f.push(e.GPOS.readAnchorRecord(n,c+a.readUshort(n,r))),r+=2;l.push(f)}return l},e.GPOS.readMarkArray=function(n,r){var o=e._bin,a=[],l=r,c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=e.GPOS.readAnchorRecord(n,o.readUshort(n,r+2)+l);u.markClass=o.readUshort(n,r),a.push(u),r+=4}return a},e.GPOS.readAnchorRecord=function(n,r){var o=e._bin,a={};return a.fmt=o.readUshort(n,r),a.x=o.readShort(n,r+2),a.y=o.readShort(n,r+4),a},e.GSUB={},e.GSUB.parse=function(n,r,o,a){return e._lctf.parse(n,r,o,a,e.GSUB.subt)},e.GSUB.subt=function(n,r,o,a){var l=e._bin,c=o,h={};if(h.fmt=l.readUshort(n,o),o+=2,r!=1&&r!=2&&r!=4&&r!=5&&r!=6)return null;if(r==1||r==2||r==4||r==5&&h.fmt<=2||r==6&&h.fmt<=2){var u=l.readUshort(n,o);o+=2,h.coverage=e._lctf.readCoverage(n,c+u)}if(r==1&&h.fmt>=1&&h.fmt<=2){if(h.fmt==1)h.delta=l.readShort(n,o),o+=2;else if(h.fmt==2){var f=l.readUshort(n,o);o+=2,h.newg=l.readUshorts(n,o,f),o+=2*h.newg.length}}else if(r==2&&h.fmt==1){f=l.readUshort(n,o),o+=2,h.seqs=[];for(var A=0;A<f;A++){var m=l.readUshort(n,o)+c;o+=2;var d=l.readUshort(n,m);h.seqs.push(l.readUshorts(n,m+2,d))}}else if(r==4)for(h.vals=[],f=l.readUshort(n,o),o+=2,A=0;A<f;A++){var p=l.readUshort(n,o);o+=2,h.vals.push(e.GSUB.readLigatureSet(n,c+p))}else if(r==5&&h.fmt==2){if(h.fmt==2){var g=l.readUshort(n,o);o+=2,h.cDef=e._lctf.readClassDef(n,c+g),h.scset=[];var v=l.readUshort(n,o);for(o+=2,A=0;A<v;A++){var E=l.readUshort(n,o);o+=2,h.scset.push(E==0?null:e.GSUB.readSubClassSet(n,c+E))}}}else if(r==6&&h.fmt==3){if(h.fmt==3){for(A=0;A<3;A++){f=l.readUshort(n,o),o+=2;for(var x=[],w=0;w<f;w++)x.push(e._lctf.readCoverage(n,c+l.readUshort(n,o+2*w)));o+=2*f,A==0&&(h.backCvg=x),A==1&&(h.inptCvg=x),A==2&&(h.ahedCvg=x)}f=l.readUshort(n,o),o+=2,h.lookupRec=e.GSUB.readSubstLookupRecords(n,o,f)}}else{if(r==7&&h.fmt==1){var y=l.readUshort(n,o);o+=2;var M=l.readUint(n,o);if(o+=4,a.ltype==9)a.ltype=y;else if(a.ltype!=y)throw"invalid extension substitution";return e.GSUB.subt(n,a.ltype,c+M)}console.debug("unsupported GSUB table LookupType",r,"format",h.fmt)}return h},e.GSUB.readSubClassSet=function(n,r){var o=e._bin.readUshort,a=r,l=[],c=o(n,r);r+=2;for(var h=0;h<c;h++){var u=o(n,r);r+=2,l.push(e.GSUB.readSubClassRule(n,a+u))}return l},e.GSUB.readSubClassRule=function(n,r){var o=e._bin.readUshort,a={},l=o(n,r),c=o(n,r+=2);r+=2,a.input=[];for(var h=0;h<l-1;h++)a.input.push(o(n,r)),r+=2;return a.substLookupRecords=e.GSUB.readSubstLookupRecords(n,r,c),a},e.GSUB.readSubstLookupRecords=function(n,r,o){for(var a=e._bin.readUshort,l=[],c=0;c<o;c++)l.push(a(n,r),a(n,r+2)),r+=4;return l},e.GSUB.readChainSubClassSet=function(n,r){var o=e._bin,a=r,l=[],c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=o.readUshort(n,r);r+=2,l.push(e.GSUB.readChainSubClassRule(n,a+u))}return l},e.GSUB.readChainSubClassRule=function(n,r){for(var o=e._bin,a={},l=["backtrack","input","lookahead"],c=0;c<l.length;c++){var h=o.readUshort(n,r);r+=2,c==1&&h--,a[l[c]]=o.readUshorts(n,r,h),r+=2*a[l[c]].length}return h=o.readUshort(n,r),r+=2,a.subst=o.readUshorts(n,r,2*h),r+=2*a.subst.length,a},e.GSUB.readLigatureSet=function(n,r){var o=e._bin,a=r,l=[],c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=o.readUshort(n,r);r+=2,l.push(e.GSUB.readLigature(n,a+u))}return l},e.GSUB.readLigature=function(n,r){var o=e._bin,a={chain:[]};a.nglyph=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);r+=2;for(var c=0;c<l-1;c++)a.chain.push(o.readUshort(n,r)),r+=2;return a},e.head={},e.head.parse=function(n,r,o){var a=e._bin,l={};return a.readFixed(n,r),r+=4,l.fontRevision=a.readFixed(n,r),r+=4,a.readUint(n,r),r+=4,a.readUint(n,r),r+=4,l.flags=a.readUshort(n,r),r+=2,l.unitsPerEm=a.readUshort(n,r),r+=2,l.created=a.readUint64(n,r),r+=8,l.modified=a.readUint64(n,r),r+=8,l.xMin=a.readShort(n,r),r+=2,l.yMin=a.readShort(n,r),r+=2,l.xMax=a.readShort(n,r),r+=2,l.yMax=a.readShort(n,r),r+=2,l.macStyle=a.readUshort(n,r),r+=2,l.lowestRecPPEM=a.readUshort(n,r),r+=2,l.fontDirectionHint=a.readShort(n,r),r+=2,l.indexToLocFormat=a.readShort(n,r),r+=2,l.glyphDataFormat=a.readShort(n,r),r+=2,l},e.hhea={},e.hhea.parse=function(n,r,o){var a=e._bin,l={};return a.readFixed(n,r),r+=4,l.ascender=a.readShort(n,r),r+=2,l.descender=a.readShort(n,r),r+=2,l.lineGap=a.readShort(n,r),r+=2,l.advanceWidthMax=a.readUshort(n,r),r+=2,l.minLeftSideBearing=a.readShort(n,r),r+=2,l.minRightSideBearing=a.readShort(n,r),r+=2,l.xMaxExtent=a.readShort(n,r),r+=2,l.caretSlopeRise=a.readShort(n,r),r+=2,l.caretSlopeRun=a.readShort(n,r),r+=2,l.caretOffset=a.readShort(n,r),r+=2,r+=8,l.metricDataFormat=a.readShort(n,r),r+=2,l.numberOfHMetrics=a.readUshort(n,r),r+=2,l},e.hmtx={},e.hmtx.parse=function(n,r,o,a){for(var l=e._bin,c={aWidth:[],lsBearing:[]},h=0,u=0,f=0;f<a.maxp.numGlyphs;f++)f<a.hhea.numberOfHMetrics&&(h=l.readUshort(n,r),r+=2,u=l.readShort(n,r),r+=2),c.aWidth.push(h),c.lsBearing.push(u);return c},e.kern={},e.kern.parse=function(n,r,o,a){var l=e._bin,c=l.readUshort(n,r);if(r+=2,c==1)return e.kern.parseV1(n,r-2,o,a);var h=l.readUshort(n,r);r+=2;for(var u={glyph1:[],rval:[]},f=0;f<h;f++){r+=2,o=l.readUshort(n,r),r+=2;var A=l.readUshort(n,r);r+=2;var m=A>>>8;if((m&=15)!=0)throw"unknown kern table format: "+m;r=e.kern.readFormat0(n,r,u)}return u},e.kern.parseV1=function(n,r,o,a){var l=e._bin;l.readFixed(n,r),r+=4;var c=l.readUint(n,r);r+=4;for(var h={glyph1:[],rval:[]},u=0;u<c;u++){l.readUint(n,r),r+=4;var f=l.readUshort(n,r);r+=2,l.readUshort(n,r),r+=2;var A=f>>>8;if((A&=15)!=0)throw"unknown kern table format: "+A;r=e.kern.readFormat0(n,r,h)}return h},e.kern.readFormat0=function(n,r,o){var a=e._bin,l=-1,c=a.readUshort(n,r);r+=2,a.readUshort(n,r),r+=2,a.readUshort(n,r),r+=2,a.readUshort(n,r),r+=2;for(var h=0;h<c;h++){var u=a.readUshort(n,r);r+=2;var f=a.readUshort(n,r);r+=2;var A=a.readShort(n,r);r+=2,u!=l&&(o.glyph1.push(u),o.rval.push({glyph2:[],vals:[]}));var m=o.rval[o.rval.length-1];m.glyph2.push(f),m.vals.push(A),l=u}return r},e.loca={},e.loca.parse=function(n,r,o,a){var l=e._bin,c=[],h=a.head.indexToLocFormat,u=a.maxp.numGlyphs+1;if(h==0)for(var f=0;f<u;f++)c.push(l.readUshort(n,r+(f<<1))<<1);if(h==1)for(f=0;f<u;f++)c.push(l.readUint(n,r+(f<<2)));return c},e.maxp={},e.maxp.parse=function(n,r,o){var a=e._bin,l={},c=a.readUint(n,r);return r+=4,l.numGlyphs=a.readUshort(n,r),r+=2,c==65536&&(l.maxPoints=a.readUshort(n,r),r+=2,l.maxContours=a.readUshort(n,r),r+=2,l.maxCompositePoints=a.readUshort(n,r),r+=2,l.maxCompositeContours=a.readUshort(n,r),r+=2,l.maxZones=a.readUshort(n,r),r+=2,l.maxTwilightPoints=a.readUshort(n,r),r+=2,l.maxStorage=a.readUshort(n,r),r+=2,l.maxFunctionDefs=a.readUshort(n,r),r+=2,l.maxInstructionDefs=a.readUshort(n,r),r+=2,l.maxStackElements=a.readUshort(n,r),r+=2,l.maxSizeOfInstructions=a.readUshort(n,r),r+=2,l.maxComponentElements=a.readUshort(n,r),r+=2,l.maxComponentDepth=a.readUshort(n,r),r+=2),l},e.name={},e.name.parse=function(n,r,o){var a=e._bin,l={};a.readUshort(n,r),r+=2;var c=a.readUshort(n,r);r+=2,a.readUshort(n,r);for(var h,u=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],f=r+=2,A=0;A<c;A++){var m=a.readUshort(n,r);r+=2;var d=a.readUshort(n,r);r+=2;var p=a.readUshort(n,r);r+=2;var g=a.readUshort(n,r);r+=2;var v=a.readUshort(n,r);r+=2;var E=a.readUshort(n,r);r+=2;var x,w=u[g],y=f+12*c+E;if(m==0)x=a.readUnicode(n,y,v/2);else if(m==3&&d==0)x=a.readUnicode(n,y,v/2);else if(d==0)x=a.readASCII(n,y,v);else if(d==1)x=a.readUnicode(n,y,v/2);else if(d==3)x=a.readUnicode(n,y,v/2);else{if(m!=1)throw"unknown encoding "+d+", platformID: "+m;x=a.readASCII(n,y,v),console.debug("reading unknown MAC encoding "+d+" as ASCII")}var M="p"+m+","+p.toString(16);l[M]==null&&(l[M]={}),l[M][w!==void 0?w:g]=x,l[M]._lang=p}for(var _ in l)if(l[_].postScriptName!=null&&l[_]._lang==1033)return l[_];for(var _ in l)if(l[_].postScriptName!=null&&l[_]._lang==0)return l[_];for(var _ in l)if(l[_].postScriptName!=null&&l[_]._lang==3084)return l[_];for(var _ in l)if(l[_].postScriptName!=null)return l[_];for(var _ in l){h=_;break}return console.debug("returning name table with languageID "+l[h]._lang),l[h]},e["OS/2"]={},e["OS/2"].parse=function(n,r,o){var a=e._bin.readUshort(n,r);r+=2;var l={};if(a==0)e["OS/2"].version0(n,r,l);else if(a==1)e["OS/2"].version1(n,r,l);else if(a==2||a==3||a==4)e["OS/2"].version2(n,r,l);else{if(a!=5)throw"unknown OS/2 table version: "+a;e["OS/2"].version5(n,r,l)}return l},e["OS/2"].version0=function(n,r,o){var a=e._bin;return o.xAvgCharWidth=a.readShort(n,r),r+=2,o.usWeightClass=a.readUshort(n,r),r+=2,o.usWidthClass=a.readUshort(n,r),r+=2,o.fsType=a.readUshort(n,r),r+=2,o.ySubscriptXSize=a.readShort(n,r),r+=2,o.ySubscriptYSize=a.readShort(n,r),r+=2,o.ySubscriptXOffset=a.readShort(n,r),r+=2,o.ySubscriptYOffset=a.readShort(n,r),r+=2,o.ySuperscriptXSize=a.readShort(n,r),r+=2,o.ySuperscriptYSize=a.readShort(n,r),r+=2,o.ySuperscriptXOffset=a.readShort(n,r),r+=2,o.ySuperscriptYOffset=a.readShort(n,r),r+=2,o.yStrikeoutSize=a.readShort(n,r),r+=2,o.yStrikeoutPosition=a.readShort(n,r),r+=2,o.sFamilyClass=a.readShort(n,r),r+=2,o.panose=a.readBytes(n,r,10),r+=10,o.ulUnicodeRange1=a.readUint(n,r),r+=4,o.ulUnicodeRange2=a.readUint(n,r),r+=4,o.ulUnicodeRange3=a.readUint(n,r),r+=4,o.ulUnicodeRange4=a.readUint(n,r),r+=4,o.achVendID=[a.readInt8(n,r),a.readInt8(n,r+1),a.readInt8(n,r+2),a.readInt8(n,r+3)],r+=4,o.fsSelection=a.readUshort(n,r),r+=2,o.usFirstCharIndex=a.readUshort(n,r),r+=2,o.usLastCharIndex=a.readUshort(n,r),r+=2,o.sTypoAscender=a.readShort(n,r),r+=2,o.sTypoDescender=a.readShort(n,r),r+=2,o.sTypoLineGap=a.readShort(n,r),r+=2,o.usWinAscent=a.readUshort(n,r),r+=2,o.usWinDescent=a.readUshort(n,r),r+=2},e["OS/2"].version1=function(n,r,o){var a=e._bin;return r=e["OS/2"].version0(n,r,o),o.ulCodePageRange1=a.readUint(n,r),r+=4,o.ulCodePageRange2=a.readUint(n,r),r+=4},e["OS/2"].version2=function(n,r,o){var a=e._bin;return r=e["OS/2"].version1(n,r,o),o.sxHeight=a.readShort(n,r),r+=2,o.sCapHeight=a.readShort(n,r),r+=2,o.usDefault=a.readUshort(n,r),r+=2,o.usBreak=a.readUshort(n,r),r+=2,o.usMaxContext=a.readUshort(n,r),r+=2},e["OS/2"].version5=function(n,r,o){var a=e._bin;return r=e["OS/2"].version2(n,r,o),o.usLowerOpticalPointSize=a.readUshort(n,r),r+=2,o.usUpperOpticalPointSize=a.readUshort(n,r),r+=2},e.post={},e.post.parse=function(n,r,o){var a=e._bin,l={};return l.version=a.readFixed(n,r),r+=4,l.italicAngle=a.readFixed(n,r),r+=4,l.underlinePosition=a.readShort(n,r),r+=2,l.underlineThickness=a.readShort(n,r),r+=2,l},e==null&&(e={}),e.U==null&&(e.U={}),e.U.codeToGlyph=function(n,r){var o=n.cmap,a=-1;if(o.p0e4!=null?a=o.p0e4:o.p3e1!=null?a=o.p3e1:o.p1e0!=null?a=o.p1e0:o.p0e3!=null&&(a=o.p0e3),a==-1)throw"no familiar platform and encoding!";var l=o.tables[a];if(l.format==0)return r>=l.map.length?0:l.map[r];if(l.format==4){for(var c=-1,h=0;h<l.endCount.length;h++)if(r<=l.endCount[h]){c=h;break}return c==-1||l.startCount[c]>r?0:65535&(l.idRangeOffset[c]!=0?l.glyphIdArray[r-l.startCount[c]+(l.idRangeOffset[c]>>1)-(l.idRangeOffset.length-c)]:r+l.idDelta[c])}if(l.format==12){if(r>l.groups[l.groups.length-1][1])return 0;for(h=0;h<l.groups.length;h++){var u=l.groups[h];if(u[0]<=r&&r<=u[1])return u[2]+(r-u[0])}return 0}throw"unknown cmap table format "+l.format},e.U.glyphToPath=function(n,r){var o={cmds:[],crds:[]};if(n.SVG&&n.SVG.entries[r]){var a=n.SVG.entries[r];return a==null?o:(typeof a=="string"&&(a=e.SVG.toPath(a),n.SVG.entries[r]=a),a)}if(n.CFF){var l={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:n.CFF.Private?n.CFF.Private.defaultWidthX:0,open:!1},c=n.CFF,h=n.CFF.Private;if(c.ROS){for(var u=0;c.FDSelect[u+2]<=r;)u+=2;h=c.FDArray[c.FDSelect[u+1]].Private}e.U._drawCFF(n.CFF.CharStrings[r],l,c,h,o)}else n.glyf&&e.U._drawGlyf(r,n,o);return o},e.U._drawGlyf=function(n,r,o){var a=r.glyf[n];a==null&&(a=r.glyf[n]=e.glyf._parseGlyf(r,n)),a!=null&&(a.noc>-1?e.U._simpleGlyph(a,o):e.U._compoGlyph(a,r,o))},e.U._simpleGlyph=function(n,r){for(var o=0;o<n.noc;o++){for(var a=o==0?0:n.endPts[o-1]+1,l=n.endPts[o],c=a;c<=l;c++){var h=c==a?l:c-1,u=c==l?a:c+1,f=1&n.flags[c],A=1&n.flags[h],m=1&n.flags[u],d=n.xs[c],p=n.ys[c];if(c==a)if(f){if(!A){e.U.P.moveTo(r,d,p);continue}e.U.P.moveTo(r,n.xs[h],n.ys[h])}else A?e.U.P.moveTo(r,n.xs[h],n.ys[h]):e.U.P.moveTo(r,(n.xs[h]+d)/2,(n.ys[h]+p)/2);f?A&&e.U.P.lineTo(r,d,p):m?e.U.P.qcurveTo(r,d,p,n.xs[u],n.ys[u]):e.U.P.qcurveTo(r,d,p,(d+n.xs[u])/2,(p+n.ys[u])/2)}e.U.P.closePath(r)}},e.U._compoGlyph=function(n,r,o){for(var a=0;a<n.parts.length;a++){var l={cmds:[],crds:[]},c=n.parts[a];e.U._drawGlyf(c.glyphIndex,r,l);for(var h=c.m,u=0;u<l.crds.length;u+=2){var f=l.crds[u],A=l.crds[u+1];o.crds.push(f*h.a+A*h.b+h.tx),o.crds.push(f*h.c+A*h.d+h.ty)}for(u=0;u<l.cmds.length;u++)o.cmds.push(l.cmds[u])}},e.U._getGlyphClass=function(n,r){var o=e._lctf.getInterval(r,n);return o==-1?0:r[o+2]},e.U._applySubs=function(n,r,o,a){for(var l=n.length-r-1,c=0;c<o.tabs.length;c++)if(o.tabs[c]!=null){var h,u=o.tabs[c];if(!u.coverage||(h=e._lctf.coverageIndex(u.coverage,n[r]))!=-1){if(o.ltype==1)n[r],u.fmt==1?n[r]=n[r]+u.delta:n[r]=u.newg[h];else if(o.ltype==4)for(var f=u.vals[h],A=0;A<f.length;A++){var m=f[A],d=m.chain.length;if(!(d>l)){for(var p=!0,g=0,v=0;v<d;v++){for(;n[r+g+(1+v)]==-1;)g++;m.chain[v]!=n[r+g+(1+v)]&&(p=!1)}if(p){for(n[r]=m.nglyph,v=0;v<d+g;v++)n[r+v+1]=-1;break}}}else if(o.ltype==5&&u.fmt==2)for(var E=e._lctf.getInterval(u.cDef,n[r]),x=u.cDef[E+2],w=u.scset[x],y=0;y<w.length;y++){var M=w[y],_=M.input;if(!(_.length>l)){for(p=!0,v=0;v<_.length;v++){var S=e._lctf.getInterval(u.cDef,n[r+1+v]);if(E==-1&&u.cDef[S+2]!=_[v]){p=!1;break}}if(p){var T=M.substLookupRecords;for(A=0;A<T.length;A+=2)T[A],T[A+1]}}}else if(o.ltype==6&&u.fmt==3){if(!e.U._glsCovered(n,u.backCvg,r-u.backCvg.length)||!e.U._glsCovered(n,u.inptCvg,r)||!e.U._glsCovered(n,u.ahedCvg,r+u.inptCvg.length))continue;var P=u.lookupRec;for(y=0;y<P.length;y+=2){E=P[y];var R=a[P[y+1]];e.U._applySubs(n,r+E,R,a)}}}}},e.U._glsCovered=function(n,r,o){for(var a=0;a<r.length;a++)if(e._lctf.coverageIndex(r[a],n[o+a])==-1)return!1;return!0},e.U.glyphsToPath=function(n,r,o){for(var a={cmds:[],crds:[]},l=0,c=0;c<r.length;c++){var h=r[c];if(h!=-1){for(var u=c<r.length-1&&r[c+1]!=-1?r[c+1]:0,f=e.U.glyphToPath(n,h),A=0;A<f.crds.length;A+=2)a.crds.push(f.crds[A]+l),a.crds.push(f.crds[A+1]);for(o&&a.cmds.push(o),A=0;A<f.cmds.length;A++)a.cmds.push(f.cmds[A]);o&&a.cmds.push("X"),l+=n.hmtx.aWidth[h],c<r.length-1&&(l+=e.U.getPairAdjustment(n,h,u))}}return a},e.U.P={},e.U.P.moveTo=function(n,r,o){n.cmds.push("M"),n.crds.push(r,o)},e.U.P.lineTo=function(n,r,o){n.cmds.push("L"),n.crds.push(r,o)},e.U.P.curveTo=function(n,r,o,a,l,c,h){n.cmds.push("C"),n.crds.push(r,o,a,l,c,h)},e.U.P.qcurveTo=function(n,r,o,a,l){n.cmds.push("Q"),n.crds.push(r,o,a,l)},e.U.P.closePath=function(n){n.cmds.push("Z")},e.U._drawCFF=function(n,r,o,a,l){for(var c=r.stack,h=r.nStems,u=r.haveWidth,f=r.width,A=r.open,m=0,d=r.x,p=r.y,g=0,v=0,E=0,x=0,w=0,y=0,M=0,_=0,S=0,T=0,P={val:0,size:0};m<n.length;){e.CFF.getCharString(n,m,P);var R=P.val;if(m+=P.size,R=="o1"||R=="o18")c.length%2!=0&&!u&&(f=c.shift()+a.nominalWidthX),h+=c.length>>1,c.length=0,u=!0;else if(R=="o3"||R=="o23")c.length%2!=0&&!u&&(f=c.shift()+a.nominalWidthX),h+=c.length>>1,c.length=0,u=!0;else if(R=="o4")c.length>1&&!u&&(f=c.shift()+a.nominalWidthX,u=!0),A&&e.U.P.closePath(l),p+=c.pop(),e.U.P.moveTo(l,d,p),A=!0;else if(R=="o5")for(;c.length>0;)d+=c.shift(),p+=c.shift(),e.U.P.lineTo(l,d,p);else if(R=="o6"||R=="o7")for(var B=c.length,D=R=="o6",N=0;N<B;N++){var O=c.shift();D?d+=O:p+=O,D=!D,e.U.P.lineTo(l,d,p)}else if(R=="o8"||R=="o24"){B=c.length;for(var G=0;G+6<=B;)g=d+c.shift(),v=p+c.shift(),E=g+c.shift(),x=v+c.shift(),d=E+c.shift(),p=x+c.shift(),e.U.P.curveTo(l,g,v,E,x,d,p),G+=6;R=="o24"&&(d+=c.shift(),p+=c.shift(),e.U.P.lineTo(l,d,p))}else{if(R=="o11")break;if(R=="o1234"||R=="o1235"||R=="o1236"||R=="o1237")R=="o1234"&&(v=p,E=(g=d+c.shift())+c.shift(),T=x=v+c.shift(),y=x,_=p,d=(M=(w=(S=E+c.shift())+c.shift())+c.shift())+c.shift(),e.U.P.curveTo(l,g,v,E,x,S,T),e.U.P.curveTo(l,w,y,M,_,d,p)),R=="o1235"&&(g=d+c.shift(),v=p+c.shift(),E=g+c.shift(),x=v+c.shift(),S=E+c.shift(),T=x+c.shift(),w=S+c.shift(),y=T+c.shift(),M=w+c.shift(),_=y+c.shift(),d=M+c.shift(),p=_+c.shift(),c.shift(),e.U.P.curveTo(l,g,v,E,x,S,T),e.U.P.curveTo(l,w,y,M,_,d,p)),R=="o1236"&&(g=d+c.shift(),v=p+c.shift(),E=g+c.shift(),T=x=v+c.shift(),y=x,M=(w=(S=E+c.shift())+c.shift())+c.shift(),_=y+c.shift(),d=M+c.shift(),e.U.P.curveTo(l,g,v,E,x,S,T),e.U.P.curveTo(l,w,y,M,_,d,p)),R=="o1237"&&(g=d+c.shift(),v=p+c.shift(),E=g+c.shift(),x=v+c.shift(),S=E+c.shift(),T=x+c.shift(),w=S+c.shift(),y=T+c.shift(),M=w+c.shift(),_=y+c.shift(),Math.abs(M-d)>Math.abs(_-p)?d=M+c.shift():p=_+c.shift(),e.U.P.curveTo(l,g,v,E,x,S,T),e.U.P.curveTo(l,w,y,M,_,d,p));else if(R=="o14"){if(c.length>0&&!u&&(f=c.shift()+o.nominalWidthX,u=!0),c.length==4){var J=c.shift(),H=c.shift(),z=c.shift(),I=c.shift(),U=e.CFF.glyphBySE(o,z),W=e.CFF.glyphBySE(o,I);e.U._drawCFF(o.CharStrings[U],r,o,a,l),r.x=J,r.y=H,e.U._drawCFF(o.CharStrings[W],r,o,a,l)}A&&(e.U.P.closePath(l),A=!1)}else if(R=="o19"||R=="o20")c.length%2!=0&&!u&&(f=c.shift()+a.nominalWidthX),h+=c.length>>1,c.length=0,u=!0,m+=h+7>>3;else if(R=="o21")c.length>2&&!u&&(f=c.shift()+a.nominalWidthX,u=!0),p+=c.pop(),d+=c.pop(),A&&e.U.P.closePath(l),e.U.P.moveTo(l,d,p),A=!0;else if(R=="o22")c.length>1&&!u&&(f=c.shift()+a.nominalWidthX,u=!0),d+=c.pop(),A&&e.U.P.closePath(l),e.U.P.moveTo(l,d,p),A=!0;else if(R=="o25"){for(;c.length>6;)d+=c.shift(),p+=c.shift(),e.U.P.lineTo(l,d,p);g=d+c.shift(),v=p+c.shift(),E=g+c.shift(),x=v+c.shift(),d=E+c.shift(),p=x+c.shift(),e.U.P.curveTo(l,g,v,E,x,d,p)}else if(R=="o26")for(c.length%2&&(d+=c.shift());c.length>0;)g=d,v=p+c.shift(),d=E=g+c.shift(),p=(x=v+c.shift())+c.shift(),e.U.P.curveTo(l,g,v,E,x,d,p);else if(R=="o27")for(c.length%2&&(p+=c.shift());c.length>0;)v=p,E=(g=d+c.shift())+c.shift(),x=v+c.shift(),d=E+c.shift(),p=x,e.U.P.curveTo(l,g,v,E,x,d,p);else if(R=="o10"||R=="o29"){var L=R=="o10"?a:o;if(c.length==0)console.debug("error: empty stack");else{var V=c.pop(),Z=L.Subrs[V+L.Bias];r.x=d,r.y=p,r.nStems=h,r.haveWidth=u,r.width=f,r.open=A,e.U._drawCFF(Z,r,o,a,l),d=r.x,p=r.y,h=r.nStems,u=r.haveWidth,f=r.width,A=r.open}}else if(R=="o30"||R=="o31"){var K=c.length,q=(G=0,R=="o31");for(G+=K-(B=-3&K);G<B;)q?(v=p,E=(g=d+c.shift())+c.shift(),p=(x=v+c.shift())+c.shift(),B-G==5?(d=E+c.shift(),G++):d=E,q=!1):(g=d,v=p+c.shift(),E=g+c.shift(),x=v+c.shift(),d=E+c.shift(),B-G==5?(p=x+c.shift(),G++):p=x,q=!0),e.U.P.curveTo(l,g,v,E,x,d,p),G+=4}else{if((R+"").charAt(0)=="o")throw console.debug("Unknown operation: "+R,n),R;c.push(R)}}}r.x=d,r.y=p,r.nStems=h,r.haveWidth=u,r.width=f,r.open=A};var t=e,i={Typr:t};return s.Typr=t,s.default=i,Object.defineProperty(s,"__esModule",{value:!0}),s})({}).Typr}function SS(){return(function(s){var e=Uint8Array,t=Uint16Array,i=Uint32Array,n=new e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),r=new e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),o=new e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(R,B){for(var D=new t(31),N=0;N<31;++N)D[N]=B+=1<<R[N-1];var O=new i(D[30]);for(N=1;N<30;++N)for(var G=D[N];G<D[N+1];++G)O[G]=G-D[N]<<5|N;return[D,O]},l=a(n,2),c=l[0],h=l[1];c[28]=258,h[258]=28;for(var u=a(r,0)[0],f=new t(32768),A=0;A<32768;++A){var m=(43690&A)>>>1|(21845&A)<<1;m=(61680&(m=(52428&m)>>>2|(13107&m)<<2))>>>4|(3855&m)<<4,f[A]=((65280&m)>>>8|(255&m)<<8)>>>1}var d=function(R,B,D){for(var N=R.length,O=0,G=new t(B);O<N;++O)++G[R[O]-1];var J,H=new t(B);for(O=0;O<B;++O)H[O]=H[O-1]+G[O-1]<<1;if(D){J=new t(1<<B);var z=15-B;for(O=0;O<N;++O)if(R[O])for(var I=O<<4|R[O],U=B-R[O],W=H[R[O]-1]++<<U,L=W|(1<<U)-1;W<=L;++W)J[f[W]>>>z]=I}else for(J=new t(N),O=0;O<N;++O)R[O]&&(J[O]=f[H[R[O]-1]++]>>>15-R[O]);return J},p=new e(288);for(A=0;A<144;++A)p[A]=8;for(A=144;A<256;++A)p[A]=9;for(A=256;A<280;++A)p[A]=7;for(A=280;A<288;++A)p[A]=8;var g=new e(32);for(A=0;A<32;++A)g[A]=5;var v=d(p,9,1),E=d(g,5,1),x=function(R){for(var B=R[0],D=1;D<R.length;++D)R[D]>B&&(B=R[D]);return B},w=function(R,B,D){var N=B/8|0;return(R[N]|R[N+1]<<8)>>(7&B)&D},y=function(R,B){var D=B/8|0;return(R[D]|R[D+1]<<8|R[D+2]<<16)>>(7&B)},M=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],_=function(R,B,D){var N=new Error(B||M[R]);if(N.code=R,Error.captureStackTrace&&Error.captureStackTrace(N,_),!D)throw N;return N},S=function(R,B,D){var N=R.length;if(!N||D&&!D.l&&N<5)return B||new e(0);var O=!B||D,G=!D||D.i;D||(D={}),B||(B=new e(3*N));var J,H=function($){var ne=B.length;if($>ne){var fe=new e(Math.max(2*ne,$));fe.set(B),B=fe}},z=D.f||0,I=D.p||0,U=D.b||0,W=D.l,L=D.d,V=D.m,Z=D.n,K=8*N;do{if(!W){D.f=z=w(R,I,1);var q=w(R,I+1,3);if(I+=3,!q){var de=R[(be=((J=I)/8|0)+(7&J&&1)+4)-4]|R[be-3]<<8,Ie=be+de;if(Ie>N){G&&_(0);break}O&&H(U+de),B.set(R.subarray(be,Ie),U),D.b=U+=de,D.p=I=8*Ie;continue}if(q==1)W=v,L=E,V=9,Z=5;else if(q==2){var ue=w(R,I,31)+257,pe=w(R,I+10,15)+4,je=ue+w(R,I+5,31)+1;I+=14;for(var De=new e(je),Re=new e(19),Te=0;Te<pe;++Te)Re[o[Te]]=w(R,I+3*Te,7);I+=3*pe;var Ge=x(Re),Ae=(1<<Ge)-1,Ve=d(Re,Ge,1);for(Te=0;Te<je;){var be,me=Ve[w(R,I,Ae)];if(I+=15&me,(be=me>>>4)<16)De[Te++]=be;else{var st=0,Le=0;for(be==16?(Le=3+w(R,I,3),I+=2,st=De[Te-1]):be==17?(Le=3+w(R,I,7),I+=3):be==18&&(Le=11+w(R,I,127),I+=7);Le--;)De[Te++]=st}}var Q=De.subarray(0,ue),Ue=De.subarray(ue);V=x(Q),Z=x(Ue),W=d(Q,V,1),L=d(Ue,Z,1)}else _(1);if(I>K){G&&_(0);break}}O&&H(U+131072);for(var tt=(1<<V)-1,Xe=(1<<Z)-1,ae=I;;ae=I){var et=(st=W[y(R,I)&tt])>>>4;if((I+=15&st)>K){G&&_(0);break}if(st||_(2),et<256)B[U++]=et;else{if(et==256){ae=I,W=null;break}var Oe=et-254;if(et>264){var Ye=n[Te=et-257];Oe=w(R,I,(1<<Ye)-1)+c[Te],I+=Ye}var F=L[y(R,I)&Xe],b=F>>>4;if(F||_(3),I+=15&F,Ue=u[b],b>3&&(Ye=r[b],Ue+=y(R,I)&(1<<Ye)-1,I+=Ye),I>K){G&&_(0);break}O&&H(U+131072);for(var X=U+Oe;U<X;U+=4)B[U]=B[U-Ue],B[U+1]=B[U+1-Ue],B[U+2]=B[U+2-Ue],B[U+3]=B[U+3-Ue];U=X}}D.l=W,D.p=ae,D.b=U,W&&(z=1,D.m=V,D.d=L,D.n=Z)}while(!z);return U==B.length?B:(function($,ne,fe){(ne==null||ne<0)&&(ne=0),(fe==null||fe>$.length)&&(fe=$.length);var ge=new($ instanceof t?t:$ instanceof i?i:e)(fe-ne);return ge.set($.subarray(ne,fe)),ge})(B,0,U)},T=new e(0),P=typeof TextDecoder<"u"&&new TextDecoder;try{P.decode(T,{stream:!0})}catch{}return s.convert_streams=function(R){var B=new DataView(R),D=0;function N(){var ue=B.getUint16(D);return D+=2,ue}function O(){var ue=B.getUint32(D);return D+=4,ue}function G(ue){de.setUint16(Ie,ue),Ie+=2}function J(ue){de.setUint32(Ie,ue),Ie+=4}for(var H={signature:O(),flavor:O(),length:O(),numTables:N(),reserved:N(),totalSfntSize:O(),majorVersion:N(),minorVersion:N(),metaOffset:O(),metaLength:O(),metaOrigLength:O(),privOffset:O(),privLength:O()},z=0;Math.pow(2,z)<=H.numTables;)z++;z--;for(var I=16*Math.pow(2,z),U=16*H.numTables-I,W=12,L=[],V=0;V<H.numTables;V++)L.push({tag:O(),offset:O(),compLength:O(),origLength:O(),origChecksum:O()}),W+=16;var Z,K=new Uint8Array(12+16*L.length+L.reduce((function(ue,pe){return ue+pe.origLength+4}),0)),q=K.buffer,de=new DataView(q),Ie=0;return J(H.flavor),G(H.numTables),G(I),G(z),G(U),L.forEach((function(ue){J(ue.tag),J(ue.origChecksum),J(W),J(ue.origLength),ue.outOffset=W,(W+=ue.origLength)%4!=0&&(W+=4-W%4)})),L.forEach((function(ue){var pe,je=R.slice(ue.offset,ue.offset+ue.compLength);if(ue.compLength!=ue.origLength){var De=new Uint8Array(ue.origLength);pe=new Uint8Array(je,2),S(pe,De)}else De=new Uint8Array(je);K.set(De,ue.outOffset);var Re=0;(W=ue.outOffset+ue.origLength)%4!=0&&(Re=4-W%4),K.set(new Uint8Array(Re).buffer,ue.outOffset+ue.origLength),Z=W+Re})),q.slice(0,Z)},Object.defineProperty(s,"__esModule",{value:!0}),s})({}).convert_streams}function TS(s,e){let t={M:2,L:2,Q:4,C:6,Z:0},i={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},n=1,r=2,o=4,a=8,l=16,c=32,h;function u(M){if(!h){let _={R:r,L:n,D:o,C:l,U:c,T:a};h=new Map;for(let S in i){let T=0;i[S].split(",").forEach(P=>{let[R,B]=P.split("+");R=parseInt(R,36),B=B?parseInt(B,36):0,h.set(T+=R,_[S]);for(let D=B;D--;)h.set(++T,_[S])})}}return h.get(M)||c}let f=1,A=2,m=3,d=4,p=[null,"isol","init","fina","medi"];function g(M){let _=new Uint8Array(M.length),S=c,T=f,P=-1;for(let R=0;R<M.length;R++){let B=M.codePointAt(R),D=u(B)|0,N=f;D&a||(S&(n|o|l)?D&(r|o|l)?(N=m,(T===f||T===m)&&_[P]++):D&(n|c)&&(T===A||T===d)&&_[P]--:S&(r|c)&&(T===A||T===d)&&_[P]--,T=_[R]=N,S=D,P=R,B>65535&&R++)}return _}function v(M,_){let S=[];for(let P=0;P<_.length;P++){let R=_.codePointAt(P);R>65535&&P++,S.push(s.U.codeToGlyph(M,R))}let T=M.GSUB;if(T){let{lookupList:P,featureList:R}=T,B,D=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,N=[];R.forEach(O=>{if(D.test(O.tag))for(let G=0;G<O.tab.length;G++){if(N[O.tab[G]])continue;N[O.tab[G]]=!0;let J=P[O.tab[G]],H=/^(isol|init|fina|medi)$/.test(O.tag);H&&!B&&(B=g(_));for(let z=0;z<S.length;z++)(!B||!H||p[B[z]]===O.tag)&&s.U._applySubs(S,z,J,P)}})}return S}function E(M,_){let S=new Int16Array(_.length*3),T=0;for(;T<_.length;T++){let D=_[T];if(D===-1)continue;S[T*3+2]=M.hmtx.aWidth[D];let N=M.GPOS;if(N){let O=N.lookupList;for(let G=0;G<O.length;G++){let J=O[G];for(let H=0;H<J.tabs.length;H++){let z=J.tabs[H];if(J.ltype===1){if(s._lctf.coverageIndex(z.coverage,D)!==-1&&z.pos){B(z.pos,T);break}}else if(J.ltype===2){let I=null,U=P();if(U!==-1){let W=s._lctf.coverageIndex(z.coverage,_[U]);if(W!==-1){if(z.fmt===1){let L=z.pairsets[W];for(let V=0;V<L.length;V++)L[V].gid2===D&&(I=L[V])}else if(z.fmt===2){let L=s.U._getGlyphClass(_[U],z.classDef1),V=s.U._getGlyphClass(D,z.classDef2);I=z.matrix[L][V]}if(I){I.val1&&B(I.val1,U),I.val2&&B(I.val2,T);break}}}}else if(J.ltype===4){let I=s._lctf.coverageIndex(z.markCoverage,D);if(I!==-1){let U=P(R),W=U===-1?-1:s._lctf.coverageIndex(z.baseCoverage,_[U]);if(W!==-1){let L=z.markArray[I],V=z.baseArray[W][L.markClass];S[T*3]=V.x-L.x+S[U*3]-S[U*3+2],S[T*3+1]=V.y-L.y+S[U*3+1];break}}}else if(J.ltype===6){let I=s._lctf.coverageIndex(z.mark1Coverage,D);if(I!==-1){let U=P();if(U!==-1){let W=_[U];if(x(M,W)===3){let L=s._lctf.coverageIndex(z.mark2Coverage,W);if(L!==-1){let V=z.mark1Array[I],Z=z.mark2Array[L][V.markClass];S[T*3]=Z.x-V.x+S[U*3]-S[U*3+2],S[T*3+1]=Z.y-V.y+S[U*3+1];break}}}}}}}}else if(M.kern&&!M.cff){let O=P();if(O!==-1){let G=M.kern.glyph1.indexOf(_[O]);if(G!==-1){let J=M.kern.rval[G].glyph2.indexOf(D);J!==-1&&(S[O*3+2]+=M.kern.rval[G].vals[J])}}}}return S;function P(D){for(let N=T-1;N>=0;N--)if(_[N]!==-1&&(!D||D(_[N])))return N;return-1}function R(D){return x(M,D)===1}function B(D,N){for(let O=0;O<3;O++)S[N*3+O]+=D[O]||0}}function x(M,_){let S=M.GDEF&&M.GDEF.glyphClassDef;return S?s.U._getGlyphClass(_,S):0}function w(...M){for(let _=0;_<M.length;_++)if(typeof M[_]=="number")return M[_]}function y(M){let _=Object.create(null),S=M["OS/2"],T=M.hhea,P=M.head.unitsPerEm,R=w(S&&S.sTypoAscender,T&&T.ascender,P),B={unitsPerEm:P,ascender:R,descender:w(S&&S.sTypoDescender,T&&T.descender,0),capHeight:w(S&&S.sCapHeight,R),xHeight:w(S&&S.sxHeight,R),lineGap:w(S&&S.sTypoLineGap,T&&T.lineGap),supportsCodePoint(D){return s.U.codeToGlyph(M,D)>0},forEachGlyph(D,N,O,G){let J=0,H=1/B.unitsPerEm*N,z=v(M,D),I=0,U=E(M,z);return z.forEach((W,L)=>{if(W!==-1){let V=_[W];if(!V){let{cmds:Z,crds:K}=s.U.glyphToPath(M,W),q="",de=0;for(let De=0,Re=Z.length;De<Re;De++){let Te=t[Z[De]];q+=Z[De];for(let Ge=1;Ge<=Te;Ge++)q+=(Ge>1?",":"")+K[de++]}let Ie,ue,pe,je;if(K.length){Ie=ue=1/0,pe=je=-1/0;for(let De=0,Re=K.length;De<Re;De+=2){let Te=K[De],Ge=K[De+1];Te<Ie&&(Ie=Te),Ge<ue&&(ue=Ge),Te>pe&&(pe=Te),Ge>je&&(je=Ge)}}else Ie=pe=ue=je=0;V=_[W]={index:W,advanceWidth:M.hmtx.aWidth[W],xMin:Ie,yMin:ue,xMax:pe,yMax:je,path:q}}G.call(null,V,J+U[L*3]*H,U[L*3+1]*H,I),J+=U[L*3+2]*H,O&&(J+=O*N)}I+=D.codePointAt(I)>65535?2:1}),J}};return B}return function(_){let S=new Uint8Array(_,0,4),T=s._bin.readASCII(S,0,4);if(T==="wOFF")_=e(_);else if(T==="wOF2")throw new Error("woff2 fonts not supported");return y(s.parse(_)[0])}}function CS(){return(function(s){var e=function(){this.buckets=new Map};e.prototype.add=function(E){var x=E>>5;this.buckets.set(x,(this.buckets.get(x)||0)|1<<(31&E))},e.prototype.has=function(E){var x=this.buckets.get(E>>5);return x!==void 0&&(x&1<<(31&E))!=0},e.prototype.serialize=function(){var E=[];return this.buckets.forEach((function(x,w){E.push((+w).toString(36)+":"+x.toString(36))})),E.join(",")},e.prototype.deserialize=function(E){var x=this;this.buckets.clear(),E.split(",").forEach((function(w){var y=w.split(":");x.buckets.set(parseInt(y[0],36),parseInt(y[1],36))}))};var t=Math.pow(2,8),i=t-1,n=~i;function r(E){var x=(function(y){return y&n})(E).toString(16),w=(function(y){return(y&n)+t-1})(E).toString(16);return"codepoint-index/plane"+(E>>16)+"/"+x+"-"+w+".json"}function o(E,x){var w=E&i,y=x.codePointAt(w/6|0);return((y=(y||48)-48)&1<<w%6)!=0}function a(E,x){var w;(w=E,w.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(y){return y.split("-").map((function(M){return parseInt(M.trim(),16)}))}))).forEach((function(y){var M=y[0],_=y[1];_===void 0&&(_=M),x(M,_)}))}function l(E,x){a(E,(function(w,y){for(var M=w;M<=y;M++)x(M)}))}var c={},h={},u=new WeakMap,f="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function A(E){var x=u.get(E);return x||(x=new e,l(E.ranges,(function(w){return x.add(w)})),u.set(E,x)),x}var m,d=new Map;function p(E,x,w){return E[x]?x:E[w]?w:(function(y){for(var M in y)return M})(E)}function g(E,x){var w=x;if(!E.includes(w)){w=1/0;for(var y=0;y<E.length;y++)Math.abs(E[y]-x)<Math.abs(w-x)&&(w=E[y])}return w}function v(E){return m||(m=new Set,l("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(x){m.add(x)}))),m.has(E)}return s.CodePointSet=e,s.clearCache=function(){c={},h={}},s.getFontsForString=function(E,x){x===void 0&&(x={});var w,y=x.lang;y===void 0&&(y=/\p{Script=Hangul}/u.test(w=E)?"ko":/\p{Script=Hiragana}|\p{Script=Katakana}/u.test(w)?"ja":"en");var M=x.category;M===void 0&&(M="sans-serif");var _=x.style;_===void 0&&(_="normal");var S=x.weight;S===void 0&&(S=400);var T=(x.dataUrl||f).replace(/\/$/g,""),P=new Map,R=new Uint8Array(E.length),B={},D={},N=new Array(E.length),O=new Map,G=!1;function J(I){var U=d.get(I);return U||(U=fetch(T+"/"+I).then((function(W){if(!W.ok)throw new Error(W.statusText);return W.json().then((function(L){if(!Array.isArray(L)||L[0]!==1)throw new Error("Incorrect schema version; need 1, got "+L[0]);return L[1]}))})).catch((function(W){if(T!==f)return G||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+T+'", trying default CDN. '+W.message),G=!0),T=f,d.delete(I),J(I);throw W})),d.set(I,U)),U}for(var H=function(I){var U=E.codePointAt(I),W=r(U);N[I]=W,c[W]||O.has(W)||O.set(W,J(W).then((function(L){c[W]=L}))),U>65535&&(I++,z=I)},z=0;z<E.length;z++)H(z);return Promise.all(O.values()).then((function(){O.clear();for(var I=function(W){var L=E.codePointAt(W),V=null,Z=c[N[W]],K=void 0;for(var q in Z){var de=D[q];if(de===void 0&&(de=D[q]=new RegExp(q).test(y||"en")),de){for(var Ie in K=q,Z[q])if(o(L,Z[q][Ie])){V=Ie;break}break}}if(!V){e:for(var ue in Z)if(ue!==K){for(var pe in Z[ue])if(o(L,Z[ue][pe])){V=pe;break e}}}V||(console.debug("No font coverage for U+"+L.toString(16)),V="latin"),N[W]=V,h[V]||O.has(V)||O.set(V,J("font-meta/"+V+".json").then((function(je){h[V]=je}))),L>65535&&(W++,U=W)},U=0;U<E.length;U++)I(U);return Promise.all(O.values())})).then((function(){for(var I,U=null,W=0;W<E.length;W++){var L=E.codePointAt(W);if(U&&(v(L)||A(U).has(L)))R[W]=R[W-1];else{U=h[N[W]];var V=B[U.id];if(!V){var Z=U.typeforms,K=p(Z,M,"sans-serif"),q=p(Z[K],_,"normal"),de=g((I=Z[K])===null||I===void 0?void 0:I[q],S);V=B[U.id]=T+"/font-files/"+U.id+"/"+K+"."+q+"."+de+".woff"}var Ie=P.get(V);Ie==null&&(Ie=P.size,P.set(V,Ie)),R[W]=Ie}L>65535&&(W++,R[W]=R[W-1])}return{fontUrls:Array.from(P.keys()),chars:R}}))},Object.defineProperty(s,"__esModule",{value:!0}),s})({})}function DS(s,e){let t=Object.create(null),i=Object.create(null);function n(o,a,l){let c=h=>{let u=h instanceof Error?h.message:String(h);h=new Error(`Failure loading font ${o}: ${u}`),console.error(h),l(h)};try{let h=new XMLHttpRequest;h.open("get",o,!0),h.responseType="arraybuffer",h.onload=function(){if(h.status>=400||h.status===0)c(new Error(`HTTP ${h.status} ${h.statusText}`.trim()));else{let u;try{u=s(h.response),u.src=o}catch(f){c(f);return}a(u)}},h.onerror=()=>c(new Error("Network error")),h.send()}catch(h){c(h)}}function r(o,a,l){let c=t[o],h={onLoad:a,onError:l};c?a(c):i[o]?i[o].push(h):(i[o]=[h],n(o,u=>{u.src=o,t[o]=u;let f=i[o];delete i[o],f.forEach(A=>A.onLoad(u))},u=>{let f=i[o];delete i[o],f.forEach(A=>A.onError(u))}))}return function(o,a,{lang:l,fonts:c=[],style:h="normal",weight:u="normal",styleRanges:f,unicodeFontsURL:A}={},m){let d=!1;function p(_){d||(d=!0,m&&m(_ instanceof Error?_:new Error(""+_)))}let g=new Uint8Array(o.length),v=[];o.length||y();let E=new Map,x=[];if(h!=="italic"&&(h="normal"),typeof u!="number"&&(u=u==="bold"?700:400),c&&!Array.isArray(c)&&(c=[c]),c=c.map(_=>typeof _=="string"?{src:_}:_).filter(_=>!_.lang||_.lang.test(l)).reverse(),c.length){let P=0;(function R(B=0){for(let D=B,N=o.length;D<N;D++){let O=o.codePointAt(D);if((P===1&&v[g[D-1]].supportsCodePoint(O)||D>0&&/\s/.test(o[D]))&&!(f&&f[D]&&f[D].font))g[D]=g[D-1],P===2&&(x[x.length-1][1]=D);else{let G=!1;if(f&&f[D]&&f[D].font){let J=t[f[D].font];if(!J){r(f[D].font,()=>{R(D)},p);return}if(J.supportsCodePoint(O)){let H=E.get(J);typeof H!="number"&&(H=v.length,v.push(J),E.set(J,H)),g[D]=H,P=1,G=!0}}if(!G)for(let J=g[D],H=c.length;J<=H;J++)if(J===H){let z=P===2?x[(x.length||1)-1]:x[x.length]=[D,D];z[1]=D,P=2}else{g[D]=J;let{src:z,unicodeRange:I}=c.find(U=>U.label==="default")||c[0]||{};if(z&&(!I||M(O,I))){let U=t[z];if(!U){r(z,()=>{R(D)},p);return}if(U.supportsCodePoint(O)){let W=E.get(U);typeof W!="number"&&(W=v.length,v.push(U),E.set(U,W)),g[D]=W,P=1;break}}}}O>65535&&D+1<N&&(g[D+1]=g[D],D++,P===2&&(x[x.length-1][1]=D))}w()})()}else x.push([0,o.length-1]),w();function w(){if(x.length){let _=x.map(S=>o.substring(S[0],S[1]+1)).join(`
`);e.getFontsForString(_,{lang:l||void 0,style:h,weight:u,dataUrl:A}).then(({fontUrls:S,chars:T})=>{let P=v.length,R=0;x.forEach(D=>{for(let N=0,O=D[1]-D[0];N<=O;N++)g[D[0]+N]=T[R++]+P;R++});let B=0;S.length?S.forEach((D,N)=>{r(D,O=>{v[N+P]=O,++B===S.length&&y()},p)}):y()},p)}else y()}function y(){d||(d=!0,a({chars:g,fonts:v}))}function M(_,S){for(let T=0;T<S.length;T++){let[P,R=P]=S[T];if(P<=_&&_<=R)return!0}return!1}}}function BS(s,e){let i=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,n="[^\\S\\u00A0]",r=new RegExp(`${n}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function o(d,p){let g=Object.keys(p).map(Number).sort((E,x)=>E-x),v=[];for(let E of d){let x=E.start,w;for(let y of g)if(y<=x)w=p[y];else break;for(let y of g)y>x&&y<=E.end&&(v.push({start:x,end:y-1,fontObj:E.fontObj,fontSize:w}),x=y,w=p[y]);v.push({start:x,end:E.end,fontObj:E.fontObj,fontSize:w})}return v}function a({text:d,lang:p,fonts:g,style:v,weight:E,preResolvedFonts:x,unicodeFontsURL:w,styleRanges:y},M,_){let S=({chars:T,fonts:P})=>{let R,B,D=[];for(let N=0;N<T.length;N++)T[N]!==B?(B=T[N],D.push(R={start:N,end:N,fontObj:P[T[N]]})):R.end=N;M(D)};x?S(x):s(d,S,{lang:p,fonts:g,style:v,weight:E,styleRanges:y,unicodeFontsURL:w},_)}function l({text:d="",font:p,lang:g,sdfGlyphSize:v=64,fontSize:E=400,fontWeight:x=1,fontStyle:w="normal",letterSpacing:y=0,lineHeight:M="normal",maxWidth:_=1/0,direction:S,textAlign:T="left",textIndent:P=0,whiteSpace:R="normal",overflowWrap:B="normal",anchorX:D=0,anchorY:N=0,metricsOnly:O=!1,unicodeFontsURL:G,preResolvedFonts:J=null,includeCaretPositions:H=!1,chunkedBoundsSize:z=8192,colorRanges:I=null,styleRanges:U=null,sizeRanges:W=null,valignRanges:L=null},V,Z){let K=f(),q={fontLoad:0,typesetting:0};d.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),d=d.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),E=+E,y=+y,_=+_,M=M||"normal",P=+P,a({text:d,lang:g,style:w,weight:x,fonts:typeof p=="string"?[{src:p}]:p,unicodeFontsURL:G,preResolvedFonts:J,styleRanges:U},de=>{q.fontLoad=f()-K;let Ie=isFinite(_),ue=null,pe=null,je=null,De=null,Re=null,Te=null,Ge=null,Ae=null,Ve=null,be=0,me=0,st=R!=="nowrap",Le=new Map,Q=f(),Ue=P,tt=0,Xe=new A,ae=[Xe],et=null;if(L){let $=Object.keys(L).map(Number).sort((ge,ie)=>ge-ie);et=new Array(d.length).fill(null);let ne=null,fe=0;for(let ge=0;ge<d.length;ge++){for(;fe<$.length&&$[fe]<=ge;)ne=L[$[fe++]];et[ge]=ne}}(W?o(de,W):de).forEach($=>{let{fontObj:ne}=$,{ascender:fe,descender:ge,unitsPerEm:ie,lineGap:re,capHeight:Me,xHeight:ze}=ne,k=$.fontSize||E,oe=W?`${ne.src}:${k}`:ne,he=Le.get(oe);if(!he){let le=k/ie,ke=M==="normal"?(fe-ge+re)*le:M*k,Ee=(ke-(fe-ge)*le)/2,xe=Math.min(ke,(fe-ge)*le),Ke=(fe+ge)/2*le+xe/2;he={index:Le.size,src:ne.src,fontObj:ne,fontSizeMult:le,unitsPerEm:ie,ascender:fe*le,descender:ge*le,capHeight:Me*le,xHeight:ze*le,lineHeight:ke,baseline:-Ee-fe*le,caretTop:Ke,caretBottom:Ke-xe},Le.set(oe,he)}let{fontSizeMult:ve}=he,_e=d.slice($.start,$.end+1),ye,Qe;ne.forEachGlyph(_e,k,y,(le,ke,Ee,xe)=>{ke+=tt,xe+=$.start,ye=ke,Qe=le;let Ke=d.charAt(xe),nt=le.advanceWidth*ve,_t=Xe.count,Lt;if("isEmpty"in le||(le.isWhitespace=!!Ke&&new RegExp(n).test(Ke),le.canBreakAfter=!!Ke&&r.test(Ke),le.isEmpty=le.xMin===le.xMax||le.yMin===le.yMax||i.test(Ke)),!le.isWhitespace&&!le.isEmpty&&me++,st&&Ie&&!le.isWhitespace&&ke+nt+Ue>_&&_t){if(Xe.glyphAt(_t-1).glyphObj.canBreakAfter)Lt=new A,Ue=-ke;else for(let di=_t;di--;)if(di===0&&B==="break-word"){Lt=new A,Ue=-ke;break}else if(Xe.glyphAt(di).glyphObj.canBreakAfter){Lt=Xe.splitAt(di+1);let tn=Lt.glyphAt(0).x;Ue-=tn;for(let Ei=Lt.count;Ei--;)Lt.glyphAt(Ei).x-=tn;break}Lt&&(Xe.isSoftWrapped=!0,Xe=Lt,ae.push(Xe),be=_)}let Ct=Xe.glyphAt(Xe.count);Ct.glyphObj=le,Ct.x=ke+Ue;let zt=et&&et[xe];Ct.y=Ee+(typeof zt=="number"?zt:0),Ct.width=nt,Ct.charIndex=xe,Ct.fontData=he,Ke===`
`&&(Xe=new A,ae.push(Xe),Ue=-(ke+nt+y*k)+P)}),tt=ye+Qe.advanceWidth*ve+y*k});let Ye=0;ae.forEach($=>{let ne=!0;for(let fe=$.count;fe--;){let ge=$.glyphAt(fe);ne&&!ge.glyphObj.isWhitespace&&($.width=ge.x+ge.width,$.width>be&&(be=$.width),ne=!1);let{lineHeight:ie,capHeight:re,xHeight:Me,baseline:ze,ascender:k,descender:oe}=ge.fontData;ie>$.lineHeight&&($.lineHeight=ie);let he=ze-$.baseline;he<0&&($.baseline+=he,$.cap+=he,$.ex+=he),$.cap=Math.max($.cap,$.baseline+re),$.ex=Math.max($.ex,$.baseline+Me),k>$.ascender&&($.ascender=k),oe<$.descender&&($.descender=oe)}$.baseline-=Ye,$.cap-=Ye,$.ex-=Ye,Ye+=$.lineHeight});let F=0,b=0;if(D&&(typeof D=="number"?F=-D:typeof D=="string"&&(F=-be*(D==="left"?0:D==="center"?.5:D==="right"?1:h(D)))),N&&(typeof N=="number"?b=-N:typeof N=="string"&&(b=N==="top"?0:N==="top-baseline"?-ae[0].baseline:N==="top-cap"?-ae[0].cap:N==="top-ex"?-ae[0].ex:N==="middle"?Ye/2:N==="bottom"?Ye:N==="bottom-baseline"?-ae[ae.length-1].baseline:h(N)*Ye)),!O){let $=e.getEmbeddingLevels(d,S);ue=new Uint16Array(me),pe=new Uint8Array(me),je=new Float32Array(me*2),De={},Ae=[1/0,1/0,-1/0,-1/0],Ve=[],H&&(Ge=new Float32Array(d.length*4)),I&&(Re=new Uint8Array(me*3)),W&&(Te=new Float32Array(me));let ne=0,fe=-1,ge=-1,ie,re;if(ae.forEach((Me,ze)=>{let{count:k,width:oe}=Me;if(k>0){let he=0;for(let ke=k;ke--&&Me.glyphAt(ke).glyphObj.isWhitespace;)he++;let ve=0,_e=0;if(T==="center")ve=(be-oe)/2;else if(T==="right")ve=be-oe;else if(T==="justify"&&Me.isSoftWrapped){let ke=0;for(let Ee=k-he;Ee--;)Me.glyphAt(Ee).glyphObj.isWhitespace&&ke++;_e=(be-oe)/ke}if(_e||ve){let ke=0;for(let Ee=0;Ee<k;Ee++){let xe=Me.glyphAt(Ee),Ke=xe.glyphObj;xe.x+=ve+ke,_e!==0&&Ke.isWhitespace&&Ee<k-he&&(ke+=_e,xe.width+=_e)}}let ye=e.getReorderSegments(d,$,Me.glyphAt(0).charIndex,Me.glyphAt(Me.count-1).charIndex);for(let ke=0;ke<ye.length;ke++){let[Ee,xe]=ye[ke],Ke=1/0,nt=-1/0;for(let _t=0;_t<k;_t++)if(Me.glyphAt(_t).charIndex>=Ee){let Lt=_t,Ct=_t;for(;Ct<k;Ct++){let zt=Me.glyphAt(Ct);if(zt.charIndex>xe)break;Ct<k-he&&(Ke=Math.min(Ke,zt.x),nt=Math.max(nt,zt.x+zt.width))}for(let zt=Lt;zt<Ct;zt++){let di=Me.glyphAt(zt);di.x=nt-(di.x+di.width-Ke)}break}}let Qe,le=ke=>Qe=ke;for(let ke=0;ke<k;ke++){let Ee=Me.glyphAt(ke);Qe=Ee.glyphObj;let xe=Qe.index,Ke=$.levels[Ee.charIndex]&1;if(Ke){let nt=e.getMirroredCharacter(d[Ee.charIndex]);nt&&Ee.fontData.fontObj.forEachGlyph(nt,0,0,le)}if(H){let{charIndex:nt,fontData:_t}=Ee,Lt=Ee.x+F,Ct=Ee.x+Ee.width+F;Ge[nt*4]=Ke?Ct:Lt,Ge[nt*4+1]=Ke?Lt:Ct,Ge[nt*4+2]=Me.baseline+_t.caretBottom+b,Ge[nt*4+3]=Me.baseline+_t.caretTop+b;let zt=nt-fe;zt>1&&u(Ge,fe,zt),fe=nt}if(I){let{charIndex:nt}=Ee;for(;nt>ge;)ge++,I.hasOwnProperty(ge)&&(re=I[ge])}if(!Qe.isWhitespace&&!Qe.isEmpty){let nt=ne++,{fontSizeMult:_t,src:Lt,index:Ct}=Ee.fontData,zt=De[Lt]||(De[Lt]={});zt[xe]||(zt[xe]={path:Qe.path,pathBounds:[Qe.xMin,Qe.yMin,Qe.xMax,Qe.yMax]});let di=Ee.x+F,tn=Ee.y+Me.baseline+b;je[nt*2]=di,je[nt*2+1]=tn;let Ei=di+Qe.xMin*_t,Cn=tn+Qe.yMin*_t,gn=di+Qe.xMax*_t,Dn=tn+Qe.yMax*_t;Ei<Ae[0]&&(Ae[0]=Ei),Cn<Ae[1]&&(Ae[1]=Cn),gn>Ae[2]&&(Ae[2]=gn),Dn>Ae[3]&&(Ae[3]=Dn),nt%z===0&&(ie={start:nt,end:nt,rect:[1/0,1/0,-1/0,-1/0]},Ve.push(ie)),ie.end++;let Li=ie.rect;if(Ei<Li[0]&&(Li[0]=Ei),Cn<Li[1]&&(Li[1]=Cn),gn>Li[2]&&(Li[2]=gn),Dn>Li[3]&&(Li[3]=Dn),ue[nt]=xe,pe[nt]=Ct,I){let ar=nt*3;Re[ar]=re>>16&255,Re[ar+1]=re>>8&255,Re[ar+2]=re&255}Te&&(Te[nt]=Ee.fontData.fontSizeMult)}}}}),Ge){let Me=d.length-fe;Me>1&&u(Ge,fe,Me)}}let X=[];Le.forEach(({index:$,src:ne,unitsPerEm:fe,ascender:ge,descender:ie,lineHeight:re,capHeight:Me,xHeight:ze})=>{X[$]={src:ne,unitsPerEm:fe,ascender:ge,descender:ie,lineHeight:re,capHeight:Me,xHeight:ze}}),q.typesetting=f()-Q,V({glyphIds:ue,glyphFontIndices:pe,glyphPositions:je,glyphData:De,fontData:X,caretPositions:Ge,glyphColors:Re,glyphFontSizeMultipliers:Te,chunkedBounds:Ve,fontSize:E,topBaseline:b+ae[0].baseline,blockBounds:[F,b-Ye,F+be,b],visibleBounds:Ae,timings:q})},Z)}function c(d,p,g){l({...d,metricsOnly:!0},v=>{let[E,x,w,y]=v.blockBounds;p({width:w-E,height:y-x})},g)}function h(d){let p=d.match(/^([\d.]+)%$/),g=p?parseFloat(p[1]):NaN;return isNaN(g)?0:g/100}function u(d,p,g){let v=d[p*4],E=d[p*4+1],x=d[p*4+2],w=d[p*4+3],y=(E-v)/g;for(let M=0;M<g;M++){let _=(p+M)*4;d[_]=v+y*M,d[_+1]=v+y*(M+1),d[_+2]=x,d[_+3]=w}}function f(){return(self.performance||Date).now()}function A(){this.data=[]}let m=["glyphObj","x","y","width","charIndex","fontData"];return A.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,ascender:0,descender:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/m.length)},glyphAt(d){let p=A.flyweight;return p.data=this.data,p.index=d,p},splitAt(d){let p=new A;return p.data=this.data.splice(d*m.length),p}},A.flyweight=m.reduce((d,p,g,v)=>(Object.defineProperty(d,p,{get(){return this.data[this.index*m.length+g]},set(E){this.data[this.index*m.length+g]=E}}),d),{data:null,index:0}),{typeset:l,measure:c}}function IS(s,e,t,i,n,r,o,a,l,c,h=!0){return h?FS(s,e,t,i,n,r,o,a,l,c).then(null,u=>(x0||(console.warn("WebGL SDF generation failed, falling back to JS",u),x0=!0),E0(s,e,t,i,n,r,o,a,l,c))):E0(s,e,t,i,n,r,o,a,l,c)}function D0(){let s=zs();for(;hu.length&&zs()-s<US;)hu.shift()();ud=hu.length?setTimeout(D0,0):0}function E0(s,e,t,i,n,r,o,a,l,c){let h="TroikaTextSDFGenerator_JS_"+LS++%PS,u=_0[h];return u||(u=_0[h]={workerModule:Ns({name:h,workerId:h,dependencies:[sd,zs],init(f,A){let m=f().javascript.generate;return function(...d){let p=A();return{textureData:m(...d),timing:A()-p}}},getTransferables(f){return[f.textureData.buffer]}}),requests:0,idleTimer:null}),u.requests++,clearTimeout(u.idleTimer),u.workerModule(s,e,t,i,n,r).then(({textureData:f,timing:A})=>{let m=zs(),d=new Uint8Array(f.length*4);for(let p=0;p<f.length;p++)d[p*4+c]=f[p];return uu.webglUtils.renderImageData(o,d,a,l,s,e,1<<3-c),A+=zs()-m,--u.requests===0&&(u.idleTimer=setTimeout(()=>{h0(h)},NS)),{timing:A}})}function OS(s){s._warm||(uu.webgl.isSupported(s),s._warm=!0)}function Yo(){return(self.performance||Date).now()}function HS(s,e){kS=!0,s=QS({},s);let t=Yo(),{defaultFontURL:i}=Os,n=[];if(i&&n.push({label:"system",src:lu(i)}),s.font&&n.push({label:"default",src:lu(s.font)}),typeof s.text<"u"?s.text=""+s.text:s.text="",s.sdfGlyphSize=s.sdfGlyphSize||Os.sdfGlyphSize,s.unicodeFontsURL=s.unicodeFontsURL||Os.unicodeFontsURL,s.styleRanges){s.colorRanges={0:ld.set(s.color).getHex()};for(let[m,d]of Object.entries(s.styleRanges)){if(d===null&&(d={color:null,font:null,size:null,valign:null},s.styleRanges[m]=d),d.color!==void 0&&d.color!==null){let p=d.color;typeof p!="number"&&(p=ld.set(p).getHex()),s.colorRanges[m]=p}else d.color===null&&(s.colorRanges[m]=ld.set(s.color).getHex());if(d.font){let p=lu(d.font);s.styleRanges[m].font=p,n.map(g=>g.src).indexOf(p)===-1&&n.push({label:"style",src:p})}else d.font===null&&s.font&&(s.styleRanges[m].font=lu(s.font));if(d.size!==void 0&&d.size!==null){let p=+d.size;!isNaN(p)&&p>0&&(s.sizeRanges||(s.sizeRanges={}),s.sizeRanges[m]=p)}else d.size===null&&(s.sizeRanges||(s.sizeRanges={}),s.sizeRanges[m]=s.fontSize);d.valign!==void 0&&(s.valignRanges||(s.valignRanges={}),s.valignRanges[m]=d.valign)}}s.font=n,Object.freeze(s);let{textureWidth:r,sdfExponent:o}=Os,{sdfGlyphSize:a}=s,l=r/a*4,c=y0[a];if(!c){let m=document.createElement("canvas");m.width=r,m.height=a*256/l,c=y0[a]={glyphCount:0,sdfGlyphSize:a,sdfCanvas:m,sdfTexture:new li(m,void 0,void 0,void 0,gi,gi),contextLost:!1,glyphsByFont:new Map},c.sdfTexture.generateMipmaps=!1,GS(c)}let{sdfTexture:h,sdfCanvas:u}=c;(Os.useWorker?I0:YS)(s).then(m=>{let{glyphIds:d,glyphFontIndices:p,fontData:g,glyphPositions:v,fontSize:E,glyphFontSizeMultipliers:x,timings:w}=m,y=[],M=new Float32Array(d.length*4),_=0,S=0,T=Yo(),P=g.map(O=>{let G=c.glyphsByFont.get(O.src);return G||c.glyphsByFont.set(O.src,G=new Map),G});d.forEach((O,G)=>{let J=p[G],{src:H,unitsPerEm:z}=g[J],I=P[J].get(O);if(!I){let{path:Z,pathBounds:K}=m.glyphData[H][O],q=Math.max(K[2]-K[0],K[3]-K[1])/a*(Os.sdfMargin*a+.5),de=c.glyphCount++,Ie=[K[0]-q,K[1]-q,K[2]+q,K[3]+q];P[J].set(O,I={path:Z,atlasIndex:de,sdfViewBox:Ie}),y.push(I)}let{sdfViewBox:U}=I,W=v[S++],L=v[S++],V=x?x[G]:E/z;M[_++]=W+U[0]*V,M[_++]=L+U[1]*V,M[_++]=W+U[2]*V,M[_++]=L+U[3]*V,d[G]=I.atlasIndex}),w.quads=(w.quads||0)+(Yo()-T);let R=Yo();w.sdf={};let B=u.height,D=Math.ceil(c.glyphCount/l),N=Math.pow(2,Math.ceil(Math.log2(D*a)));N>B&&(console.info(`Increasing SDF texture size ${B}->${N}`),zS(u,r,N),h.dispose()),Promise.all(y.map(O=>R0(O,c,s.gpuAccelerateSDF).then(({timing:G})=>{w.sdf[O.atlasIndex]=G}))).then(()=>{y.length&&!c.contextLost&&(B0(c),h.needsUpdate=!0),w.sdfTotal=Yo()-R,w.total=Yo()-t,e(Object.freeze({parameters:s,sdfTexture:h,sdfGlyphSize:a,sdfExponent:o,glyphBounds:M,glyphAtlasIndices:d,glyphColors:m.glyphColors,caretPositions:m.caretPositions,chunkedBounds:m.chunkedBounds,ascender:m.ascender,descender:m.descender,lineHeight:m.lineHeight,capHeight:m.capHeight,xHeight:m.xHeight,topBaseline:m.topBaseline,blockBounds:m.blockBounds,visibleBounds:m.visibleBounds,timings:m.timings}))},A)},A);function A(m){e(null,m)}Promise.resolve().then(()=>{c.contextLost||OS(u)})}function R0({path:s,atlasIndex:e,sdfViewBox:t},{sdfGlyphSize:i,sdfCanvas:n,contextLost:r},o){if(r)return Promise.resolve({timing:-1});let{textureWidth:a,sdfExponent:l}=Os,c=Math.max(t[2]-t[0],t[3]-t[1]),h=Math.floor(e/4),u=h%(a/i)*i,f=Math.floor(h/(a/i))*i,A=e%4;return IS(i,i,s,t,c,l,n,u,f,A,o)}function GS(s){let e=s.sdfCanvas;e.addEventListener("webglcontextlost",t=>{console.log("Context Lost",t),t.preventDefault(),s.contextLost=!0}),e.addEventListener("webglcontextrestored",t=>{console.log("Context Restored",t),s.contextLost=!1;let i=[];s.glyphsByFont.forEach(n=>{n.forEach(r=>{i.push(R0(r,s,!0))})}),Promise.all(i).then(()=>{B0(s),s.sdfTexture.needsUpdate=!0})})}function QS(s,e){for(let t in e)e.hasOwnProperty(t)&&(s[t]=e[t]);return s}function lu(s){return au||(au=typeof document>"u"?{}:document.createElement("a")),au.href=s,au.href}function B0(s){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");let{sdfCanvas:e,sdfTexture:t}=s,{width:i,height:n}=e,r=s.sdfCanvas.getContext("webgl"),o=t.image.data;(!o||o.length!==i*n*4)&&(o=new Uint8Array(i*n*4),t.image={width:i,height:n,data:o},t.flipY=!1,t.isDataTexture=!0),r.readPixels(0,0,i,n,r.RGBA,r.UNSIGNED_BYTE,o)}}function WS(s){let e=w0[s];return e||(e=w0[s]=new ei(1,1,s,s).translate(.5,.5,0)),e}function $S(s){let e=ou(s,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new Ce},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new St(0,0,0,0)},uTroikaClipRect:{value:new St(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new Ce},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new Be},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new at},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:JS,vertexTransform:KS,fragmentDefs:qS,fragmentColorTransform:ZS,customRewriter({vertexShader:t,fragmentShader:i}){let n=/\buniform\s+vec3\s+diffuse\b/;return n.test(i)&&(i=i.replace(n,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),n.test(t)||(t=t.replace(ad,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:t,fragmentShader:i}}});return e.transparent=!0,e.forceSinglePass=!0,Object.defineProperties(e,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),e}function C0(s){return Array.isArray(s)?s[0]:s}var bS,RS,zs,uu,x0,hu,US,ud,FS,PS,NS,_0,LS,zS,Os,ld,kS,y0,au,VS,I0,YS,w0,jS,S0,XS,fd,JS,KS,qS,ZS,Ad,T0,b0,cu,cd,_l,eT,hd,U0,F0,tT,iT,P0,nT,Wo,TD,bD,N0=Mt(()=>{ri();u0();f0();d0();v0();bS=Ns({name:"Typr Font Parser",dependencies:[wS,SS,TS],init(s,e,t){let i=s(),n=e();return t(i,n)}});RS=Ns({name:"FontResolver",dependencies:[DS,bS,CS],init(s,e,t){return s(e,t())}});zs=()=>(self.performance||Date).now(),uu=sd();hu=[],US=5,ud=0;FS=(...s)=>new Promise((e,t)=>{hu.push(()=>{let i=zs();try{uu.webgl.generateIntoCanvas(...s),e({timing:zs()-i})}catch(n){t(n)}}),ud||(ud=setTimeout(D0,0))}),PS=4,NS=2e3,_0={},LS=0;zS=uu.webglUtils.resizeWebGLCanvasWithoutClearing,Os={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},ld=new Be,kS=!1;y0=Object.create(null);VS=Ns({name:"Typesetter",dependencies:[BS,RS,A0],init(s,e,t){return s(e,t())}}),I0=Ns({name:"Typesetter",dependencies:[VS],init(s){return function(e){return new Promise((t,i)=>{s.typeset(e,t,i)})}},getTransferables(s){let e=[];for(let t in s)s[t]&&s[t].buffer&&e.push(s[t].buffer);return e}}),YS=I0.onMainThread,w0={};jS="aTroikaGlyphBounds",S0="aTroikaGlyphIndex",XS="aTroikaGlyphColor",fd=class extends bs{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new On,this.boundingBox=new fn,this.instanceCount=0,this.setDrawRange(0,0)}computeBoundingSphere(){}computeBoundingBox(){}set detail(e){if(e!==this._detail){this._detail=e,(typeof e!="number"||e<1)&&(e=1);let t=WS(e);["position","normal","uv"].forEach(i=>{this.attributes[i]=t.attributes[i].clone()}),this.setIndex(t.getIndex().clone())}}get detail(){return this._detail}set curveRadius(e){e!==this._curveRadius&&(this._curveRadius=e,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(e,t,i,n,r){this.updateAttributeData(jS,e,4),this.updateAttributeData(S0,t,1),this.updateAttributeData(XS,r,3),this._blockBounds=i,this._chunkedBounds=n,this.instanceCount=t.length,this.setDrawRange(0,1/0),this._updateBounds()}_updateBounds(){let e=this._blockBounds;if(e){let{curveRadius:t,boundingBox:i}=this;if(t){let{PI:n,floor:r,min:o,max:a,sin:l,cos:c}=Math,h=n/2,u=n*2,f=Math.abs(t),A=e[0]/f,m=e[2]/f,d=r((A+h)/u)!==r((m+h)/u)?-f:o(l(A)*f,l(m)*f),p=r((A-h)/u)!==r((m-h)/u)?f:a(l(A)*f,l(m)*f),g=r((A+n)/u)!==r((m+n)/u)?f*2:a(f-c(A)*f,f-c(m)*f);i.min.set(d,e[1],t<0?-g:0),i.max.set(p,e[3],t<0?0:g)}else i.min.set(e[0],e[1],0),i.max.set(e[2],e[3],0);i.getBoundingSphere(this.boundingSphere)}}applyClipRect(e){let t=this.getAttribute(S0).count,i=this._chunkedBounds;if(i)for(let n=i.length;n--;){t=i[n].end;let r=i[n].rect;if(r[1]<e.w&&r[3]>e.y&&r[0]<e.z&&r[2]>e.x)break}this.instanceCount=t}updateAttributeData(e,t,i){let n=this.getAttribute(e);if(t)if(n&&n.array.length===t.length)n.array.set(t),n.updateRange===void 0&&(n.updateRange={offset:0,count:-1}),n.needsUpdate=!0;else{let r=new tr(t,i);r.updateRange===void 0&&(r.updateRange={offset:0,count:-1}),this.setAttribute(e,r),delete this._maxInstanceCount,this.dispose()}else n&&this.deleteAttribute(e)}},JS=`
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform vec4 uTroikaTotalBounds;
uniform vec4 uTroikaClipRect;
uniform mat3 uTroikaOrient;
uniform bool uTroikaUseGlyphColors;
uniform float uTroikaEdgeOffset;
uniform float uTroikaBlurRadius;
uniform vec2 uTroikaPositionOffset;
uniform float uTroikaCurveRadius;
attribute vec4 aTroikaGlyphBounds;
attribute float aTroikaGlyphIndex;
attribute vec3 aTroikaGlyphColor;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec3 vTroikaGlyphColor;
varying vec2 vTroikaGlyphDimensions;
`,KS=`
vec4 bounds = aTroikaGlyphBounds;
bounds.xz += uTroikaPositionOffset.x;
bounds.yw -= uTroikaPositionOffset.y;

vec4 outlineBounds = vec4(
  bounds.xy - uTroikaEdgeOffset - uTroikaBlurRadius,
  bounds.zw + uTroikaEdgeOffset + uTroikaBlurRadius
);
vec4 clippedBounds = vec4(
  clamp(outlineBounds.xy, uTroikaClipRect.xy, uTroikaClipRect.zw),
  clamp(outlineBounds.zw, uTroikaClipRect.xy, uTroikaClipRect.zw)
);

vec2 clippedXY = (mix(clippedBounds.xy, clippedBounds.zw, position.xy) - bounds.xy) / (bounds.zw - bounds.xy);

position.xy = mix(bounds.xy, bounds.zw, clippedXY);

uv = (position.xy - uTroikaTotalBounds.xy) / (uTroikaTotalBounds.zw - uTroikaTotalBounds.xy);

float rad = uTroikaCurveRadius;
if (rad != 0.0) {
  float angle = position.x / rad;
  position.xz = vec2(sin(angle) * rad, rad - cos(angle) * rad);
  normal.xz = vec2(sin(angle), cos(angle));
}
  
position = uTroikaOrient * position;
normal = uTroikaOrient * normal;

vTroikaGlyphUV = clippedXY.xy;
vTroikaGlyphDimensions = vec2(bounds[2] - bounds[0], bounds[3] - bounds[1]);


float txCols = uTroikaSDFTextureSize.x / uTroikaSDFGlyphSize;
vec2 txUvPerSquare = uTroikaSDFGlyphSize / uTroikaSDFTextureSize;
vec2 txStartUV = txUvPerSquare * vec2(
  mod(floor(aTroikaGlyphIndex / 4.0), txCols),
  floor(floor(aTroikaGlyphIndex / 4.0) / txCols)
);
vTroikaTextureUVBounds = vec4(txStartUV, vec2(txStartUV) + txUvPerSquare);
vTroikaTextureChannel = mod(aTroikaGlyphIndex, 4.0);
`,qS=`
uniform sampler2D uTroikaSDFTexture;
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform float uTroikaSDFExponent;
uniform float uTroikaEdgeOffset;
uniform float uTroikaFillOpacity;
uniform float uTroikaBlurRadius;
uniform vec3 uTroikaStrokeColor;
uniform float uTroikaStrokeWidth;
uniform float uTroikaStrokeOpacity;
uniform bool uTroikaSDFDebug;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec2 vTroikaGlyphDimensions;

float troikaSdfValueToSignedDistance(float alpha) {
  // Inverse of exponential encoding in webgl-sdf-generator
  
  float maxDimension = max(vTroikaGlyphDimensions.x, vTroikaGlyphDimensions.y);
  float absDist = (1.0 - pow(2.0 * (alpha > 0.5 ? 1.0 - alpha : alpha), 1.0 / uTroikaSDFExponent)) * maxDimension;
  float signedDist = absDist * (alpha > 0.5 ? -1.0 : 1.0);
  return signedDist;
}

float troikaGlyphUvToSdfValue(vec2 glyphUV) {
  vec2 textureUV = mix(vTroikaTextureUVBounds.xy, vTroikaTextureUVBounds.zw, glyphUV);
  vec4 rgba = texture2D(uTroikaSDFTexture, textureUV);
  float ch = floor(vTroikaTextureChannel + 0.5); //NOTE: can't use round() in WebGL1
  return ch == 0.0 ? rgba.r : ch == 1.0 ? rgba.g : ch == 2.0 ? rgba.b : rgba.a;
}

float troikaGlyphUvToDistance(vec2 uv) {
  return troikaSdfValueToSignedDistance(troikaGlyphUvToSdfValue(uv));
}

float troikaGetAADist() {
  
  #if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  return length(fwidth(vTroikaGlyphUV * vTroikaGlyphDimensions)) * 0.5;
  #else
  return vTroikaGlyphDimensions.x / 64.0;
  #endif
}

float troikaGetFragDistValue() {
  vec2 clampedGlyphUV = clamp(vTroikaGlyphUV, 0.5 / uTroikaSDFGlyphSize, 1.0 - 0.5 / uTroikaSDFGlyphSize);
  float distance = troikaGlyphUvToDistance(clampedGlyphUV);
 
  // Extrapolate distance when outside bounds:
  distance += clampedGlyphUV == vTroikaGlyphUV ? 0.0 : 
    length((vTroikaGlyphUV - clampedGlyphUV) * vTroikaGlyphDimensions);

  

  return distance;
}

float troikaGetEdgeAlpha(float distance, float distanceOffset, float aaDist) {
  #if defined(IS_DEPTH_MATERIAL) || defined(IS_DISTANCE_MATERIAL)
  float alpha = step(-distanceOffset, -distance);
  #else

  float alpha = smoothstep(
    distanceOffset + aaDist,
    distanceOffset - aaDist,
    distance
  );
  #endif

  return alpha;
}
`,ZS=`
float aaDist = troikaGetAADist();
float fragDistance = troikaGetFragDistValue();
float edgeAlpha = uTroikaSDFDebug ?
  troikaGlyphUvToSdfValue(vTroikaGlyphUV) :
  troikaGetEdgeAlpha(fragDistance, uTroikaEdgeOffset, max(aaDist, uTroikaBlurRadius));

#if !defined(IS_DEPTH_MATERIAL) && !defined(IS_DISTANCE_MATERIAL)
vec4 fillRGBA = gl_FragColor;
fillRGBA.a *= uTroikaFillOpacity;
vec4 strokeRGBA = uTroikaStrokeWidth == 0.0 ? fillRGBA : vec4(uTroikaStrokeColor, uTroikaStrokeOpacity);
if (fillRGBA.a == 0.0) fillRGBA.rgb = strokeRGBA.rgb;
gl_FragColor = mix(fillRGBA, strokeRGBA, smoothstep(
  -uTroikaStrokeWidth - aaDist,
  -uTroikaStrokeWidth + aaDist,
  fragDistance
));
gl_FragColor.a *= edgeAlpha;
#endif

if (edgeAlpha == 0.0) {
  discard;
}
`;Ad=new Mi({color:16777215,side:Kt,transparent:!0}),T0=8421504,b0=new At,cu=new Y,cd=new Y,_l=[],eT=new Y,hd="+x+y";U0=()=>{let s=new Pe(new ei(1,1),Ad);return U0=()=>s,s},F0=()=>{let s=new Pe(new ei(1,1,32,1),Ad);return F0=()=>s,s},tT={type:"syncstart"},iT={type:"synccomplete"},P0=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","styleRanges","sdfGlyphSize"],nT=P0.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail"),Wo=class extends Pe{constructor(){let e=new fd;super(e,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.styleRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=T0,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=hd,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(e){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(e):(this._isSyncing=!0,this.dispatchEvent(tT),HS({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,color:this.color,styleRanges:this.styleRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},(t,i)=>{this._isSyncing=!1,i||(this._textRenderInfo=t,this.geometry.updateGlyphs(t.glyphBounds,t.glyphAtlasIndices,t.blockBounds,t.chunkedBounds,t.glyphColors));let n=this._queuedSyncs;n&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(r=>{n.forEach(o=>o&&o(r))})),i?this.dispatchEvent({type:"syncerror",error:i}):this.dispatchEvent(iT),e&&e(i)})))}onBeforeRender(e,t,i,n,r,o){this.sync(),r.isTroikaTextMaterial&&this._prepareForRender(r)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(e){return $S(e)}get material(){let e=this._derivedMaterial,t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=Ad.clone());if((!e||!e.isDerivedFrom(t))&&(e=this._derivedMaterial=this.createDerivedMaterial(t),t.addEventListener("dispose",function i(){t.removeEventListener("dispose",i),e.dispose()})),this.hasOutline()){let i=e._outlineMtl;return i||(i=e._outlineMtl=Object.create(e,{id:{value:e.id+.1}}),i.isTextOutlineMaterial=!0,i.depthWrite=!1,i.map=null,e.addEventListener("dispose",function n(){e.removeEventListener("dispose",n),i.dispose()})),[i,e]}else return e}set material(e){e&&e.isTroikaTextMaterial?(this._derivedMaterial=e,this._baseMaterial=e.baseMaterial):this._baseMaterial=e}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(e){this.geometry.detail=e}get curveRadius(){return this.geometry.curveRadius}set curveRadius(e){this.geometry.curveRadius=e}get customDepthMaterial(){return C0(this.material).getDepthMaterial()}set customDepthMaterial(e){}get customDistanceMaterial(){return C0(this.material).getDistanceMaterial()}set customDistanceMaterial(e){}_prepareForRender(e){let t=e.isTextOutlineMaterial,i=e.uniforms,n=this.textRenderInfo;if(n){let{sdfTexture:a,blockBounds:l}=n;i.uTroikaSDFTexture.value=a,i.uTroikaSDFTextureSize.value.set(a.image.width,a.image.height),i.uTroikaSDFGlyphSize.value=n.sdfGlyphSize,i.uTroikaSDFExponent.value=n.sdfExponent,i.uTroikaTotalBounds.value.fromArray(l),i.uTroikaUseGlyphColors.value=!t&&!!n.glyphColors;let c=0,h=0,u=0,f,A,m,d=0,p=0;if(t){let{outlineWidth:v,outlineOffsetX:E,outlineOffsetY:x,outlineBlur:w,outlineOpacity:y}=this;c=this._parsePercent(v)||0,h=Math.max(0,this._parsePercent(w)||0),f=y,d=this._parsePercent(E)||0,p=this._parsePercent(x)||0}else u=Math.max(0,this._parsePercent(this.strokeWidth)||0),u&&(m=this.strokeColor,i.uTroikaStrokeColor.value.set(m??T0),A=this.strokeOpacity,A==null&&(A=1)),f=this.fillOpacity;i.uTroikaEdgeOffset.value=c,i.uTroikaPositionOffset.value.set(d,p),i.uTroikaBlurRadius.value=h,i.uTroikaStrokeWidth.value=u,i.uTroikaStrokeOpacity.value=A,i.uTroikaFillOpacity.value=f??1,i.uTroikaCurveRadius.value=this.curveRadius||0;let g=this.clipRect;if(g&&Array.isArray(g)&&g.length===4)i.uTroikaClipRect.value.fromArray(g);else{let v=(this.fontSize||.1)*100;i.uTroikaClipRect.value.set(l[0]-v,l[1]-v,l[2]+v,l[3]+v)}this.geometry.applyClipRect(i.uTroikaClipRect.value)}i.uTroikaSDFDebug.value=!!this.debugSDF,e.polygonOffset=!!this.depthOffset,e.polygonOffsetFactor=e.polygonOffsetUnits=this.depthOffset||0;let r=t?this.outlineColor||0:this.color;if(r==null)delete e.color;else{let a=e.hasOwnProperty("color")?e.color:e.color=new Be;(r!==a._input||typeof r=="object")&&a.set(a._input=r)}let o=this.orientation||hd;if(o!==e._orientation){let a=i.uTroikaOrient.value;o=o.replace(/[^-+xyz]/g,"");let l=o!==hd&&o.match(/^([-+])([xyz])([-+])([xyz])$/);if(l){let[,c,h,u,f]=l;cu.set(0,0,0)[h]=c==="-"?1:-1,cd.set(0,0,0)[f]=u==="-"?-1:1,b0.lookAt(eT,cu.cross(cd),cd),a.setFromMatrix4(b0)}else a.identity();e._orientation=o}}_parsePercent(e){if(typeof e=="string"){let t=e.match(/^(-?[\d.]+)%$/),i=t?parseFloat(t[1]):NaN;e=(isNaN(i)?0:i/100)*this.fontSize}return e}localPositionToTextCoords(e,t=new Ce){t.copy(e);let i=this.curveRadius;return i&&(t.x=Math.atan2(e.x,Math.abs(i)-Math.abs(e.z))*Math.abs(i)),t}worldPositionToTextCoords(e,t=new Ce){return cu.copy(e),this.localPositionToTextCoords(this.worldToLocal(cu),t)}raycast(e,t){let{textRenderInfo:i,curveRadius:n}=this;if(i){let r=i.blockBounds,o=n?F0():U0(),a=o.geometry,{position:l,uv:c}=a.attributes;for(let h=0;h<c.count;h++){let u=r[0]+c.getX(h)*(r[2]-r[0]),f=r[1]+c.getY(h)*(r[3]-r[1]),A=0;n&&(A=n-Math.cos(u/n)*n,u=Math.sin(u/n)*n),l.setXYZ(h,u,f,A)}a.boundingSphere=this.geometry.boundingSphere,a.boundingBox=this.geometry.boundingBox,o.matrixWorld=this.matrixWorld,o.material.side=this.material.side,_l.length=0,o.raycast(e,_l);for(let h=0;h<_l.length;h++)_l[h].object=this,t.push(_l[h])}}copy(e){let t=this.geometry;return super.copy(e),this.geometry=t,nT.forEach(i=>{this[i]=e[i]}),this}clone(){return new this.constructor().copy(this)}};P0.forEach(s=>{let e="_private_"+s;Object.defineProperty(Wo.prototype,s,{get(){return this[e]},set(t){t!==this[e]&&(this[e]=t,this._needsSync=!0)}})});TD=new fn,bD=new Be});var L0,O0=Mt(()=>{L0="data:font/ttf;base64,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"});var z0,k0=Mt(()=>{z0="data:font/ttf;base64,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AAEAAP////oAKAPjBHIGBgAIAAD////6ACgEIgRyBgYABAAA////+gAoA+MEcgYGAAgAAP////oAKAT+BHIGBgAKAAD////6ACgEIgRyBgYABgAA////+gAoBCIEcgYGAAMAAP////oAKAQiBHIGBgADAAD////6/2AEIgRyBgYADAAA////+gAoBCIEcgYGAAQAAP////oAKAPjBHIGBgAHAAD////6ACgEIgRyBgYABgAA////+gAoBCIEcgYGAAMAAP////oAKAQiBHIGBgADAAD////6ACgE/gRyBgYACwAA////+gAoBCIEcgYGAAMAAP////oAKAQiBHIGBgADAAD////6ACgD4wRyBgYABwAA////+AAWAaoDpAQGAA0AAP////oAKAQiBHIGBgADAAD////6ACgBrgRyBAYAAgAA////+gAoA+MEcgYGAAcAAAAB//oAKAQiBHIACQAAQREjISEjETMhIQQi9P7c/uT09AEgASAEcvu2BEoA////+AGSAvoC3AYGAA4AAP////oAKAQiBHIGBgAFAAAAAf/6ACgCzQRyAAUAAEMhIRMhIQYBbAFiBf6Z/pQEcvu2////+AAWAaoB7AYGAA8AAP////gB3gGqBGwGBgAQAAD////6ACgD4wRyBgYACAAA////+gAoBCIEcgYGAAUAAP////oAKAPjBHIGBgAHAAD////6ACgD4wRyBgYABwAA////+gAoA+MEcgYGAAcAAAAAAAAACABmAAMAAQQJAAAAkAAAAAMAAQQJAAEACACQAAMAAQQJAAIADgCYAAMAAQQJAAMALgCmAAMAAQQJAAQAGADUAAMAAQQJAAUAGgDsAAMAAQQJAAYAGAEGAAMAAQQJAA4ANgEeAEMAbwBwAHkAcgBpAGcAaAB0ACAAMgAwADIAMwAgAFQAaABlACAASABvAG4AawAgAFAAcgBvAGoAZQBjAHQAIABBAHUAdABoAG8AcgBzACAAKABoAHQAdABwAHMAOgAvAC8AZwBpAHQAaAB1AGIALgBjAG8AbQAvAEUAawBUAHkAcABlAC8ASABvAG4AawApAEgAbwBuAGsAUgBlAGcAdQBsAGEAcgAxAC4AMAAwADAAOwBFAEsAVABGADsASABvAG4AawAtAFIAZQBnAHUAbABhAHIASABvAG4AawAgAFIAZQBnAHUAbABhAHIAVgBlAHIAcwBpAG8AbgAgADEALgAwADAAMABIAG8AbgBrAC0AUgBlAGcAdQBsAGEAcgBoAHQAdABwAHMAOgAvAC8AcwBjAHIAaQBwAHQAcwAuAHMAaQBsAC4AbwByAGcALwBPAEYATAAAAAMAAAAAAAD/nAAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAB//8ADw=="});var H0,G0=Mt(()=>{H0="data:font/ttf;base64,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bnVtcghzaXgubnVtcgpzZXZlbi5udW1yCmVpZ2h0Lm51bXIJbmluZS5udW1yB3VuaTAwQjkHdW5pMDBCMgd1bmkwMEIzAkNSB3VuaTAwQTAHdW5pMjAwOQd1bmkyMDBCFnBlcmlvZGNlbnRlcmVkLmxvY2xDQVQbcGVyaW9kY2VudGVyZWQubG9jbENBVC5jYXNlB3VuaTAwQUQGc2Vjb25kBEV1cm8HdW5pMjIxNQd1bmkwMEI1B3VuaTAzMDgLdW5pMDMwODAzMDELdW5pMDMwODAzMDQHdW5pMDMwNwlncmF2ZWNvbWIJYWN1dGVjb21iB3VuaTAzMDIHdW5pMDMwQQl0aWxkZWNvbWILdW5pMDMwMzAzMDgTdGlsZGVjb21iX2FjdXRlY29tYgt1bmkwMzAzMDMwNAd1bmkwMzA0C3VuaTAzMDQwMzA4C3VuaTAzMDQwMzAwC3VuaTAzMDQwMzAxDWhvb2thYm92ZWNvbWIMZG90YmVsb3djb21iB3VuaTAzMjcMdW5pMDMwOC5jYXNlEHVuaTAzMDgwMzAxLmNhc2UQdW5pMDMwODAzMDQuY2FzZQ5ncmF2ZWNvbWIuY2FzZQ5hY3V0ZWNvbWIuY2FzZQx1bmkwMzAyLmNhc2UMdW5pMDMwNi5jYXNlDHVuaTAzMEEuY2FzZQ50aWxkZWNvbWIuY2FzZRB1bmkwMzAzMDMwOC5jYXNlGHRpbGRlY29tYl9hY3V0ZWNvbWIuY2FzZRB1bmkwMzAzMDMwNC5jYXNlDHVuaTAzMDQuY2FzZRB1bmkwMzA0MDMwOC5jYXNlEHVuaTAzMDQwMzAwLmNhc2UQdW5pMDMwNDAzMDEuY2FzZRJob29rYWJvdmVjb21iLmNhc2UMdW5pMDMyNy5jYXNlB3VuaTAyQkMHdW5pMDJCQgAAAAEAAf//AA8AAQACAA4AAABIAAAAlAACAAkAAQBHAAEASQBXAAEAWQB6AAEAewB/AAIA8wD1AAMA9wD4AAMA+wEEAAMBDgESAAMBFgEeAAMADgAFABgAIAAuADwARAACAAEAewB/AAAAAQAEAAEBgQACAAYACgABAVwAAQK5AAIABgAKAAEBYAABAsAAAQAEAAEBUQABAAQAAQFLAAEAAgAAAAwAAAASAAEAAQEEAAIABQDzAPUAAAD3APgAAwD7AQMABQEOARIADgEWAR4AEwABAAAACgAoAFIAAkRGTFQADmxhdG4ADgAEAAAAAP//AAMAAAABAAIAA2tlcm4AFG1hcmsAGm1rbWsAIgAAAAEAAAAAAAIAAQACAAAAAgADAAQABQAMGMweHh9iH5QAAgAIAAIACgngAAEA4gAEAAAAbAGaAZoBmgGaAZoBmgGaAZoBuAHCAkACQAHQAd4DNAIQAh4CQAJAAkACQAJAAkACQAJWAmgCogK8As4C5AMSAyADJgMmAzQDRgNGA0YDRgNGA0YDRgOAA0wELAQsBCwELAQsBDIDdgQsBCwELAQsBCwDgAOAA4ADgAOAA4ADgAQsA4ADgAOSA6QDrgPUA/oECAQeBB4EHgQsBDIEkAREBEoEVARaBGQEagSQBJYEtATSBNgFAgUQBR4FJAVOBjQG9gcIB7YIdAiaCMQJUglSCXgJggm0CcIJ0AACAB4AAQAIAAAACgALAAgADQAOAAoAFQAVAAwAFwAXAA0AHAAeAA4AIgAoABEAKgAtABgALwAvABwANQA5AB0AOwBCACIARABEACoASABQACsAWgBaADQAXABqADUAbABsAEQAcwB5AEUAewB7AEwAggCHAE0AiQCJAFMAiwCLAFQArACtAFUAsgC3AFcAuQC6AF0AwQDCAF8AxADGAGEAywDNAGQA1ADVAGcA4wDjAGkA6wDsAGoABwC3/7UAuv+cAL3/zgC//84AwP/OAMz/xADN/8QAAgC5/9gAw//sAAMAwwAUAMsAKADNACgAAwAX//YAuf/YALr/zgAMAAv/8QAM//EAFf/xACL/8QAj//EAJP/xACX/8QAm//EAJ//xACj/8QAp//EALP/xAAMAvf+mAL//pgDA/6YACAAPAAAAFAAAABYAAAC3/7UAuv+cAL3/xAC//8QAwP/EAAUAF//xALn/2AC6/84Aw//iAMX/5wAEAKz/nACt/5wAuf+wALr/zgAOAHMAAwB1//0ArP+cAK3/nACxAAoAsgAUALT/7AC1ABkAtgAEALf/+wC5/9gAuv/sAMH/ygDa//AABgAX//EAuf/YALr/zgDB//YAw//iAMX/5wAEALr/2AC9/8QAv//EAMD/xAAFALn/xAC9/5wAv/+cAMD/nADV/8kACwCy//oAswAHALT/7AC1//QAtv/4ALn/sADA/5wAwf/jANT/+gDV/84A2gAGAAMAuf+wAMD/ugDV/+IAAQDA/7AAAwC5/4gAwP+IANX/zgAEALn/zgDDACgAxQAoAMcAHgABALr/4gAKABf/8QB1//0AtP/sALUACgC3//EAuf/jALr/zgDB/8oAw//iAMX/5wACAK3//QC6/+IABAC5/84Auv/OAMP/5wDF/+cABAA1//YAuv/6AMEAAQDDAB4AAgC3ABQAuf/sAAkAc//9AHX//QC1AAoAt//sALn/9AC6//sAwf/eAMP/5wDF/+cACQBI//wArf/YALMABAC0//QAtwAGALn/7AC6//8Awf/rANX/4gADAK3/2AC5/+wA1f/iAAUASP/9ALX/+gC5//8Auv/6ANX//QADAK0AAAC5/+wA1f/iAAEAuv/YAAQAtwAeALn/7ADDAB4AxwAoAAEA7P/YAAIAhv/sAMUACgABALn/5wACAIT/7ACJ/+wAAQC5/9gACQCD//EAhP/sAIb/5wCI/+wAiv/sAKz/sACt/5wAuf+IAOz/zgABALn/zgAHAC//nAA1/5wANv+wADj/iAA5/4gAc//YAIb/5wAHAC//nAA1/4gANv+wADj/iAA5/4gAc//YAIb/5wABADX/+gAKAAH/2AAC/9gAA//YAAT/2AAF/9gABv/YAAf/2AAI/9gAHP+1AEj/8QADADX/7wBI/+IAc//3AAMANf/0AEgACgB1//oAAQA1//gACgAB/7UAAv+1AAP/tQAE/7UABf+1AAb/tQAH/7UACP+1AEj/5wBzAAYAOQAB/5wAAv+cAAP/nAAE/5wABf+cAAb/nAAH/5wACP+cAAv/2AAM/9gAFf/YABz/zgAi/9gAI//YACT/2AAl/9gAJv/YACf/2AAo/9gAKf/YACz/2AA8/84APf/OAD7/zgA//84AQP/OAEH/zgBC/84ARf/OAEb/zgBH/84ASP/gAEn/zgBK/84AS//OAEz/zgBN/84AT//OAF//zgBg/84AYf/OAGL/zgBj/84AZP/OAGX/zgBm/84Aaf/OAGv/4gBs//QAc///AHX/+gCC/84Ag//iAIT/4gCG/8QAiP/OALn/pAAwAAv/zgAM/84AFf/OACL/zgAj/84AJP/OACX/zgAm/84AJ//OACj/zgAp/84ALP/OAC//xAA1/9gANv/YADj/sAA5/7AAPAAAAD0AAAA+AAAAPwAAAEAAAABBAAAAQgAAAEUAAABGAAAARwAAAEj/6gBJAAAASgAAAEsAAABMAAAATQAAAFgAPABZADwAXwAAAGAAAABhAAAAYgAAAGMAAABkAAAAZQAAAGYAAABpAAAAbP/6AHP/+QB1//8Auv+kAAQANf/jAEj/3gBoAAgAc//rACsAC//iAAz/4gAV/+IAHP/YACL/4gAj/+IAJP/iACX/4gAm/+IAJ//iACj/4gAp/+IALP/iADz/5wA9/+cAPv/nAD//5wBA/+cAQf/nAEL/5wBF/+cARv/nAEf/5wBI/+cASf/nAEr/5wBL/+cATP/nAE3/5wBP/+gAWAAeAFkAHgBf/+cAYP/nAGH/5wBi/+cAY//nAGT/5wBl/+cAZv/nAGcAHgBoAA8Aaf/nAC8AAf/OAAv/5wAM/+cAFf/nABz/zgAi/+cAI//nACT/5wAl/+cAJv/nACf/5wAo/+cAKf/nACz/5wAv/5wANf+cADb/ugA3/7AAOP+IADz/5wA9/+cAPv/nAD//5wBA/+cAQf/nAEL/5wBF/+cARv/nAEf/5wBI/+cASf/nAEr/5wBL/+cATP/nAE3/5wBf/+cAYP/nAGH/5wBi/+cAY//nAGT/5wBl/+cAZv/nAGn/5wCD/9gAhP/OAMAAAAAJAAH/zgAv/5wANf+cADb/ugA3/7AAOP+IAIP/2ACE/84AwAAAAAoAAf/OABz/xAAv/5wANf+cADb/ugA3/7AAOP+IAIP/2ACE/84AwAAAACMAAf+1AAL/tQAD/7UABP+1AAX/tQAG/7UAB/+1AAj/tQAc/5wAPP/YAD3/2AA+/9gAP//YAED/2ABB/9gAQv/YAEX/2ABG/9gAR//YAEj/2ABJ/9gASv/YAEv/2ABM/9gATf/YAE//zgBf/9gAYP/YAGH/2ABi/9gAY//YAGT/2ABl/9gAZv/YAGn/2AAJAAH/xAAC/8QAA//EAAT/xAAF/8QABv/EAAf/xAAI/8QAHP+IAAIANf/6AHX//QAMAC//yQA1/8QANv/YADj/zgA5/84ASP/2AHP/4gB0/+IAdv/iAHf/4gB4/+IAw//xAAMAgv/YAIP/4gCG/+IAAwCD/8QAhP/iAIn/zgABAIP/7AACDAQABAAADD4NpAAtACIAAAAAAAAAAP/sAAAAAAAAAAAAAAAAAAD/3QAAAAAAAAAA//EAAP/i/+L/+//d/9MAAAAAAAD/7AAAAAAAAAAA//b//wAAAAAAAAAAAAD/7AAAAAAAAAAAAAD/7P/ZAAAAAAAAAAAAAAAA/9D/6f/x//D/9gAAAAAAAAAAAAAAAP/x/+z/7P/2AAD/7AAA/+wAAP/s/+wAAP/2AAAAAP/n/7AAAP+6/7UAAAAAAAD/zv+1/9gAAAAAAAD/9gAAAAAAAP/7/87/0wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//sAAAAAAAAAAAAAAAD/9gAAAAD/9gAAAAAAAAAAAAD/9gAAAAAAAAAAAAAAAAAA//YAAAAAAAAAAP/xAAAAAAAAAAAAAAAA/+wAFAAA//YAAP/2AAAAAP/0/8sAAAAAAAAAAAAAAAD/v//k//YAAAAAAAAAAAAAAAAAAAAA//T/+gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//b/3QAAAAAAAAAAAAAAAP/T/+z/9v/2AAAAAP/7AAAAAAAAAAD/9v/2//0AAAAAAAAAAAAA/+wAAAAAAAAAAAAAAAAAAP/2AAAAAAAAAAD/9v/2AAAAAAAA//YAAAAAAAAAAAAAAAAAAAAAAAD/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//EAAAAAAAAAAAAAAAD/4v/2//YAAAAAAAD/9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/9gAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAP/iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+//nAAAAAAAAAAAAAAAA/+L/4gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/sAAAAAAAAAAAAAP/OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+z/7P/YAAAAAP/2AAD/7AAAAAAAAAAA//sAAAAA//H/4v/yAAAAAAAAAAAAAP/n/+L/7AAAAAAAAP/2AAAAAAAA//3/5//xAAAAAAAA//YAAAAA/+cAAAAAAAAAAAAA/+wAAP/2AAAAAAAAAAAAAAAA//YAAAAA/+z/9gAA//EAAP/Y//YAAAAAAAAAAAAAAAD/zgAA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"});function rT(s){let e=new vi({color:"#ffffff",roughness:.3,metalness:.1,emissive:new Be("#ffffff"),emissiveIntensity:s});return e.userData.u={heat:{value:0}},e.onBeforeCompile=t=>{t.uniforms.heat=e.userData.u.heat,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vGuv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vGuv = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vGuv; uniform float heat;
      vec3 honkGrad(float t){ vec3 a=vec3(1.0,.957,.871), b=vec3(1.0,.808,.525), c=vec3(1.0,.725,.376), d=vec3(.933,.482,.188);
        return t>.66 ? mix(b,a,(t-.66)/.34) : t>.33 ? mix(c,b,(t-.33)/.33) : mix(d,c,t/.33); }`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`vec3 g = pow(honkGrad(clamp(vGuv.y,0.,1.)), vec3(2.2));
        g = mix(g, vec3(1.0,.45,.12), heat * (1.-vGuv.y) * .7);
        vec4 diffuseColor = vec4( g * diffuse, opacity );`).replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive * diffuseColor.rgb;")},e}function Q0(s,{size:e=1,color:t="#ffffff",anchorX:i="center",anchorY:n="middle",maxWidth:r=1/0,opacity:o=1}={}){let a=new Wo;return a.text=s,a.font=H0,a.fontSize=e,a.color=t,a.anchorX=i,a.anchorY=n,a.maxWidth=r,a.material=new Mi({transparent:!0,opacity:o,depthWrite:!1,toneMapped:!1}),a.sync(),a}var fu,dd=Mt(()=>{ri();N0();O0();k0();G0();fu=class{constructor(e,{size:t=8,depth:i=.55,layers:n=22,glow:r=.18,plateColor:o="#16114B",anchorX:a="center",anchorY:l="bottom",letterSpacing:c=0}={}){this.group=new Bt,this.faceMat=rT(r),this.plateMat=new vi({color:o,roughness:.62,metalness:.1,emissive:new Be("#2a1f8f"),emissiveIntensity:.08}),this.size=t,this.layers=[];let h=(f,A,m)=>{let d=new Wo;return d.text=e,d.font=f,d.fontSize=t,d.anchorX=a,d.anchorY=l,d.letterSpacing=c,d.material=A,d.position.z=m,d.sdfGlyphSize=128,d.depthOffset=0,this.group.add(d),d},u=i*t/n;for(let f=n;f>=1;f--)this.layers.push(h(z0,this.plateMat,-f*u));this.stencilMat=new vi({color:o,roughness:.5,metalness:.15,emissive:new Be("#2a1f8f"),emissiveIntensity:.05}),this.stencil=h(L0,this.stencilMat,t*.012),this.ready=new Promise(f=>this.stencil.sync(()=>{let A=this.stencil.textRenderInfo,m=A.glyphBounds,d=m.length/4;this.bounds=A.blockBounds;let p=[],g=[],v=[];for(let x=0;x<d;x++){let w=m[x*4],y=m[x*4+1],M=m[x*4+2],_=m[x*4+3];if(M-w<1e-4)continue;let S=p.length/3,T=(M-w)*.03,P=(_-y)*.03;p.push(w+T,y+P,0,M-T,y+P,0,M-T,_-P,0,w+T,_-P,0),g.push(0,0,1,0,1,1,0,1),v.push(S,S+1,S+2,S,S+2,S+3)}let E=new Yt;E.setAttribute("position",new bt(p,3)),E.setAttribute("uv",new bt(g,2)),E.setIndex(v),E.computeVertexNormals(),this.face=new Pe(E,this.faceMat),this.face.position.z=t*.006,this.group.add(this.face),f(this)})),this.layers.forEach(f=>f.sync())}set heat(e){this.faceMat.userData.u.heat.value=e}dispose(){this.group.traverse(e=>e.dispose&&e.dispose())}}});var sT,oT,pd,Au,du,jo,mu,El,aT,pu,V0=Mt(()=>{ri();sT=["01110100011001110101110011000101110","00100011000010000100001000010001110","01110100010000100010001000100011111","11111000100010000010000011000101110","00010001100101010010111110001000010","11111100001111000001000011000101110","00110010001000011110100011000101110","11111000010001000100010000100001000","01110100011000101110100011000101110","01110100011000101111000010001001100"],oT=sT.map(s=>[...s].map((e,t)=>e==="1"?[t%5,6-Math.floor(t/5)]:null).filter(Boolean)),pd=20,Au=11,du=5,jo=4*Au+3*du-1,mu=jo,El=s=>s<=0?0:s>=1?1:s*s*s*(s*(s*6-15)+10),aT=s=>(s>>1)*(Au+du)+(s&1)*6,pu=class{constructor(e,t){this.launch=e,this.group=new Bt,this.t=0,this.born=null,this.digits=new Array(8).fill(-1),this.L=[];for(let r=0;r<8;r++)for(let o=0;o<pd;o++)this.L.push(this.light(r));for(let r=0;r<3;r++)for(let o of[2,4]){let a=this.light(-1);a.x1=(r+1)*Au+r*du+1.5,a.x0=a.x1,a.y1=a.y0=o,a.a0=a.a1=.75,this.L.push(a)}let i=this.L.length,n=new Yt;this.pos=new mi(new Float32Array(i*3),3).setUsage(is),this.fx=new mi(new Float32Array(i*2),2).setUsage(is),n.setAttribute("position",this.pos),n.setAttribute("fx",this.fx),this.mat=new gt({transparent:!0,depthWrite:!1,depthTest:!t,blending:ah,blendSrc:lh,blendDst:$a,toneMapped:!1,uniforms:{uPx:{value:1}},vertexShader:`attribute vec2 fx; uniform float uPx; varying float vA, vY;
        void main(){ vA = fx.x; vY = fx.y; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          float unit = length(modelMatrix[0].xyz); gl_PointSize = 2.5 * unit * uPx * projectionMatrix[1][1] / -mv.z; }`,fragmentShader:`varying float vA, vY; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard;
          float core = 1. - smoothstep(.27, .36, r), halo = pow(1. - r, 2.4) * .3;
          vec3 c = mix(vec3(.96, .34, .08), vec3(1., .6, .22), smoothstep(0., .5, vY)); c = mix(c, vec3(1., .8, .55), smoothstep(.45, 1., vY));
          // premultiplied: each light carries a soft dusk shadow, so it stays legible over the white hull
          gl_FragColor = vec4(c * (core * .92 + halo) * vA, max(core, pow(1. - r, .8) * .62) * vA); }`}),this.points=new ws(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=7,this.group.add(this.points),this.label=this.makeLabels(t?2.1:1.6,t),this.group.add(this.label),this.ray=new Za,this.ndc=new Ce,this.plane=new Hi,this.hit=new Y,this.q=new ai,this.p=new Y}light(e){let t=Math.random;return{slot:e,dot:-1,x0:0,y0:3,x1:0,y1:3,a0:0,a1:0,at:-9,dur:.6,seed:t()*6.28,bow:1+t()*2.5,ox:0,oy:0,hx:(t()-.5)*150,hy:-6-t()*2,hz:-60-t()*60,hd:t()*.9,sx:(t()-.5)*50,sy:14+t()*46,sz:(t()-.5)*40,sd:t()*.45}}makeLabels(e,t){let n=(jo+4)*26,r=14.6*26,o=document.createElement("canvas");o.width=n,o.height=r;let a=o.getContext("2d");a.fillStyle="#FFBC6C",a.textBaseline="middle",a.shadowColor="rgba(10,5,30,.9)",a.shadowBlur=10;let l=f=>(f+2)*26,c=f=>r-(f+3.4)*26;a.font=`600 ${e*26}px Lexend, sans-serif`,"letterSpacing"in a&&(a.letterSpacing=(t?.1:.2)*e*26+"px"),a.textAlign="center",["DAYS","HOURS","MINUTES","SECONDS"].forEach((f,A)=>a.fillText(f,l(A*(Au+du)+5+.15),c(t?-2.2:-2))),a.textAlign="left",a.fillText("LAUNCH IN",l(-.4),c(t?8.4:8.8));let h=new Ss(o);h.colorSpace=Zt,h.anisotropy=8;let u=new Pe(new ei(jo+4,14.6),new Mi({map:h,transparent:!0,depthWrite:!1,depthTest:!t,toneMapped:!1,opacity:0,fog:!1}));return u.position.set(jo/2,14.6/2-3.4,0),u.renderOrder=7,u}setDigit(e,t){let i=this.L.slice(e*pd,(e+1)*pd),n=oT[t],r=aT(e),o=[],a=new Set(n.map((h,u)=>u)),l=this.digits[e]<0;i.forEach(h=>{let u=h.a1>0?n.findIndex((f,A)=>a.has(A)&&f[0]+r===h.x1&&f[1]===h.y1):-1;u>=0?a.delete(u):o.push(h)});let c=(h,u,f,A)=>{h.x0=h.cx??u,h.y0=h.cy??f,h.a0=l?A:h.a1,h.x1=u,h.y1=f,h.a1=A,h.at=this.t+Math.random()*.12,h.dur=.42+Math.random()*.16};for(let h of a){let u=n[h][0]+r,f=n[h][1],A=0,m=1e9;o.forEach((d,p)=>{let g=(d.x1-u)**2+(d.y1-f)**2+(d.a1>0?0:30);g<m&&(m=g,A=p)}),c(o.splice(A,1)[0],u,f,1)}o.forEach(h=>{(h.a1>0||l)&&c(h,h.a1>0?h.x1:r+2,h.a1>0?h.y1:3,0)}),this.digits[e]=t}update(e,t,i,n,r,o){let a=Math.ceil((this.launch-Date.now())/1e3);if(this.group.visible=a>0&&t<1,!this.group.visible)return;this.t+=e,this.born===null&&(this.born=this.t);let l=this.t-this.born;[Math.min(99,Math.floor(a/86400)),Math.floor(a%86400/3600),Math.floor(a%3600/60),a%60].forEach((d,p)=>{let g=Math.floor(d/10),v=d%10;this.digits[p*2]!==g&&this.setDigit(p*2,g),this.digits[p*2+1]!==v&&this.setDigit(p*2+1,v)}),this.mat.uniforms.uPx.value=o/2;let h=1e4,u=1e4;if(n!==null&&t<.5){this.ray.setFromCamera(this.ndc.set(n,-r),i),this.group.getWorldQuaternion(this.q),this.group.getWorldPosition(this.p),this.plane.setFromNormalAndCoplanarPoint(this.hit.set(0,0,1).applyQuaternion(this.q),this.p);let d=this.ray.ray.intersectPlane(this.plane,this.hit);d&&(this.group.worldToLocal(d),h=d.x,u=d.y)}let f=1-Math.exp(-e/.11),A=this.pos.array,m=this.fx.array;this.L.forEach((d,p)=>{let g=El((this.t-d.at)/d.dur),v=Math.sin(g*Math.PI),E=d.x0+(d.x1-d.x0)*g,x=d.y0+(d.y1-d.y0)*g,w=v*d.bow*Math.min(1,Math.hypot(d.x1-d.x0,d.y1-d.y0)/3),y=d.a0+(d.a1-d.a0)*g;d.cx=E,d.cy=x,d.slot<0&&(y*=.7+.3*Math.cos((this.launch-Date.now())/1e3*Math.PI*2));let M=E-h,_=x-u,S=Math.hypot(M,_),T=S<6?(1-S/6)**2*5:0;d.ox+=(M/(S+.01)*T-d.ox)*f,d.oy+=(_/(S+.01)*T-d.oy)*f,E+=d.ox,x+=d.oy,E+=Math.sin(this.t*1.1+d.seed)*.05,x+=Math.cos(this.t*1.4+d.seed*2)*.06;let P=El((l-.25-d.hd)/1.5);P<1&&(E=d.hx+jo/2+(E-d.hx-jo/2)*P,x=d.hy+(x-d.hy)*P+Math.sin(P*Math.PI)*5,w=d.hz*(1-P),y*=Math.min(1,P*4));let R=El((t-d.sd)/.55);R>0&&(E+=d.sx*R,x+=d.sy*R,w+=d.sz*R,y*=1-R),A[p*3]=E,A[p*3+1]=x,A[p*3+2]=w,m[p*2]=y*(.92+.08*Math.sin(this.t*5+d.seed*3)),m[p*2+1]=Math.min(1,Math.max(0,x/6))}),this.pos.needsUpdate=this.fx.needsUpdate=!0,this.label.material.opacity=El((l-1.7)/.7)*(1-El(t/.35))}}});var yl,Y0=Mt(()=>{ri();yl=class s extends Pe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,n=t.color!==void 0?new Be(t.color):new Be(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Hi,u=new Y,f=new Y,A=new Y,m=new At,d=new Y(0,0,-1),p=new St,g=new Y,v=new Y,E=new St,x=new At,w=new $t(r,o,{samples:c,type:hi}),y=new gt({name:l.name!==void 0?l.name:"unspecified",uniforms:dn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=w.texture,y.uniforms.color.value=n,y.uniforms.textureMatrix.value=x,this.material=y,this.onBeforeRender=function(M,_,S){let T=this.getReflectionCamera(S);if(f.setFromMatrixPosition(i.matrixWorld),A.setFromMatrixPosition(S.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),g.subVectors(f,A),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(f),m.extractRotation(S.matrixWorld),d.set(0,0,-1),d.applyMatrix4(m),d.add(A),v.subVectors(f,d),v.reflect(u).negate(),v.add(f),T.position.copy(g),T.up.set(0,1,0),T.up.applyMatrix4(m),T.up.reflect(u),T.lookAt(v),T.far=S.far,T.updateMatrixWorld(),T.projectionMatrix.copy(S.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(T.projectionMatrix),x.multiply(T.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(T.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=T.projectionMatrix;T.isOrthographicCamera?(E.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],E.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],E.z=-S.far,E.w=1):(E.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],E.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],E.z=-1,E.w=(1+R.elements[10])/R.elements[14]),p.multiplyScalar(2/p.dot(E)),R.elements[2]=p.x,R.elements[6]=p.y,T.isOrthographicCamera?(R.elements[10]=p.z-a,R.elements[14]=p.w-1):(R.elements[10]=p.z+1-a,R.elements[14]=p.w),i.visible=!1;let B=M.getRenderTarget(),D=M.xr.enabled,N=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(w),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(_,T),M.xr.enabled=D,M.shadowMap.autoUpdate=N,M.setRenderTarget(B);let O=S.viewport;O!==void 0&&M.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=()=>{super.dispose(),w.dispose(),i.material.dispose()},this.getReflectionCamera=function(M){let _=this._reflectionCameras.get(M);return _===void 0&&(_=M.clone(),this._reflectionCameras.set(M,_)),_}}};yl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});function W0(s){let e=new ko(s),t=n=>{let r=new Jr,o=new Pe(new zn(50,32,16),new gt({side:Jt,uniforms:{k:{value:n==="pad"?0:1}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 p; uniform float k; void main(){ float h = normalize(p).y;
        vec3 pad = mix(vec3(.05,.035,.12), vec3(.12,.07,.32), smoothstep(-.2,.15,h)); pad = mix(pad, vec3(.02,.015,.05), smoothstep(.2,1.,h));
        vec3 sp = mix(vec3(.10,.07,.30), vec3(0.), smoothstep(-.5,.2,h));
        gl_FragColor = vec4(mix(pad, sp, k), 1.); }`}));r.add(o);let a=(l,c,h,u,f,A,m)=>{let d=new Pe(new ei(l,c),new Mi({color:new Be(A).multiplyScalar(m),side:Kt}));d.position.set(h,u,f),d.lookAt(0,0,0),r.add(d)};return n==="pad"?(a(16,6,-22,8,30,"#ffe1bd",7),a(10,3,30,4,18,"#ffd2a0",4),a(3,40,34,10,-26,"#8c6dff",3),a(60,4,0,-6,0,"#ff8a3c",.25)):(a(10,10,40,12,10,"#fff4e6",6),a(80,10,0,-30,0,"#5b3fd6",1.2)),e.fromScene(r,.03).texture},i={pad:t("pad"),space:t("space")};return e.dispose(),i}function j0(s={}){let e=new Bt;e.name="pad";let t=i0(),i=new vi({map:t.map,roughnessMap:t.rough,roughness:1,metalness:.05,envMapIntensity:1.4}),n=new Pe(new ei(120,120),i);n.rotation.x=-Math.PI/2,n.position.y=bi,e.add(n);let r=new Pe(new Va(3e3,64),new vi({color:"#0d0b16",roughness:.85,metalness:0}));r.rotation.x=-Math.PI/2,r.position.y=bi-.05,e.add(r);let o=new vi({color:"#2b2935",roughness:.55,metalness:.75}),a=new vi({color:"#121118",roughness:.7,metalness:.4}),l=new Bt;[[0,-4.2,13,2.2],[0,4.2,13,2.2]].forEach(([U,W,L,V])=>{let Z=new Pe(new ni(L,1.4,V),a);Z.position.set(U,-2.6,W),l.add(Z)}),[[-5.4,0],[5.4,0]].forEach(([U,W])=>{let L=new Pe(new ni(2.2,1.4,6.2),a);L.position.set(U,-2.6,W),l.add(L)}),[[-5.5,-4.3],[5.5,-4.3],[-5.5,4.3],[5.5,4.3]].forEach(([U,W])=>{let L=new Pe(new ni(1.6,4,1.6),a);L.position.set(U,-5.2,W),l.add(L)}),e.add(l);let c=new Pe(new ei(8,40),new Mi({color:"#050407"}));c.rotation.x=-Math.PI/2,c.position.set(0,bi+.02,-12),e.add(c);let h=new Bt;h.position.set(10.5,bi,-3.5);let u=72,f=4.6,A=[],m=(U,W,L=.22)=>A.push([U,W,L]),d=[[-f/2,-f/2],[f/2,-f/2],[f/2,f/2],[-f/2,f/2]];d.forEach(([U,W])=>m(new Y(U,0,W),new Y(U,u,W),.34));for(let U=0;U<u;U+=3.2)for(let W=0;W<4;W++){let[L,V]=d[W],[Z,K]=d[(W+1)%4];m(new Y(L,U,V),new Y(Z,U,K)),m(new Y(L,U,V),new Y(Z,U+3.2,K),.14)}let p=new ni(1,1,1),g=new ka(p,o,A.length),v=new At,E=new ai,x=new Y(0,1,0);A.forEach(([U,W,L],V)=>{let Z=W.clone().sub(U),K=Z.length();E.setFromUnitVectors(x,Z.normalize()),v.compose(U.clone().add(W).multiplyScalar(.5),E,new Y(L,K,L)),g.setMatrixAt(V,v)}),h.add(g);let w=new Mi({color:new Be("#ffc46b").multiplyScalar(6),toneMapped:!1}),y=new Mi({color:new Be("#ff4d3a").multiplyScalar(8),toneMapped:!1});for(let U=6;U<u;U+=9.6)[[-f/2-.2,f/2+.2],[f/2+.2,f/2+.2]].forEach(([W,L])=>{let V=new Pe(new ni(.35,.18,.18),w);V.position.set(W,U,L),h.add(V)});let M=new Pe(new zn(.35,12,8),y);M.position.set(0,u+.6,0),h.add(M);let _=Q0("TRON 3.0",{size:4.6,color:"#efe7ff",anchorX:"center"});_.material.color=new Be("#efe7ff").multiplyScalar(2.6),_.rotation.z=Math.PI/2,_.position.set(-f/2-.6,40,f/2+.5),_.rotation.y=-.35,h.add(_),e.add(h);let S=[];[[38.5,6.2],[52.5,4.4]].forEach(([U,W])=>{let L=new Bt;L.position.set(10.5-f/2,bi+U,-3.5);let V=new Pe(new ni(W,1.1,1.6),o);V.position.x=-W/2,L.add(V);let Z=new Pe(new ni(.4,.15,.15),w);Z.position.set(-W+.4,-.6,.82),L.add(Z),e.add(L),S.push(L)});let T=r0(),P=[];[[-46,-40],[48,-36],[-70,-80],[76,-74]].forEach(([U,W],L)=>{let V=new Pe(new ni(.6,24,.6),a);V.position.set(U,bi+12,W),e.add(V);let Z=new Pe(new ni(3.2,1.4,.4),new Mi({color:new Be("#fff1dc").multiplyScalar(5),toneMapped:!1}));Z.position.set(U,bi+24.5,W),Z.lookAt(0,20,0),e.add(Z);let K=new za(new To({map:T,color:"#ffe8cc",transparent:!0,depthWrite:!1,blending:Gi,opacity:.85}));K.position.copy(Z.position),K.scale.setScalar(L<2?5:3.5),e.add(K),P.push(K)});let R=900,B=new Float32Array(R*3),D=new Float32Array(R*3);for(let U=0;U<R;U++){let W=-.9+Math.random()*3.6+Math.PI*.5,L=1300+Math.random()*500;B.set([Math.cos(W)*L,bi+.5+Math.random()*(Math.random()<.08?14:2),-Math.sin(W)*L],U*3);let V=Math.random()<.7;D.set(V?[1,.72,.42]:[.75,.7,1],U*3)}let N=new Yt;N.setAttribute("position",new mi(B,3)),N.setAttribute("color",new mi(D,3));let O=new ws(N,new Do({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:Gi,fog:!1}));e.add(O),n.receiveShadow=!0;let G=(U,W)=>new gt({transparent:!0,depthWrite:!1,blending:Gi,side:Kt,fog:!1,uniforms:{uC:{value:new Be(U)},uI:{value:W},uO:{value:1}},vertexShader:"varying float vY; varying vec3 vN, vV; void main(){ vY = -position.y; vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 uC; uniform float uI, uO; varying float vY; varying vec3 vN, vV; void main(){ float f = pow(abs(dot(vN,vV)), 2.2); float l = smoothstep(0.,.05,vY) * (1.-smoothstep(.15,1.,vY)); float a = f*l*uI*uO; gl_FragColor = vec4(uC*a, a); }"}),J=[],H=(U,W,L,V,Z)=>{let K=U.distanceTo(W),q=new ci(.4,L,1,40,1,!0);q.translate(0,-.5,0);let de=new Pe(q,G(V,Z));de.position.copy(U),de.scale.set(1,K,1),de.quaternion.setFromUnitVectors(new Y(0,-1,0),W.clone().sub(U).normalize()),de.renderOrder=4,e.add(de);let Ie={m:de,from:U.clone(),len:K};return J.push(Ie),Ie};[[-46,-40],[48,-36]].forEach(([U,W])=>H(new Y(U,bi+24.5,W),new Y(0,26,0),9,"#ffe2c2",.14));let z=[H(new Y(-60,bi+1,-40),new Y(-20,400,-120),26,"#cfc4ff",.16),H(new Y(70,bi+1,-30),new Y(30,420,-140),26,"#cfc4ff",.16)],I=null;return s.reflect&&(I=new yl(new ei(120,120),{textureWidth:s.reflect,textureHeight:s.reflect,clipBias:.003,shader:{name:"WetPad",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tMask:{value:t.rough},uI:{value:.55}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUvR; varying vec2 vUv; void main(){ vUv = uv; vUvR = textureMatrix*vec4(position,1.); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse, tMask; uniform float uI; varying vec4 vUvR; varying vec2 vUv;
          float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
          void main(){ float m = 1. - texture2D(tMask, vUv).r; m = smoothstep(.35,.85,m);
            vec4 uvr = vUvR; uvr.xy += (vec2(h(floor(vUv*900.)), h(floor(vUv*900.)+3.)) - .5) * 1.4;
            vec3 r = texture2DProj(tDiffuse, uvr).rgb; float edge = 1. - smoothstep(.35,.5,length(vUv-.5));
            gl_FragColor = vec4(r * uI * (0.25 + m*.75) * edge, 1.); }`}}),I.material.transparent=!0,I.material.blending=Gi,I.material.depthWrite=!1,I.rotation.x=-Math.PI/2,I.position.y=bi+.03,e.add(I)),{group:e,arms:S,sign:_,tower:h,padMat:i,flares:P,beams:J,search:z,mirror:I}}var bi,X0=Mt(()=>{ri();Ml();Y0();dd();bi=-7.2});function md({radius:s=.6,length:e=18,core:t=!0}={}){let i=new ci(1,1,1,48,64,!0);i.translate(0,-.5,0);let n=new gt({transparent:!0,depthWrite:!1,blending:Gi,side:Kt,toneMapped:!1,uniforms:{uT:{value:0},uP:{value:0},uLen:{value:e},uR:{value:s},uVac:{value:0},uSeed:{value:Math.random()*10}},vertexShader:`uniform float uLen, uR, uVac, uP, uT, uSeed; varying float vY; varying vec3 vN, vV;
      void main(){ float t = -position.y; vY = t;
        float spread = mix(1. + 1.1*pow(t,.85), 1. + 3.6*pow(t,.6), uVac);
        float wob = 1. + .06*sin(t*24. - uT*40. + uSeed) * uP;
        vec3 p = vec3(position.x * uR * spread * wob, -t * uLen * (0.35 + 0.65*uP) * mix(1., 1.6, uVac), position.z * uR * spread * wob);
        vec4 mv = modelViewMatrix * vec4(p,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix * vec3(position.x, 0., position.z));
        gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uT, uP, uVac, uSeed; varying float vY; varying vec3 vN, vV;
      float h(float n){ return fract(sin(n)*43758.5453); }
      float n1(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(h(i),h(i+1.),f); }
      void main(){
        float facing = abs(dot(vN, vV)); float body = pow(facing, mix(1.6, .8, uVac));
        float t = vY; float flick = .75 + .25*n1(t*14. - uT*38. + uSeed) + .15*n1(t*31. - uT*61.);
        float diamonds = pow(max(0., sin(t*34.)), 10.) * (1.-smoothstep(.08,.5,t)) * (1.-uVac);
        float fade = (1.-smoothstep(.0, 1., t)) * smoothstep(0.,.025,t);
        vec3 hot = vec3(1.,.97,.88), amber = vec3(1.,.62,.24), ember = vec3(.85,.22,.06), vac = vec3(.55,.42,1.);
        vec3 c = mix(hot, amber, smoothstep(.02,.22,t)); c = mix(c, ember, smoothstep(.25,.75,t)); c = mix(c, vac, uVac*smoothstep(.0,.4,t));
        float I = (body * flick * fade + diamonds*.9) * uP * mix(1.6, .16, uVac);
        gl_FragColor = vec4(c * I * 1.25, I); }`}),r=new Pe(i,n);return r.frustumCulled=!1,r.renderOrder=5,r}function J0(s=2600,e=0,t="#c8b8f0"){let i=new gt({transparent:!0,depthWrite:!1,side:Kt,uniforms:{uT:{value:0},uSeed:{value:e},uTint:{value:new Be(t)},uO:{value:1},uSun:{value:.6}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float uT, uSeed, uO, uSun; uniform vec3 uTint;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*n(p); p=p*2.02+vec2(1.7,9.2); a*=.5; } return s; }
      void main(){ vec2 p = vW.xz * .0028 + uSeed; float c = fb(p + vec2(uT*.004, 0.));
        float d = smoothstep(.42, .78, c); float edge = 1. - smoothstep(.35, .5, length(vUv-.5));
        vec3 col = mix(uTint*.35, uTint*1.15, smoothstep(.45,.95,c) * uSun);
        gl_FragColor = vec4(col, d * edge * uO); }`}),n=new Pe(new ei(s,s,1,1),i);return n.rotation.x=-Math.PI/2,n.renderOrder=3,n}function K0(){let s=new ci(2.2,5.5,9,64,8,!0),e=new gt({transparent:!0,depthWrite:!1,side:Kt,uniforms:{uO:{value:0},uT:{value:0}},vertexShader:"varying vec3 vN, vV; varying float vY; void main(){ vY = position.y; vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*mv; }",fragmentShader:`varying vec3 vN, vV; varying float vY; uniform float uO, uT; void main(){
      float rim = pow(1.-abs(dot(vN,vV)), 1.6); float band = smoothstep(-4.5,-1.5,vY) * (1.-smoothstep(1.,4.5,vY));
      float n = .6 + .4*sin(vY*3. + uT*30.);
      gl_FragColor = vec4(vec3(.92,.9,1.), rim * band * n * uO * .85); }`});return new Pe(s,e)}var gu,q0=Mt(()=>{ri();Ml();gu=class{constructor(e=320){this.max=e,this.n=0,this.p=[];let t=new ei(1,1),i=new bs;i.index=t.index,i.attributes.position=t.attributes.position,i.attributes.uv=t.attributes.uv,this.aPos=new tr(new Float32Array(e*3),3).setUsage(is),this.aSz=new tr(new Float32Array(e*4),4).setUsage(is),i.setAttribute("iPos",this.aPos),i.setAttribute("iSz",this.aSz),i.instanceCount=0,this.mat=new gt({transparent:!0,depthWrite:!1,uniforms:{uTex:{value:n0()},uFire:{value:new Y},uFireI:{value:0},uAmb:{value:new Be("#6a6182")},uKey:{value:new Be("#e6d6c6")}},vertexShader:`attribute vec3 iPos; attribute vec4 iSz; varying vec2 vUv; varying float vA, vHeat; varying vec3 vW;
        void main(){ vUv = uv; vA = iSz.y; vHeat = iSz.w; float c = cos(iSz.z), s = sin(iSz.z);
          vec2 q = mat2(c,-s,s,c) * position.xy * iSz.x;
          vec4 mv = modelViewMatrix * vec4(iPos,1.); mv.xy += q; vW = iPos; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uTex; uniform vec3 uFire, uAmb, uKey; uniform float uFireI; varying vec2 vUv; varying float vA, vHeat; varying vec3 vW;
        void main(){ float a = texture2D(uTex, vUv).a * vA; if (a < .003) discard;
          float d = length(vW - uFire); float fire = uFireI / (1. + d*d*.0025);
          vec3 col = uAmb * .9 + uKey * .35 + vec3(1.,.46,.16) * (fire * .9 + vHeat * .9);
          gl_FragColor = vec4(col, a); }`}),this.mesh=new Pe(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.geo=i}emit(e){this.p.length>=this.max&&this.p.shift(),this.p.push(Object.assign({t:0,r:Math.random(),rot:Math.random()*6.28,spin:(Math.random()-.5)*.4,heat:0,drag:.6,lift:.4},e))}update(e,t=-1e9,i=1){let n=this.aPos.array,r=this.aSz.array,o=[];this.time=(this.time||0)+e;let a=this.time;for(let l of this.p){if(l.t+=l.exhaust?e*i:e,l.t>l.life)continue;o.push(l);let c=l.size*.22;l.vx+=Math.sin(l.y*.07+a*.9+l.r*3)*c*e,l.vz+=Math.cos(l.x*.06+a*.7+l.r*5)*c*e,l.vy+=Math.sin(l.x*.05+l.z*.05+a*.6)*c*.4*e;let h=Math.pow(l.drag,e);l.vx*=h,l.vy=l.vy*h+l.lift*e,l.vz*=h,l.x+=l.vx*e,l.y+=l.vy*e,l.z+=l.vz*e,l.y<t+l.size*.25&&(l.y=t+l.size*.25,l.vy=Math.abs(l.vy)*.2),l.size+=l.grow*e,l.rot+=l.spin*e,l.heat*=Math.pow(.25,e)}this.p=o,o.forEach((l,c)=>{let h=l.t/l.life,u=l.alpha*Math.min(1,h*5)*Math.pow(1-h,1.5);n[c*3]=l.x,n[c*3+1]=l.y,n[c*3+2]=l.z,r[c*4]=l.size,r[c*4+1]=u,r[c*4+2]=l.rot,r[c*4+3]=l.heat}),this.geo.instanceCount=o.length,this.aPos.needsUpdate=this.aSz.needsUpdate=!0}clear(){this.p=[],this.geo.instanceCount=0}}});var Xo,gd=Mt(()=>{Xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var Jo,Md=Mt(()=>{ri();Qo();Jo=class extends pn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dn.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ns(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var wl,Mu,Z0=Mt(()=>{Qo();wl=class extends pn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Mu=class extends pn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var vu,$0=Mt(()=>{ri();gd();Md();Z0();vu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ce);this._width=i.width,this._height=i.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jo(Xo),this.copyPass.material.blending=Er,this.timer=new qa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wl!==void 0&&(o instanceof wl?i=!0:o instanceof Mu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var eM,tM=Mt(()=>{ri();eM={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var Ko,iM=Mt(()=>{ri();Qo();gd();tM();Ko=class s extends pn{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(r,o,{type:hi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new $t(r,o,{type:hi,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new $t(r,o,{type:hi,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=eM;this.highPassUniforms=dn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dn.clone(Xo.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,premultipliedAlpha:!0,blending:Gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new Mi,this._fsQuad=new ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Ce(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),r.push(c)}return new gt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ko.BlurDirectionX=new Ce(1,0);Ko.BlurDirectionY=new Ce(0,1)});var Sl,nM=Mt(()=>{Sl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var xu,rM=Mt(()=>{ri();Qo();nM();xu=class extends pn{constructor(){super(),this.isOutputPass=!0,this.uniforms=dn.clone(Sl.uniforms),this.material=new Ro({name:Sl.name,uniforms:this.uniforms,vertexShader:Sl.vertexShader,fragmentShader:Sl.fragmentShader}),this._fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===el?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===il?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===nl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function sM(s,e,t,{bloom:i=!0,half:n=!1,farScene:r=null,farCamera:o=null}={}){let a=s.getSize(new Ce),l=new vu(s);if(r){l.addPass(new Vo(r,o));let u=new Vo(e,t);u.clear=!1,u.clearDepth=!0,l.addPass(u)}else l.addPass(new Vo(e,t));let c=null;i&&(c=new Ko(new Ce(a.x/(n?2:1),a.y/(n?2:1)),.85,.65,.82),l.addPass(c)),l.addPass(new xu);let h=new Jo(lT);return l.addPass(h),{composer:l,bloom:c,final:h.uniforms,setSize(u,f,A){l.setPixelRatio(A),l.setSize(u,f),h.uniforms.uRes.value.set(u*A,f*A),c&&c.resolution.set(u/(n?2:1),f/(n?2:1))}}}var lT,oM=Mt(()=>{ri();$0();Kg();iM();rM();Md();lT={uniforms:{tDiffuse:{value:null},uT:{value:0},uRes:{value:new Ce(1,1)},uGrain:{value:.05},uVig:{value:.85},uCA:{value:.0015},uHeat:{value:0},uHeatA:{value:new Ce(.5,.5)},uHeatB:{value:new Ce(.5,.1)},uSmoke:{value:0},uSmokeCol:{value:new Be("#a69cbc")},uVeil:{value:0},uFlash:{value:0},uFlashCol:{value:new Be("#fff1d8")},uFocus:{value:0},uShake:{value:new Ce},uSunPos:{value:new Ce(.5,.5)},uSunI:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uT, uGrain, uVig, uCA, uHeat, uSmoke, uVeil, uFlash, uFocus, uSunI; uniform vec2 uRes, uHeatA, uHeatB, uShake, uSunPos; uniform vec3 uSmokeCol, uFlashCol; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
    float segDist(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; float t=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*t); }
    void main(){
      vec2 uv = vUv + uShake; float asp = uRes.x/uRes.y;
      // heat shimmer around the exhaust column
      vec2 pa = vec2(uv.x*asp, uv.y), A = vec2(uHeatA.x*asp, uHeatA.y), B = vec2(uHeatB.x*asp, uHeatB.y);
      float hd = segDist(pa, A, B); float hm = uHeat * exp(-hd*hd*90.);
      uv += (vec2(n(uv*vec2(90.,40.) + vec2(0., -uT*6.)), n(uv*vec2(70.,50.) + vec2(3.1, -uT*7.))) - .5) * .012 * hm;
      // lens: chromatic aberration grows toward the edges
      vec2 dc = uv - .5; float r2 = dot(dc,dc);
      vec3 col; float ca = uCA * (0.4 + r2*3.);
      col.r = texture2D(tDiffuse, uv + dc*ca).r; col.g = texture2D(tDiffuse, uv).g; col.b = texture2D(tDiffuse, uv - dc*ca).b;
      // shallow focus at the frame edges (hero macro)
      if (uFocus > .001){ float e = smoothstep(.15,.7, length(dc*vec2(1.,1.2))) * uFocus; vec3 acc = vec3(0.);
        for (int i=0;i<8;i++){ float a = float(i)*.785; acc += texture2D(tDiffuse, uv + vec2(cos(a),sin(a))*e*.006).rgb; } col = mix(col, acc/8., clamp(e*1.6,0.,1.)); }
      // smoke engulfing the lens (used to carry the camera between worlds)
      if (uSmoke > .001){ float s = fb(uv*vec2(asp,1.)*2.3 + vec2(uT*.05, uT*.09)); float s2 = fb(uv*vec2(asp,1.)*5. - vec2(0., uT*.15));
        float d = smoothstep(1.-uSmoke*1.3, 1.-uSmoke*.5, s*.75+s2*.35 + (1.-vUv.y)*.25*uSmoke);
        vec3 sc = uSmokeCol * (.72 + s*.35 + s2*.25) + vec3(.42,.2,.08)*(1.-vUv.y)*.6;
        col = mix(col, sc, clamp(d,0.,1.)); }
      // cloud veil while passing through a deck
      if (uVeil > .001){ float c = fb(uv*vec2(asp,1.)*3. + vec2(0., uT*.4)); col = mix(col, vec3(.62,.58,.78)*(.75+c*.4), clamp(uVeil*(.45+c*.5),0.,1.)); }
      // the sun through an anamorphic lens: a long horizontal streak, a soft starburst, ghosts along the axis
      if (uSunI > .001){ vec2 d = (vUv - uSunPos) * vec2(asp, 1.); float r = length(d);
        float streak = exp(-abs(d.y) * 220.) * exp(-abs(d.x) * 2.2) * .9 + exp(-abs(d.y) * 60.) * exp(-abs(d.x) * 6.) * .35;
        float ang = atan(d.y, d.x); float rays = pow(abs(cos(ang * 4.)), 40.) * exp(-r * 9.) * .5 + pow(abs(cos(ang * 7. + .4)), 60.) * exp(-r * 14.) * .3;
        vec3 fl = vec3(.75,.85,1.) * streak + vec3(1.,.9,.78) * rays + vec3(1.,.85,.7) * exp(-r * 4.) * .25;
        vec2 axis = vec2(.5) - uSunPos; for (int i = 1; i <= 3; i++){ vec2 gp = uSunPos + axis * (float(i) * .55); float gd = length((vUv - gp) * vec2(asp,1.)); fl += vec3(.55,.45,1.) * smoothstep(.06, .0, abs(gd - .03 * float(i))) * .05; }
        col += fl * uSunI; }
      col = mix(col, uFlashCol, uFlash);
      float v = smoothstep(1.15, .25, length(dc*vec2(1.,1.05))*1.25); col *= mix(1., v, uVig);
      col += (h(vUv*uRes + fract(uT*7.)) - .5) * uGrain;
      gl_FragColor = vec4(col, 1.); }`}});async function lM(s,e){let t=new Bt,[i,n,r]=await Promise.all([_u(e.day),_u(e.night),_u(e.brc,!1)]),o={uSun:{value:new Y(1,0,0)},uCam:{value:new Y},uRp:{value:Tl},uRa:{value:aM},uDensity:{value:.0016},uT:{value:0},uExposure:{value:1}},a=new gt({uniforms:Object.assign({tDay:{value:i},tNight:{value:n},tBrc:{value:r}},o),vertexShader:"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:vd+`
      uniform sampler2D tDay, tNight, tBrc; uniform float uT, uExposure; varying vec2 vUv; varying vec3 vW, vN;
      void main(){
        vec3 n = normalize(vN), v = normalize(uCam - vW), L = uSun;
        // relief: derivative bump from the height channel
        float hC = texture2D(tBrc, vUv).r; vec2 du = vec2(1./4096., 0.), dv = vec2(0., 1./2048.);
        float hx = texture2D(tBrc, vUv + du).r - hC, hy = texture2D(tBrc, vUv + dv).r - hC;
        vec3 t = normalize(cross(vec3(0.,1.,0.), n)), b = cross(n, t); vec3 nb = normalize(n - (t*hx + b*hy) * 1.6);
        float NL = dot(nb, L), dayK = smoothstep(-.08, .22, dot(n, L));
        vec3 albedo = pow(texture2D(tDay, vUv).rgb, vec3(2.2));
        float rough = texture2D(tBrc, vUv).g; float ocean = 1. - smoothstep(.15, .45, rough);
        // cloud shadow: sample the cloud layer offset toward the sun
        vec2 cuv = vUv + vec2(uT * .0004, 0.); float cl = texture2D(tBrc, cuv).b; float shadow = 1. - .45 * smoothstep(.2, .8, texture2D(tBrc, cuv + vec2(.0012, .0006)).b);
        vec3 sunCol = mix(vec3(1.,.48,.22), vec3(1.,.97,.92), smoothstep(0., .35, dot(n, L)));
        vec3 col = albedo * sunCol * max(NL, 0.) * shadow * 1.05;
        col = mix(col, col * vec3(.78,.9,1.15), ocean * .6);
        vec3 h = normalize(L + v); col += sunCol * ocean * pow(max(dot(n, h), 0.), 90.) * 3.2 * dayK * shadow;   // sun glint on the sea
        vec3 lights = pow(texture2D(tNight, vUv).rgb, vec3(1.6)) * vec3(1.,.72,.42) * 2.6;                       // cities, warm amber
        col += lights * (1. - smoothstep(-.12, .06, dot(n, L))) * (1. - cl * .8);
        vec4 a = atmosphere(uCam, -v);
        col = col * (1. - a.a * .25) + a.rgb * .3;
        gl_FragColor = vec4(col * uExposure, 1.); }`}),l=new Pe(new zn(Tl,256,160),a);t.add(l);let c=new gt({transparent:!0,depthWrite:!1,uniforms:Object.assign({tBrc:{value:r}},o),vertexShader:"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:vd+`uniform sampler2D tBrc; uniform float uT, uExposure; varying vec2 vUv; varying vec3 vW, vN;
      void main(){ float c = texture2D(tBrc, vUv + vec2(uT * .0004, 0.)).b; float det = fbm3(vW * .045) * .55 + fbm3(vW * .16) * .45; c = smoothstep(.22, .9, c * (.55 + det * .9));
        float NL = dot(normalize(vN), uSun); float lit = smoothstep(-.12, .3, NL);
        vec3 col = mix(vec3(1.,.5,.28), vec3(1.), smoothstep(.0, .35, NL)) * lit * .82 + vec3(.02,.02,.05);
        gl_FragColor = vec4(col * uExposure, c * .9 * (.25 + .75 * lit)); }`}),h=new Pe(new zn(Tl+9,256,160),c);t.add(h);let u=new gt({transparent:!0,depthWrite:!1,blending:Gi,side:kn,uniforms:o,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:vd+`uniform float uExposure; varying vec3 vW; void main(){ vec3 rd = normalize(vW - uCam); vec4 a = atmosphere(uCam, rd);
      // only the limb here (the disc already includes its own haze)
      vec2 p = raySphere(uCam, rd, uRp); float overDisc = (p.x > 0. && p.x < 1e8) ? 0. : 1.;
      float tca = -dot(uCam, rd); float hmin = length(uCam + rd * max(tca, 0.)) - uRp;
      vec3 glow = vec3(.35,1.,.62) * exp(-pow((hmin - 88.) / 3.5, 2.)) * .012;           // airglow line on the night limb
      // the sunrise band: art-directed layering over the physical scattering (red-orange \u2192 gold \u2192 thin blue \u2192 black)
      float hh = max(hmin, 0.);
      vec3 band = mix(vec3(1.,.28,.08), vec3(1.,.72,.38), smoothstep(2., 18., hh)); band = mix(band, vec3(.5,.62,1.), smoothstep(16., 42., hh)); band *= 1. - smoothstep(40., 95., hh);
      vec3 lp = normalize(uCam + rd * max(tca, 0.)); float term = smoothstep(-.3, .15, dot(lp, uSun));
      float mu2 = max(dot(rd, uSun), 0.); float near = pow(mu2, 6.) * 1.1 + pow(mu2, 2.) * .06;
      glow += band * term * near * (hmin > -1. ? 1. : 0.) * .55;
      gl_FragColor = vec4((a.rgb * .7 + glow) * overDisc * uExposure, 1.); }`}),f=new Pe(new zn(aM,256,160),u);t.add(f);let A=(w,y)=>{let M=(90-w)*Math.PI/180,_=(y/360+.5)*Math.PI*2;return new Y(-Math.cos(_)*Math.sin(M),Math.cos(M),Math.sin(_)*Math.sin(M))},m=A(20.5,79),d=A(20.5,80).sub(m).normalize(),p=new ai().setFromUnitVectors(m,new Y(0,1,0)),g=d.applyQuaternion(p);g.y=0,g.normalize();let E=new ai().setFromUnitVectors(g,new Y(0,0,-1)).multiply(p);l.quaternion.copy(E),h.quaternion.copy(E);let x=E.clone();return{group:t,U:o,earth:l,clouds:h,atmo:f,baseQ:x,setInside(w){u.side=w?Jt:kn}}}async function cM(s){let e=await _u(s.sky),t=new gt({depthWrite:!1,side:Jt,uniforms:{tSky:{value:e},uI:{value:1},uTwilight:{value:0},uSunUp:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`uniform sampler2D tSky; uniform float uI, uTwilight; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); vec2 uv = vec2(atan(d.z, d.x) / 6.2831853 + .5, asin(clamp(d.y,-1.,1.)) / 3.14159265 + .5);
        vec3 s = pow(texture2D(tSky, uv).rgb, vec3(2.2)) * 1.6;
        s = mix(s, s * vec3(.85,.8,1.1), .5);                                        // grade the sky toward the brand violet
        float h = d.y;                                                               // ground twilight (only on the pad)
        vec3 zen = vec3(.006,.005,.024), mid = vec3(.03,.018,.10), hor = vec3(.20,.075,.36), band = vec3(.95,.42,.22);
        vec3 tw = mix(hor, mid, smoothstep(0.,.22,h)); tw = mix(tw, zen, smoothstep(.18,.85,h)); tw += band * exp(-abs(h+.012)*55.) * .32;
        tw = mix(tw, hor*.4, smoothstep(0.,-.04,h));
        vec3 col = mix(s * uI, tw + s * uI * .35 * smoothstep(.05, .5, h), uTwilight);
        gl_FragColor = vec4(col, 1.); }`}),i=new Pe(new zn(1,64,32),t);return i.frustumCulled=!1,i.renderOrder=-10,i.scale.setScalar(5e5),i.rotation.set(.6,.2,-.9),{mesh:i,mat:t}}function hM(){let s=new gt({transparent:!0,depthWrite:!1,depthTest:!0,blending:Gi,uniforms:{uI:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uI; varying vec2 vUv; void main(){ float r = length(vUv - .5) * 2.; float core = smoothstep(.09,.07,r) * 40.;
      float corona = exp(-r * 7.) * 6. + exp(-r * 2.2) * .5; vec3 c = vec3(1.,.95,.86) * (core + corona); gl_FragColor = vec4(c * uI, 1.); }`}),e=new Pe(new ei(1,1),s);return e.frustumCulled=!1,e.renderOrder=-5,{mesh:e,mat:s}}var Tl,aM,_u,vd,uM=Mt(()=>{ri();Tl=6371,aM=6466,_u=(s,e=!0)=>new Promise(t=>{let i=new Image;i.onload=()=>{let n=new li(i);n.needsUpdate=!0,e&&(n.colorSpace=Zt),n.anisotropy=8,n.wrapS=qn,t(n)},i.onerror=()=>t(null),i.src=s}),vd=`
  float h3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float n3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
    return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float fbm3(vec3 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n3(p); p*=2.07; a*=.5; } return s; }

  uniform vec3 uSun, uCam; uniform float uRp, uRa, uDensity;
  vec2 raySphere(vec3 ro, vec3 rd, float r){ float b = dot(ro, rd), c = dot(ro, ro) - r*r, h = b*b - c; if (h < 0.) return vec2(1e9, -1e9); h = sqrt(h); return vec2(-b - h, -b + h); }
  // single-scattering approximation along the view ray through the air shell
  vec4 atmosphere(vec3 ro, vec3 rd){
    vec2 a = raySphere(ro, rd, uRa); if (a.y < 0.) return vec4(0.);
    vec2 p = raySphere(ro, rd, uRp);
    float t0 = max(a.x, 0.), t1 = a.y; if (p.x > 0.) t1 = min(t1, p.x);
    float L = max(t1 - t0, 0.);
    vec3 acc = vec3(0.); float opt = 0.;
    const int N = 10;
    for (int i = 0; i < N; i++){
      float t = t0 + (float(i) + .5) / float(N) * L; vec3 x = ro + rd * t;
      float hgt = (length(x) - uRp) / (uRa - uRp); float d = exp(-hgt * 8.5);    // density falls with altitude
      vec3 n = normalize(x); float sunUp = dot(n, uSun);
      float pd = dot(x, uSun); float perp = length(x - uSun * pd); float lit = pd > 0. ? 1. : smoothstep(uRp + 2., uRp + 30., perp);   // inside Earth's shadow or not
      // sunlight that skims the lower air arrives reddened; higher layers keep it white (that is what layers the limb)
      vec3 tint = mix(vec3(1.,.34,.10), vec3(1.), smoothstep(-.08, .3, sunUp + hgt * .35));
      vec3 sky = mix(vec3(1.,.6,.3), vec3(.2,.42,1.), smoothstep(.0, .55, hgt));   // low air glows warm, high air scatters blue
      acc += d * lit * tint * sky; opt += d;
    }
    acc *= L / float(N) * uDensity; opt *= L / float(N) * uDensity;
    float mu = dot(rd, uSun);
    float rayleigh = .75 * (1. + mu*mu);
    float g = .76, mie = (1. - g*g) / pow(1. + g*g - 2.*g*mu, 1.5) * .09;
    vec3 col = acc * (rayleigh * 1.6 + vec3(1.,.85,.65) * mie * 3.5);
    return vec4(col, 1. - exp(-opt * .5));
  }`});function Eu(s){let e=s.map(n=>{let r=new Y(Math.sin(n.az)*Math.cos(n.el)*n.dist,Math.sin(n.el)*n.dist,Math.cos(n.az)*Math.cos(n.el)*n.dist).add(n.pivot),o=n.look.clone();o.x-=Math.cos(n.az)*n.so,o.z+=Math.sin(n.az)*n.so;let a=o.sub(r).normalize();return{s:n.s,px:n.pivot.x,py:n.pivot.y,pz:n.pivot.z,az:n.az,el:n.el,ld:Math.log(n.dist),dx:a.x,dy:a.y,dz:a.z,fov:n.fov,roll:n.roll}});for(let n=1;n<e.length;n++){for(;e[n].az-e[n-1].az>Math.PI;)e[n].az-=Math.PI*2;for(;e[n].az-e[n-1].az<-Math.PI;)e[n].az+=Math.PI*2}let t=e.length,i={};for(let n of pM){let r=new Array(t).fill(0);for(let o=1;o<t-1;o++){let a=e[o].s-e[o-1].s,l=e[o+1].s-e[o].s,c=(e[o][n]-e[o-1][n])/a,h=(e[o+1][n]-e[o][n])/l;r[o]=c*h<=0?0:3*(a+l)/((2*l+a)/c+(l+2*a)/h)}i[n]=r}return{pts:e,tan:i}}function dM(s,e,t){let i=s.pts,n=i.length,r=0;if(e<=i[0].s)r=0;else if(e>=i[n-1].s)r=n-2;else for(;r<n-2&&e>i[r+1].s;)r++;let o=i[r],a=i[r+1],l=a.s-o.s,c=mn((e-o.s)/l,0,1),h=c*c,u=h*c,f=2*u-3*h+1,A=u-2*h+c,m=-2*u+3*h,d=u-h;for(let v of pM)Qi[v]=f*o[v]+A*l*s.tan[v][r]+m*a[v]+d*l*s.tan[v][r+1];let p=Math.exp(Qi.ld);t.pivot.set(Qi.px,Qi.py,Qi.pz),t.pos.set(Math.sin(Qi.az)*Math.cos(Qi.el)*p,Math.sin(Qi.el)*p,Math.cos(Qi.az)*Math.cos(Qi.el)*p).add(t.pivot);let g=hT.set(Qi.dx,Qi.dy,Qi.dz).normalize();return t.look.copy(t.pos).addScaledVector(g,Math.max(50,p)),t.fov=Qi.fov,t.roll=Qi.roll,t}var mn,bl,en,Ft,cT,dt,Qn,ce,Tt,fM,AM,pM,Qi,hT,yu,mM=Mt(()=>{ri();a0();dd();V0();X0();q0();oM();uM();mn=(s,e,t)=>s<e?e:s>t?t:s,bl=s=>mn(s,0,1),en=(s,e,t)=>s+(e-s)*t,Ft=s=>(s=bl(s),s*s*(3-2*s)),cT=s=>(s=bl(s),s*s*s*(s*(s*6-15)+10)),dt=(s,e,t)=>bl((s-e)/(t-e)),Qn=(s,e,t,i,n)=>Ft(dt(s,e,t))*(1-Ft(dt(s,i,n))),ce={dolly:.55,macro:.95,dim:1.3,ignite:1.86,release:2.02,cut:2.68,mission:3.3,turn:3.6,who:4.15,seats:5.05,plan:5.87,sunrise:6.12,prizes:6.77,finale:7.42,flare:7.87,end:8.12},Tt=(s,e,t,i,n,r,o,a=0,l=0)=>({s,pivot:new Y(...e),az:t,el:i,dist:n,look:new Y(...r),fov:o,so:a,roll:l}),fM=s=>[Tt(0,[0,1,0],s?.1:.38,s?.04:.05,s?215:96,s?[0,44,8]:[-14,15.5,6],s?44:34),Tt(.24,[0,1,0],s?.09:.33,s?.04:.045,s?200:86,s?[0,40,8]:[-12,14.5,6],s?44:35),Tt(.58,[0,-3.5,0],.08,0,s?40:32,[0,6,0],s?52:44),Tt(.96,[0,15.5,0],.78,.03,10.5,[0,15.5,0],34,0,.03),Tt(1.18,[0,24,0],.9,.05,11.5,[0,25.5,0],34,0,.02),Tt(1.46,[0,10,0],.32,-.02,s?110:82,[0,26,0],s?44:36,s?0:-6),Tt(1.66,[0,8,0],.4,-.03,s?96:70,[0,22,0],s?44:37,s?0:-4),Tt(1.86,[0,-3,0],.56,-.06,s?44:36,[0,5,0],s?48:40),Tt(2.04,[0,-3,0],.6,-.06,s?54:44,[0,7,0],s?48:40),Tt(2.24,[0,6,0],.22,-.02,s?190:140,[0,30,0],s?46:36),Tt(2.68,[0,12,0],.2,-.01,s?200:150,[0,34,0],s?50:40)],AM=s=>[Tt(2.68,[0,24,0],3,-.35,s?120:92,[0,34,0],s?50:40),Tt(2.98,[0,24,0],2.85,-.18,s?170:130,[0,36,0],s?48:39,s?0:40),Tt(3.3,[0,24,0],2.55,.02,s?420:320,[0,40,0],s?46:38,s?0:135),Tt(3.52,[0,24,0],2.45,.04,s?440:340,[0,42,0],s?46:38,s?0:135),Tt(3.8,[0,0,-10],2.2,.25,s?120:92,[0,0,-14],s?46:38),Tt(4.15,[0,0,-10],1.62,.12,s?130:94,[0,s?-62:-14,-10],s?46:38,s?0:-52),Tt(4.48,[0,0,-10],1.45,.1,s?132:98,[0,s?-62:-14,-10],s?46:38,s?0:-52),Tt(4.72,[0,0,-20],1.5,-.08,s?200:118,[0,s?46:26,s?-108:-114],s?46:38,0,-.05),Tt(4.86,[0,0,-26],1.42,-.18,s?236:132,[0,s?90:48,s?-100:-98],s?46:38,0,-.13),Tt(5.05,[0,0,-26],1.32,-.2,s?240:136,[0,s?76:38,s?-36:-29],s?46:38,0,-.15),Tt(5.26,[0,0,-26],1.16,-.16,s?244:142,[0,s?50:31,s?-16:-10],s?46:38,0,-.12),Tt(5.67,[0,0,-6],.6,.04,s?330:240,[s?-190:-225,s?14:16,-260],s?48:40,0,-.04),Tt(5.95,[0,0,-14],.42,.05,s?350:235,[s?-500:-760,-120,-900],s?50:42),Tt(6.17,[0,0,-18],.55,.055,s?340:235,[s?-560:-820,-110,-900],s?50:42),Tt(6.49,[0,0,-40],1.2,.16,s?200:150,[0,-6,-44],s?46:38,s?0:52),Tt(6.82,[0,0,-52],s?2.05:2.42,.3,s?78:62,[0,s?15:0,s?-42:-52],34,s?0:23),Tt(7.07,[0,0,-52],s?2.2:2.46,.24,s?82:74,[0,s?14:0,s?-42:-52],34,s?0:30),Tt(7.31,[0,0,-30],1.3,.26,s?190:150,[0,-10,-40],s?48:40),Tt(7.67,[0,0,-24],.7,.14,s?130:96,[0,-60,-900],s?50:42),Tt(8.12,[0,0,-24],.5,.12,s?130:96,[0,-60,-900],s?50:42)],pM=["px","py","pz","az","el","ld","dx","dy","dz","fov","roll"];Qi={};hT=new Y,yu=class{constructor(e,{quality:t="high",tex:i,launch:n,onReady:r}={}){this.q=t,this.mob=innerWidth<900;let o=this.renderer=new eu({canvas:e,antialias:t!=="low",powerPreference:"high-performance",stencil:!1});o.toneMapping=Rs,o.toneMappingExposure=.95,o.outputColorSpace=Zt,o.shadowMap.enabled=t!=="low",o.shadowMap.type=Cs,this.far=new Jr,this.farCam=new Si(36,1,.5,2e6),this.sun=hM(),this.far.add(this.sun.mesh),this.scene=new Jr,this.scene.fog=new Pa("#2a1650",.0019),this.camera=new Si(34,1,.5,3e4),this.env=W0(o),this.scene.environment=this.env.pad,this.hemi=new ja("#5a46b8","#07050d",.32),this.scene.add(this.hemi),this.key=new Fo("#ffe0bd",3.2),this.key.position.set(-70,46,52),this.key.target.position.set(0,20,0),this.scene.add(this.key,this.key.target),this.key.castShadow=t!=="low";let a=this.key.shadow.camera;a.left=-34,a.right=34,a.top=70,a.bottom=-16,a.near=10,a.far=220,this.key.shadow.mapSize.set(t==="high"?2048:1024,t==="high"?2048:1024),this.key.shadow.bias=-4e-4,this.key.shadow.normalBias=.04,this.rim=new Fo("#8f73ff",1.4),this.rim.position.set(50,30,-60),this.scene.add(this.rim),this.fire=new Ka("#ff8a3d",0,300,1.6),this.scene.add(this.fire),this.act1=new Bt,this.scene.add(this.act1),this.pad=j0({reflect:t==="high"?1024:t==="mid"?512:0}),this.act1.add(this.pad.group),this.word=new fu("HACKATHON",{size:this.mob?6.2:7.2,depth:.5,layers:t==="low"?10:20,glow:.22}),this.word.group.position.set(this.mob?0:-9,bi+.05,24),this.word.group.rotation.y=this.mob?.04:.2,this.act1.add(this.word.group),n>Date.now()&&(this.clock=new pu(n,this.mob),this.act1.add(this.clock.group),this.word.ready.then(()=>this.placeClock())),this.act2=new Bt,this.act2.visible=!1,this.scene.add(this.act2),this.clouds=[0,1,2,3].map(l=>{let c=J0(4200,l*13.7,l%2?"#f2c7b0":"#d9b6c8");return this.act2.add(c),c}),this.rocket=new ru,this.scene.add(this.rocket.root),this.plumes={core:md({radius:1.15,length:46}),b:[0,1,2,3].map(()=>md({radius:.6,length:30}))},this.plumes.core.position.y=-1.7,this.rocket.core.add(this.plumes.core),this.plumes.b.forEach((l,c)=>{l.position.y=-1.85,this.rocket.boosters[c].g.add(l)}),this.cone=K0(),this.cone.position.y=33,this.rocket.core.add(this.cone),this.smoke=new gu(t==="low"?160:t==="mid"?260:420),this.scene.add(this.smoke.mesh),this.post=sM(o,this.scene,this.camera,{bloom:!0,half:t!=="high",farScene:this.far,farCamera:this.farCam}),this.cam={pivot:new Y,pos:new Y,look:new Y,fov:34,roll:0},this.s=0,this.sS=0,this.vel=0,this.time=0,this.mx=0,this.my=0,this.mxs=0,this.mys=0,this.acc={vent:0,smoke:0,steam:0,spark:0},this.lastSep=[0,0,0,0],this.lastFair=0,this.v=[new Y,new Y,new Y,new Y],this.q=t,this.sunDir=new Y(0,0,1),this._dq=new ai,this._ax=new Y(1,0,0),this.shots1=Eu(fM(this.mob)),this.shots2=Eu(AM(this.mob)),this.ready=(async()=>{let[l,c]=await Promise.all([lM(o,i),cM(i)]);this.planet=l,this.sky=c,this.far.add(c.mesh,l.group),await this.word.ready,r&&r()})(),this.resize()}resize(){let e=innerWidth,t=innerHeight,i=e<900,n=Math.min(devicePixelRatio||1,this.q==="high"?1.75:this.q==="mid"?1.35:1);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=this.farCam.aspect=e/t,this.camera.updateProjectionMatrix(),this.farCam.updateProjectionMatrix(),this.post.setSize(e,t,n),i!==this.mob&&(this.mob=i,this.shots1=Eu(fM(i)),this.shots2=Eu(AM(i))),this.placeClock()}placeClock(){if(!this.clock||!this.word.face)return;let e=this.clock.group;if(this.mob){this.act1.add(e);let t=dM(this.shots1,0,{pivot:new Y,pos:new Y,look:new Y}),i=this.camera.clone();i.position.copy(t.pos),i.fov=t.fov,i.lookAt(t.look),i.updateProjectionMatrix(),i.updateMatrixWorld();let n=120,r=2*n*Math.tan(t.fov*Math.PI/360)*i.aspect,o=r*.84/mu,a=new Y(0,-.725,.5).unproject(i).sub(i.position).normalize();a.multiplyScalar(n/a.dot(i.getWorldDirection(new Y))).add(i.position),e.quaternion.copy(i.quaternion),e.scale.setScalar(o),e.position.copy(a).add(new Y(-mu/2*o,-3*o,0).applyQuaternion(i.quaternion))}else{this.word.face.geometry.computeBoundingBox();let t=this.word.face.geometry.boundingBox,i=(t.max.x-t.min.x)/(mu+1)*.89;this.word.group.add(e),e.position.set(t.min.x+i/2,t.max.y+i*4.1,0),e.scale.setScalar(i)}}degrade(){this.pad.mirror&&(this.pad.mirror.visible=!1,this.pad.mirror=null),this.renderer.shadowMap.enabled=!1,this.key.castShadow=!1;let e=Math.max(.75,this.renderer.getPixelRatio()-.25);this.renderer.setPixelRatio(e),this.post.setSize(innerWidth,innerHeight,e)}setScroll(e){this.s=e}setSmoothing(e){this.smooth=e}setPointer(e,t){this.mx=e,this.my=t}project(e,t){let i=this.v[3].copy(e).project(this.camera);return t.x=(i.x+1)/2*innerWidth,t.y=(1-i.y)/2*innerHeight,t.z=i.z,t}sunAt(e,t){let i=e<ce.cut?-.12:e<ce.turn+.3?en(.02,-.5,Ft(dt(e,ce.cut+.3,ce.turn+.3))):0;if(e<ce.turn+.3)return t.set(0,Math.sin(i),Math.cos(i)).normalize();let n=en(-.62,-.12,Ft(dt(e,ce.plan-.2,ce.flare+.2)));return t.set(0,Math.sin(n),-Math.cos(n)).normalize()}update(e){e=Math.min(e,.05),this.time+=e;let t=this.time,i=this.mob,n=this.sS;this.sS=this.smooth?this.sS+(this.s-this.sS)*(1-Math.exp(-e/.07)):this.s;let r=this.sS,o=(r-n)/Math.max(e,.001);this.vel=en(this.vel,o,1-Math.exp(-e/.15));let a=mn(Math.abs(this.vel)/2.2,0,1);this.mxs+=(this.mx-this.mxs)*(1-Math.exp(-e/.4)),this.mys+=(this.my-this.mys)*(1-Math.exp(-e/.4));let l=r>=ce.cut;this.act1.visible=!l,this.act2.visible=l,l!==this.lastAct&&(this.smoke.clear(),this.lastAct=l);let c=this.post.final,h=this.rocket,[u,f,A]=this.v;dM(l?this.shots2:this.shots1,r,this.cam);let m=this.cam;if(!l&&r>ce.release){let z=dt(r,ce.release,ce.cut),I=360*Math.pow(z,2.3)+12;m.look.y=en(m.look.y,I,Ft(dt(r,ce.release+.12,ce.release+.5))*.8)}let d=1-.6*dt(r,0,.6),p=l?0:Qn(r,ce.ignite,ce.release,ce.release+.3,ce.cut)*.55,g=(Math.sin(t*31)+Math.sin(t*57+1)*.6)*.4*p,v=(Math.sin(t*37+2)+Math.sin(t*71)*.6)*.4*p;m.pos.x+=this.mxs*2.6*d+g*.25,m.pos.y+=-this.mys*1.2*d+v*.25;let E=this.camera;E.position.copy(m.pos),E.lookAt(m.look),E.rotateZ(m.roll);let x=E.position.distanceTo(m.look);E.near=mn(x*.006,.25,40),E.far=6e4,(E.fov!==m.fov||this._n!==E.near)&&(E.fov=m.fov,this._n=E.near,E.updateProjectionMatrix());let w=Ft(dt(r,ce.ignite,ce.ignite+.08)),y=Ft(dt(r,ce.ignite+.04,ce.release));if(l){let z=Ft(dt(r,ce.mission+.1,ce.who-.1))*Math.PI/2;h.root.position.set(0,0,0);let I=cT(dt(r,ce.seats-.2,ce.seats+.55))*Math.PI*2;h.root.rotation.set(-z,I+Math.sin(t*.2)*.01,Math.sin(t*.27)*.006);let U=dt(r,ce.finale+.05,ce.flare);if(U>0){let W=Math.pow(U,3.2);h.root.position.set(0,-50*W,-4200*W)}}else{let z=dt(r,ce.release,ce.cut);h.root.position.set(Math.sin(z*2)*z*2,360*Math.pow(z,2.3),0);let I=Math.max(0,r-ce.release);h.root.rotation.set(Math.sin(I*38)*.006*Math.exp(-I*7),z*.18,-z*.02+Math.sin(I*29+1)*.005*Math.exp(-I*6))}h.root.visible=!(l&&r>ce.flare+.02);let M=[ce.turn+.15,ce.who+.1,ce.plan-.15,ce.prizes-.25];M.forEach((z,I)=>{let U=l?Math.max(0,(r-z)/.5):0;h.setSeparation(I,Math.min(U,1.7)),U>.02&&this.lastSep[I]<=.02&&this.vel>0&&this.puff(I),this.lastSep[I]=U});let _=l?Ft(dt(r,ce.prizes-.32,ce.prizes+.05))+dt(r,ce.prizes+.1,ce.finale-.05)*1.3:0;h.setFairing(_),_>.02&&this.lastFair<=.02&&this.vel>0&&this.puff("fairing"),this.lastFair=_,h.payload.visible=_>.01||r>ce.finale,h.setPrizeGlow(.12);let S=l?r>ce.finale?en(.7,1.3,Ft(dt(r,ce.finale,ce.finale+.25))):.62:w;l&&(S+=Qn(r,ce.seats-.24,ce.seats-.04,ce.seats+.2,ce.seats+.55)*.55-Qn(r,ce.seats-.42,ce.seats-.3,ce.seats-.28,ce.seats-.18)*.22),S+=a*.3*(l?1:w);let T=l?0:Qn(r,ce.dim+.32,ce.ignite-.06,ce.ignite,ce.ignite+.05)*.18,P=[0,1,2,3].map(z=>l?Math.max(0,1-Math.max(0,(r-M[z])/.5)*5)*.9:y);h.setThrust(Math.max(S,T),P,t);let R=l?Ft(dt(r,ce.cut+.2,ce.turn)):0,B=(z,I,U)=>{let W=z.material.uniforms;W.uT.value=t,W.uP.value=I,W.uVac.value=R,W.uLen.value=U,z.visible=I>.01};B(this.plumes.core,mn(S,0,1.4),(l?60:46)*(1+a*.5)*(r>ce.finale?1.6:1)),this.plumes.b.forEach((z,I)=>B(z,mn(P[I],0,1.3),30*(1+a*.4))),this.cone.material.uniforms.uO.value=l?Qn(r,ce.cut+.12,ce.cut+.22,ce.cut+.38,ce.cut+.5):0,this.cone.material.uniforms.uT.value=t,h.nozzle("core",u),this.fire.position.copy(u).add(f.set(0,-4,0)),this.fire.intensity=(l?400:2600)*mn(S,0,1.4)*(.92+.08*Math.sin(t*37))+T*600,this.smoke.mat.uniforms.uFire.value.copy(this.fire.position),this.smoke.mat.uniforms.uFireI.value=mn(S,0,1.4)*(l?.2:1);let D=this.sunAt(r,this.sunDir),N=l?en(3,400,Math.pow(Ft(dt(r,ce.cut,ce.who)),1.4)):.002,O=this.farCam;if(O.quaternion.copy(E.quaternion),O.fov=E.fov,O.updateProjectionMatrix(),O.position.set(E.position.x/1e3,Tl+N+E.position.y/1e3,E.position.z/1e3),this.planet){let z=this.planet.U;z.uSun.value.copy(D),z.uCam.value.copy(O.position),z.uT.value=t,this.planet.group.visible=l,this.planet.setInside(N<95);let I=l?1-Ft(dt(r,ce.sunrise-.15,ce.flare)):0;z.uExposure.value=en(1,1.5,I*Ft(dt(r,ce.turn,ce.who)));let U=.87*dt(r,ce.who+.35,ce.plan-.2),W=Math.max(0,r-ce.cut-U)*.011+t*3e-5;this.planet.earth.quaternion.copy(this._dq.setFromAxisAngle(this._ax,W)).multiply(this.planet.baseQ),this.planet.clouds.quaternion.copy(this.planet.earth.quaternion),this.sky.mesh.position.copy(O.position),this.sky.mat.uniforms.uTwilight.value=l?1-Ft(dt(r,ce.cut,ce.mission+.2)):1,this.sky.mat.uniforms.uI.value=l?en(.6,1,Ft(dt(r,ce.mission,ce.who)))*(1-.85*Ft(dt(r,ce.flare-.3,ce.flare+.4)))*(1+1.8*Qn(r,ce.seats-.45,ce.seats-.1,ce.seats+.25,ce.seats+.6)):.5}if(this.sun.mesh.position.copy(O.position).addScaledVector(D,2e5),this.sun.mesh.scale.setScalar(l?9e3:.01),this.sun.mesh.lookAt(O.position),this.sun.mat.uniforms.uI.value=l?en(1,2.2,Ft(dt(r,ce.flare-.2,ce.flare))):0,l){this.scene.environment=this.env.space,this.scene.fog.density=en(8e-4,0,dt(r,ce.cut,ce.mission));let z=bl(D.y*4+1.4);this.key.position.copy(D).multiplyScalar(200),this.key.color.set(D.y<.05?"#ffb27a":"#fff2e2"),this.key.intensity=en(.25,2.6,Ft(dt(r,ce.sunrise-.1,ce.prizes-.2)))*(r<ce.turn+.3?2.2:1),this.hemi.color.set("#3a3a9a"),this.hemi.groundColor.set(r<ce.turn?"#ff9a6a":"#1a2a66"),this.hemi.intensity=en(.45,.22,Ft(dt(r,ce.cut,ce.who))),this.rim.position.set(-40,10,-90),this.rim.intensity=en(1.2,.6,z);let I=Math.pow(bl((r-ce.cut)/1),1.4)*1400;this.clouds.forEach((U,W)=>{U.position.y=40+W*60-I*(1+W*.15)-90,U.material.uniforms.uT.value=t,U.material.uniforms.uO.value=1-dt(r,ce.mission+.15,ce.turn+.1),U.material.uniforms.uSun.value=1,U.visible=U.material.uniforms.uO.value>.01}),c.uVeil.value=Math.max(0,...this.clouds.map(U=>U.visible?(1-mn(Math.abs(U.position.y-E.position.y)/40,0,1))*U.material.uniforms.uO.value:0))*.8}else{this.scene.environment=this.env.pad,this.scene.fog.density=.0019;let z=[0,1,2,3].map(I=>{let U=ce.dim+I*.1,W=1-Ft(dt(r,U,U+.08)),L=r>U-.05&&r<U+.04?Math.sin(t*47+I*3)>.2?1:.45:1;return W*L});this.pad.flares.forEach((I,U)=>{I.material.opacity=.85*z[U]}),this.pad.beams.forEach((I,U)=>{I.m.material.uniforms.uO.value=U<2?z[U]:Math.max(.25,z[3])*(1-w*.6),U>=2&&(I.m.rotation.z=Math.sin(t*.18+U*2)*.22)}),this.key.intensity=3.2*(.25+.75*(z[0]+z[1])/2)*(1-w*.4),this.key.position.set(-70,46,52),this.key.color.set("#ffe0bd"),this.hemi.intensity=.32,this.hemi.color.set("#5a46b8"),this.hemi.groundColor.set("#07050d"),this.rim.intensity=1.4,this.rim.position.set(50,30,-60),this.pad.mirror&&(this.pad.mirror.material.uniforms.uI.value=.5+mn(S,0,1)*.6),this.pad.arms.forEach((I,U)=>{I.rotation.y=Ft(dt(r,ce.dim+.1+U*.12,ce.dim+.45+U*.12))*-1.25}),this.word.heat=mn(S,0,1),this.clock&&(E.updateMatrixWorld(),this.clock.update(e,dt(r,.06,.46),E,i?null:this.mx,this.my,this.renderer.domElement.height)),this.emitPad(e,r,S,w)}l||(c.uVeil.value=0),c.uT.value=t,c.uSmoke.value=l?1-Ft(dt(r,ce.cut,ce.cut+.14)):Ft(dt(r,ce.cut-.16,ce.cut))*1.02,c.uFlash.value=Qn(r,ce.ignite-.004,ce.ignite+.015,ce.ignite+.02,ce.ignite+.12)*.32+(l?Qn(r,ce.flare-.04,ce.flare,ce.flare+.01,ce.flare+.14)*.42:0),c.uFlashCol.value.set(l?"#fff1dc":"#ffe2c0"),c.uCA.value=.001+a*.004,c.uFocus.value=Qn(r,.4,.55,.62,.8)*.9+Qn(r,.8,.95,1.05,1.2)*.35,c.uShake.value.set(g*8e-4,v*8e-4);let G={},J={};h.nozzle("core",u),this.project(u,G),this.project(u.add(f.set(0,-30,0)),J),c.uHeatA.value.set(G.x/innerWidth,1-G.y/innerHeight),c.uHeatB.value.set(J.x/innerWidth,1-J.y/innerHeight),c.uHeat.value=l?.12*S:mn(S+T*2,0,1.2);let H={};this.v[3].copy(this.farCam.position).addScaledVector(D,2e5).project(this.farCam),c.uSunPos.value.set((this.v[3].x+1)/2,(this.v[3].y+1)/2),c.uSunI.value=l&&this.v[3].z<1?Ft(dt(r,ce.sunrise-.1,ce.flare-.1))*(.6+.4*Qn(r,ce.flare-.3,ce.flare,ce.flare+.05,ce.end)):0,this.renderer.toneMappingExposure=l?en(1.05,.82,Ft(dt(r,ce.sunrise,ce.flare))):.95,this.post.bloom&&(this.post.bloom.strength=.55+mn(S,0,1.3)*.15),this.smoke.update(e,l?-1e9:bi,!l&&r<ce.ignite-.2?7:1),this.post.composer.render(e),this.state={s:r,act2:l,vn:a}}emitPad(e,t,i,n){let r=this.smoke,o=this.rocket,a=this.q==="low"?.45:this.q==="mid"?.7:1;if(t<ce.release+.3)for(this.acc.vent+=e*(3+6*Ft(dt(t,ce.dim,ce.ignite)))*a;this.acc.vent>1;){this.acc.vent--;let c=Math.random()*Math.PI*2,h=22+Math.random()*20;r.emit({x:o.root.position.x+Math.cos(c)*2.1,y:o.root.position.y+h,z:Math.sin(c)*2.1+.4,vx:Math.cos(c)*1.1,vy:-2-Math.random()*2.2,vz:Math.sin(c)*1.1+.3,size:2.2,grow:2.2,alpha:.2,life:4+Math.random()*2,drag:.7,lift:-.3})}if(t>ce.ignite-.2&&t<ce.ignite+.02)for(this.acc.spark+=e*40*a;this.acc.spark>1;)this.acc.spark--,r.emit({x:(Math.random()-.5)*3,y:-2.2,z:(Math.random()-.5)*3,vx:(Math.random()-.5)*18,vy:-6-Math.random()*10,vz:(Math.random()-.5)*18,size:.25,grow:0,alpha:.9,life:.35+Math.random()*.3,drag:.5,lift:-9,heat:2.5});if(t>ce.ignite-.12&&t<ce.release+.25)for(this.acc.steam+=e*(8+50*n)*a;this.acc.steam>1;){this.acc.steam--;let c=Math.random()*Math.PI*2,h=6+Math.random()*4;r.emit({x:Math.cos(c)*h,y:bi+1.5,z:Math.sin(c)*h,vx:Math.cos(c)*(4+14*n),vy:3+Math.random()*6*(.3+n),vz:Math.sin(c)*(4+14*n),size:4+Math.random()*3,grow:5+10*n,alpha:.35+.25*n,life:3+Math.random()*3,drag:.55,lift:1.2,heat:.4*n,exhaust:!0})}let l=i*(1-dt(t,ce.release+.45,ce.cut));if(l>.05)for(this.acc.smoke+=e*80*l*a;this.acc.smoke>1;){this.acc.smoke--;let c=Math.random()<.5?-1:1,h=20+Math.random()*36*l,u=(Math.random()-.5)*1.2;r.emit({x:Math.sin(u)*3+c*4,y:bi+1+Math.random()*2,z:-2+Math.cos(u)*2,vx:c*h*Math.cos(u*.4),vy:2+Math.random()*7,vz:(Math.random()-.35)*h*.8,size:7+Math.random()*7,grow:10+Math.random()*9,alpha:.55,life:6+Math.random()*4,drag:.55,lift:1.6,heat:.9,exhaust:!0})}}puff(e){let t=this.smoke,i=this.rocket,n=this.v[2],r=this.q==="low"?8:16;for(let o=0;o<r;o++){if(e==="fairing")i.core.localToWorld(n.set((Math.random()-.5)*4,45+Math.random()*3,(Math.random()-.5)*4));else{let a=i.boosters[e];i.core.localToWorld(n.set(a.dir.x*(1.9+Math.random()),4+Math.random()*24,a.dir.z*(1.9+Math.random())))}t.emit({x:n.x,y:n.y,z:n.z,vx:(Math.random()-.5)*6,vy:(Math.random()-.5)*6,vz:(Math.random()-.5)*6,size:2.5,grow:4,alpha:.45,life:2.5+Math.random()*1.5,drag:.8,lift:0})}}}});var CT=FM(()=>{kp();Kp();mM();Ml();var os=document.documentElement,It=(s,e)=>(e||document).querySelector(s),_i=(s,e)=>Array.from((e||document).querySelectorAll(s)),SM=(s,e,t)=>s<e?e:s>t?t:s,TM=s=>SM(s,0,1),wu=s=>(s=TM(s),s*s*(3-2*s)),Ru=os.classList.contains("film"),Tu=matchMedia("(hover: none)").matches,uT=matchMedia("(max-width: 899px)"),Ni=window.TRON_CONTENT||{},xi=null,bn=null,or=innerHeight,Ed=()=>(xi?xi.animatedScroll:scrollY)/or,fT='<abbr title="To be announced">TBA</abbr>',Il=s=>{let e=s?new Date(s):null;return e&&!isNaN(e)?e:null},Ai=Il(Ni.launch),Du=Il(Ni.finale),ss=Il(Ni.registrationCloses),xd=Il(Ni.registrationOpens),AT=Il(Ni.launchEnd),dT=s=>{if(Ni.timezoneLabel)return" "+Ni.timezoneLabel;let e=new Intl.DateTimeFormat("en-IN",{timeZoneName:"short"}).formatToParts(s).find(t=>t.type==="timeZoneName");return e?" "+e.value:""},bu=s=>s.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),yd=s=>s.toLocaleDateString("en-GB",{day:"numeric",month:"short"}),pT=s=>s.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})+dT(s),Cl=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Cr=Ni.prizes||{},mT={launchShort:Ai?yd(Ai)+" "+Ai.getFullYear():null,launchDate:Ai?bu(Ai):null,launchTime:Ai?pT(Ai):"",finaleDate:Du?bu(Du):null,closingDate:ss?bu(ss):null,venue:Ni.venue,teamSize:Ni.teamSize,prize1:Cr.first,prize2:Cr.second,prize3:Cr.third},Su={planHeadline:Ai?"Clear your calendar for <em>"+Cl(yd(Ai))+".</em>":null,rewardHeadline:Cr.top?"The best agent brings home <em>"+Cl(Cr.top)+".</em>":null,closingLine:ss?"Seats are for certified FDEs. Registration closes on <strong>"+Cl(bu(ss))+"</strong>.":null,rewardNote:Cr.first||Cr.second||Cr.third?Cl(Cr.note||""):null,regState:xd&&Date.now()<+xd?"Opens "+Cl(yd(xd)):ss&&Date.now()>+ss?"Closed":null};_i("[data-field]").forEach(s=>{let e=s.dataset.field;if(e in Su){Su[e]!==null&&(s.innerHTML=Su[e],Su[e]===""&&(s.hidden=!0));return}let t=mT[e];if(t!==void 0)if(t===null||t===""){if(e==="launchTime"){s.textContent="";return}s.innerHTML=fT,s.classList.add("is-tba"),s.hasAttribute("data-classified")&&s.classList.add("is-classified")}else s.textContent=t});var bM=ss&&Date.now()>ss.getTime(),Bl=Ni.registration&&Ni.registration.endpoint,gM=Ni.registration&&Ni.registration.externalUrl,qo=_i(".block").map(s=>({el:s,c:+s.dataset.c,kids:Array.from(s.children)}));function Bu(){or=innerHeight,Ru&&(os.style.setProperty("--film",(ce.end+1).toFixed(2)),qo.forEach(s=>{if(s.el.classList.contains("hero"))return;let e=s.el.offsetHeight;s.el.style.top=(s.c+.5)*or-e/2+"px",s.h=e}))}function CM(s,e={}){let t=s==="top"?0:(qo.find(l=>l.el.id===s)||{}).c;if(t==null)return;if(!Ru){(s==="top"?document.body:document.getElementById(s)).scrollIntoView();return}let i=t*or,n=Math.abs(i-(xi?xi.animatedScroll:scrollY))/or,r=e.duration||SM(.9+n*.22,.9,2.6),o=l=>l<.5?4*l*l*l:1-Math.pow(-2*l+2,3)/2;if(xi)xi.scrollTo(i,{duration:r,easing:o});else{let l=scrollY,c=performance.now(),h=u=>{let f=TM((u-c)/(r*1e3));scrollTo(0,l+(i-l)*o(f)),f<1&&requestAnimationFrame(h)};requestAnimationFrame(h)}let a=s==="top"?null:document.getElementById(s);a&&setTimeout(()=>{a.setAttribute("tabindex","-1"),a.focus({preventScroll:!0})},r*1e3)}document.addEventListener("click",s=>{let e=s.target.closest("[data-go]");e&&(s.preventDefault(),Iu(!1),CM(e.dataset.go),history.replaceState&&history.replaceState(null,"",e.dataset.go==="top"?location.pathname:"#"+e.dataset.go))});var gT=_i(".nav a"),MT=It(".hero-cta"),vT=It(".join"),MM=It(".join-cta"),vM="",xM=null;function wd(s){let e=or/2;for(let a of qo){if(a.el.classList.contains("hero")){let u=wu(s/.55);a.kids.forEach((f,A)=>{f.style.transform=`translate3d(0,${(-u*(40+A*26)).toFixed(1)}px,0)`,f.style.opacity=(1-wu((s-.05*A)/.45)).toFixed(3)});continue}let l=a.el.getBoundingClientRect(),c=(l.top+l.height/2-e)/or;if(Math.abs(c)>1.4){a.off||(a.off=!0,a.el.style.visibility="hidden");continue}a.off&&(a.off=!1,a.el.style.visibility="");let h=1-wu((Math.abs(c)-.22)/.27);a.kids.forEach((u,f)=>{let A=1+f*.22;u.style.transform=`translate3d(0,${(c*70*A).toFixed(1)}px,0)`,u.style.opacity=h.toFixed(3)}),a.el.toggleAttribute("inert",h<.25)}let t=wu((s-(ce.flare-.06))/.22);MM.style.transform=`scale(${(.35+.65*t).toFixed(3)})`,MM.style.opacity=t.toFixed(3);let i=MT.getBoundingClientRect(),n=vT.getBoundingClientRect(),r=i.bottom<70&&!(n.top<or*.85&&n.bottom>0);r!==xM&&(xM=r,os.classList.toggle("show-reg",r));let o="";for(let a of["mission","who","schedule","prizes"]){let l=qo.find(c=>c.el.id===a);s>=l.c-.45&&(o=a)}if((s>ce.finale+.05||Math.abs(s-ce.seats)<.42)&&(o=""),o!==vM&&(vM=o,gT.forEach(a=>a.toggleAttribute("aria-current",a.dataset.go===o))),bn&&bn.state){let a=Math.round(bn.state.vn*20)/20;a!==wd.v&&(wd.v=a,os.style.setProperty("--shln-v",a),_i(".trio .honk").forEach(l=>l.style.setProperty("--shln",(50+a*50).toFixed(0))))}}async function xT(){let s=new URLSearchParams(location.search).get("q")||(Tu||uT.matches?"low":devicePixelRatio>2?"mid":"high");await new Promise(a=>{let l=document.createElement("script");l.src="js/tex-"+(s==="low"?"lo":"hi")+".js",l.onload=a,l.onerror=a,document.head.append(l)}),await Promise.race([Promise.all([document.fonts.load("600 40px Lexend"),$g()]),new Promise(a=>setTimeout(a,2500))]),bn=new yu(It("#gl"),{quality:s,tex:window.TRON_TEX,launch:Ai?+Ai:0,onReady:()=>os.classList.add("ready")}),setTimeout(()=>os.classList.add("ready"),7e3),Tu||(xi=new Xp({lerp:.09,wheelMultiplier:.9,autoRaf:!1}));let e=performance.now(),t=0,i=0;Un.ticker.add(()=>{let a=performance.now(),l=(a-e)/1e3;e=a,xi&&xi.raf(a),bn.setScroll(Ed()),bn.update(l),wd(bn.state?bn.state.s:Ed()),++t>90&&t<500&&(i=l>.026?i+1:Math.max(0,i-1),i>45&&(i=0,bn.degrade()))}),Un.ticker.lagSmoothing(0),addEventListener("pointermove",a=>bn.setPointer(a.clientX/innerWidth*2-1,a.clientY/innerHeight*2-1),{passive:!0});let n=innerWidth,r=0;addEventListener("resize",()=>{Tu&&innerWidth===n||(n=innerWidth,clearTimeout(r),r=setTimeout(()=>{Bu(),bn.resize()},120))});let o=location.hash.slice(1);o&&qo.some(a=>a.el.id===o)&&requestAnimationFrame(()=>{let a=qo.find(l=>l.el.id===o).c*or;xi?xi.scrollTo(a,{immediate:!0}):scrollTo(0,a)})}var Hs=null,Cu=null;function _T(s){if(s==="register"&&gM){open(gM,"_blank","noopener");return}let e=It("#d-"+s);e&&(Hs&&Iu(!1),Cu=document.activeElement,Hs=e,e.hidden=!1,_i('[aria-controls="d-'+s+'"]').forEach(t=>t.setAttribute("aria-expanded","true")),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("is-open"))),xi&&xi.stop(),os.style.overflow="hidden",setTimeout(()=>{(e.querySelector("form:not([hidden]) input, [data-done]:not([hidden]), .menu-list a, .drawer-panel")||e).focus({preventScroll:!0})},80))}function Iu(s=!0){if(!Hs)return;let e=Hs;Hs=null,e.classList.remove("is-open"),_i('[aria-controls="'+e.id+'"]').forEach(t=>t.setAttribute("aria-expanded","false")),setTimeout(()=>{e.classList.contains("is-open")||(e.hidden=!0)},600),xi&&xi.start(),os.style.overflow="",s&&Cu&&Cu.focus&&Cu.focus({preventScroll:!0})}document.addEventListener("click",s=>{let e=s.target.closest("[data-open]");if(e){s.preventDefault(),_T(e.dataset.open);return}s.target.closest("[data-close]")&&Iu()});document.addEventListener("keydown",s=>{if(s.key==="Escape"&&Iu(),s.key==="Tab"&&Hs){let e=_i('a[href],button:not([disabled]),input,[tabindex="0"]',Hs).filter(n=>n.offsetParent!==null),t=e[0],i=e[e.length-1];if(!t)return;s.shiftKey&&document.activeElement===t?(s.preventDefault(),i.focus()):!s.shiftKey&&document.activeElement===i&&(s.preventDefault(),t.focus())}});document.addEventListener("focusin",s=>{if(!Ru||s.target.closest(".drawer"))return;let e=s.target.closest(".block");if(!e||e.classList.contains("hero"))return;let t=+e.dataset.c;if(Math.abs(Ed()-t)>.35){let i=t*or;xi?xi.scrollTo(i,{immediate:!0}):scrollTo(0,i)}});_i("[data-answer]").forEach(s=>s.addEventListener("click",()=>{let e=s.dataset.answer==="yes";if(_i("[data-answer]").forEach(t=>t.setAttribute("aria-pressed",String(t===s))),It(".pf-yes").hidden=!e,It(".pf-no").hidden=e,Un.fromTo(e?".pf-yes":".pf-no",{opacity:0,y:8},{opacity:1,y:0,duration:.5,ease:"expo.out"}),e){let t=It("#f-fde");t.checked=!0,Rl(t,!0)}}));_i(".podium li").forEach(s=>{let e=It(".pv",s);if(!e||!e.classList.contains("is-classified"))return;e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-label",It("b",s).textContent+" prize: to be announced");let t=()=>s.classList.toggle("is-peek");e.addEventListener("click",t),e.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),t())})});var ET=It("[data-countdown]"),_M=It("[data-countdown-value]");function EM(){if(!Ai)return;ET.hidden=!1;let s=Ai-Date.now();if(s>0){let e=Math.floor(s/1e3),t=Math.floor(e/86400),i=Math.floor(e%86400/3600),n=Math.floor(e%3600/60),r=o=>String(o).padStart(2,"0");_M.innerHTML=`${t}<span class="u">days</span>${r(i)}<span class="u">h</span>${r(n)}<span class="u">m</span>`}else _M.textContent=Du&&Date.now()<Du?"Live now":"Complete"}var yT=It("[data-hero-clock]"),yM=It("[data-hero-clock-value]");function wM(){let s=Math.ceil((Ai-Date.now())/6e4);if(yT.hidden=s<=0,s>0){let e=(i,n)=>i+" "+n+(i===1?"":"s"),t=[e(Math.floor(s/1440),"day"),e(Math.floor(s%1440/60),"hour"),e(s%60,"minute")].join(", ");yM.textContent!==t&&(yM.textContent=t)}}Ai&&(wM(),setInterval(wM,5e3));Ai&&(EM(),setInterval(EM,3e4),_i("[data-calendar]").forEach(s=>s.hidden=!1));_i("[data-ics]").forEach(s=>s.addEventListener("click",()=>{if(!Ai)return;let e=AT||new Date(+Ai+8*36e5),t=r=>r.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,""),i=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Tarento//TRON 3.0//EN","BEGIN:VEVENT","UID:tron3-launch@tarento","DTSTAMP:"+t(new Date),"DTSTART:"+t(Ai),"DTEND:"+t(e),"SUMMARY:TRON 3.0: Agentic Outbound Hackathon","DESCRIPTION:Build AI agents that find, reach and win customers.",Ni.venue?"LOCATION:"+Ni.venue:"","END:VEVENT","END:VCALENDAR"].filter(Boolean).join(`\r
`),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([i],{type:"text/calendar"})),n.download="tron-3-launch.ics",document.body.append(n),n.click(),n.remove()}));var Ci=It("[data-form]"),Dl=It("[data-done]"),wT=It("[data-closed]"),ks=It("[data-submit]"),Dr=It("[data-status]"),ST=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,TT={name:"Enter your full name so we know who is on the crew.",email:"Enter a valid work email, like name@company.com.",fde:"TRON 3.0 is for certified FDEs. Tick this to confirm you are one."};function Rl(s,e){if(s.name==="team")return!0;let t=s.closest(".field"),i=It(".field-err",t),n=s.name==="name"?s.value.trim().length>=2:s.name==="email"?ST.test(s.value.trim()):s.checked;return t.classList.toggle("is-invalid",!n&&!e),t.classList.toggle("is-valid",n&&s.type!=="checkbox"&&s.value.trim()!==""),s.setAttribute("aria-invalid",String(!n&&!e)),i&&(i.textContent=n||e?"":TT[s.name]),n}Bl||(It("[data-preview]").hidden=!1);bM&&(Ci.hidden=!0,wT.hidden=!1);_i("input",Ci).forEach(s=>{s.addEventListener("blur",()=>{s.value&&Rl(s)}),s.addEventListener("input",()=>Rl(s,!s.closest(".field").classList.contains("is-invalid"))),s.type==="checkbox"&&s.addEventListener("change",()=>Rl(s))});Ci.addEventListener("submit",s=>{if(s.preventDefault(),ks.classList.contains("is-loading"))return;let e=_i("input[required]",Ci).filter(i=>!Rl(i));if(e.length){e[0].focus(),Dr.className="form-status is-error",Dr.textContent=e.length===1?"One thing to fix.":e.length+" things to fix.";return}let t={name:Ci.name.value.trim(),email:Ci.email.value.trim(),team:Ci.team.value.trim(),fde:Ci.fde.checked,source:"tron-3-website"};_d(!0),bT(t).then(()=>{_d(!1),DM(t)},i=>{_d(!1),Dr.className="form-status is-error",Dr.textContent=i&&i.message==="timeout"?"The connection timed out. Your details are still here: try again.":"We couldn't register you just now. Your details are still here: try again.",ks.classList.remove("is-error"),ks.offsetWidth,ks.classList.add("is-error"),It("[data-submit-label]").textContent="Try again"})});function _d(s){ks.classList.toggle("is-loading",s),ks.disabled=s,ks.setAttribute("aria-busy",String(s)),_i("input",Ci).forEach(e=>e.readOnly=s),s?(Dr.className="form-status",Dr.textContent="Registering you\u2026"):Dr.classList.contains("is-error")||(Dr.textContent="")}function bT(s){if(!Bl)return new Promise((i,n)=>setTimeout(()=>/[?&]demo=error/.test(location.search)?n(new Error("demo")):i(),1300));let e=new AbortController,t=setTimeout(()=>e.abort(),15e3);return fetch(Bl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s),signal:e.signal}).then(i=>{if(clearTimeout(t),!i.ok)throw new Error("http")},i=>{throw clearTimeout(t),new Error(i.name==="AbortError"?"timeout":"network")})}function DM(s){Dr.textContent="",It("[data-done-name]").textContent=s.name.split(/\s+/)[0],It("[data-done-email]").textContent=s.email,Un.to(Ci,{opacity:0,y:-14,duration:.3,ease:"power2.in",onComplete:()=>{Ci.hidden=!0,Un.set(Ci,{clearProps:"all"}),Dl.hidden=!1,Dl.focus({preventScroll:!0}),Un.from(_i(".done > *",Dl),{y:20,opacity:0,duration:.9,ease:"expo.out",stagger:.07}),Un.fromTo(It(".done-word",Dl),{"--morf":45,"--shln":100},{"--morf":15,"--shln":70,duration:1.6,ease:"power3.out"})}}),_i(".top-reg, .pill-reg").forEach(t=>{t.classList.add("is-done"),t.querySelector(".btn-label").textContent="You're in"});let e=It("[data-join-label]");if(e&&(e.textContent="You're on the manifest \u2713"),Bl)try{localStorage.setItem("tron3-registered",JSON.stringify({name:s.name,email:s.email}))}catch{}}It("[data-edit]").addEventListener("click",()=>{Dl.hidden=!0,Ci.hidden=!1,It("[data-submit-label]").textContent="Update my registration",Ci.name.focus()});try{let s=JSON.parse(localStorage.getItem("tron3-registered")||"null");s&&Bl&&!bM&&(Ci.name.value=s.name,Ci.email.value=s.email,Ci.fde.checked=!0,DM(s))}catch{}Tu||_i("[data-magnetic]").forEach(s=>{let e=Un.quickTo(s,"x",{duration:.6,ease:"power3.out"}),t=Un.quickTo(s,"y",{duration:.6,ease:"power3.out"});s.addEventListener("pointermove",i=>{let n=s.getBoundingClientRect();e((i.clientX-n.left-n.width/2)*.2),t((i.clientY-n.top-n.height/2)*.28)}),s.addEventListener("pointerleave",()=>{e(0),t(0)})});Bu();document.fonts.ready.then(Bu);document.fonts.addEventListener("loadingdone",Bu);Ru&&xT();window.TRON={get director(){return bn},get lenis(){return xi},jump:CM}});CT();})();
