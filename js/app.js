(()=>{var mM=Object.defineProperty;var gM=(s,e,t)=>e in s?mM(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Mt=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(i){throw t=[i],i}};var MM=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ge=(s,e,t)=>gM(s,typeof e!="symbol"?e+"":e,t);function cr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Dd(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var Xi,na,Yu,vi,Ot,xn,Rt,Lu,vM,xM,Rd,_M,EM,ni,Wt,ur,Gl,Wn,Ji,Wu,Rl,Bd,bi,yM,wM,_d,Ju,hs,Ru,Xu,SM,TM,Ht,Vn,Ou,ju,on,Fl,Id,Ud,Hl,ra,Fd,sa,bM,Bl,CM,Ku,Fr,zu,Pd,Yi,Bu,Ed,Il,qu,Zu,Pr,$u,Pi,Jt,Gt,us,DM,Pl,ef,Nd,Ld,Od,an,RM,ks,yd,Nl,ea,BM,zd,Ql,Nr,as,IM,ku,UM,wd,Gs,Ll,Vl,Yl,kd,Yn,Gd,Hd,FM,Ol,PM,NM,Hs,Sd,LM,vn,ta,Lr,ca,xi,OM,Gu,Qd,zM,_n,Hu,Vd,Yd,Qu,Wd,Jd,kM,GM,HM,Xd,QM,VM,Vs,jd,YM,Td,sn,Zo,zs,Kd,qd,Bt,$o,Iu,Zd,$d,bd,hr,WM,tf,oa,Wi,Qs,gt,JM,XM,jM,KM,qM,ZM,ls,fs,ep,Uu,Fu,nf,aa,Ti,$M,rf,ev,sf,Ur,Vu,of,tv,iv,nv,ia,zl,tp,Kt,af,ip,rv,sv,Wl,np,ov,lf,cf,av,lv,cv,hf,Ni,cs,Ul,hv,Cd,uv,Pu,la,rp,fv,kl,Av,dv,Nu,Ci,pv,mv,gv,Mv,vv,xv,_v,Ev,yv,wv,Sv,Tv,bv,Cv,Dv,Rv,Bv,Iv,uf=Mt(()=>{Xi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},na={duration:.5,overwrite:!1,delay:0},xn=1e8,Rt=1/xn,Lu=Math.PI*2,vM=Lu/4,xM=0,Rd=Math.sqrt,_M=Math.cos,EM=Math.sin,ni=function(e){return typeof e=="string"},Wt=function(e){return typeof e=="function"},ur=function(e){return typeof e=="number"},Gl=function(e){return typeof e>"u"},Wn=function(e){return typeof e=="object"},Ji=function(e){return e!==!1},Wu=function(){return typeof window<"u"},Rl=function(e){return Wt(e)||ni(e)},Bd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},bi=Array.isArray,yM=/random\([^)]+\)/g,wM=/,\s*/g,_d=/(?:-?\.?\d|\.)+/gi,Ju=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,hs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ru=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Xu=/[+-]=-?[.\d]+/,SM=/[^,'"\[\]\s]+/gi,TM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,on={},Fl={},Ud=function(e){return(Fl=ks(e,on))&&Ci},Hl=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ra=function(e,t){return!t&&console.warn(e)},Fd=function(e,t){return e&&(on[e]=t)&&Fl&&(Fl[e]=t)||on},sa=function(){return 0},bM={suppressEvents:!0,isStart:!0,kill:!1},Bl={suppressEvents:!0,kill:!1},CM={suppressEvents:!0},Ku={},Fr=[],zu={},Yi={},Bu={},Ed=30,Il=[],qu="",Zu=function(e){var t=e[0],i,n;if(Wn(t)||Wt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=Il.length;n--&&!Il[n].targetTest(t););i=Il[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new nf(e[n],i)))||e.splice(n,1);return e},Pr=function(e){return e._gsap||Zu(_n(e))[0]._gsap},$u=function(e,t,i){return(i=e[t])&&Wt(i)?e[t]():Gl(i)&&e.getAttribute&&e.getAttribute(t)||i},Pi=function(e,t){return(e=e.split(",")).forEach(t)||e},Jt=function(e){return Math.round(e*1e5)/1e5||0},Gt=function(e){return Math.round(e*1e7)/1e7||0},us=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},DM=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},Pl=function(){var e=Fr.length,t=Fr.slice(0),i,n;for(zu={},Fr.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},ef=function(e){return!!(e._initted||e._startAt||e.add)},Nd=function(e,t,i,n){Fr.length&&!vi&&Pl(),e.render(t,i,n||!!(vi&&t<0&&ef(e))),Fr.length&&!vi&&Pl()},Ld=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(SM).length<2?t:ni(e)?e.trim():e},Od=function(e){return e},an=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},RM=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},ks=function(e,t){for(var i in t)e[i]=t[i];return e},yd=function s(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Wn(t[i])?s(e[i]||(e[i]={}),t[i]):t[i]);return e},Nl=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},ea=function(e){var t=e.parent||Ht,i=e.keyframes?RM(bi(e.keyframes)):an;if(Ji(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},BM=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},zd=function(e,t,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=e[n],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=o,t.parent=t._dp=e,t},Ql=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=t._prev,o=t._next;r?r._next=o:e[i]===t&&(e[i]=o),o?o._prev=r:e[n]===t&&(e[n]=r),t._next=t._prev=t.parent=null},Nr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},as=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},IM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ku=function(e,t,i,n){return e._startAt&&(vi?e._startAt.revert(Bl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},UM=function s(e){return!e||e._ts&&s(e.parent)},wd=function(e){return e._repeat?Gs(e._tTime,e=e.duration()+e._rDelay)*e:0},Gs=function(e,t){var i=Math.floor(e=Gt(e/t));return e&&i===e?i-1:i},Ll=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Vl=function(e){return e._end=Gt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Rt)||0))},Yl=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Gt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Vl(e),i._dirty||as(i,e)),e},kd=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Ll(e.rawTime(),t),(!t._dur||ca(0,t.totalDuration(),i)-t._tTime>Rt)&&t.render(i,!0)),as(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Rt}},Yn=function(e,t,i,n){return t.parent&&Nr(t),t._start=Gt((ur(i)?i:!i&&Ol(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Ht?vn(e,i,t):e._time)+t._delay),t._end=Gt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),zd(e,t,"_first","_last",e._sort?"_start":0),Ol(t)||(e._recent=t),n||kd(e,t),e._ts<0&&Yl(e,e._tTime),e},Gd=function(e,t){return(on.ScrollTrigger||Hl("scrollTrigger",t))&&on.ScrollTrigger.create(t,e)},Hd=function(e,t,i,n,r){if(of(e,t,r),!e._initted)return 1;if(!i&&e._pt&&!vi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Pd!==Wi.frame)return Fr.push(e),e._lazy=[r,n],1},FM=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Ol=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},PM=function(e,t,i,n){var r=e.ratio,o=t<0||!t&&(!e._start&&FM(e)&&!(!e._initted&&Ol(e))||(e._ts<0||e._dp._ts<0)&&!Ol(e))?0:1,a=e._rDelay,l=0,c,h,u;if(a&&e._repeat&&(l=ca(0,e._tDur,t),h=Gs(l,a),e._yoyo&&h&1&&(o=1-o),h!==Gs(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||vi||n||e._zTime===Rt||!t&&e._zTime){if(!e._initted&&Hd(e,t,n,i,l))return;for(u=e._zTime,e._zTime=t||(i?Rt:0),i||(i=t&&!u),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&ku(e,t,i,!0),e._onUpdate&&!i&&sn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&sn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Nr(e,1),!i&&!vi&&(sn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},NM=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},Hs=function(e,t,i,n){var r=e._repeat,o=Gt(t)||0,a=e._tTime/e._tDur;return a&&!n&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:Gt(o*(r+1)+e._rDelay*r):o,a>0&&!n&&Yl(e,e._tTime=e._tDur*a),e.parent&&Vl(e),i||as(e.parent,e),e},Sd=function(e){return e instanceof Ti?as(e):Hs(e,e._dur)},LM={_start:0,endTime:sa,totalDuration:sa},vn=function s(e,t,i){var n=e.labels,r=e._recent||LM,o=e.duration()>=xn?r.endTime(!1):e._dur,a,l,c;return ni(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:i).totalDuration()/100:1)):a<0?(t in n||(n[t]=o),n[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(bi(i)?i[0]:i).totalDuration()),a>1?s(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},ta=function(e,t,i){var n=ur(t[1]),r=(n?2:1)+(e<2?0:1),o=t[r],a,l;if(n&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ji(l.vars.inherit)&&l.parent;o.immediateRender=Ji(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new Kt(t[0],o,t[r+1])},Lr=function(e,t){return e||e===0?t(e):t},ca=function(e,t,i){return i<e?e:i>t?t:i},xi=function(e,t){return!ni(e)||!(t=TM.exec(e))?"":t[1]},OM=function(e,t,i){return Lr(i,function(n){return ca(e,t,n)})},Gu=[].slice,Qd=function(e,t){return e&&Wn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Wn(e[0]))&&!e.nodeType&&e!==Vn},zM=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var r;return ni(n)&&!t||Qd(n,1)?(r=i).push.apply(r,_n(n)):i.push(n)})||i},_n=function(e,t,i){return Ot&&!t&&Ot.selector?Ot.selector(e):ni(e)&&!i&&(Ou||!Qs())?Gu.call((t||ju).querySelectorAll(e),0):bi(e)?zM(e,i):Qd(e)?Gu.call(e,0):e?[e]:[]},Hu=function(e){return e=_n(e)[0]||ra("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return _n(t,i.querySelectorAll?i:i===e?ra("Invalid scope")||ju.createElement("div"):e)}},Vd=function(e){return e.sort(function(){return .5-Math.random()})},Yd=function(e){if(Wt(e))return e;var t=Wn(e)?e:{each:e},i=ls(t.ease),n=t.from||0,r=parseFloat(t.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=t.axis,h=n,u=n;return ni(n)?h=u={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],u=n[1]),function(f,A,m){var p=(m||t).length,d=o[p],M,v,E,x,w,y,g,_,S;if(!d){if(S=t.grid==="auto"?0:(t.grid||[1,xn])[1],!S){for(g=-xn;g<(g=m[S++].getBoundingClientRect().left)&&S<p;);S<p&&S--}for(d=o[p]=[],M=l?Math.min(S,p)*h-.5:n%S,v=S===xn?0:l?p*u/S-.5:n/S|0,g=0,_=xn,y=0;y<p;y++)E=y%S-M,x=v-(y/S|0),d[y]=w=c?Math.abs(c==="y"?x:E):Rd(E*E+x*x),w>g&&(g=w),w<_&&(_=w);n==="random"&&Vd(d),d.max=g-_,d.min=_,d.v=p=(parseFloat(t.amount)||parseFloat(t.each)*(S>p?p-1:c?c==="y"?p/S:S:Math.max(S,p/S))||0)*(n==="edges"?-1:1),d.b=p<0?r-p:r,d.u=xi(t.amount||t.each)||0,i=i&&p<0?ZM(i):i}return p=(d[f]-d.min)/d.max||0,Gt(d.b+(i?i(p):p)*d.v)+d.u}},Qu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=Gt(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(ur(i)?0:xi(i))}},Wd=function(e,t){var i=bi(e),n,r;return!i&&Wn(e)&&(n=i=e.radius||xn,e.values?(e=_n(e.values),(r=!ur(e[0]))&&(n*=n)):e=Qu(e.increment)),Lr(t,i?Wt(e)?function(o){return r=e(o),Math.abs(r-o)<=n?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=xn,h=0,u=e.length,f,A;u--;)r?(f=e[u].x-a,A=e[u].y-l,f=f*f+A*A):f=Math.abs(e[u]-a),f<c&&(c=f,h=u);return h=!n||c<=n?e[h]:o,r||h===o||ur(o)?h:h+xi(o)}:Qu(e))},Jd=function(e,t,i,n){return Lr(bi(e)?!t:i===!0?!!(i=0):!n,function(){return bi(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},kM=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(r,o){return o(r)},n)}},GM=function(e,t){return function(i){return e(parseFloat(i))+(t||xi(i))}},HM=function(e,t,i){return jd(e,t,0,1,i)},Xd=function(e,t,i){return Lr(i,function(n){return e[~~t(n)]})},QM=function s(e,t,i){var n=t-e;return bi(e)?Xd(e,s(0,e.length),t):Lr(i,function(r){return(n+(r-e)%n)%n+e})},VM=function s(e,t,i){var n=t-e,r=n*2;return bi(e)?Xd(e,s(0,e.length-1),t):Lr(i,function(o){return o=(r+(o-e)%r)%r||0,e+(o>n?r-o:o)})},Vs=function(e){return e.replace(yM,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(wM);return Jd(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},jd=function(e,t,i,n,r){var o=t-e,a=n-i;return Lr(r,function(l){return i+((l-e)/o*a||0)})},YM=function s(e,t,i,n){var r=isNaN(e+t)?0:function(A){return(1-A)*e+A*t};if(!r){var o=ni(e),a={},l,c,h,u,f;if(i===!0&&(n=1)&&(i=null),o)e={p:e},t={p:t};else if(bi(e)&&!bi(t)){for(h=[],u=e.length,f=u-2,c=1;c<u;c++)h.push(s(e[c-1],e[c]));u--,r=function(m){m*=u;var p=Math.min(f,~~m);return h[p](m-p)},i=t}else n||(e=ks(bi(e)?[]:{},e));if(!h){for(l in t)rf.call(a,e,l,"get",t[l]);r=function(m){return cf(m,a)||(o?e.p:e)}}}return Lr(i,r)},Td=function(e,t,i){var n=e.labels,r=xn,o,a,l;for(o in n)a=n[o]-t,a<0==!!i&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},sn=function(e,t,i){var n=e.vars,r=n[t],o=Ot,a=e._ctx,l,c,h;if(r)return l=n[t+"Params"],c=n.callbackScope||e,i&&Fr.length&&Pl(),a&&(Ot=a),h=l?r.apply(c,l):r.call(c),Ot=o,h},Zo=function(e){return Nr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!vi),e.progress()<1&&sn(e,"onInterrupt"),e},Kd=[],qd=function(e){if(e)if(e=!e.name&&e.default||e,Wu()||e.headless){var t=e.name,i=Wt(e),n=t&&!i&&e.init?function(){this._props=[]}:e,r={init:sa,render:cf,add:rf,kill:lv,modifier:av,rawVars:0},o={targetTest:0,get:0,getSetter:Wl,aliases:{},register:0};if(Qs(),e!==n){if(Yi[t])return;an(n,an(Nl(e,r),o)),ks(n.prototype,ks(r,Nl(e,o))),Yi[n.prop=t]=n,e.targetTest&&(Il.push(n),Ku[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Fd(t,n),e.register&&e.register(Ci,n,Ni)}else Kd.push(e)},Bt=255,$o={aqua:[0,Bt,Bt],lime:[0,Bt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Bt],navy:[0,0,128],white:[Bt,Bt,Bt],olive:[128,128,0],yellow:[Bt,Bt,0],orange:[Bt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Bt,0,0],pink:[Bt,192,203],cyan:[0,Bt,Bt],transparent:[Bt,Bt,Bt,0]},Iu=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Bt+.5|0},Zd=function(e,t,i){var n=e?ur(e)?[e>>16,e>>8&Bt,e&Bt]:0:$o.black,r,o,a,l,c,h,u,f,A,m;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),$o[e])n=$o[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Bt,n&Bt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Bt,e&Bt]}else if(e.substr(0,3)==="hsl"){if(n=m=e.match(_d),!t)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,n.length>3&&(n[3]*=1),n[0]=Iu(l+1/3,r,o),n[1]=Iu(l,r,o),n[2]=Iu(l-1/3,r,o);else if(~e.indexOf("="))return n=e.match(Ju),i&&n.length<4&&(n[3]=1),n}else n=e.match(_d)||$o.transparent;n=n.map(Number)}return t&&!m&&(r=n[0]/Bt,o=n[1]/Bt,a=n[2]/Bt,u=Math.max(r,o,a),f=Math.min(r,o,a),h=(u+f)/2,u===f?l=c=0:(A=u-f,c=h>.5?A/(2-u-f):A/(u+f),l=u===r?(o-a)/A+(o<a?6:0):u===o?(a-r)/A+2:(r-o)/A+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},$d=function(e){var t=[],i=[],n=-1;return e.split(hr).forEach(function(r){var o=r.match(hs)||[];t.push.apply(t,o),i.push(n+=o.length+1)}),t.c=i,t},bd=function(e,t,i){var n="",r=(e+n).match(hr),o=t?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return e;if(r=r.map(function(f){return(f=Zd(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(h=$d(e),l=i.c,l.join(n)!==h.c.join(n)))for(c=e.replace(hr,"1").split(hs),u=c.length-1;a<u;a++)n+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:i).shift());if(!c)for(c=e.split(hr),u=c.length-1;a<u;a++)n+=c[a]+r[a];return n+c[u]},hr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in $o)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),WM=/hsl[a]?\(/,tf=function(e){var t=e.join(" "),i;if(hr.lastIndex=0,hr.test(t))return i=WM.test(t),e[1]=bd(e[1],i),e[0]=bd(e[0],i,$d(e[1])),!0},Wi=(function(){var s=Date.now,e=500,t=33,i=s(),n=i,r=1e3/240,o=r,a=[],l,c,h,u,f,A,m=function p(d){var M=s()-n,v=d===!0,E,x,w,y;if((M>e||M<0)&&(i+=M-t),n+=M,w=n-i,E=w-o,(E>0||v)&&(y=++u.frame,f=w-u.time*1e3,u.time=w=w/1e3,o+=E+(E>=r?0:r-E),x=1),v||(l=c(p)),x)for(A=0;A<a.length;A++)a[A](w,f,y,d)};return u={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(d){return f/(1e3/(d||60))},wake:function(){Id&&(!Ou&&Wu()&&(Vn=Ou=window,ju=Vn.document||{},on.gsap=Ci,(Vn.gsapVersions||(Vn.gsapVersions=[])).push(Ci.version),Ud(Fl||Vn.GreenSockGlobals||!Vn.gsap&&Vn||{}),Kd.forEach(qd)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(d){return setTimeout(d,o-u.time*1e3+1|0)},oa=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),oa=0,c=sa},lagSmoothing:function(d,M){e=d||1/0,t=Math.min(M||33,e)},fps:function(d){r=1e3/(d||240),o=u.time*1e3+r},add:function(d,M,v){var E=M?function(x,w,y,g){d(x,w,y,g),u.remove(E)}:d;return u.remove(d),a[v?"unshift":"push"](E),Qs(),E},remove:function(d,M){~(M=a.indexOf(d))&&a.splice(M,1)&&A>=M&&A--},_listeners:a},u})(),Qs=function(){return!oa&&Wi.wake()},gt={},JM=/^[\d.\-M][\d.\-,\s]/,XM=/["']/g,jM=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],r=1,o=i.length,a,l,c;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[n]=isNaN(c)?c.replace(XM,"").trim():+c,n=l.substr(a+1).trim();return t},KM=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},qM=function(e){var t=(e+"").split("("),i=gt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[jM(t[1])]:KM(e).split(",").map(Ld)):gt._CE&&JM.test(e)?gt._CE("",e):i},ZM=function(e){return function(t){return 1-e(1-t)}},ls=function(e,t){return e&&(Wt(e)?e:gt[e]||qM(e))||t},fs=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:i,easeInOut:n},o;return Pi(e,function(a){gt[a]=on[a]=r,gt[o=a.toLowerCase()]=i;for(var l in r)gt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=gt[a+"."+l]=r[l]}),r},ep=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Uu=function s(e,t,i){var n=t>=1?t:1,r=(i||(e?.3:.45))/(t<1?t:1),o=r/Lu*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*EM((h-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:ep(a);return r=Lu/r,l.config=function(c,h){return s(e,c,h)},l},Fu=function s(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},n=e==="out"?i:e==="in"?function(r){return 1-i(1-r)}:ep(i);return n.config=function(r){return s(e,r)},n};Pi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;fs(s+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});gt.Linear.easeNone=gt.none=gt.Linear.easeIn;fs("Elastic",Uu("in"),Uu("out"),Uu());(function(s,e){var t=1/e,i=2*t,n=2.5*t,r=function(a){return a<t?s*a*a:a<i?s*Math.pow(a-1.5/e,2)+.75:a<n?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};fs("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);fs("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});fs("Circ",function(s){return-(Rd(1-s*s)-1)});fs("Sine",function(s){return s===1?1:-_M(s*vM)+1});fs("Back",Fu("in"),Fu("out"),Fu());gt.SteppedEase=gt.steps=on.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),r=t?1:0,o=1-Rt;return function(a){return((n*ca(0,o,a)|0)+r)*i}}};na.ease=gt["quad.out"];Pi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return qu+=s+","+s+"Params,"});nf=function(e,t){this.id=xM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:$u,this.set=t?t.getSetter:Wl},aa=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Hs(this,+t.duration,1,1),this.data=t.data,Ot&&(this._ctx=Ot,Ot.data.push(this)),oa||Wi.wake()}var e=s.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Hs(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(Qs(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Yl(this,i),!r._dp||r.parent||kd(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Yn(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Rt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Nd(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+wd(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+wd(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?Gs(this._tTime,r)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-Rt?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Ll(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Rt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(ca(-Math.abs(this._delay),a,r),n!==!1),Vl(this),IM(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Qs(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Rt,o;if(r)for(this._tTime-=Rt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+Rt){r=!1;break}o=o._next}this.totalTime(n,r)}return this},e.startTime=function(i){if(arguments.length){this._start=Gt(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&Yn(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Ji(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ll(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=CM);var n=vi;return vi=i,ef(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),vi=n,this},e.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Sd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Sd(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(vn(this,i),Ji(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,Ji(n)),this._dur||(this._zTime=-Rt),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Rt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Rt,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-Rt)},e.eventCallback=function(i,n,r){var o=this.vars;return arguments.length>1?(n?(o[i]=n,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},e.then=function(i){var n=this,r=n._prom;return new Promise(function(o){var a=Wt(i)?i:Od,l=function(){var h=n.then;n.then=null,r&&r(),Wt(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){Zo(this)},s})();an(aa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Rt,_prom:0,_ps:!1,_rts:1});Ti=(function(s){Dd(e,s);function e(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=Ji(i.sortChildren),Ht&&Yn(i.parent||Ht,cr(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&Gd(cr(r),i.scrollTrigger),r}var t=e.prototype;return t.to=function(n,r,o){return ta(0,arguments,this),this},t.from=function(n,r,o){return ta(1,arguments,this),this},t.fromTo=function(n,r,o,a){return ta(2,arguments,this),this},t.set=function(n,r,o){return r.duration=0,r.parent=this,ea(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Kt(n,r,vn(this,o),1),this},t.call=function(n,r,o){return Yn(this,Kt.delayedCall(0,n,r),o)},t.staggerTo=function(n,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Kt(n,o,vn(this,l)),this},t.staggerFrom=function(n,r,o,a,l,c,h){return o.runBackwards=1,ea(o).immediateRender=Ji(o.immediateRender),this.staggerTo(n,r,o,a,l,c,h)},t.staggerFromTo=function(n,r,o,a,l,c,h,u){return a.startAt=o,ea(a).immediateRender=Ji(a.immediateRender),this.staggerTo(n,r,a,l,c,h,u)},t.render=function(n,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:Gt(n),u=this._zTime<0!=n<0&&(this._initted||!c),f,A,m,p,d,M,v,E,x,w,y,g;if(this!==Ht&&h>l&&n>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),f=h,x=this._start,E=this._ts,M=!E,u&&(c||(a=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(y=this._yoyo,d=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(d*100+n,r,o);if(f=Gt(h%d),h===l?(p=this._repeat,f=c):(w=Gt(h/d),p=~~w,p&&p===w&&(f=c,p--),f>c&&(f=c)),w=Gs(this._tTime,d),!a&&this._tTime&&w!==p&&this._tTime-w*d-this._dur<=0&&(w=p),y&&p&1&&(f=c-f,g=1),p!==w&&!this._lock){var _=y&&w&1,S=_===(y&&p&1);if(p<w&&(_=!_),a=_?0:h%c?c:h,this._lock=1,this.render(a||(g?0:Gt(p*d)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&sn(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,w=p),a&&a!==this._time||M!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=_?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!M)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=NM(this,Gt(a),Gt(f)),v&&(h-=f-(f=v._start))),this._tTime=h,this._time=f,this._act=!!E,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!r&&!w&&(sn(this,"onStart"),this._tTime!==h))return this;if(f>=a&&n>=0)for(A=this._first;A;){if(m=A._next,(A._act||f>=A._start)&&A._ts&&v!==A){if(A.parent!==this)return this.render(n,r,o);if(A.render(A._ts>0?(f-A._start)*A._ts:(A._dirty?A.totalDuration():A._tDur)+(f-A._start)*A._ts,r,o),f!==this._time||!this._ts&&!M){v=0,m&&(h+=this._zTime=-Rt);break}}A=m}else{A=this._last;for(var b=n<0?n:f;A;){if(m=A._prev,(A._act||b<=A._end)&&A._ts&&v!==A){if(A.parent!==this)return this.render(n,r,o);if(A.render(A._ts>0?(b-A._start)*A._ts:(A._dirty?A.totalDuration():A._tDur)+(b-A._start)*A._ts,r,o||vi&&ef(A)),f!==this._time||!this._ts&&!M){v=0,m&&(h+=this._zTime=b?-Rt:Rt);break}}A=m}}if(v&&!r&&(this.pause(),v.render(f>=a?0:-Rt)._zTime=f>=a?1:-1,this._ts))return this._start=x,Vl(this),this.render(n,r,o);this._onUpdate&&!r&&sn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(x===this._start||Math.abs(E)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Nr(this,1),!r&&!(n<0&&!a)&&(h||a||!l)&&(sn(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,r){var o=this;if(ur(r)||(r=vn(this,r,n)),!(n instanceof aa)){if(bi(n))return n.forEach(function(a){return o.add(a,r)}),this;if(ni(n))return this.addLabel(n,r);if(Wt(n))n=Kt.delayedCall(0,n);else return this}return this!==n?Yn(this,n,r):this},t.getChildren=function(n,r,o,a){n===void 0&&(n=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-xn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Kt?r&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(n){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===n)return r[o]},t.remove=function(n){return ni(n)?this.removeLabel(n):Wt(n)?this.killTweensOf(n):(n.parent===this&&Ql(this,n),n===this._recent&&(this._recent=this._last),as(this))},t.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Gt(Wi.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},t.addLabel=function(n,r){return this.labels[n]=vn(this,r),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,r,o){var a=Kt.delayedCall(0,r||sa,o);return a.data="isPause",this._hasPause=1,Yn(this,a,vn(this,n))},t.removePause=function(n){var r=this._first;for(n=vn(this,n);r;)r._start===n&&r.data==="isPause"&&Nr(r),r=r._next},t.killTweensOf=function(n,r,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)Ur!==a[l]&&a[l].kill(n,r);return this},t.getTweensOf=function(n,r){for(var o=[],a=_n(n),l=this._first,c=ur(r),h;l;)l instanceof Kt?DM(l._targets,a)&&(c?(!Ur||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},t.tweenTo=function(n,r){r=r||{};var o=this,a=vn(o,n),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,A,m=Kt.to(o,an({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Rt,onStart:function(){if(o.pause(),!A){var d=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==d&&Hs(m,d,0,1).render(m._time,!0,!0),A=1}h&&h.apply(m,u||[])}},r));return f?m.render(0):m},t.tweenFromTo=function(n,r,o){return this.tweenTo(r,an({startAt:{time:vn(this,n)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),Td(this,vn(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),Td(this,vn(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Rt)},t.shiftChildren=function(n,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=Gt(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=n);return as(this)},t.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),as(this)},t.totalDuration=function(n){var r=0,o=this,a=o._last,l=xn,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Yn(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Gt(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Hs(o,o===Ht&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(n){if(Ht._ts&&(Nd(Ht,Ll(n,Ht)),Pd=Wi.frame),Wi.frame>=Ed){Ed+=Xi.autoSleep||120;var r=Ht._first;if((!r||!r._ts)&&Xi.autoSleep&&Wi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Wi.sleep()}}},e})(aa);an(Ti.prototype,{_lock:0,_hasPause:0,_forcing:0});$M=function(e,t,i,n,r,o,a){var l=new Ni(this._pt,e,t,0,1,lf,null,r),c=0,h=0,u,f,A,m,p,d,M,v;for(l.b=i,l.e=n,i+="",n+="",(M=~n.indexOf("random("))&&(n=Vs(n)),o&&(v=[i,n],o(v,e,t),i=v[0],n=v[1]),f=i.match(Ru)||[];u=Ru.exec(n);)m=u[0],p=n.substring(c,u.index),A?A=(A+1)%5:p.substr(-5)==="rgba("&&(A=1),m!==f[h++]&&(d=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:p||h===1?p:",",s:d,c:m.charAt(1)==="="?us(d,m)-d:parseFloat(m)-d,m:A&&A<4?Math.round:0},c=Ru.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(Xu.test(n)||M)&&(l.e=0),this._pt=l,l},rf=function(e,t,i,n,r,o,a,l,c,h){Wt(n)&&(n=n(r||0,e,o));var u=e[t],f=i!=="get"?i:Wt(u)?c?e[t.indexOf("set")||!Wt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():u,A=Wt(u)?c?rv:ip:af,m;if(ni(n)&&(~n.indexOf("random(")&&(n=Vs(n)),n.charAt(1)==="="&&(m=us(f,n)+(xi(f)||0),(m||m===0)&&(n=m))),!h||f!==n||Vu)return!isNaN(f*n)&&n!==""?(m=new Ni(this._pt,e,t,+f||0,n-(f||0),typeof u=="boolean"?ov:np,0,A),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!u&&!(t in e)&&Hl(t,n),$M.call(this,e,t,f,n,A,l||Xi.stringFilter,c))},ev=function(e,t,i,n,r){if(Wt(e)&&(e=ia(e,r,t,i,n)),!Wn(e)||e.style&&e.nodeType||bi(e)||Bd(e))return ni(e)?ia(e,r,t,i,n):e;var o={},a;for(a in e)o[a]=ia(e[a],r,t,i,n);return o},sf=function(e,t,i,n,r,o){var a,l,c,h;if(Yi[e]&&(a=new Yi[e]).init(r,a.rawVars?t[e]:ev(t[e],n,r,o,i),i,n,o)!==!1&&(i._pt=l=new Ni(i._pt,r,e,0,1,a.render,a,0,a.priority),i!==zs))for(c=i._ptLookup[i._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},of=function s(e,t,i){var n=e.vars,r=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,u=n.yoyoEase,f=n.keyframes,A=n.autoRevert,m=e._dur,p=e._startAt,d=e._targets,M=e.parent,v=M&&M.data==="nested"?M.vars.targets:d,E=e._overwrite==="auto"&&!Yu,x=e.timeline,w=n.easeReverse||u,y,g,_,S,b,L,R,B,D,P,O,H,j;if(x&&(!f||!r)&&(r="none"),e._ease=ls(r,na.ease),e._rEase=w&&(ls(w)||e._ease),e._from=!x&&!!n.runBackwards,e._from&&(e.ratio=1),!x||f&&!n.stagger){if(B=d[0]?Pr(d[0]).harness:0,H=B&&n[B.prop],y=Nl(n,Ku),p&&(p._zTime<0&&p.progress(1),t<0&&h&&a&&!A?p.render(-1,!0):p.revert(h&&m?Bl:bM),p._lazy=0),o){if(Nr(e._startAt=Kt.set(d,an({data:"isStart",overwrite:!1,parent:M,immediateRender:!0,lazy:!p&&Ji(l),startAt:null,delay:0,onUpdate:c&&function(){return sn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(vi||!a&&!A)&&e._startAt.revert(Bl),a&&m&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(h&&m&&!p){if(t&&(a=!1),_=an({overwrite:!1,data:"isFromStart",lazy:a&&!p&&Ji(l),immediateRender:a,stagger:0,parent:M},y),H&&(_[B.prop]=H),Nr(e._startAt=Kt.set(d,_)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(vi?e._startAt.revert(Bl):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Rt,Rt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Ji(l)||l&&!m,g=0;g<d.length;g++){if(b=d[g],R=b._gsap||Zu(d)[g]._gsap,e._ptLookup[g]=P={},zu[R.id]&&Fr.length&&Pl(),O=v===d?g:v.indexOf(b),B&&(D=new B).init(b,H||y,e,O,v)!==!1&&(e._pt=S=new Ni(e._pt,b,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(G){P[G]=S}),D.priority&&(L=1)),!B||H)for(_ in y)Yi[_]&&(D=sf(_,y,e,O,b,v))?D.priority&&(L=1):P[_]=S=rf.call(e,b,_,"get",y[_],O,v,0,n.stringFilter);e._op&&e._op[g]&&e.kill(b,e._op[g]),E&&e._pt&&(Ur=e,Ht.killTweensOf(b,P,e.globalTime(t)),j=!e.parent,Ur=0),e._pt&&l&&(zu[R.id]=1)}L&&hf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!j,f&&t<=0&&x.render(xn,!0,!0)},tv=function(e,t,i,n,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,u,f,A;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,A=e._targets.length;A--;){if(h=f[A][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return Vu=1,e.vars[t]="+=0",of(e,a),Vu=0,l?ra(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(A=c.length;A--;)u=c[A],h=u._pt||u,h.s=(n||n===0)&&!r?n:h.s+(n||0)+o*h.c,h.c=i-h.s,u.e&&(u.e=Jt(i)+xi(u.e)),u.b&&(u.b=h.s+xi(u.b))},iv=function(e,t){var i=e[0]?Pr(e[0]).harness:0,n=i&&i.aliases,r,o,a,l;if(!n)return t;r=ks({},t);for(o in n)if(o in r)for(l=n[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},nv=function(e,t,i,n){var r=t.ease||n||"power1.inOut",o,a;if(bi(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},ia=function(e,t,i,n,r){return Wt(e)?e.call(t,i,n,r):ni(e)&&~e.indexOf("random(")?Vs(e):e},zl=qu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",tp={};Pi(zl+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return tp[s]=1});zl=zl.split(",");Kt=(function(s){Dd(e,s);function e(i,n,r,o){var a;typeof n=="number"&&(r.duration=n,n=r,r=null),a=s.call(this,o?n:ea(n))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,A=l.overwrite,m=l.keyframes,p=l.defaults,d=l.scrollTrigger,M=n.parent||Ht,v=(bi(i)||Bd(i)?ur(i[0]):"length"in n)?[i]:_n(i),E,x,w,y,g,_,S,b;if(a._targets=v.length?Zu(v):ra("GSAP target "+i+" not found. https://gsap.com",!Xi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=A,m||f||Rl(c)||Rl(h)){n=a.vars;var L=n.easeReverse||n.yoyoEase;if(E=a.timeline=new Ti({data:"nested",defaults:p||{},targets:M&&M.data==="nested"?M.vars.targets:v}),E.kill(),E.parent=E._dp=cr(a),E._start=0,f||Rl(c)||Rl(h)){if(y=v.length,S=f&&Yd(f),Wn(f))for(g in f)~zl.indexOf(g)&&(b||(b={}),b[g]=f[g]);for(x=0;x<y;x++)w=Nl(n,tp),w.stagger=0,L&&(w.easeReverse=L),b&&ks(w,b),_=v[x],w.duration=+ia(c,cr(a),x,_,v),w.delay=(+ia(h,cr(a),x,_,v)||0)-a._delay,!f&&y===1&&w.delay&&(a._delay=h=w.delay,a._start+=h,w.delay=0),E.to(_,w,S?S(x,_,v):0),E._ease=gt.none;E.duration()?c=h=0:a.timeline=0}else if(m){ea(an(E.vars.defaults,{ease:"none"})),E._ease=ls(m.ease||n.ease||"none");var R=0,B,D,P;if(bi(m))m.forEach(function(O){return E.to(v,O,">")}),E.duration();else{w={};for(g in m)g==="ease"||g==="easeEach"||nv(g,m[g],w,m.easeEach);for(g in w)for(B=w[g].sort(function(O,H){return O.t-H.t}),R=0,x=0;x<B.length;x++)D=B[x],P={ease:D.e,duration:(D.t-(x?B[x-1].t:0))/100*c},P[g]=D.v,E.to(v,P,R),R+=P.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||a.duration(c=E.duration())}else a.timeline=0;return A===!0&&!Yu&&(Ur=cr(a),Ht.killTweensOf(v),Ur=0),Yn(M,cr(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(u||!c&&!m&&a._start===Gt(M._time)&&Ji(u)&&UM(cr(a))&&M.data!=="nested")&&(a._tTime=-Rt,a.render(Math.max(0,-h)||0)),d&&Gd(cr(a),d),a}var t=e.prototype;return t.render=function(n,r,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,u=n>l-Rt&&!h?l:n<Rt?0:n,f,A,m,p,d,M,v,E;if(!c)PM(this,n,r,o);else if(u!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=u,E=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(p*100+n,r,o);if(f=Gt(u%p),u===l?(m=this._repeat,f=c):(d=Gt(u/p),m=~~d,m&&m===d?(f=c,m--):f>c&&(f=c)),M=this._yoyo&&m&1,M&&(f=c-f),d=Gs(this._tTime,p),f===a&&!o&&this._initted&&m===d)return this._tTime=u,this;m!==d&&this.vars.repeatRefresh&&!M&&!this._lock&&f!==p&&this._initted&&(this._lock=o=1,this.render(Gt(p*m),!0).invalidate()._lock=0)}if(!this._initted){if(Hd(this,h?n:f,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==d))return this;if(c!==this._dur)return this.render(n,r,o)}if(this._rEase){var x=f<a;if(x!==this._inv){var w=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(x?-1:1)/w:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!d&&(sn(this,"onStart"),this._tTime!==u))return this;for(A=this._pt;A;)A.r(v,A.d),A=A._next;E&&E.render(n<0?n:E._dur*E._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(h&&ku(this,n,r,o),sn(this,"onUpdate")),this._repeat&&m!==d&&this.vars.onRepeat&&!r&&this.parent&&sn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&ku(this,n,!0,!0),(n||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Nr(this,1),!r&&!(h&&!a)&&(u||a||M)&&(sn(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},t.resetTo=function(n,r,o,a,l){oa||Wi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||of(this,c),h=this._ease(c/this._dur),tv(this,n,r,o,a,h,c,l)?this.resetTo(n,r,o,a,1):(Yl(this,0),this.parent||zd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Zo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!vi),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,Ur&&Ur.vars.overwrite!==!0)._first||Zo(this),this.parent&&o!==this.timeline.totalDuration()&&Hs(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?_n(n):a,c=this._ptLookup,h=this._pt,u,f,A,m,p,d,M;if((!r||r==="all")&&BM(a,l))return r==="all"&&(this._pt=0),Zo(this);for(u=this._op=this._op||[],r!=="all"&&(ni(r)&&(p={},Pi(r,function(v){return p[v]=1}),r=p),r=iv(a,r)),M=a.length;M--;)if(~l.indexOf(a[M])){f=c[M],r==="all"?(u[M]=r,m=f,A={}):(A=u[M]=u[M]||{},m=r);for(p in m)d=f&&f[p],d&&((!("kill"in d.d)||d.d.kill(p)===!0)&&Ql(this,d,"_pt"),delete f[p]),A!=="all"&&(A[p]=1)}return this._initted&&!this._pt&&h&&Zo(this),this},e.to=function(n,r){return new e(n,r,arguments[2])},e.from=function(n,r){return ta(1,arguments)},e.delayedCall=function(n,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(n,r,o){return ta(2,arguments)},e.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(n,r)},e.killTweensOf=function(n,r,o){return Ht.killTweensOf(n,r,o)},e})(aa);an(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Pi("staggerTo,staggerFrom,staggerFromTo",function(s){Kt[s]=function(){var e=new Ti,t=Gu.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});af=function(e,t,i){return e[t]=i},ip=function(e,t,i){return e[t](i)},rv=function(e,t,i,n){return e[t](n.fp,i)},sv=function(e,t,i){return e.setAttribute(t,i)},Wl=function(e,t){return Wt(e[t])?ip:Gl(e[t])&&e.setAttribute?sv:af},np=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},ov=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},lf=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},cf=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},av=function(e,t,i,n){for(var r=this._pt,o;r;)o=r._next,r.p===n&&r.modifier(e,t,i),r=o},lv=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?Ql(this,t,"_pt"):t.dep||(i=1),t=n;return!i},cv=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},hf=function(e){for(var t=e._pt,i,n,r,o;t;){for(i=t._next,n=r;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:o)?t._prev._next=t:r=t,(t._next=n)?n._prev=t:o=t,t=i}e._pt=r},Ni=(function(){function s(t,i,n,r,o,a,l,c,h){this.t=i,this.s=r,this.c=o,this.p=n,this.r=a||np,this.d=l||this,this.set=c||af,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=cv,this.m=i,this.mt=r,this.tween=n},s})();Pi(qu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Ku[s]=1});on.TweenMax=on.TweenLite=Kt;on.TimelineLite=on.TimelineMax=Ti;Ht=new Ti({sortChildren:!1,defaults:na,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Xi.stringFilter=tf;cs=[],Ul={},hv=[],Cd=0,uv=0,Pu=function(e){return(Ul[e]||hv).map(function(t){return t()})},la=function(){var e=Date.now(),t=[];e-Cd>2&&(Pu("matchMediaInit"),cs.forEach(function(i){var n=i.queries,r=i.conditions,o,a,l,c;for(a in n)o=Vn.matchMedia(n[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),Pu("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Cd=e,Pu("matchMedia"))},rp=(function(){function s(t,i){this.selector=i&&Hu(i),this.data=[],this._r=[],this.isReverted=!1,this.id=uv++,t&&this.add(t)}var e=s.prototype;return e.add=function(i,n,r){Wt(i)&&(r=n,n=i,i=Wt);var o=this,a=function(){var c=Ot,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=Hu(r)),Ot=o,u=n.apply(o,arguments),Wt(u)&&o._r.push(u),Ot=c,o.selector=h,o.isReverted=!1,u};return o.last=a,i===Wt?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var n=Ot;Ot=null,i(this),Ot=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof Kt&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var r=this;if(i?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof Ti?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=cs.length;o--;)cs[o].id===this.id&&cs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(la):a.removeEventListener("change",la)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},s})(),fv=(function(){function s(t){this.contexts=[],this.scope=t,Ot&&Ot.data.push(this)}var e=s.prototype;return e.add=function(i,n,r){Wn(i)||(i={matches:i});var o=new rp(0,r||this.scope),a=o.conditions={},l,c,h;Ot&&!o.selector&&(o.selector=Ot.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=Vn.matchMedia(i[c]),l&&(cs.indexOf(o)<0&&cs.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(la):l.addEventListener("change",la),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(u){return o.add(null,u)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),kl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return qd(n)})},timeline:function(e){return new Ti(e)},getTweensOf:function(e,t){return Ht.getTweensOf(e,t)},getProperty:function(e,t,i,n){ni(e)&&(e=_n(e)[0]);var r=Pr(e||{}).get,o=i?Od:Ld;return i==="native"&&(i=""),e&&(t?o((Yi[t]&&Yi[t].get||r)(e,t,i,n)):function(a,l,c){return o((Yi[a]&&Yi[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=_n(e),e.length>1){var n=e.map(function(h){return Ci.quickSetter(h,t,i)}),r=n.length;return function(h){for(var u=r;u--;)n[u](h)}}e=e[0]||{};var o=Yi[t],a=Pr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(h){var u=new o;zs._pt=0,u.init(e,i?h+i:h,zs,0,[e]),u.render(1,u),zs._pt&&cf(1,zs)}:a.set(e,l);return o?c:function(h){return c(e,l,i?h+i:h,a,1)}},quickTo:function(e,t,i){var n,r=Ci.to(e,an((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return r.resetTo(t,l,c,h)};return o.tween=r,o},isTweening:function(e){return Ht.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ls(e.ease,na.ease)),yd(na,e||{})},config:function(e){return yd(Xi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,r=e.defaults,o=e.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!Yi[a]&&!on[a]&&ra(t+" effect requires "+a+" plugin.")}),Bu[t]=function(a,l,c){return i(_n(a),an(l||{},r),c)},o&&(Ti.prototype[t]=function(a,l,c){return this.add(Bu[t](a,Wn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){gt[e]=ls(t)},parseEase:function(e,t){return arguments.length?ls(e,t):gt},getById:function(e){return Ht.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Ti(e),n,r;for(i.smoothChildTiming=Ji(e.smoothChildTiming),Ht.remove(i),i._dp=0,i._time=i._tTime=Ht._time,n=Ht._first;n;)r=n._next,(t||!(!n._dur&&n instanceof Kt&&n.vars.onComplete===n._targets[0]))&&Yn(i,n,n._start-n._delay),n=r;return Yn(Ht,i,0),i},context:function(e,t){return e?new rp(e,t):Ot},matchMedia:function(e){return new fv(e)},matchMediaRefresh:function(){return cs.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||la()},addEventListener:function(e,t){var i=Ul[e]||(Ul[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Ul[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:QM,wrapYoyo:VM,distribute:Yd,random:Jd,snap:Wd,normalize:HM,getUnit:xi,clamp:OM,splitColor:Zd,toArray:_n,selector:Hu,mapRange:jd,pipe:kM,unitize:GM,interpolate:YM,shuffle:Vd},install:Ud,effects:Bu,ticker:Wi,updateRoot:Ti.updateRoot,plugins:Yi,globalTimeline:Ht,core:{PropTween:Ni,globals:Fd,Tween:Kt,Timeline:Ti,Animation:aa,getCache:Pr,_removeLinkedListItem:Ql,reverting:function(){return vi},context:function(e){return e&&Ot&&(Ot.data.push(e),e._ctx=Ot),Ot},suppressOverwrites:function(e){return Yu=e}}};Pi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return kl[s]=Kt[s]});Wi.add(Ti.updateRoot);zs=kl.to({},{duration:0});Av=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},dv=function(e,t){var i=e._targets,n,r,o;for(n in t)for(r=i.length;r--;)o=e._ptLookup[r][n],o&&(o=o.d)&&(o._pt&&(o=Av(o,n)),o&&o.modifier&&o.modifier(t[n],e,i[r],n))},Nu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,r,o){o._onInit=function(a){var l,c;if(ni(r)&&(l={},Pi(r,function(h){return l[h]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}dv(a,r)}}}},Ci=kl.registerPlugin({name:"attr",init:function(e,t,i,n,r){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],n,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)vi?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Nu("roundProps",Qu),Nu("modifiers"),Nu("snap",Wd))||kl;Kt.version=Ti.version=Ci.version="3.15.1";Id=1;Wu()&&Qs();pv=gt.Power0,mv=gt.Power1,gv=gt.Power2,Mv=gt.Power3,vv=gt.Power4,xv=gt.Linear,_v=gt.Quad,Ev=gt.Cubic,yv=gt.Quart,wv=gt.Quint,Sv=gt.Strong,Tv=gt.Elastic,bv=gt.Back,Cv=gt.SteppedEase,Dv=gt.Bounce,Rv=gt.Sine,Bv=gt.Expo,Iv=gt.Circ});var sp,Or,Ws,gf,ms,Uv,op,Mf,Fv,Ar,ps,Js,Ys,ap,vf,Pv,Nv,Jn,Af,Lv,Ov,zv,kv,pp,mp,Gv,Hv,Qv,Vv,Yv,Wv,Qt,ji,Jv,gp,Xv,Mp,vp,df,ln,lp,Xs,pf,cp,hp,xp,_p,kr,zr,up,jv,Gr,fr,Kv,fp,qv,Zv,Jl,ua,Ep,yp,Ap,xf,mf,fa,Xl,ff,$v,As,ha,ds,wp,ex,tx,dp,ix,_f,Sp=Mt(()=>{uf();Fv=function(){return typeof window<"u"},Ar={},ps=180/Math.PI,Js=Math.PI/180,Ys=Math.atan2,ap=1e8,vf=/([A-Z])/g,Pv=/(left|right|width|margin|padding|x)/i,Nv=/[\s,\(]\S/,Jn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Af=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Lv=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Ov=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},zv=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},kv=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},pp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},mp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Gv=function(e,t,i){return e.style[t]=i},Hv=function(e,t,i){return e.style.setProperty(t,i)},Qv=function(e,t,i){return e._gsap[t]=i},Vv=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},Yv=function(e,t,i,n,r){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},Wv=function(e,t,i,n,r){var o=e._gsap;o[t]=i,o.renderTransform(r,o)},Qt="transform",ji=Qt+"Origin",Jv=function s(e,t){var i=this,n=this.target,r=n.style,o=n._gsap;if(e in Ar&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Jn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=fr(n,a)}):this.tfm[e]=o.x?o[e]:fr(n,e),e===ji&&(this.tfm.zOrigin=o.zOrigin);else return Jn.transform.split(",").forEach(function(a){return s.call(i,a,t)});if(this.props.indexOf(Qt)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(ji,t,"")),e=Qt}(r||t)&&this.props.push(e,t,r[e])},gp=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Xv=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?i[e[r]]=e[r+2]:i.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(vf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Mf(),(!r||!r.isStart)&&!i[Qt]&&(gp(i),n.zOrigin&&i[ji]&&(i[ji]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},Mp=function(e,t){var i={target:e,props:[],revert:Xv,save:Jv};return e._gsap||Ci.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},df=function(e,t){var i=Or.createElementNS?Or.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Or.createElement(e);return i&&i.style?i:Or.createElement(e)},ln=function s(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(vf,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&s(e,Xs(t)||t,1)||""},lp="O,Moz,ms,Ms,Webkit".split(","),Xs=function(e,t,i){var n=t||ms,r=n.style,o=5;if(e in r&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(lp[o]+e in r););return o<0?null:(o===3?"ms":o>=0?lp[o]:"")+e},pf=function(){Fv()&&window.document&&(sp=window,Or=sp.document,Ws=Or.documentElement,ms=df("div")||{style:{}},Uv=df("div"),Qt=Xs(Qt),ji=Qt+"Origin",ms.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",vp=!!Xs("perspective"),Mf=Ci.core.reverting,gf=1)},cp=function(e){var t=e.ownerSVGElement,i=df("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),r;n.style.display="block",i.appendChild(n),Ws.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),Ws.removeChild(i),r},hp=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},xp=function(e){var t,i;try{t=e.getBBox()}catch{t=cp(e),i=1}return t&&(t.width||t.height)||i||(t=cp(e)),t&&!t.width&&!t.x&&!t.y?{x:+hp(e,["x","cx","x1"])||0,y:+hp(e,["y","cy","y1"])||0,width:0,height:0}:t},_p=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&xp(e))},kr=function(e,t){if(t){var i=e.style,n;t in Ar&&t!==ji&&(t=Qt),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(vf,"-$1").toLowerCase())):i.removeAttribute(t)}},zr=function(e,t,i,n,r,o){var a=new Ni(e._pt,t,i,0,1,o?mp:pp);return e._pt=a,a.b=n,a.e=r,e._props.push(i),a},up={deg:1,rad:1,turn:1},jv={grid:1,flex:1},Gr=function s(e,t,i,n){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=ms.style,l=Pv.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=n==="px",A=n==="%",m,p,d,M;if(n===o||!r||up[n]||up[o])return r;if(o!=="px"&&!f&&(r=s(e,t,i,"px")),M=e.getCTM&&_p(e),(A||o==="%")&&(Ar[t]||~t.indexOf("adius")))return m=M?e.getBBox()[l?"width":"height"]:e[h],Jt(A?r/m*u:r/100*m);if(a[l?"width":"height"]=u+(f?o:n),p=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,M&&(p=(e.ownerSVGElement||{}).parentNode),(!p||p===Or||!p.appendChild)&&(p=Or.body),d=p._gsap,d&&A&&d.width&&l&&d.time===Wi.time&&!d.uncache)return Jt(r/d.width*u);if(A&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=u+n,m=e[h],v?e.style[t]=v:kr(e,t)}else(A||o==="%")&&!jv[ln(p,"display")]&&(a.position=ln(e,"position")),p===e&&(a.position="static"),p.appendChild(ms),m=ms[h],p.removeChild(ms),a.position="absolute";return l&&A&&(d=Pr(p),d.time=Wi.time,d.width=p[h]),Jt(f?m*r/u:m&&r?u/m*r:0)},fr=function(e,t,i,n){var r;return gf||pf(),t in Jn&&t!=="transform"&&(t=Jn[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ar[t]&&t!=="transform"?(r=fa(e,n),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Xl(ln(e,ji))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=Jl[t]&&Jl[t](e,t,i)||ln(e,t)||$u(e,t)||(t==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?Gr(e,t,r,i)+i:r},Kv=function(e,t,i,n){if(!i||i==="none"){var r=Xs(t,e,1),o=r&&ln(e,r,1);o&&o!==i?(t=r,i=o):t==="borderColor"&&(i=ln(e,"borderTopColor"))}var a=new Ni(this._pt,e.style,t,0,1,lf),l=0,c=0,h,u,f,A,m,p,d,M,v,E,x,w;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=ln(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(p=e.style[t],e.style[t]=n,n=ln(e,t)||n,p?e.style[t]=p:kr(e,t)),h=[i,n],tf(h),i=h[0],n=h[1],f=i.match(hs)||[],w=n.match(hs)||[],w.length){for(;u=hs.exec(n);)d=u[0],v=n.substring(l,u.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),d!==(p=f[c++]||"")&&(A=parseFloat(p)||0,x=p.substr((A+"").length),d.charAt(1)==="="&&(d=us(A,d)+x),M=parseFloat(d),E=d.substr((M+"").length),l=hs.lastIndex-E.length,E||(E=E||Xi.units[t]||x,l===n.length&&(n+=E,a.e+=E)),x!==E&&(A=Gr(e,t,p,E)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:A,c:M-A,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=t==="display"&&n==="none"?mp:pp;return Xu.test(n)&&(a.e=0),this._pt=a,a},fp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},qv=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=fp[i]||i,t[1]=fp[n]||n,t.join(" ")},Zv=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,r=t.u,o=i._gsap,a,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ar[a]&&(l=1,a=a==="transformOrigin"?ji:Qt),kr(i,a);l&&(kr(i,Qt),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",fa(i,1),o.uncache=1,gp(n)))}},Jl={clearProps:function(e,t,i,n,r){if(r.data!=="isFromStart"){var o=e._pt=new Ni(e._pt,t,i,0,0,Zv);return o.u=n,o.pr=-10,o.tween=r,e._props.push(i),1}}},ua=[1,0,0,1,0,0],Ep={},yp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Ap=function(e){var t=ln(e,Qt);return yp(t)?ua:t.substr(7).match(Ju).map(Jt)},xf=function(e,t){var i=e._gsap||Pr(e),n=e.style,r=Ap(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ua:r):(r===ua&&!e.offsetParent&&e!==Ws&&!i.svg&&(l=n.display,n.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Ws.appendChild(e)),r=Ap(e),l?n.display=l:kr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ws.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},mf=function(e,t,i,n,r,o){var a=e._gsap,l=r||xf(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,f=a.yOffset||0,A=l[0],m=l[1],p=l[2],d=l[3],M=l[4],v=l[5],E=t.split(" "),x=parseFloat(E[0])||0,w=parseFloat(E[1])||0,y,g,_,S;i?l!==ua&&(g=A*d-m*p)&&(_=x*(d/g)+w*(-p/g)+(p*v-d*M)/g,S=x*(-m/g)+w*(A/g)-(A*v-m*M)/g,x=_,w=S):(y=xp(e),x=y.x+(~E[0].indexOf("%")?x/100*y.width:x),w=y.y+(~(E[1]||E[0]).indexOf("%")?w/100*y.height:w)),n||n!==!1&&a.smooth?(M=x-c,v=w-h,a.xOffset=u+(M*A+v*p)-M,a.yOffset=f+(M*m+v*d)-v):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=w,a.smooth=!!n,a.origin=t,a.originIsAbsolute=!!i,e.style[ji]="0px 0px",o&&(zr(o,a,"xOrigin",c,x),zr(o,a,"yOrigin",h,w),zr(o,a,"xOffset",u,a.xOffset),zr(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+w)},fa=function(e,t){var i=e._gsap||new nf(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=ln(e,ji)||"0",h,u,f,A,m,p,d,M,v,E,x,w,y,g,_,S,b,L,R,B,D,P,O,H,j,G,z,I,U,Y,N,V;return h=u=f=p=d=M=v=E=x=0,A=m=1,i.svg=!!(e.getCTM&&_p(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Qt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Qt]!=="none"?l[Qt]:"")),n.scale=n.rotate=n.translate="none"),g=xf(e,i.svg),i.svg&&(i.uncache?(j=e.getBBox(),c=i.xOrigin-j.x+"px "+(i.yOrigin-j.y)+"px",H=""):H=!t&&e.getAttribute("data-svg-origin"),mf(e,H||c,!!H||i.originIsAbsolute,i.smooth!==!1,g)),w=i.xOrigin||0,y=i.yOrigin||0,g!==ua&&(L=g[0],R=g[1],B=g[2],D=g[3],h=P=g[4],u=O=g[5],g.length===6?(A=Math.sqrt(L*L+R*R),m=Math.sqrt(D*D+B*B),p=L||R?Ys(R,L)*ps:0,v=B||D?Ys(B,D)*ps+p:0,v&&(m*=Math.abs(Math.cos(v*Js))),i.svg&&(h-=w-(w*L+y*B),u-=y-(w*R+y*D))):(V=g[6],Y=g[7],z=g[8],I=g[9],U=g[10],N=g[11],h=g[12],u=g[13],f=g[14],_=Ys(V,U),d=_*ps,_&&(S=Math.cos(-_),b=Math.sin(-_),H=P*S+z*b,j=O*S+I*b,G=V*S+U*b,z=P*-b+z*S,I=O*-b+I*S,U=V*-b+U*S,N=Y*-b+N*S,P=H,O=j,V=G),_=Ys(-B,U),M=_*ps,_&&(S=Math.cos(-_),b=Math.sin(-_),H=L*S-z*b,j=R*S-I*b,G=B*S-U*b,N=D*b+N*S,L=H,R=j,B=G),_=Ys(R,L),p=_*ps,_&&(S=Math.cos(_),b=Math.sin(_),H=L*S+R*b,j=P*S+O*b,R=R*S-L*b,O=O*S-P*b,L=H,P=j),d&&Math.abs(d)+Math.abs(p)>359.9&&(d=p=0,M=180-M),A=Jt(Math.sqrt(L*L+R*R+B*B)),m=Jt(Math.sqrt(O*O+V*V)),_=Ys(P,O),v=Math.abs(_)>2e-4?_*ps:0,x=N?1/(N<0?-N:N):0),i.svg&&(H=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!yp(ln(e,Qt)),H&&e.setAttribute("transform",H))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(A*=-1,v+=p<=0?180:-180,p+=p<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=h-((i.xPercent=h&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=u-((i.yPercent=u&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=Jt(A),i.scaleY=Jt(m),i.rotation=Jt(p)+a,i.rotationX=Jt(d)+a,i.rotationY=Jt(M)+a,i.skewX=v+a,i.skewY=E+a,i.transformPerspective=x+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[ji]=Xl(c)),i.xOffset=i.yOffset=0,i.force3D=Xi.force3D,i.renderTransform=i.svg?ex:vp?wp:$v,i.uncache=0,i},Xl=function(e){return(e=e.split(" "))[0]+" "+e[1]},ff=function(e,t,i){var n=xi(t);return Jt(parseFloat(t)+parseFloat(Gr(e,"x",i+"px",n)))+n},$v=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,wp(e,t)},As="0deg",ha="0px",ds=") ",wp=function(e,t){var i=t||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,u=i.rotationX,f=i.skewX,A=i.skewY,m=i.scaleX,p=i.scaleY,d=i.transformPerspective,M=i.force3D,v=i.target,E=i.zOrigin,x="",w=M==="auto"&&e&&e!==1||M===!0;if(E&&(u!==As||h!==As)){var y=parseFloat(h)*Js,g=Math.sin(y),_=Math.cos(y),S;y=parseFloat(u)*Js,S=Math.cos(y),o=ff(v,o,g*S*-E),a=ff(v,a,-Math.sin(y)*-E),l=ff(v,l,_*S*-E+E)}d!==ha&&(x+="perspective("+d+ds),(n||r)&&(x+="translate("+n+"%, "+r+"%) "),(w||o!==ha||a!==ha||l!==ha)&&(x+=l!==ha||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ds),c!==As&&(x+="rotate("+c+ds),h!==As&&(x+="rotateY("+h+ds),u!==As&&(x+="rotateX("+u+ds),(f!==As||A!==As)&&(x+="skew("+f+", "+A+ds),(m!==1||p!==1)&&(x+="scale("+m+", "+p+ds),v.style[Qt]=x||"translate(0, 0)"},ex=function(e,t){var i=t||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,u=i.scaleX,f=i.scaleY,A=i.target,m=i.xOrigin,p=i.yOrigin,d=i.xOffset,M=i.yOffset,v=i.forceCSS,E=parseFloat(o),x=parseFloat(a),w,y,g,_,S;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Js,c*=Js,w=Math.cos(l)*u,y=Math.sin(l)*u,g=Math.sin(l-c)*-f,_=Math.cos(l-c)*f,c&&(h*=Js,S=Math.tan(c-h),S=Math.sqrt(1+S*S),g*=S,_*=S,h&&(S=Math.tan(h),S=Math.sqrt(1+S*S),w*=S,y*=S)),w=Jt(w),y=Jt(y),g=Jt(g),_=Jt(_)):(w=u,_=f,y=g=0),(E&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(E=Gr(A,"x",o,"px"),x=Gr(A,"y",a,"px")),(m||p||d||M)&&(E=Jt(E+m-(m*w+p*g)+d),x=Jt(x+p-(m*y+p*_)+M)),(n||r)&&(S=A.getBBox(),E=Jt(E+n/100*S.width),x=Jt(x+r/100*S.height)),S="matrix("+w+","+y+","+g+","+_+","+E+","+x+")",A.setAttribute("transform",S),v&&(A.style[Qt]=S)},tx=function(e,t,i,n,r){var o=360,a=ni(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?ps:1),c=l-n,h=n+c+"deg",u,f;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*ap)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*ap)%o-~~(c/o)*o)),e._pt=f=new Ni(e._pt,t,i,n,c,Lv),f.e=h,f.u="deg",e._props.push(i),f},dp=function(e,t){for(var i in t)e[i]=t[i];return e},ix=function(e,t,i){var n=dp({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,u,f,A,m;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Qt]=t,a=fa(i,1),kr(i,Qt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Qt],o[Qt]=t,a=fa(i,1),o[Qt]=c);for(l in Ar)c=n[l],h=a[l],c!==h&&r.indexOf(l)<0&&(A=xi(c),m=xi(h),u=A!==m?Gr(i,l,c,m):parseFloat(c),f=parseFloat(h),e._pt=new Ni(e._pt,a,l,u,f-u,Af),e._pt.u=m||0,e._props.push(l));dp(a,n)};Pi("padding,margin,Width,Radius",function(s,e){var t="Top",i="Right",n="Bottom",r="Left",o=(e<3?[t,i,n,r]:[t+r,t+i,n+i,n+r]).map(function(a){return e<2?s+a:"border"+a+s});Jl[e>1?"border"+s:s]=function(a,l,c,h,u){var f,A;if(arguments.length<4)return f=o.map(function(m){return fr(a,m,c)}),A=f.join(" "),A.split(f[0]).length===5?f[0]:A;f=(h+"").split(" "),A={},o.forEach(function(m,p){return A[m]=f[p]=f[p]||f[(p-1)/2|0]}),a.init(l,A,u)}});_f={name:"css",register:pf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,r){var o=this._props,a=e.style,l=i.vars.startAt,c,h,u,f,A,m,p,d,M,v,E,x,w,y,g,_,S;gf||pf(),this.styles=this.styles||Mp(e),_=this.styles.props,this.tween=i;for(p in t)if(p!=="autoRound"&&(h=t[p],!(Yi[p]&&sf(p,t,i,n,e,r)))){if(A=typeof h,m=Jl[p],A==="function"&&(h=h.call(i,n,e,r),A=typeof h),A==="string"&&~h.indexOf("random(")&&(h=Vs(h)),m)m(this,e,p,h,i)&&(g=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(p)+"").trim(),h+="",hr.lastIndex=0,hr.test(c)||(d=xi(c),M=xi(h),M?d!==M&&(c=Gr(e,p,c,M)+M):d&&(h+=d)),this.add(a,"setProperty",c,h,n,r,0,0,p),o.push(p),_.push(p,0,a[p]);else if(A!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(i,n,e,r):l[p],ni(c)&&~c.indexOf("random(")&&(c=Vs(c)),xi(c+"")||c==="auto"||(c+=Xi.units[p]||xi(fr(e,p))||""),(c+"").charAt(1)==="="&&(c=fr(e,p))):c=fr(e,p),f=parseFloat(c),v=A==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),p in Jn&&(p==="autoAlpha"&&(f===1&&fr(e,"visibility")==="hidden"&&u&&(f=0),_.push("visibility",0,a.visibility),zr(this,a,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),p!=="scale"&&p!=="transform"&&(p=Jn[p],~p.indexOf(",")&&(p=p.split(",")[0]))),E=p in Ar,E){if(this.styles.save(p),S=h,A==="string"&&h.substring(0,6)==="var(--"){if(h=ln(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var b=e.style.perspective;e.style.perspective=h,h=ln(e,"perspective"),b?e.style.perspective=b:kr(e,"perspective")}u=parseFloat(h)}if(x||(w=e._gsap,w.renderTransform&&!t.parseTransform||fa(e,t.parseTransform),y=t.smoothOrigin!==!1&&w.smooth,x=this._pt=new Ni(this._pt,a,Qt,0,1,w.renderTransform,w,0,-1),x.dep=1),p==="scale")this._pt=new Ni(this._pt,w,"scaleY",w.scaleY,(v?us(w.scaleY,v+u):u)-w.scaleY||0,Af),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){_.push(ji,0,a[ji]),h=qv(h),w.svg?mf(e,h,0,y,0,this):(M=parseFloat(h.split(" ")[2])||0,M!==w.zOrigin&&zr(this,w,"zOrigin",w.zOrigin,M),zr(this,a,p,Xl(c),Xl(h)));continue}else if(p==="svgOrigin"){mf(e,h,1,y,0,this);continue}else if(p in Ep){tx(this,w,p,f,v?us(f,v+h):h);continue}else if(p==="smoothOrigin"){zr(this,w,"smooth",w.smooth,h);continue}else if(p==="force3D"){w[p]=h;continue}else if(p==="transform"){ix(this,h,e);continue}}else p in a||(p=Xs(p)||p);if(E||(u||u===0)&&(f||f===0)&&!Nv.test(h)&&p in a)d=(c+"").substr((f+"").length),u||(u=0),M=xi(h)||(p in Xi.units?Xi.units[p]:d),d!==M&&(f=Gr(e,p,c,M)),this._pt=new Ni(this._pt,E?w:a,p,f,(v?us(f,v+u):u)-f,!E&&(M==="px"||p==="zIndex")&&t.autoRound!==!1?kv:Af),this._pt.u=M||0,E&&S!==h?(this._pt.b=c,this._pt.e=S,this._pt.r=zv):d!==M&&M!=="%"&&(this._pt.b=c,this._pt.r=Ov);else if(p in a)Kv.call(this,e,p,c,v?v+h:h);else if(p in e)this.add(e,p,c||e[p],v?v+h:h,n,r);else if(p!=="parseTransform"){Hl(p,h);continue}E||(p in a?_.push(p,0,a[p]):typeof e[p]=="function"?_.push(p,2,e[p]()):_.push(p,1,c||e[p])),o.push(p)}}g&&hf(this)},render:function(e,t){if(t.tween._time||!Mf())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:fr,aliases:Jn,getSetter:function(e,t,i){var n=Jn[t];return n&&n.indexOf(",")<0&&(t=n),t in Ar&&t!==ji&&(e._gsap.x||fr(e,"x"))?i&&op===i?t==="scale"?Vv:Qv:(op=i||{})&&(t==="scale"?Yv:Wv):e.style&&!Gl(e.style[t])?Gv:~t.indexOf("-")?Hv:Wl(e,t)},core:{_removeProperty:kr,_getMatrix:xf}};Ci.utils.checkPrefix=Xs;Ci.core.getStyleSaver=Mp;(function(s,e,t,i){var n=Pi(s+","+e+","+t,function(r){Ar[r]=1});Pi(e,function(r){Xi.units[r]="deg",Ep[r]=1}),Jn[n[13]]=s+","+e,Pi(i,function(r){var o=r.split(":");Jn[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Pi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Xi.units[s]="px"});Ci.registerPlugin(_f)});var Un,MT,Tp=Mt(()=>{uf();Sp();Un=Ci.registerPlugin(_f)||Ci,MT=Un.core.Tween});function Ip(s,e,t){return Math.max(s,Math.min(e,t))}function nx(s,e,t){return(1-t)*s+t*e}function rx(s,e,t,i){return nx(s,e,1-Math.exp(-t*i))}function Cp(s,e){return(s%e+e)%e}function ax(s,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,i)},e)}}function ux(s,e){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&hx.has(s.type)?e===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function fx({key:s,shiftKey:e},t,i,n){if(e&&s!==" ")return;let r=t*cx;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:Dp};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:Dp,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:e?-r:r};if(s==="Home")return{deltaX:0,deltaY:-i};if(s==="End")return{deltaX:0,deltaY:n-i}}function Rp(s,e){return s===1?Ax:s===2?e:1}var bp,sx,ox,lx,Up,Dp,cx,hx,Ax,Hr,dx,Bp,Aa,Fp,Np=Mt(()=>{bp="1.3.32";sx=.05,ox=class{constructor(){Ge(this,"isRunning",!1);Ge(this,"value",0);Ge(this,"from",0);Ge(this,"to",0);Ge(this,"currentTime",0);Ge(this,"lerp");Ge(this,"duration");Ge(this,"easing");Ge(this,"onUpdate")}advance(s){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;let t=Ip(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=rx(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<sx&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:i,easing:n,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};lx=class{constructor(s,e,{autoResize:t=!0,debounce:i=250}={}){Ge(this,"wrapper");Ge(this,"content");Ge(this,"width",0);Ge(this,"height",0);Ge(this,"scrollHeight",0);Ge(this,"scrollWidth",0);Ge(this,"debouncedResize");Ge(this,"wrapperResizeObserver");Ge(this,"contentResizeObserver");Ge(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ge(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ge(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=e,t&&(this.debouncedResize=ax(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Up=class{constructor(){Ge(this,"events",{})}emit(s,...e){let t=this.events[s]||[];for(let i=0,n=t.length;i<n;i++)t[i]?.(...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{this.events[s]=this.events[s]?.filter(t=>e!==t)}}off(s,e){this.events[s]=this.events[s]?.filter(t=>e!==t)}destroy(){this.events={}}},Dp=40,cx=.875,hx=new Set(["button","checkbox","image","reset","submit"]);Ax=100/6,Hr={passive:!1};dx=class{constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){Ge(this,"element");Ge(this,"options");Ge(this,"touchStart",{x:0,y:0});Ge(this,"lastDelta",{x:0,y:0});Ge(this,"window",{width:0,height:0});Ge(this,"emitter",new Up);Ge(this,"onTouchStart",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Ge(this,"onTouchMove",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,i=-(e-this.touchStart.x)*this.options.touchMultiplier,n=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:s})});Ge(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Ge(this,"onWheel",s=>{let{deltaMode:e}=s,{deltaX:t,deltaY:i}=s,n=Rp(e,this.window.width),r=Rp(e,this.window.height);t*=n,i*=r,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:s})});Ge(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Hr),this.element.addEventListener("touchstart",this.onTouchStart,Hr),this.element.addEventListener("touchmove",this.onTouchMove,Hr),this.element.addEventListener("touchend",this.onTouchEnd,Hr)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Hr),this.element.removeEventListener("touchstart",this.onTouchStart,Hr),this.element.removeEventListener("touchmove",this.onTouchMove,Hr),this.element.removeEventListener("touchend",this.onTouchEnd,Hr)}},Bp=s=>Math.min(1,1.001-2**(-10*s)),Aa=new WeakMap,Fp=class Pp{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:A=f==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:p=1,autoResize:d=!0,prevent:M,virtualScroll:v,overscroll:E=!0,autoRaf:x=!1,anchors:w=!1,autoToggle:y=!1,allowNestedScroll:g=!1,__experimental__naiveDimensions:_=!1,naiveDimensions:S=_,stopInertiaOnNavigate:b=!1,respectReducedMotion:L=!0,smoothKeyboard:R=!1}={}){Ge(this,"_isScrolling",!1);Ge(this,"_isStopped",!1);Ge(this,"_isLocked",!1);Ge(this,"_isManuallyLocked",!1);Ge(this,"_preventNextNativeScrollEvent",!1);Ge(this,"_resetVelocityTimeout",null);Ge(this,"_rafId",null);Ge(this,"_isDraggingSelection",!1);Ge(this,"_pressedNode",null);Ge(this,"nestedInstances",new Set);Ge(this,"_nestedSweepFrame",0);Ge(this,"_adopter",null);Ge(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ge(this,"isTouching");Ge(this,"isIos");Ge(this,"time",0);Ge(this,"userData",{});Ge(this,"lastVelocity",0);Ge(this,"velocity",0);Ge(this,"direction",0);Ge(this,"options");Ge(this,"targetScroll");Ge(this,"animatedScroll");Ge(this,"animate",new ox);Ge(this,"emitter",new Up);Ge(this,"dimensions");Ge(this,"virtualScroll");Ge(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ge(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ge(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ge(this,"onClick",e=>{let t=e.composedPath().flatMap(n=>{if(!(n instanceof HTMLAnchorElement&&n.href))return[];try{return[new URL(n.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let n=t.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(n){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=n,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}});Ge(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ge(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Ge(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Ge(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(ux(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let r=i;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let n=fx(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Cp(this.targetScroll,this.limit):this.targetScroll,this.limit);n&&this.onVirtualScroll({...n,event:e},t)});Ge(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:n,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=i===0&&n===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&i===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let f=Math.abs(i)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let A=t.slice(0,t.indexOf(this.rootElement)),m=this.options.prevent,p=y=>typeof m=="function"&&m?.(y)||y.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||o&&y.hasAttribute?.("data-lenis-prevent-touch")||a&&y.hasAttribute?.("data-lenis-prevent-wheel")||l&&y.hasAttribute?.("data-lenis-prevent-keyboard"),d=A.find(y=>y instanceof HTMLElement&&(p(y)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(y,{deltaX:i,deltaY:n})));if(d){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!A.slice(A.indexOf(d)).some(y=>y instanceof HTMLElement&&p(y))&&this.isNestedAdoptable(d)&&this.adoptNestedScroller(d,e);return}if(h)return;let M=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,v=!M&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!v){r.cancelable&&r.preventDefault();return}if(!M){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let E=n;this.options.gestureOrientation==="both"?E=Math.abs(n)>Math.abs(i)?n:i:this.options.gestureOrientation==="horizontal"&&(E=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?E:n)>0||this.animatedScroll===this.limit&&(this._adopter?E:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let x=o&&this.options.syncTouch,w=o&&r.type==="touchend";w&&(E=Math.sign(E)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+E,{programmatic:!1,...x?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ge(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ge(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=bp,window.lenis||(window.lenis={}),window.lenis.version=bp,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Bp:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:n,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:A,orientation:f,touchMultiplier:m,wheelMultiplier:p,autoResize:d,prevent:M,virtualScroll:v,overscroll:E,autoRaf:x,anchors:w,autoToggle:y,allowNestedScroll:g,naiveDimensions:S,stopInertiaOnNavigate:b,respectReducedMotion:L,smoothKeyboard:R},this.dimensions=new lx(e,t,{autoResize:d}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new dx(i,{touchMultiplier:m,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Aa.set(this.rootElement,this)}static get(e){return Aa.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Aa.get(this.rootElement)===this&&Aa.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let n=t.getRangeAt(0).getClientRects();if(n.length===0)return!1;let r=n[0],o=n[n.length-1],a=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:n=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let A=e,m=t;if(typeof A=="string"&&["top","left","start","#"].includes(A))A=0;else if(typeof A=="string"&&["bottom","right","end"].includes(A))A=this.limit;else{let p=null;if(typeof A=="string"?(p=A.startsWith("#")?document.getElementById(A.slice(1)):document.querySelector(A),p||(A==="#top"?A=0:console.warn("Lenis: Target not found",A))):A instanceof Element&&(p=A),p){if(this.options.wrapper!==window){let w=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?w.left:w.top}let d=p.getBoundingClientRect(),M=getComputedStyle(p),v=this.isHorizontal?Number.parseFloat(M.scrollMarginLeft):Number.parseFloat(M.scrollMarginTop),E=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);A=(this.isHorizontal?d.left:d.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(x)?0:x)}}if(typeof A=="number"){if(A+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let p=A-this.animatedScroll;p>this.limit/2?A-=this.limit:p<-this.limit/2&&(A+=this.limit)}}else A=Ip(0,A,this.limit);if(A===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},i){this.animatedScroll=this.targetScroll=A,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=A),typeof a=="number"&&typeof l!="function"?l=Bp:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,A,{duration:a,easing:l,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(p,d)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=p-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=p,this.setScroll(this.scroll),r&&(this.targetScroll=p),d||this.emit(),d&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Aa.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),n=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,o=n&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Pp({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let n=Date.now();e._lenis||(e._lenis={});let r=e._lenis,o,a,l,c,h,u,f,A,m,p;if(n-(r.time??0)>2e3){r.time=Date.now();let g=window.getComputedStyle(e);if(r.computedStyle=g,o=["auto","overlay","scroll"].includes(g.overflowX),a=["auto","overlay","scroll"].includes(g.overflowY),h=["auto"].includes(g.overscrollBehaviorX),u=["auto"].includes(g.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,A=e.scrollHeight,m=e.clientWidth,p=e.clientHeight,l=f>m,c=A>p,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=A,r.clientWidth=m,r.clientHeight=p,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,A=r.scrollHeight,m=r.clientWidth,p=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let d=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",M,v,E,x,w,y;if(d==="horizontal")M=Math.round(e.scrollLeft),v=f-m,E=t,x=o,w=l,y=h;else if(d==="vertical")M=Math.round(e.scrollTop),v=A-p,E=i,x=a,w=c,y=u;else return!1;return!y&&(M>=v||M<=0)?!0:(E>0?M<v:M>0)&&x&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Cp(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}}});function px(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function gx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xm(){let s=Ta("canvas");return s.style.display="block",s}function ba(...s){let e="THREE."+s.shift();go?go("log",e,...s):console.log(e,...s)}function jm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ot(...s){s=jm(s);let e="THREE."+s.shift();if(go)go("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function rt(...s){s=jm(s);let e="THREE."+s.shift();if(go)go("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function wn(...s){let e=s.join(" ");e in Lp||(Lp[e]=!0,ot(...s))}function Km(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ds(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Di[s&255]+Di[s>>8&255]+Di[s>>16&255]+Di[s>>24&255]+"-"+Di[e&255]+Di[e>>8&255]+"-"+Di[e>>16&15|64]+Di[e>>24&255]+"-"+Di[t&63|128]+Di[t>>8&255]+"-"+Di[t>>16&255]+Di[t>>24&255]+Di[i&255]+Di[i>>8&255]+Di[i>>16&255]+Di[i>>24&255]).toLowerCase()}function ft(s,e,t){return Math.max(e,Math.min(t,s))}function Mx(s,e){return(s%e+e)%e}function yf(s,e,t){return(1-t)*s+t*e}function kh(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Gh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zm(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function $m(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function vx(){let s={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(n.r=Ao(n.r),n.g=Ao(n.g),n.b=Ao(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===wr?Sa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[wa]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:zp,fromXYZ:kp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:zp,fromXYZ:kp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),s}function vr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ao(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Tf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Oc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}function Bf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function zf(s,e,t,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){vs.fromArray(s,r);let a=n.x*Math.abs(vs.x)+n.y*Math.abs(vs.y)+n.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function jp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ds()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function sc(s,e,t,i,n,r){lo.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(va.x=r*lo.x-n*lo.y,va.y=n*lo.x+r*lo.y):va.copy(lo),s.copy(e),s.x+=va.x,s.y+=va.y,s.applyMatrix4(tg)}function Nx(s,e,t,i,n,r,o,a){let l;if(e.side===Xt?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,e.side===kn,a),l===null)return null;mc.copy(a),mc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(mc);return c<t.near||c>t.far?null:{distance:c,point:mc.clone(),object:s}}function gc(s,e,t,i,n,r,o,a,l,c){s.getVertexAttribute("position",a,cc),s.getVertexAttribute("position",l,hc),s.getVertexAttribute("position",c,uc);let h=Nx(s,e,t,i,cc,hc,uc,nm);if(h){let u=new W;xo.getBarycoord(nm,cc,hc,uc,u),n&&(s.getVertexAttribute("uv",a,fc),s.getVertexAttribute("uv",l,Ac),s.getVertexAttribute("uv",c,dc),h.uv=new Ie().addScaledVector(fc,u.x).addScaledVector(Ac,u.y).addScaledVector(dc,u.z)),r&&(s.getVertexAttribute("uv1",a,fc),s.getVertexAttribute("uv1",l,Ac),s.getVertexAttribute("uv1",c,dc),h.uv1=new Ie().addScaledVector(fc,u.x).addScaledVector(Ac,u.y).addScaledVector(dc,u.z)),o&&(s.getVertexAttribute("normal",a,em),s.getVertexAttribute("normal",l,tm),s.getVertexAttribute("normal",c,im),h.normal=new W().addScaledVector(em,u.x).addScaledVector(tm,u.y).addScaledVector(im,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};xo.getNormal(cc,hc,uc,f.normal),h.face=f,h.barycoord=u}return h}function lm(s,e,t,i,n,r,o){let a=qf.distanceSqToPoint(s);if(a<t){let l=new W;qf.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Rs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(cm(n))n.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(cm(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Ui(s){let e={};for(let t=0;t<s.length;t++){let i=Rs(s[t]);for(let n in i)e[n]=i[n]}return e}function cm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function zx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function EA(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}function ho(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ec(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ig(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function Hx(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function Qx(s,e,t,i,n){let r=(s-e)/(n-e);for(let o=0;o<8;o++){let a=ig(r,e,t,i,n)-s;if(Math.abs(a)<1e-10)break;let l=Hx(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function hm(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function um(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}function Vx(){this._document.hidden===!1&&this.reset()}function SA(s,e,t,i){let n=$x(i);switch(t){case dA:return s*e;case sh:return s*e/n.components*n.byteLength;case oh:return s*e/n.components*n.byteLength;case $r:return s*e*2/n.components*n.byteLength;case ah:return s*e*2/n.components*n.byteLength;case pA:return s*e*3/n.components*n.byteLength;case Tn:return s*e*4/n.components*n.byteLength;case lh:return s*e*4/n.components*n.byteLength;case rl:case sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ol:case al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hh:case fh:return Math.max(s,16)*Math.max(e,8)/4;case ch:case uh:return Math.max(s,8)*Math.max(e,8)/2;case Ah:case dh:case mh:case gh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ph:case ll:case Mh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case wh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Th:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case bh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ih:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Uh:case Fh:case Ph:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Nh:case Lh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case cl:case Oh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $x(s){switch(s){case Ki:case hA:return{byteLength:1,components:1};case Io:case uA:case li:return{byteLength:2,components:1};case nh:case rh:return{byteLength:2,components:4};case Gn:case ih:case qi:return{byteLength:4,components:1};case fA:case AA:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var mm,iA,gm,ws,Mm,Ro,kn,Xt,jt,Er,Bo,zi,nA,rA,vm,Ss,xm,_m,Em,ym,wm,Sm,Tm,bm,sA,oA,Cm,Dm,Rm,Bm,Im,Um,Fm,Pm,Nm,Cc,Dc,Rc,po,Bc,Ic,Uc,Fc,aA,Lm,Om,ir,Ka,qa,Za,Ts,$a,el,tl,lA,yr,Zr,il,nl,qn,Kn,Pc,Vt,th,cA,di,zm,bs,Ki,hA,uA,Io,ih,Gn,qi,li,nh,rh,Cs,fA,AA,dA,pA,Tn,Zn,nr,sh,oh,$r,ah,lh,rl,sl,ol,al,ch,hh,uh,fh,Ah,dh,ph,mh,gh,ll,Mh,vh,xh,_h,Eh,yh,wh,Sh,Th,bh,Ch,Dh,Rh,Bh,Ih,Uh,Fh,Ph,Nh,Lh,cl,Oh,ya,Nc,Tc,Jf,Xf,jf,Kf,km,mA,zh,Gm,wr,ri,wa,Sa,wt,bc,Hm,Qm,Vm,Ym,gA,Wm,Jm,MA,vA,xA,hl,_A,yn,mo,mx,Lp,go,qm,$n,Di,Ef,Lc,TA,Ie,Ei,bA,W,wf,Op,CA,at,Sf,zp,kp,ut,js,Oc,xx,Mo,_x,bf,si,DA,St,zc,qt,Ca,kc,eh,At,Ks,Fn,Ex,yx,Qr,jl,cn,Gp,Hp,xr,Da,wx,Qp,qs,dr,Kl,da,Sx,Tx,Vp,Yp,Wp,Jp,bx,Zs,Cf,Df,Rf,Bi,Ut,Cx,vo,eg,Pn,gs,Re,Ri,Ra,Jr,Nn,pr,If,mr,$s,eo,Xp,Uf,Ff,Pf,Nf,Lf,Of,xo,fn,gr,Ln,ql,to,io,no,Vr,Yr,Ms,pa,Zl,$l,vs,Dx,ei,ec,Rx,Oi,Ba,Ia,bt,Bx,ma,kf,On,Ix,En,Gf,ro,hn,ga,Xn,tc,ic,Zt,Gc,Li,Ua,Hf,Ux,Fx,un,Px,er,_o,so,Ma,oo,ao,lo,va,tg,nc,xa,rc,Kp,Qf,qp,Fa,Mr,Vf,oc,ac,Pa,Ii,Zp,xs,lc,$p,cc,hc,uc,em,tm,im,fc,Ac,dc,Yf,pc,nm,mc,ke,Eo,tr,co,rm,Mc,sm,Lx,_a,Ea,Na,_s,Ox,vc,Xr,om,Hc,yo,am,qf,xc,_c,La,Oa,za,_r,ka,Ga,ti,Ha,oi,Qa,ai,zn,dn,kx,Gx,vt,wo,pi,Sn,So,To,jr,Qc,Vc,Yc,Wc,An,Kr,Jc,Xc,jc,Va,qr,Kc,qc,ng,Zc,bo,Ya,Wf,fm,Am,Wa,yc,wc,jn,Ja,Wr,dm,pm,_i,Zf,Xa,Es,$f,Co,ys,uo,fo,Do,$c,ja,yA,Yx,wA,Wx,Jx,Xx,jx,Kx,qx,Zx,Sc,eA,Nt,TT,RA,tA,BA=Mt(()=>{mm=0,iA=1,gm=2,ws=1,Mm=2,Ro=3,kn=0,Xt=1,jt=2,Er=0,Bo=1,zi=2,nA=3,rA=4,vm=5,Ss=100,xm=101,_m=102,Em=103,ym=104,wm=200,Sm=201,Tm=202,bm=203,sA=204,oA=205,Cm=206,Dm=207,Rm=208,Bm=209,Im=210,Um=211,Fm=212,Pm=213,Nm=214,Cc=0,Dc=1,Rc=2,po=3,Bc=4,Ic=5,Uc=6,Fc=7,aA=0,Lm=1,Om=2,ir=0,Ka=1,qa=2,Za=3,Ts=4,$a=5,el=6,tl=7,lA=300,yr=301,Zr=302,il=303,nl=304,qn=1e3,Kn=1001,Pc=1002,Vt=1003,th=1004,cA=1005,di=1006,zm=1007,bs=1008,Ki=1009,hA=1010,uA=1011,Io=1012,ih=1013,Gn=1014,qi=1015,li=1016,nh=1017,rh=1018,Cs=1020,fA=35902,AA=35899,dA=1021,pA=1022,Tn=1023,Zn=1026,nr=1027,sh=1028,oh=1029,$r=1030,ah=1031,lh=1033,rl=33776,sl=33777,ol=33778,al=33779,ch=35840,hh=35841,uh=35842,fh=35843,Ah=36196,dh=37492,ph=37496,mh=37488,gh=37489,ll=37490,Mh=37491,vh=37808,xh=37809,_h=37810,Eh=37811,yh=37812,wh=37813,Sh=37814,Th=37815,bh=37816,Ch=37817,Dh=37818,Rh=37819,Bh=37820,Ih=37821,Uh=36492,Fh=36494,Ph=36495,Nh=36283,Lh=36284,cl=36285,Oh=36286,ya=2300,Nc=2301,Tc=2302,Jf=2303,Xf=2400,jf=2401,Kf=2402,km=3200,mA=3201,zh=0,Gm=1,wr="",ri="srgb",wa="srgb-linear",Sa="linear",wt="srgb",bc=7680,Hm=519,Qm=512,Vm=513,Ym=514,gA=515,Wm=516,Jm=517,MA=518,vA=519,xA=35044,hl=35048,_A="300 es",yn=2e3,mo=2001;mx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mx.Float16Array=Float16Array);Lp={},go=null;qm={[Cc]:Cc,[Rc]:Uc,[Bc]:Bc,[po]:Ic,[Dc]:Dc,[Uc]:Rc,[Fc]:Fc,[Ic]:po},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,e);e.target=null}}},Di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=Math.PI/180,Lc=180/Math.PI;TA=class TA{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*n+e.x,this.y=r*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};TA.prototype.isVector2=!0;Ie=TA,Ei=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],A=r[o+1],m=r[o+2],p=r[o+3];if(u!==p||l!==f||c!==A||h!==m){let d=l*f+c*A+h*m+u*p;d<0&&(f=-f,A=-A,m=-m,p=-p,d=-d);let M=1-a;if(d<.9995){let v=Math.acos(d),E=Math.sin(v);M=Math.sin(M*v)/E,a=Math.sin(a*v)/E,l=l*M+f*a,c=c*M+A*a,h=h*M+m*a,u=u*M+p*a}else{l=l*M+f*a,c=c*M+A*a,h=h*M+m*a,u=u*M+p*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],A=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*A-c*f,e[t+1]=l*m+h*f+c*u-a*A,e[t+2]=c*m+h*A+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),A=l(n/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*A*m,this._y=c*A*u-f*h*m,this._z=c*h*m+f*A*u,this._w=c*h*u-f*A*m;break;case"YXZ":this._x=f*h*u+c*A*m,this._y=c*A*u-f*h*m,this._z=c*h*m-f*A*u,this._w=c*h*u+f*A*m;break;case"ZXY":this._x=f*h*u-c*A*m,this._y=c*A*u+f*h*m,this._z=c*h*m+f*A*u,this._w=c*h*u-f*A*m;break;case"ZYX":this._x=f*h*u-c*A*m,this._y=c*A*u+f*h*m,this._z=c*h*m-f*A*u,this._w=c*h*u+f*A*m;break;case"YZX":this._x=f*h*u+c*A*m,this._y=c*A*u+f*h*m,this._z=c*h*m-f*A*u,this._w=c*h*u-f*A*m;break;case"XZY":this._x=f*h*u-c*A*m,this._y=c*A*u-f*h*m,this._z=c*h*m+f*A*u,this._w=c*h*u+f*A*m;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let A=.5/Math.sqrt(f+1);this._w=.25/A,this._x=(h-l)*A,this._y=(r-c)*A,this._z=(o-n)*A}else if(i>a&&i>u){let A=2*Math.sqrt(1+i-a-u);this._w=(h-l)/A,this._x=.25*A,this._y=(n+o)/A,this._z=(r+c)/A}else if(a>u){let A=2*Math.sqrt(1+a-i-u);this._w=(r-c)/A,this._x=(n+o)/A,this._y=.25*A,this._z=(l+h)/A}else{let A=2*Math.sqrt(1+u-i-a);this._w=(o-n)/A,this._x=(r+c)/A,this._y=(l+h)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bA=class bA{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Op.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Op.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),h=2*(a*t-r*n),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wf.copy(this).projectOnVector(e),this.sub(wf)}reflect(e){return this.sub(wf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bA.prototype.isVector3=!0;W=bA,wf=new W,Op=new Ei,CA=class CA{constructor(e,t,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,l,c)}set(e,t,i,n,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],A=i[5],m=i[8],p=n[0],d=n[3],M=n[6],v=n[1],E=n[4],x=n[7],w=n[2],y=n[5],g=n[8];return r[0]=o*p+a*v+l*w,r[3]=o*d+a*E+l*y,r[6]=o*M+a*x+l*g,r[1]=c*p+h*v+u*w,r[4]=c*d+h*E+u*y,r[7]=c*M+h*x+u*g,r[2]=f*p+A*v+m*w,r[5]=f*d+A*E+m*y,r[8]=f*M+A*x+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,A=c*r-o*l,m=t*u+i*f+n*A;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return e[0]=u*p,e[1]=(n*c-h*i)*p,e[2]=(a*i-n*o)*p,e[3]=f*p,e[4]=(h*t-n*l)*p,e[5]=(n*r-a*t)*p,e[6]=A*p,e[7]=(i*l-c*t)*p,e[8]=(o*t-i*r)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sf.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sf.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};CA.prototype.isMatrix3=!0;at=CA,Sf=new at,zp=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kp=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut=vx();Oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{js===void 0&&(js=Ta("canvas")),js.width=e.width,js.height=e.height;let n=js.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ta("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=vr(r[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vr(t[i]/255)*255):t[i]=vr(t[i]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xx=0,Mo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Tf(n[o].image)):r.push(Tf(n[o]))}else r=Tf(n);i.url=r}return t||(e.images[this.uuid]=i),i}};_x=0,bf=new W,si=class s extends $n{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Kn,n=Kn,r=di,o=bs,a=Tn,l=Ki,c=s.DEFAULT_ANISOTROPY,h=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Ds(),this.name="",this.source=new Mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bf).x}get height(){return this.source.getSize(bf).y}get depth(){return this.source.getSize(bf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lA)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=lA;si.DEFAULT_ANISOTROPY=1;DA=class DA{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],A=l[5],m=l[9],p=l[2],d=l[6],M=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-p)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+p)<.1&&Math.abs(m+d)<.1&&Math.abs(c+A+M-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(A+1)/2,w=(M+1)/2,y=(h+f)/4,g=(u+p)/4,_=(m+d)/4;return E>x&&E>w?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=y/i,r=g/i):x>w?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=y/n,r=_/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=g/r,n=_/r),this.set(i,n,r,t),this}let v=Math.sqrt((d-m)*(d-m)+(u-p)*(u-p)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(d-m)/v,this.y=(u-p)/v,this.z=(f-h)/v,this.w=Math.acos((c+A+M-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};DA.prototype.isVector4=!0;St=DA,zc=class extends $n{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new si({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Mo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends zc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ca=class extends si{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},kc=class extends si{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},eh=class eh{constructor(e,t,i,n,r,o,a,l,c,h,u,f,A,m,p,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,l,c,h,u,f,A,m,p,d)}set(e,t,i,n,r,o,a,l,c,h,u,f,A,m,p,d){let M=this.elements;return M[0]=e,M[4]=t,M[8]=i,M[12]=n,M[1]=r,M[5]=o,M[9]=a,M[13]=l,M[2]=c,M[6]=h,M[10]=u,M[14]=f,M[3]=A,M[7]=m,M[11]=p,M[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,A=o*u,m=a*h,p=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=A+m*c,t[5]=f-p*c,t[9]=-a*l,t[2]=p-f*c,t[6]=m+A*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,A=l*u,m=c*h,p=c*u;t[0]=f+p*a,t[4]=m*a-A,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=A*a-m,t[6]=p+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,A=l*u,m=c*h,p=c*u;t[0]=f-p*a,t[4]=-o*u,t[8]=m+A*a,t[1]=A+m*a,t[5]=o*h,t[9]=p-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,A=o*u,m=a*h,p=a*u;t[0]=l*h,t[4]=m*c-A,t[8]=f*c+p,t[1]=l*u,t[5]=p*c+f,t[9]=A*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,A=o*c,m=a*l,p=a*c;t[0]=l*h,t[4]=p-f*u,t[8]=m*u+A,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=A*u+m,t[10]=f-p*u}else if(e.order==="XZY"){let f=o*l,A=o*c,m=a*l,p=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+p,t[5]=o*h,t[9]=A*u-m,t[2]=m*u-A,t[6]=a*h,t[10]=p*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ex,e,yx)}lookAt(e,t,i){let n=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Qr.crossVectors(i,cn),Qr.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Qr.crossVectors(i,cn)),Qr.normalize(),jl.crossVectors(cn,Qr),n[0]=Qr.x,n[4]=jl.x,n[8]=cn.x,n[1]=Qr.y,n[5]=jl.y,n[9]=cn.y,n[2]=Qr.z,n[6]=jl.z,n[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],A=i[13],m=i[2],p=i[6],d=i[10],M=i[14],v=i[3],E=i[7],x=i[11],w=i[15],y=n[0],g=n[4],_=n[8],S=n[12],b=n[1],L=n[5],R=n[9],B=n[13],D=n[2],P=n[6],O=n[10],H=n[14],j=n[3],G=n[7],z=n[11],I=n[15];return r[0]=o*y+a*b+l*D+c*j,r[4]=o*g+a*L+l*P+c*G,r[8]=o*_+a*R+l*O+c*z,r[12]=o*S+a*B+l*H+c*I,r[1]=h*y+u*b+f*D+A*j,r[5]=h*g+u*L+f*P+A*G,r[9]=h*_+u*R+f*O+A*z,r[13]=h*S+u*B+f*H+A*I,r[2]=m*y+p*b+d*D+M*j,r[6]=m*g+p*L+d*P+M*G,r[10]=m*_+p*R+d*O+M*z,r[14]=m*S+p*B+d*H+M*I,r[3]=v*y+E*b+x*D+w*j,r[7]=v*g+E*L+x*P+w*G,r[11]=v*_+E*R+x*O+w*z,r[15]=v*S+E*B+x*H+w*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],A=e[14],m=e[3],p=e[7],d=e[11],M=e[15],v=l*A-c*f,E=a*A-c*u,x=a*f-l*u,w=o*A-c*h,y=o*f-l*h,g=o*u-a*h;return t*(p*v-d*E+M*x)-i*(m*v-d*w+M*y)+n*(m*E-p*w+M*g)-r*(m*x-p*y+d*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],A=e[11],m=e[12],p=e[13],d=e[14],M=e[15],v=t*a-i*o,E=t*l-n*o,x=t*c-r*o,w=i*l-n*a,y=i*c-r*a,g=n*c-r*l,_=h*p-u*m,S=h*d-f*m,b=h*M-A*m,L=u*d-f*p,R=u*M-A*p,B=f*M-A*d,D=v*B-E*R+x*L+w*b-y*S+g*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/D;return e[0]=(a*B-l*R+c*L)*P,e[1]=(n*R-i*B-r*L)*P,e[2]=(p*g-d*y+M*w)*P,e[3]=(f*y-u*g-A*w)*P,e[4]=(l*b-o*B-c*S)*P,e[5]=(t*B-n*b+r*S)*P,e[6]=(d*x-m*g-M*E)*P,e[7]=(h*g-f*x+A*E)*P,e[8]=(o*R-a*b+c*_)*P,e[9]=(i*b-t*R-r*_)*P,e[10]=(m*y-p*x+M*v)*P,e[11]=(u*x-h*y-A*v)*P,e[12]=(a*S-o*L-l*_)*P,e[13]=(t*L-i*S+n*_)*P,e[14]=(p*E-m*w-d*v)*P,e[15]=(h*w-u*E+f*v)*P,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,o){return this.set(1,i,r,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,A=r*h,m=r*u,p=o*h,d=o*u,M=a*u,v=l*c,E=l*h,x=l*u,w=i.x,y=i.y,g=i.z;return n[0]=(1-(p+M))*w,n[1]=(A+x)*w,n[2]=(m-E)*w,n[3]=0,n[4]=(A-x)*y,n[5]=(1-(f+M))*y,n[6]=(d+v)*y,n[7]=0,n[8]=(m+E)*g,n[9]=(d-v)*g,n[10]=(1-(f+p))*g,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ks.set(n[0],n[1],n[2]).length(),a=Ks.set(n[4],n[5],n[6]).length(),l=Ks.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Fn.copy(this);let c=1/o,h=1/a,u=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,n,r,o,a=yn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),f=(t+e)/(t-e),A=(i+n)/(i-n),m,p;if(l)m=r/(o-r),p=o*r/(o-r);else if(a===yn)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===mo)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=A,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,o,a=yn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),f=-(t+e)/(t-e),A=-(i+n)/(i-n),m,p;if(l)m=1/(o-r),p=o/(o-r);else if(a===yn)m=-2/(o-r),p=-(o+r)/(o-r);else if(a===mo)m=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=A,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};eh.prototype.isMatrix4=!0;At=eh,Ks=new W,Fn=new At,Ex=new W(0,0,0),yx=new W(1,1,1),Qr=new W,jl=new W,cn=new W,Gp=new At,Hp=new Ei,xr=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],A=n[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,A),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,A),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,A),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,A),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hp.setFromEuler(this),this.setFromQuaternion(Hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER="XYZ";Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wx=0,Qp=new W,qs=new Ei,dr=new At,Kl=new W,da=new W,Sx=new W,Tx=new Ei,Vp=new W(1,0,0),Yp=new W(0,1,0),Wp=new W(0,0,1),Jp={type:"added"},bx={type:"removed"},Zs={type:"childadded",child:null},Cf={type:"childremoved",child:null},Df=!0,Rf=!0,Bi=class s extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new W,t=new xr,i=new Ei,n=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new At},normalMatrix:{value:new at}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Df,this.matrixWorldAutoUpdate=Rf,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Vp,e)}rotateY(e){return this.rotateOnAxis(Yp,e)}rotateZ(e){return this.rotateOnAxis(Wp,e)}translateOnAxis(e,t){return Qp.copy(e).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vp,e)}translateY(e){return this.translateOnAxis(Yp,e)}translateZ(e){return this.translateOnAxis(Wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Kl.copy(e):Kl.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(da,Kl,this.up):dr.lookAt(Kl,da,this.up),this.quaternion.setFromRotationMatrix(dr),n&&(dr.extractRotation(n.matrixWorld),qs.setFromRotationMatrix(dr),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jp),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bx),Cf.child=e,this.dispatchEvent(Cf),Cf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jp),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,Sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,Tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));n.material=a}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),A=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),A.length>0&&(i.animations=A),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Df=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rf=e}};Bi.DEFAULT_UP=new W(0,1,0);Ut=class extends Bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cx={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let p of e.hand.values()){let d=t.getJointPose(p,i),M=this._getHandJoint(c,p);d!==null&&(M.matrix.fromArray(d.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=d.radius),M.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),A=.02,m=.005;c.inputState.pinching&&f>A+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=A-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},gs={h:0,s:0,l:0};Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=ut.workingColorSpace){if(e=Mx(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Bf(o,r,e+1/3),this.g=Bf(o,r,e),this.b=Bf(o,r,e-1/3)}return ut.colorSpaceToWorking(this,n),this}setStyle(e,t=ri){function i(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){let i=eg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return ut.workingToColorSpace(Ri.copy(this),e),Math.round(ft(Ri.r*255,0,255))*65536+Math.round(ft(Ri.g*255,0,255))*256+Math.round(ft(Ri.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Ri.copy(this),t);let i=Ri.r,n=Ri.g,r=Ri.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Ri.copy(this),t),e.r=Ri.r,e.g=Ri.g,e.b=Ri.b,e}getStyle(e=ri){ut.workingToColorSpace(Ri.copy(this),e);let t=Ri.r,i=Ri.g,n=Ri.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(gs),Pn.s===0&&(Pn.h=gs.h),gs.s===0&&(gs.h=Pn.h);let i=yf(Pn.h,gs.h,t),n=yf(Pn.s,gs.s,t),r=yf(Pn.l,gs.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ri=new Re;Re.NAMES=eg;Ra=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Jr=class extends Bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new W,pr=new W,If=new W,mr=new W,$s=new W,eo=new W,Xp=new W,Uf=new W,Ff=new W,Pf=new W,Nf=new St,Lf=new St,Of=new St,xo=class s{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Nn.subVectors(e,t),n.cross(Nn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Nn.subVectors(n,t),pr.subVectors(i,t),If.subVectors(e,t);let o=Nn.dot(Nn),a=Nn.dot(pr),l=Nn.dot(If),c=pr.dot(pr),h=pr.dot(If),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,A=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-A-m,m,A)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,i,n,r,o,a,l){return this.getBarycoord(e,t,i,n,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mr.x),l.addScaledVector(o,mr.y),l.addScaledVector(a,mr.z),l)}static getInterpolatedAttribute(e,t,i,n,r,o){return Nf.setScalar(0),Lf.setScalar(0),Of.setScalar(0),Nf.fromBufferAttribute(e,t),Lf.fromBufferAttribute(e,i),Of.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Nf,r.x),o.addScaledVector(Lf,r.y),o.addScaledVector(Of,r.z),o}static isFrontFacing(e,t,i,n){return Nn.subVectors(i,t),pr.subVectors(e,t),Nn.cross(pr).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Nn.cross(pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,o,a;$s.subVectors(n,i),eo.subVectors(r,i),Uf.subVectors(e,i);let l=$s.dot(Uf),c=eo.dot(Uf);if(l<=0&&c<=0)return t.copy(i);Ff.subVectors(e,n);let h=$s.dot(Ff),u=eo.dot(Ff);if(h>=0&&u<=h)return t.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector($s,o);Pf.subVectors(e,r);let A=$s.dot(Pf),m=eo.dot(Pf);if(m>=0&&A<=m)return t.copy(r);let p=A*c-l*m;if(p<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(eo,a);let d=h*m-A*u;if(d<=0&&u-h>=0&&A-m>=0)return Xp.subVectors(r,n),a=(u-h)/(u-h+(A-m)),t.copy(n).addScaledVector(Xp,a);let M=1/(d+p+f);return o=p*M,a=f*M,t.copy(i).addScaledVector($s,o).addScaledVector(eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ql.copy(i.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}let n=e.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),Zl.subVectors(this.max,pa),to.subVectors(e.a,pa),io.subVectors(e.b,pa),no.subVectors(e.c,pa),!zf(Dx,to,io,no,Zl)))return!1;Vr.subVectors(io,to),Yr.subVectors(no,io),Ms.subVectors(to,no);let t=[0,-Vr.z,Vr.y,0,-Yr.z,Yr.y,0,-Ms.z,Ms.y,Vr.z,0,-Vr.x,Yr.z,0,-Yr.x,Ms.z,0,-Ms.x,-Vr.y,Vr.x,0,-Yr.y,Yr.x,0,-Ms.y,Ms.x,0];return zf(t,to,io,no,Zl)?($l.crossVectors(Vr,Yr),t=[$l.x,$l.y,$l.z],zf(t,to,io,no,Zl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gr=[new W,new W,new W,new W,new W,new W,new W,new W],Ln=new W,ql=new fn,to=new W,io=new W,no=new W,Vr=new W,Yr=new W,Ms=new W,pa=new W,Zl=new W,$l=new W,vs=new W,Dx=[1,0,0,0,1,0,0,0,1];ei=new W,ec=new Ie,Rx=0,Oi=class extends $n{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xA,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=e!==void 0?Gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$m(e,this.array)}},Ba=class extends Oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ia=class extends Oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},bt=class extends Oi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Bx=new fn,ma=new W,kf=new W,On=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bx.setFromPoints(e).getCenter(i);let n=0;for(let r=0,o=e.length;r<o;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ma,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(kf)),this.expandByPoint(ma.copy(e.center).sub(kf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ix=0,En=new At,Gf=new Bi,ro=new W,hn=new fn,ga=new fn,Xn=new W,tc=new W,ic=new W,Zt=class s extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(px(e)?Ia:Ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return Gf.lookAt(e),Gf.updateMatrix(),this.applyMatrix4(Gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(tc.addVectors(this.boundingBox.min,hn.min),ic.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(tc),this.boundingBox.expandByPoint(ic)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(tc.addVectors(hn.min,ga.min),ic.addVectors(hn.max,ga.max),hn.expandByPoint(tc),hn.expandByPoint(ic)):(hn.expandByPoint(ga.min),hn.expandByPoint(ga.max))}hn.getCenter(i);let n=0;for(let r=0,o=e.count;r<o;r++)Xn.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xn.fromBufferAttribute(a,c),l&&(ro.fromBufferAttribute(e,c),Xn.add(ro)),n=Math.max(n,i.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let S=0;S<i.count;S++)a[S]=new W,l[S]=new W;let h=new W,u=new W,f=new W,A=new Ie,m=new Ie,p=new Ie,d=new W,M=new W;function v(S,b,L){c[S]=c[b]=c[L]=1,h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,L),A.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),p.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(A),p.sub(A);let R=1/(m.x*p.y-p.x*m.y);isFinite(R)&&(d.copy(u).multiplyScalar(p.y).addScaledVector(f,-m.y).multiplyScalar(R),M.copy(f).multiplyScalar(m.x).addScaledVector(u,-p.x).multiplyScalar(R),a[S].add(d),a[b].add(d),a[L].add(d),l[S].add(M),l[b].add(M),l[L].add(M))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let S=0,b=E.length;S<b;++S){let L=E[S],R=L.start,B=L.count;for(let D=R,P=Math.min(e.count,R+B);D<P;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new W,w=new W,y=new W,g=new W;function _(S){y.fromBufferAttribute(n,S),g.copy(y);let b=a[S];x.copy(b),x.sub(y.multiplyScalar(y.dot(b))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),w.crossVectors(g,b);let R=w.dot(l[S])<0?-1:1;o.setXYZW(S,x.x,x.y,x.z,R)}for(let S=0,b=i.count;S<b;++S)c[S]&&_(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Oi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,A=i.count;f<A;f++)i.setXYZ(f,0,0,0);let n=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(e)for(let f=0,A=e.count;f<A;f+=3){let m=e.getX(f+0),p=e.getX(f+1),d=e.getX(f+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,d),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,A=t.count;f<A;f+=3)n.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),A=0,m=0;for(let p=0,d=l.length;p<d;p++){a.isInterleavedBufferAttribute?A=l[p]*a.data.stride+a.offset:A=l[p]*h;for(let M=0;M<h;M++)f[m++]=c[A++]}return new Oi(f,h,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],A=e(f,i);l.push(A)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let A=c[u];h.push(A.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,A=u.length;f<A;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xA,this.updateRanges=[],this.version=0,this.uuid=Ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Li=new W,Ua=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?Gh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Li.fromBufferAttribute(this,t),Li.applyMatrix4(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Li.fromBufferAttribute(this,t),Li.applyNormalMatrix(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Li.fromBufferAttribute(this,t),Li.transformDirection(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Oi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$m(e,this.data.array)}},Hf=new W,Ux=new W,Fx=new at,un=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Hf.subVectors(i,t).cross(Ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Hf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fx.getNormalMatrix(e),n=this.coplanarPoint(Hf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Px=0,er=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Bo,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sA,this.blendDst=oA,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bc,this.stencilZFail=bc,this.stencilZPass=bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=n(e.textures),o=n(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new un().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_o=class extends er{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ma=new W,oo=new W,ao=new W,lo=new Ie,va=new Ie,tg=new At,nc=new W,xa=new W,rc=new W,Kp=new Ie,Qf=new Ie,qp=new Ie,Fa=class extends Bi{constructor(e=new _o){if(super(),this.isSprite=!0,this.type="Sprite",so===void 0){so=new Zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gc(t,5);so.setIndex([0,1,2,0,2,3]),so.setAttribute("position",new Ua(i,3,0,!1)),so.setAttribute("uv",new Ua(i,2,3,!1))}this.geometry=so,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oo.setFromMatrixScale(this.matrixWorld),tg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oo.multiplyScalar(-ao.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;sc(nc.set(-.5,-.5,0),ao,o,oo,n,r),sc(xa.set(.5,-.5,0),ao,o,oo,n,r),sc(rc.set(.5,.5,0),ao,o,oo,n,r),Kp.set(0,0),Qf.set(1,0),qp.set(1,1);let a=e.ray.intersectTriangle(nc,xa,rc,!1,Ma);if(a===null&&(sc(xa.set(-.5,.5,0),ao,o,oo,n,r),Qf.set(0,1),a=e.ray.intersectTriangle(nc,rc,xa,!1,Ma),a===null))return;let l=e.ray.origin.distanceTo(Ma);l<e.near||l>e.far||t.push({distance:l,point:Ma.clone(),uv:xo.getInterpolation(Ma,nc,xa,rc,Kp,Qf,qp,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Mr=new W,Vf=new W,oc=new W,ac=new W,Pa=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Vf.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),ac.copy(this.origin).sub(Vf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oc),a=ac.dot(this.direction),l=-ac.dot(oc),c=ac.lengthSq(),h=Math.abs(1-o*o),u,f,A,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let p=1/h;u*=p,f*=p,A=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),A=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),A=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),A=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),A=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),A=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),A=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Vf).addScaledVector(oc,f),A}intersectSphere(e,t){if(e.radius<0)return null;Mr.subVectors(e.center,this.origin);let i=Mr.dot(this.direction),n=Mr.dot(Mr)-i*i,r=e.radius*e.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,A=e.z-o.z,m=t.x-o.x,p=t.y-o.y,d=t.z-o.z,M=i.x-o.x,v=i.y-o.y,E=i.z-o.z,x=Math.abs(l),w=Math.abs(c),y=Math.abs(h),g,_,S,b,L,R,B,D,P,O,H,j;if(x>=w&&x>=y?(S=l,R=u,P=m,j=M,l>=0?(g=c,_=h,b=f,L=A,B=p,D=d,O=v,H=E):(g=h,_=c,b=A,L=f,B=d,D=p,O=E,H=v)):w>=y?(S=c,R=f,P=p,j=v,c>=0?(g=h,_=l,b=A,L=u,B=d,D=m,O=E,H=M):(g=l,_=h,b=u,L=A,B=m,D=d,O=M,H=E)):(S=h,R=A,P=d,j=E,h>=0?(g=l,_=c,b=u,L=f,B=m,D=p,O=M,H=v):(g=c,_=l,b=f,L=u,B=p,D=m,O=v,H=M)),S===0)return null;let G=g/S,z=_/S,I=1/S,U=b-G*R,Y=L-z*R,N=B-G*P,V=D-z*P,Z=O-G*j,K=H-z*j,q=Z*V-K*N,de=U*K-Y*Z,Be=N*Y-V*U;if(n){if(q<0||de<0||Be<0)return null}else if((q<0||de<0||Be<0)&&(q>0||de>0||Be>0))return null;let ue=q+de+Be;if(ue===0)return null;let pe=I*(q*R+de*P+Be*j);return(ue>0?pe<0:pe>0)?null:this.at(pe/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ii=class extends er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=aA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zp=new At,xs=new Pa,lc=new On,$p=new W,cc=new W,hc=new W,uc=new W,em=new W,tm=new W,im=new W,fc=new Ie,Ac=new Ie,dc=new Ie,Yf=new St,pc=new St,nm=new W,mc=new W,ke=class extends Bi{constructor(e=new Zt,t=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,r=n.attributes[e],o=n.morphAttributes[e],a=n.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){pc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Yf.fromBufferAttribute(o[c],t),a?pc.addScaledVector(Yf,u):pc.addScaledVector(Yf.sub(i),u))}i.add(pc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(lc.containsPoint(xs.origin)===!1&&(xs.intersectSphere(lc,$p)===null||xs.origin.distanceToSquared($p)>(e.far-e.near)**2))&&(Zp.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Zp),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,A=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,p=f.length;m<p;m++){let d=f[m],M=o[d.materialIndex],v=Math.max(d.start,A.start),E=Math.min(a.count,Math.min(d.start+d.count,A.start+A.count));for(let x=v,w=E;x<w;x+=3){let y=a.getX(x),g=a.getX(x+1),_=a.getX(x+2);n=gc(this,M,e,i,c,h,u,y,g,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=d.materialIndex,t.push(n))}}else{let m=Math.max(0,A.start),p=Math.min(a.count,A.start+A.count);for(let d=m,M=p;d<M;d+=3){let v=a.getX(d),E=a.getX(d+1),x=a.getX(d+2);n=gc(this,o,e,i,c,h,u,v,E,x),n&&(n.faceIndex=Math.floor(d/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,p=f.length;m<p;m++){let d=f[m],M=o[d.materialIndex],v=Math.max(d.start,A.start),E=Math.min(l.count,Math.min(d.start+d.count,A.start+A.count));for(let x=v,w=E;x<w;x+=3){let y=x,g=x+1,_=x+2;n=gc(this,M,e,i,c,h,u,y,g,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=d.materialIndex,t.push(n))}}else{let m=Math.max(0,A.start),p=Math.min(l.count,A.start+A.count);for(let d=m,M=p;d<M;d+=3){let v=d,E=d+1,x=d+2;n=gc(this,o,e,i,c,h,u,v,E,x),n&&(n.faceIndex=Math.floor(d/3),t.push(n))}}}};Eo=class extends si{constructor(e=null,t=1,i=1,n,r,o,a,l,c=Vt,h=Vt,u,f){super(null,o,a,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tr=class extends Oi{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},co=new At,rm=new At,Mc=[],sm=new fn,Lx=new At,_a=new ke,Ea=new On,Na=class extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,co),sm.copy(e.boundingBox).applyMatrix4(co),this.boundingBox.union(sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,co),Ea.copy(e.boundingSphere).applyMatrix4(co),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),e.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,co),rm.multiplyMatrices(i,co),_a.matrixWorld=rm,_a.raycast(e,Mc);for(let o=0,a=Mc.length;o<a;o++){let l=Mc[o];l.instanceId=r,l.object=this,t.push(l)}Mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Eo(new Float32Array(n*this.count),n,this.count,sh,qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new On,Ox=new Ie(.5,.5),vc=new W,Xr=class{constructor(e=new un,t=new un,i=new un,n=new un,r=new un,o=new un){this.planes=[e,t,i,n,r,o]}set(e,t,i,n,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yn,i=!1){let n=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],A=r[7],m=r[8],p=r[9],d=r[10],M=r[11],v=r[12],E=r[13],x=r[14],w=r[15];if(n[0].setComponents(c-o,A-h,M-m,w-v).normalize(),n[1].setComponents(c+o,A+h,M+m,w+v).normalize(),n[2].setComponents(c+a,A+u,M+p,w+E).normalize(),n[3].setComponents(c-a,A-u,M-p,w-E).normalize(),i)n[4].setComponents(l,f,d,x).normalize(),n[5].setComponents(c-l,A-f,M-d,w-x).normalize();else if(n[4].setComponents(c-l,A-f,M-d,w-x).normalize(),t===yn)n[5].setComponents(c+l,A+f,M+d,w+x).normalize();else if(t===mo)n[5].setComponents(l,f,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=Ox.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(vc.x=n.normal.x>0?e.max.x:e.min.x,vc.y=n.normal.y>0?e.max.y:e.min.y,vc.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},om=new At,Hc=class s{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];om.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Xr),i[n].setFromProjectionMatrix(om,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Xr),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}},yo=class extends er{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},am=new At,qf=new Pa,xc=new On,_c=new W,La=class extends Bi{constructor(e=new Zt,t=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(n),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;am.copy(n).invert(),qf.copy(e.ray).applyMatrix4(am);let a=r/n.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),A=Math.min(c.count,o.start+o.count);for(let m=f,p=A;m<p;m++){let d=c.getX(m);_c.fromBufferAttribute(u,d),lm(_c,d,l,n,e,t,this)}}else{let f=Math.max(0,o.start),A=Math.min(u.count,o.start+o.count);for(let m=f,p=A;m<p;m++)_c.fromBufferAttribute(u,m),lm(_c,m,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Oa=class extends si{constructor(e=[],t=yr,i,n,r,o,a,l,c,h){super(e,t,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends si{constructor(e,t,i,n,r,o,a,l,c){super(e,t,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_r=class extends si{constructor(e,t,i=Gn,n,r,o,a=Vt,l=Vt,c,h=Zn,u=1){if(h!==Zn&&h!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ka=class extends _r{constructor(e,t=Gn,i=yr,n,r,o=Vt,a=Vt,l,c=Zn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ga=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class s extends Zt{constructor(e=1,t=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,A=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,n,o,2),m("x","z","y",1,-1,e,i,-t,n,o,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function m(p,d,M,v,E,x,w,y,g,_,S){let b=x/g,L=w/_,R=x/2,B=w/2,D=y/2,P=g+1,O=_+1,H=0,j=0,G=new W;for(let z=0;z<O;z++){let I=z*L-B;for(let U=0;U<P;U++){let Y=U*b-R;G[p]=Y*v,G[d]=I*E,G[M]=D,c.push(G.x,G.y,G.z),G[p]=0,G[d]=0,G[M]=y>0?1:-1,h.push(G.x,G.y,G.z),u.push(U/g),u.push(1-z/_),H+=1}}for(let z=0;z<_;z++)for(let I=0;I<g;I++){let U=f+I+P*z,Y=f+I+P*(z+1),N=f+(I+1)+P*(z+1),V=f+(I+1)+P*z;l.push(U,Y,V),l.push(Y,N,V),j+=6}a.addGroup(A,j,S),A+=j,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ha=class s extends Zt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new W,h=new Ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let A=i+u/t*n;c.x=e*Math.cos(A),c.y=e*Math.sin(A),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oi=class s extends Zt{constructor(e=1,t=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],A=[],m=0,p=[],d=i/2,M=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(A,2));function v(){let x=new W,w=new W,y=0,g=(t-e)/i;for(let _=0;_<=r;_++){let S=[],b=_/r,L=b*(t-e)+e;for(let R=0;R<=n;R++){let B=R/n,D=B*l+a,P=Math.sin(D),O=Math.cos(D);w.x=L*P,w.y=-b*i+d,w.z=L*O,u.push(w.x,w.y,w.z),x.set(P,g,O).normalize(),f.push(x.x,x.y,x.z),A.push(B,1-b),S.push(m++)}p.push(S)}for(let _=0;_<n;_++)for(let S=0;S<r;S++){let b=p[S][_],L=p[S+1][_],R=p[S+1][_+1],B=p[S][_+1];(e>0||S!==0)&&(h.push(b,L,B),y+=3),(t>0||S!==r-1)&&(h.push(L,R,B),y+=3)}c.addGroup(M,y,0),M+=y}function E(x){let w=m,y=new Ie,g=new W,_=0,S=x===!0?e:t,b=x===!0?1:-1;for(let R=1;R<=n;R++)u.push(0,d*b,0),f.push(0,b,0),A.push(.5,.5),m++;let L=m;for(let R=0;R<=n;R++){let D=R/n*l+a,P=Math.cos(D),O=Math.sin(D);g.x=S*O,g.y=d*b,g.z=S*P,u.push(g.x,g.y,g.z),f.push(0,b,0),y.x=P*.5+.5,y.y=O*.5*b+.5,A.push(y.x,y.y),m++}for(let R=0;R<n;R++){let B=w+R,D=L+R;x===!0?h.push(D,D+1,B):h.push(D+1,D,B),_+=3}c.addGroup(M,_,x===!0?1:2),M+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class s extends Zt{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ft(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new W,f=new Ie,A=new W,m=new W,p=new W,d=0,M=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:d=e[v+1].x-e[v].x,M=e[v+1].y-e[v].y,A.x=M*1,A.y=-d,A.z=M*0,p.copy(A),A.normalize(),l.push(A.x,A.y,A.z);break;case e.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:d=e[v+1].x-e[v].x,M=e[v+1].y-e[v].y,A.x=M*1,A.y=-d,A.z=M*0,m.copy(A),A.x+=p.x,A.y+=p.y,A.z+=p.z,A.normalize(),l.push(A.x,A.y,A.z),p.copy(m)}for(let v=0;v<=t;v++){let E=i+v*h*n,x=Math.sin(E),w=Math.cos(E);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*x,u.y=e[y].y,u.z=e[y].x*w,o.push(u.x,u.y,u.z),f.x=v/t,f.y=y/(e.length-1),a.push(f.x,f.y);let g=l[3*y+0]*x,_=l[3*y+1],S=l[3*y+0]*w;c.push(g,_,S)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let x=E+v*e.length,w=x,y=x+e.length,g=x+e.length+1,_=x+1;r.push(w,y,_),r.push(g,_,y)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},ai=class s extends Zt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=e/a,f=t/l,A=[],m=[],p=[],d=[];for(let M=0;M<h;M++){let v=M*f-o;for(let E=0;E<c;E++){let x=E*u-r;m.push(x,-v,0),p.push(0,0,1),d.push(E/a),d.push(1-M/l)}}for(let M=0;M<l;M++)for(let v=0;v<a;v++){let E=v+c*M,x=v+c*(M+1),w=v+1+c*(M+1),y=v+1+c*M;A.push(E,x,y),A.push(x,w,y)}this.setIndex(A),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},zn=class s extends Zt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new W,f=new W,A=[],m=[],p=[],d=[];for(let M=0;M<=i;M++){let v=[],E=M/i,x=o+E*a,w=e*Math.cos(x),y=Math.sqrt(e*e-w*w),g=0;M===0&&o===0?g=.5/t:M===i&&l===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let S=_/t,b=n+S*r;u.x=-y*Math.cos(b),u.y=w,u.z=y*Math.sin(b),m.push(u.x,u.y,u.z),f.copy(u).normalize(),p.push(f.x,f.y,f.z),d.push(S+g,1-E),v.push(c++)}h.push(v)}for(let M=0;M<i;M++)for(let v=0;v<t;v++){let E=h[M][v+1],x=h[M][v],w=h[M+1][v],y=h[M+1][v+1];(M!==0||o>0)&&A.push(E,x,y),(M!==i-1||l<Math.PI)&&A.push(x,w,y)}this.setIndex(A),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};dn={clone:Rs,merge:Ui},kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"v3":this.uniforms[i].value=new W().fromArray(n.value);break;case"v4":this.uniforms[i].value=new St().fromArray(n.value);break;case"m3":this.uniforms[i].value=new at().fromArray(n.value);break;case"m4":this.uniforms[i].value=new At().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wo=class extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pi=class extends er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zh,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends pi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},So=class extends er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},To=class extends er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};jr=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];e:{t:{let o;i:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=t[++i],e<n)break t}o=t.length;break i}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break t}o=i,i=0;break i}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let o=0;o!==n;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends jr{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xf,endingEnd:Xf}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,o=e+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case jf:r=e,a=2*t-i;break;case Kf:r=n.length-2,a=t+n[r]-n[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jf:o=e,l=2*i-t;break;case Kf:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,A=this._weightNext,m=(i-t)/(n-t),p=m*m,d=p*m,M=-f*d+2*f*p-f*m,v=(1+f)*d+(-1.5-2*f)*p+(-.5+f)*m+1,E=(-1-A)*d+(1.5+A)*p+.5*m,x=A*d-A*p;for(let w=0;w!==a;++w)r[w]=M*o[h+w]+v*o[c+w]+E*o[l+w]+x*o[u+w];return r}},Vc=class extends jr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(n-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Yc=class extends jr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Wc=class extends jr{interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(n-t),p=1-m;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*m;return r}let f=a*2,A=e-1;for(let m=0;m!==a;++m){let p=o[c+m],d=o[l+m],M=A*f+m*2,v=u[M],E=u[M+1],x=e*f+m*2,w=h[x],y=h[x+1],g=Qx(i,t,v,w,n);r[m]=ig(g,p,E,y,d)}return r}};An=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Ec(e.settings)&&(i.settings={inTangents:ho(e.settings.inTangents,Array),outTangents:ho(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Nc:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case Jf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ot("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Nc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return Jf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Ec(this.settings)&&(hm(this.settings.inTangents,e),hm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Ec(this.settings)&&(um(this.settings.inTangents,e),um(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&gx(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(n)l=!0;else{let u=a*i,f=u-i,A=u+i;for(let m=0;m!==i;++m){let p=t[u+m];if(p!==t[f+m]||p!==t[A+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let A=0;A!==i;++A)t[f+A]=t[u+A]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ec(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Nc;Kr=class extends An{constructor(e,t,i){super(e,t,i)}};Kr.prototype.ValueTypeName="bool";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=ya;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;Jc=class extends An{constructor(e,t,i,n){super(e,t,i,n)}};Jc.prototype.ValueTypeName="color";Xc=class extends An{constructor(e,t,i,n){super(e,t,i,n)}};Xc.prototype.ValueTypeName="number";jc=class extends jr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},Va=class extends An{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;qr=class extends An{constructor(e,t,i){super(e,t,i)}};qr.prototype.ValueTypeName="string";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=ya;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;Kc=class extends An{constructor(e,t,i,n){super(e,t,i,n)}};Kc.prototype.ValueTypeName="vector";qc=class{constructor(e,t,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let A=c[u],m=c[u+1];if(A.global&&(A.lastIndex=0),A.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ng=new qc,Zc=class{constructor(e){this.manager=e!==void 0?e:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";bo=class extends Bi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ya=class extends bo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wf=new At,fm=new W,Am=new W,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Ki,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fm.setFromMatrixPosition(e.matrixWorld),t.position.copy(fm),Am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Am),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Wf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===mo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yc=new W,wc=new Ei,jn=new W,Ja=class extends Bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yc,wc,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,wc,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(yc,wc,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,wc,jn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Wr=new W,dm=new Ie,pm=new Ie,_i=class extends Ja{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ef*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(Ef*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z)}getViewSize(e,t){return this.getViewBounds(e,dm,pm),t.subVectors(pm,dm)}setViewOffset(e,t,i,n,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ef*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zf=class extends Wa{constructor(){super(new _i(90,1,.5,500)),this.isPointLightShadow=!0}},Xa=class extends bo{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Zf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Es=class extends Ja{constructor(e=-1,t=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$f=class extends Wa{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Co=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bi.DEFAULT_UP),this.updateMatrix(),this.target=new Bi,this.shadow=new $f}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ys=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},uo=-90,fo=1,Do=class extends Bi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new _i(uo,fo,e,t);n.layers=this.layers,this.add(n);let r=new _i(uo,fo,e,t);r.layers=this.layers,this.add(r);let o=new _i(uo,fo,e,t);o.layers=this.layers,this.add(o);let a=new _i(uo,fo,e,t);a.layers=this.layers,this.add(a);let l=new _i(uo,fo,e,t);l.layers=this.layers,this.add(l);let c=new _i(uo,fo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=p,e.setRenderTarget(i,5,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,A),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$c=class extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ja=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Vx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};yA="\\[\\]\\.:\\/",Yx=new RegExp("["+yA+"]","g"),wA="[^"+yA+"]",Wx="[^"+yA.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",wA),Xx=/(WCOD+)?/.source.replace("WCOD",Wx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wA),Kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wA),qx=new RegExp("^"+Jx+Xx+jx+Kx+"$"),Zx=["material","materials","bones","map"],Sc=["__proto__","constructor","prototype"],eA=class{constructor(e,t,i){let n=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yx,"")}static parseTrackName(e){let t=qx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Zx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sc.includes(i)||Sc.includes(t.objectIndex)||Sc.includes(n)||Sc.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=eA;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];TT=new Float32Array(1),RA=class RA{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};RA.prototype.isMatrix2=!0;tA=RA;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Sg(){let s=null,e=!1,t=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function r_(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,A=s.createBuffer();s.bindBuffer(c,A),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:A,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(n);let A=0;for(let m=1;m<f.length;m++){let p=f[A],d=f[m];d.start<=p.start+p.count+1?p.count=Math.max(p.count,d.start+d.count-p.start):(++A,f[A]=d)}f.length=A+1;for(let m=0,p=f.length;m<p;m++){let d=f[m];s.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function Yh(s,e,t){return new Al(s,{minFilter:bs,generateMipmaps:e,type:li,colorSpace:wa,depthBuffer:t})}function Po(s,e,t){return new vt({name:s,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Xt,blending:Er,depthTest:!1,depthWrite:!1})}function rg(s){return Po(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sg(s){return Po(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function kE(){return Po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function HE(s,e,t,i,n,r){let o=new Re(0),a=n===!0?0:1,l,c,h=null,u=0,f=null,A=new WeakMap,m=null;function p(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let g=y.mapping;(g===yr||g===Zr||g===il||g===nl)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(w):y=e.get(y)}return y}function d(w){let y=w.background,g=A.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},A.set(w,g));let _=w.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==_){let S=y.image;if(!(S&&(y.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;m===null&&(m=new FA(s)),g.renderTarget=m.fromTexture(y,_,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function M(w){let y=!1,g=p(w);g===null?E(o,a):g&&g.isColor&&(E(g,1),y=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,y){let g=p(y);g&&g.isCubeTexture?(c===void 0&&(c=new ke(new ti(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Rs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(GE.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tg),c.material.toneMapped=ut.getTransfer(g.colorSpace)!==wt,(h!==g||u!==g.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ke(new ai(2,2),new vt({name:"BackgroundMaterial",uniforms:Rs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(g.colorSpace)!==wt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,y){w.getRGB(Hh,EA(s)),t.buffers.color.setClear(Hh.r,Hh.g,Hh.b,y,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:M,addToRenderList:v,dispose:x}}function QE(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(L,R,B,D,P){let O=!1,H=u(L,D,B,R);r!==H&&(r=H,c(r.object)),O=A(L,D,B,P),O&&m(L,D,B,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(L,R,B,D),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,R,B,D){let P=D.wireframe===!0,O=i[R.id];O===void 0&&(O={},i[R.id]=O);let H=L.isInstancedMesh===!0?L.id:0,j=O[H];j===void 0&&(j={},O[H]=j);let G=j[B.id];G===void 0&&(G={},j[B.id]=G);let z=G[P];return z===void 0&&(z=f(l()),G[P]=z),z}function f(L){let R=[],B=[],D=[];for(let P=0;P<t;P++)R[P]=0,B[P]=0,D[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:D,object:L,attributes:{},index:null}}function A(L,R,B,D){let P=r.attributes,O=R.attributes,H=0,j=B.getAttributes();for(let G in j)if(j[G].location>=0){let I=P[G],U=O[G];if(U===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(U=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(U=L.instanceColor)),I===void 0||I.attribute!==U||U&&I.data!==U.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function m(L,R,B,D){let P={},O=R.attributes,H=0,j=B.getAttributes();for(let G in j)if(j[G].location>=0){let I=O[G];I===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(I=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(I=L.instanceColor));let U={};U.attribute=I,I&&I.data&&(U.data=I.data),P[G]=U,H++}r.attributes=P,r.attributesNum=H,r.index=D}function p(){let L=r.newAttributes;for(let R=0,B=L.length;R<B;R++)L[R]=0}function d(L){M(L,0)}function M(L,R){let B=r.newAttributes,D=r.enabledAttributes,P=r.attributeDivisors;B[L]=1,D[L]===0&&(s.enableVertexAttribArray(L),D[L]=1),P[L]!==R&&(s.vertexAttribDivisor(L,R),P[L]=R)}function v(){let L=r.newAttributes,R=r.enabledAttributes;for(let B=0,D=R.length;B<D;B++)R[B]!==L[B]&&(s.disableVertexAttribArray(B),R[B]=0)}function E(L,R,B,D,P,O,H){H===!0?s.vertexAttribIPointer(L,R,B,P,O):s.vertexAttribPointer(L,R,B,D,P,O)}function x(L,R,B,D){p();let P=D.attributes,O=B.getAttributes(),H=R.defaultAttributeValues;for(let j in O){let G=O[j];if(G.location>=0){let z=P[j];if(z===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(z=L.instanceColor)),z!==void 0){let I=z.normalized,U=z.itemSize,Y=e.get(z);if(Y===void 0)continue;let N=Y.buffer,V=Y.type,Z=Y.bytesPerElement,K=V===s.INT||V===s.UNSIGNED_INT||z.gpuType===ih;if(z.isInterleavedBufferAttribute){let q=z.data,de=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Be=z.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)M(G.location+ue,q.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ue=0;ue<G.locationSize;ue++)d(G.location+ue);s.bindBuffer(s.ARRAY_BUFFER,N);for(let ue=0;ue<G.locationSize;ue++)E(G.location+ue,U/G.locationSize,V,I,de*Z,(Be+U/G.locationSize*ue)*Z,K)}else{if(z.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)M(G.location+q,z.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let q=0;q<G.locationSize;q++)d(G.location+q);s.bindBuffer(s.ARRAY_BUFFER,N);for(let q=0;q<G.locationSize;q++)E(G.location+q,U/G.locationSize,V,I,U*Z,U/G.locationSize*q*Z,K)}}else if(H!==void 0){let I=H[j];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(G.location,I);break;case 3:s.vertexAttrib3fv(G.location,I);break;case 4:s.vertexAttrib4fv(G.location,I);break;default:s.vertexAttrib1fv(G.location,I)}}}}v()}function w(){S();for(let L in i){let R=i[L];for(let B in R){let D=R[B];for(let P in D){let O=D[P];for(let H in O)h(O[H].object),delete O[H];delete D[P]}}delete i[L]}}function y(L){if(i[L.id]===void 0)return;let R=i[L.id];for(let B in R){let D=R[B];for(let P in D){let O=D[P];for(let H in O)h(O[H].object),delete O[H];delete D[P]}}delete i[L.id]}function g(L){for(let R in i){let B=i[R];for(let D in B){let P=B[D];if(P[L.id]===void 0)continue;let O=P[L.id];for(let H in O)h(O[H].object),delete O[H];delete P[L.id]}}}function _(L){for(let R in i){let B=i[R],D=L.isInstancedMesh===!0?L.id:0,P=B[D];if(P!==void 0){for(let O in P){let H=P[O];for(let j in H)h(H[j].object),delete H[j];delete P[O]}delete B[D],Object.keys(B).length===0&&delete i[R]}}}function S(){b(),o=!0,r!==n&&(r=n,c(r.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:S,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:p,enableAttribute:d,disableUnusedAttributes:v}}function VE(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let A=0;A<h;A++)f+=c[A];t.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function YE(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(g){return!(g!==Tn&&i.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let _=g===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Ki&&g!==qi&&!_&&i.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let A=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),M=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:A,maxVertexTextures:m,maxTextureSize:p,maxCubemapSize:d,maxAttributes:M,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:x,maxSamples:w,samples:y}}function WE(s){let e=this,t=null,i=0,n=!1,r=!1,o=new un,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let A=u.length!==0||f||i!==0||n;return n=f,i=u.length,A},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,A){let m=u.clippingPlanes,p=u.clipIntersection,d=u.clipShadows,M=s.get(u);if(!n||m===null||m.length===0||r&&!d)r?h(null):c();else{let v=r?0:i,E=v*4,x=M.clippingState||null;l.value=x,x=h(m,f,E,A);for(let w=0;w!==E;++w)x[w]=t[w];M.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,A,m){let p=u!==null?u.length:0,d=null;if(p!==0){if(d=l.value,m!==!0||d===null){let M=A+p*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<M)&&(d=new Float32Array(M));for(let E=0,x=A;E!==p;++E,x+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(d,x),d[x+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,d}}function ZE(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bg}u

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
	`)}function $E(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cg}},`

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
	`)}function ey(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${XE}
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
	`)}function ty(s){let e=new WeakMap,t=new WeakMap,i=null;function n(f,A=!1){return f==null?null:A?o(f):r(f)}function r(f){if(f&&f.isTexture){let A=f.mapping;if(A===il||A===nl)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let p=new Al(m.height);return p.fromEquirectangularTexture(s,f),e.set(f,p),f.addEventListener("dispose",c),a(p.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let A=f.mapping,m=A===il||A===nl,p=A===yr||A===Zr;if(m||p){let d=t.get(f),M=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==M)return i===null&&(i=new Fo(s)),d=m?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let v=f.image;return m&&v&&v.height>0||p&&v&&l(v)?(i===null&&(i=new Fo(s)),d=m?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,A){return A===il?f.mapping=yr:A===nl&&(f.mapping=Zr),f}function l(f){let A=0,m=6;for(let p=0;p<m;p++)f[p]!==void 0&&A++;return A===m}function c(f){let A=f.target;A.removeEventListener("dispose",c);let m=e.get(A);m!==void 0&&(e.delete(A),m.dispose())}function h(f){let A=f.target;A.removeEventListener("dispose",h);let m=t.get(A);m!==void 0&&(t.delete(A),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function iy(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&wn("WebGLRenderer: "+i+" extension not supported."),n}}}function ny(s,e,t,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let p=r.get(m);p&&(e.remove(p),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,p){return n[p.id]!==void 0||(p.addEventListener("dispose",a),n[p.id]=new WeakRef(p),o.register(p,p.id,p),t.memory.geometries++),p}function h(m){let p=m.attributes;for(let d in p)e.update(p[d],s.ARRAY_BUFFER)}function u(m){let p=m.index,d=m.attributes.position,M=0;if(d===void 0)return;let v=p!==null?p.count:d.count-1,E=d.count>=65535?Ia:Ba,x=new E(Math.ceil(v/3)*6,1),w=x.array;if(p!==null){let g=p.array;M=p.version;for(let _=0,S=0;_<v;_+=3){let b=g[_+0],L=g[_+1],R=g[_+2];w[S++]=b,w[S++]=L,w[S++]=L,w[S++]=R,w[S++]=R,w[S++]=b}}else{M=d.version;for(let g=0,_=0;g<v;g+=3){let S=g+0,b=g+1,L=g+2;w[_++]=S,w[_++]=b,w[_++]=b,w[_++]=L,w[_++]=L,w[_++]=S}}x.version=M;let y=r.get(m);y&&e.remove(y),r.set(m,x)}function f(m){let p=r.get(m);if(p){let d=m.index;d!==null&&p.version<d.version&&u(m)}else u(m);return r.get(m)}function A(){for(let m in n){let p=n[m].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:f,dispose:A}}function ry(s,e,t){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,A){A!==0&&(s.drawElementsInstanced(i,f,r,u*o,A),t.update(f,i,A))}function h(u,f,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,A);let p=0;for(let d=0;d<A;d++)p+=f[d];t.update(p,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function oy(s,e,t){let i=new WeakMap,n=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let A=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;A===!0&&(E=1),m===!0&&(E=2),p===!0&&(E=3);let x=a.attributes.position.count*E,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let y=new Float32Array(x*w*4*u),g=new Ca(y,x,w,u);g.type=qi,g.needsUpdate=!0;let _=E*4;for(let b=0;b<u;b++){let L=d[b],R=M[b],B=v[b],D=x*w*4*b;for(let P=0;P<L.count;P++){let O=P*_;A===!0&&(n.fromBufferAttribute(L,P),y[D+O+0]=n.x,y[D+O+1]=n.y,y[D+O+2]=n.z,y[D+O+3]=0),m===!0&&(n.fromBufferAttribute(R,P),y[D+O+4]=n.x,y[D+O+5]=n.y,y[D+O+6]=n.z,y[D+O+7]=0),p===!0&&(n.fromBufferAttribute(B,P),y[D+O+8]=n.x,y[D+O+9]=n.y,y[D+O+10]=n.z,y[D+O+11]=B.itemSize===4?n.w:1)}}f={count:u,texture:g,size:new Ie(x,w)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let A=0;for(let p=0;p<c.length;p++)A+=c[p];let m=a.morphTargetsRelative?1:1-A;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ay(s,e,t,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let A=c.skeleton;r.get(A)!==h&&(A.update(),r.set(A,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function cy(s,e,t,i,n,r){let o=new qt(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Zt;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let u=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ke(h,u),A=new Es(-1,1,1,-1,0,1),m=null,p=null,d=!1,M,v=null,E=[],x=!1,w=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let _=0;_<E.length;_++){let S=E[_];S.setSize&&S.setSize(y,g)}},this.setEffects=function(y){E=y,x=E.length>0&&E[0].isRenderPass===!0;let g=o.width,_=o.height;E.length>0&&a===null&&(a=new qt(g,_,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new qt(g,_,{type:li,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&E.some(b=>b.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new _r(g,_),r===!0&&(c.format=nr,c.type=Cs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let b=0;b<E.length;b++){let L=E[b];L.setSize&&L.setSize(g,_),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,g){if(d||y.toneMapping===ir&&E.length===0)return!1;if(v=g,g!==null){let _=g.width,S=g.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return x===!1&&y.setRenderTarget(o),M=y.toneMapping,y.toneMapping=ir,!0},this.hasRenderPass=function(){return x},this.end=function(y){y.toneMapping=M,d=!0;let g=performance.now(),_=(g-w)/1e3;w=g;let S=o,b=a;for(let L=0;L<E.length;L++){let R=E[L];R.enabled!==!1&&(R.render(y,b,S,_),R.needsSwap!==!1&&(S=b,b=b===a?l:a))}if(m!==y.outputColorSpace||p!==y.toneMapping){m=y.outputColorSpace,p=y.toneMapping,u.defines={},ut.getTransfer(m)===wt&&(u.defines.SRGB_TRANSFER="");let L=ly[p];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(v),y.render(f,A),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function No(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=lg[n];if(r===void 0&&(r=new Float32Array(n),lg[n]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function ci(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function hi(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Jh(s,e){let t=cg[e];t===void 0&&(t=new Int32Array(e),cg[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function hy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ci(t,e))return;s.uniform2fv(this.addr,e),hi(t,e)}}function fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ci(t,e))return;s.uniform3fv(this.addr,e),hi(t,e)}}function Ay(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ci(t,e))return;s.uniform4fv(this.addr,e),hi(t,e)}}function dy(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(ci(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hi(t,e)}else{if(ci(t,i))return;fg.set(i),s.uniformMatrix2fv(this.addr,!1,fg),hi(t,i)}}function py(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(ci(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hi(t,e)}else{if(ci(t,i))return;ug.set(i),s.uniformMatrix3fv(this.addr,!1,ug),hi(t,i)}}function my(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(ci(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hi(t,e)}else{if(ci(t,i))return;hg.set(i),s.uniformMatrix4fv(this.addr,!1,hg),hi(t,i)}}function gy(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function My(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ci(t,e))return;s.uniform2iv(this.addr,e),hi(t,e)}}function vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ci(t,e))return;s.uniform3iv(this.addr,e),hi(t,e)}}function xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ci(t,e))return;s.uniform4iv(this.addr,e),hi(t,e)}}function _y(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ci(t,e))return;s.uniform2uiv(this.addr,e),hi(t,e)}}function yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ci(t,e))return;s.uniform3uiv(this.addr,e),hi(t,e)}}function wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ci(t,e))return;s.uniform4uiv(this.addr,e),hi(t,e)}}function Xh(s){return s.version===0&&(s.compareFunction=vA,s.needsUpdate=!0),s}function Sy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Xh(Rg):r=Dg,t.setTexture2D(e||r,n)}function Ty(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Ug,n)}function by(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Xh(Bg):r=Fg,t.setTextureCube(e||r,n)}function Cy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Ig,n)}function Dy(s){switch(s){case 5126:return hy;case 35664:return uy;case 35665:return fy;case 35666:return Ay;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return My;case 35668:case 35672:return vy;case 35669:case 35673:return xy;case 5125:return _y;case 36294:return Ey;case 36295:return yy;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Cy}}function Ry(s,e){s.uniform1fv(this.addr,e)}function By(s,e){let t=No(e,this.size,2);s.uniform2fv(this.addr,t)}function Iy(s,e){let t=No(e,this.size,3);s.uniform3fv(this.addr,t)}function Uy(s,e){let t=No(e,this.size,4);s.uniform4fv(this.addr,t)}function Fy(s,e){let t=No(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Py(s,e){let t=No(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ny(s,e){let t=No(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ly(s,e){s.uniform1iv(this.addr,e)}function Oy(s,e){s.uniform2iv(this.addr,e)}function zy(s,e){s.uniform3iv(this.addr,e)}function ky(s,e){s.uniform4iv(this.addr,e)}function Gy(s,e){s.uniform1uiv(this.addr,e)}function Hy(s,e){s.uniform2uiv(this.addr,e)}function Qy(s,e){s.uniform3uiv(this.addr,e)}function Vy(s,e){s.uniform4uiv(this.addr,e)}function Yy(s,e,t){let i=this.cache,n=e.length,r=Jh(t,n);ci(i,r)||(s.uniform1iv(this.addr,r),hi(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Xh(Rg):o=Dg;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,r[a])}function Wy(s,e,t){let i=this.cache,n=e.length,r=Jh(t,n);ci(i,r)||(s.uniform1iv(this.addr,r),hi(i,r));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||Ug,r[o])}function Jy(s,e,t){let i=this.cache,n=e.length,r=Jh(t,n);ci(i,r)||(s.uniform1iv(this.addr,r),hi(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Xh(Bg):o=Fg;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,r[a])}function Xy(s,e,t){let i=this.cache,n=e.length,r=Jh(t,n);ci(i,r)||(s.uniform1iv(this.addr,r),hi(i,r));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||Ig,r[o])}function jy(s){switch(s){case 5126:return Ry;case 35664:return By;case 35665:return Iy;case 35666:return Uy;case 35674:return Fy;case 35675:return Py;case 35676:return Ny;case 5124:case 35670:return Ly;case 35667:case 35671:return Oy;case 35668:case 35672:return zy;case 35669:case 35673:return ky;case 5125:return Gy;case 36294:return Hy;case 36295:return Qy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return Xy}}function Ag(s,e){s.seq.push(e),s.map[e.id]=e}function Ky(s,e,t){let i=s.name,n=i.length;for(IA.lastIndex=0;;){let r=IA.exec(i),o=IA.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Ag(t,c===void 0?new PA(a,s,e):new NA(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new LA(a),Ag(t,u)),t=u}}}function dg(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}function $y(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function ew(s){ut._getMatrix(pg,ut.workingColorSpace,s);let e=`mat3( ${pg.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case Sa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function mg(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$y(s.getShaderSource(e),a)}else return r}function tw(s,e){let t=ew(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function nw(s,e){let t=iw[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function rw(){ut.getLuminanceCoefficients(Qh);let s=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function ow(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function aw(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function fl(s){return s!==""}function gg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function OA(s){return s.replace(lw,cw)}function cw(s,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return OA(t)}function vg(s){return s.replace(hw,uw)}function uw(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function xg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Aw(s){return fw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function pw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":dw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function gw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":mw[s.combine]||"ENVMAP_BLENDING_NONE"}function Mw(s,e,t,i){let n=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Aw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pw(t),u=gw(t),f=sw(t),A=ow(r),m=n.createProgram(),p,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(fl).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(fl).join(`
`),d.length>0&&(d+=`
`)):(p=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),d=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?ct.tonemapping_pars_fragment:"",t.toneMapping!==ir?nw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,tw("linearToOutputTexel",t.outputColorSpace),rw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fl).join(`
`)),o=OA(o),o=gg(o,t),o=Mg(o,t),a=OA(a),a=gg(a,t),a=Mg(a,t),o=vg(o),a=vg(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===_A?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_A?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=M+p+o,E=M+d+a,x=dg(n,n.VERTEX_SHADER,v),w=dg(n,n.FRAGMENT_SHADER,E);n.attachShader(m,x),n.attachShader(m,w),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function y(b){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",R=n.getShaderInfoLog(x)||"",B=n.getShaderInfoLog(w)||"",D=L.trim(),P=R.trim(),O=B.trim(),H=!0,j=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,x,w);else{let G=mg(n,x,"vertex"),z=mg(n,w,"fragment");rt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+G+`
`+z)}else D!==""?ot("WebGLProgram: Program Info Log:",D):(P===""||O==="")&&(j=!1);j&&(b.diagnostics={runnable:H,programLog:D,vertexShader:{log:P,prefix:p},fragmentShader:{log:O,prefix:d}})}n.deleteShader(x),n.deleteShader(w),g=new Uo(n,m),_=aw(n,m)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(m,qy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=w,this}function xw(s){return s===$r||s===ll||s===cl}function _w(s,e,t,i,n,r){let o=new Da,a=new zA,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,_,S,b,L,R){let B=b.fog,D=L.geometry,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?b.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||P,O),j=f[g.type],G=i.precision;g.precision!==null&&(G=i.getMaxPrecision(g.precision),G!==g.precision&&ot("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,I=z!==void 0?z.length:0,U=0;D.morphAttributes.position!==void 0&&(U=1),D.morphAttributes.normal!==void 0&&(U=2),D.morphAttributes.color!==void 0&&(U=3);let Y,N,V,Z;if(j){let xe=Hn[j];Y=xe.vertexShader,N=xe.fragmentShader}else{Y=g.vertexShader,N=g.fragmentShader;let xe=a.getVertexShaderStage(g),Ke=a.getFragmentShaderStage(g);a.update(g,xe,Ke),V=xe.id,Z=Ke.id}let K=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,Be=L.isBatchedMesh===!0,ue=!!g.map,pe=!!g.matcap,Je=!!H,Ce=Je&&H.isPMREMTexture===!0,De=!!g.aoMap,Te=!!g.lightMap,He=!!g.bumpMap&&g.wireframe===!1,Ae=!!g.normalMap,Ve=!!g.displacementMap,be=!!g.emissiveMap,me=!!g.metalnessMap,st=!!g.roughnessMap,Ne=g.anisotropy>0,Q=g.clearcoat>0,Ue=g.diffuseRoughness>0,tt=g.dispersion>0,Xe=g.retroreflectivity>0,ae=g.iridescence>0,et=g.sheen>0,Le=g.transmission>0,Ye=Ne&&!!g.anisotropyMap,F=Q&&!!g.clearcoatMap,T=Q&&!!g.clearcoatNormalMap,X=Q&&!!g.clearcoatRoughnessMap,$=Ue&&!!g.diffuseRoughnessMap,ne=ae&&!!g.iridescenceMap,fe=ae&&!!g.iridescenceThicknessMap,ge=et&&!!g.sheenColorMap,ie=et&&!!g.sheenRoughnessMap,re=!!g.specularMap,Me=!!g.specularColorMap,Oe=!!g.specularIntensityMap,k=Le&&!!g.transmissionMap,oe=Le&&!!g.thicknessMap,he=!!g.gradientMap,ve=!!g.alphaMap,_e=g.alphaTest>0,ye=!!g.alphaHash,Qe=!!g.extensions,le=ir;g.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(le=s.toneMapping);let ze=Ce?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ee={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:Y,fragmentShader:N,defines:g.defines,customVertexShaderID:V,customFragmentShaderID:Z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:Be,batchingColor:Be&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ue,matcap:pe,envMap:Je,envMapMode:Je&&H.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?ze.length-1:null,envMapSize:Ce?ze[0].width:null,aoMap:De,lightMap:Te,bumpMap:He,normalMap:Ae,displacementMap:Ve,emissiveMap:be,normalMapObjectSpace:Ae&&g.normalMapType===Gm,normalMapTangentSpace:Ae&&g.normalMapType===zh,packedNormalMap:Ae&&g.normalMapType===zh&&xw(g.normalMap.format),metalnessMap:me,roughnessMap:st,anisotropy:Ne,anisotropyMap:Ye,clearcoat:Q,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Ue,diffuseRoughnessMap:$,dispersion:tt,retroreflection:Xe,iridescence:ae,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:et,sheenColorMap:ge,sheenRoughnessMap:ie,specularMap:re,specularColorMap:Me,specularIntensityMap:Oe,transmission:Le,transmissionMap:k,thicknessMap:oe,gradientMap:he,opaque:g.transparent===!1&&g.blending===Bo&&g.alphaToCoverage===!1,alphaMap:ve,alphaTest:_e,alphaHash:ye,combine:g.combine,mapUv:ue&&A(g.map.channel),aoMapUv:De&&A(g.aoMap.channel),lightMapUv:Te&&A(g.lightMap.channel),bumpMapUv:He&&A(g.bumpMap.channel),normalMapUv:Ae&&A(g.normalMap.channel),displacementMapUv:Ve&&A(g.displacementMap.channel),emissiveMapUv:be&&A(g.emissiveMap.channel),metalnessMapUv:me&&A(g.metalnessMap.channel),roughnessMapUv:st&&A(g.roughnessMap.channel),anisotropyMapUv:Ye&&A(g.anisotropyMap.channel),clearcoatMapUv:F&&A(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&A(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&A(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&A(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&A(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&A(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&A(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&A(g.sheenRoughnessMap.channel),specularMapUv:re&&A(g.specularMap.channel),specularColorMapUv:Me&&A(g.specularColorMap.channel),specularIntensityMapUv:Oe&&A(g.specularIntensityMap.channel),transmissionMapUv:k&&A(g.transmissionMap.channel),thicknessMapUv:oe&&A(g.thicknessMap.channel),alphaMapUv:ve&&A(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ae||Ne),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(ue||ve),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&Ae===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:U,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:ue&&g.map.isVideoTexture===!0&&ut.getTransfer(g.map.colorSpace)===wt,decodeVideoTextureEmissive:be&&g.emissiveMap.isVideoTexture===!0&&ut.getTransfer(g.emissiveMap.colorSpace)===wt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===jt,flipSided:g.side===Xt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&g.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let S in g.defines)_.push(S),_.push(g.defines[S]);return g.isRawShaderMaterial===!1&&(d(_,g),M(_,g)),_.push(g.customProgramCacheKey),_.join()}function d(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function M(g,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let _=f[g.type],S;if(_){let b=Hn[_];S=dn.clone(b.uniforms)}else S=g.uniforms;return S}function E(g,_){let S=h.get(_);return S!==void 0?++S.usedTimes:(S=new Mw(s,_,g,n),c.push(S),h.set(_,S)),S}function x(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:y}}function Ew(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function yw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function _g(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Eg(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function o(f){let A=0;return f.isInstancedMesh&&(A+=2),f.isSkinnedMesh&&(A+=1),A}function a(f,A,m,p,d,M){let v=s[e];return v===void 0?(v={id:f.id,object:f,geometry:A,material:m,materialVariant:o(f),groupOrder:p,renderOrder:f.renderOrder,z:d,group:M},s[e]=v):(v.id=f.id,v.object=f,v.geometry=A,v.material=m,v.materialVariant=o(f),v.groupOrder=p,v.renderOrder=f.renderOrder,v.z=d,v.group=M),e++,v}function l(f,A,m,p,d,M,v){v.reversedDepth===!0&&(d=-d);let E=a(f,A,m,p,d,M);m.transmission>0?i.push(E):m.transparent===!0?n.push(E):t.push(E)}function c(f,A,m,p,d,M){let v=a(f,A,m,p,d,M);m.transmission>0?i.unshift(v):m.transparent===!0?n.unshift(v):t.unshift(v)}function h(f,A){t.length>1&&t.sort(f||yw),i.length>1&&i.sort(A||_g),n.length>1&&n.sort(A||_g)}function u(){for(let f=e,A=s.length;f<A;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function ww(){let s=new WeakMap;function e(i,n){let r=s.get(i),o;return r===void 0?(o=new Eg,s.set(i,[o])):n>=r.length?(o=new Eg,r.push(o)):o=r[n],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Sw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Re};break;case"SpotLight":t={position:new W,direction:new W,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new W,halfWidth:new W,halfHeight:new W};break}return s[e.id]=t,t}}}function Tw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function Cw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Dw(s){let e=new Sw,t=Tw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new W,r=new At,o=new At;function a(c){let h=0,u=0,f=0,A=0,m=0,p=0,d=0,M=0,v=0,E=0,x=0,w=0,y=0,g=0,_=0,S=0;c.sort(Cw);for(let L=0,R=c.length;L<R;L++){let B=c[L],D=B.color,P=B.intensity,O=B.distance,H=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===$r?H=B.shadow.map.texture:H=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=D.r*P,u+=D.g*P,f+=D.b*P;else if(B.isSunLight){let j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let G=B.shadow,z=t.get(B);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=z,i.sunShadowMap[m]=H;let I=G.getViewportCount();for(let U=0;U<I;U++)i.sunShadowMatrix[p+U]=G.getMatrix(U),i.sunShadowCascade[p+U]=G._cascadeData[U];p+=I,m++}i.sun[A]=j,A++}else if(B.isDirectionalLight){let j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let G=B.shadow,z=t.get(B);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=B.shadow.matrix,w++}i.directional[d]=j,d++}else if(B.isSpotLight){let j=e.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(D).multiplyScalar(P),j.distance=O,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,i.spot[v]=j;let G=B.shadow;if(B.map&&(i.spotLightMap[_]=B.map,_++,G.updateMatrices(B),B.castShadow&&S++),i.spotLightMatrix[v]=G.matrix,B.castShadow){let z=t.get(B);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=H,g++}v++}else if(B.isRectAreaLight){let j=e.get(B);j.color.copy(D).multiplyScalar(P),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),i.rectArea[E]=j,E++}else if(B.isPointLight){let j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let G=B.shadow,z=t.get(B);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,z.shadowCameraNear=G.camera.near,z.shadowCameraFar=G.camera.far,i.pointShadow[M]=z,i.pointShadowMap[M]=H,i.pointShadowMatrix[M]=B.shadow.matrix,y++}i.point[M]=j,M++}else if(B.isHemisphereLight){let j=e.get(B);j.skyColor.copy(B.color).multiplyScalar(P),j.groundColor.copy(B.groundColor).multiplyScalar(P),i.hemi[x]=j,x++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let b=i.hash;(b.sunLength!==A||b.directionalLength!==d||b.pointLength!==M||b.spotLength!==v||b.rectAreaLength!==E||b.hemiLength!==x||b.numSunShadows!==m||b.numDirectionalShadows!==w||b.numPointShadows!==y||b.numSpotShadows!==g||b.numSpotMaps!==_)&&(i.sun.length=A,i.directional.length=d,i.spot.length=v,i.rectArea.length=E,i.point.length=M,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,b.sunLength=A,b.directionalLength=d,b.pointLength=M,b.spotLength=v,b.rectAreaLength=E,b.hemiLength=x,b.numSunShadows=m,b.numDirectionalShadows=w,b.numPointShadows=y,b.numSpotShadows=g,b.numSpotMaps=_,i.version=bw++)}function l(c,h){let u=0,f=0,A=0,m=0,p=0,d=0,M=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let x=c[v];if(x.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(M),u++}else if(x.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(M),f++}else if(x.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(M),m++}else if(x.isRectAreaLight){let w=i.rectArea[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(M),o.identity(),r.copy(x.matrixWorld),r.premultiply(M),o.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let w=i.point[A];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(M),A++}else if(x.isHemisphereLight){let w=i.hemi[d];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(M),d++}}}return{setup:a,setupView:l,state:i}}function yg(s){let e=new Dw(s),t=[],i=[],n=[];function r(u){h.camera=u,t.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rw(s){let e=new WeakMap;function t(n,r=0){let o=e.get(n),a;return o===void 0?(a=new yg(s),e.set(n,[a])):r>=o.length?(a=new yg(s),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Pw(s,e,t){let i=new Xr,n=new Ie,r=new Ie,o=new St,a=new So,l=new To,c={},h=t.maxTextureSize,u={[kn]:Xt,[Xt]:kn,[jt]:jt},f=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Bw,fragmentShader:Iw}),A=f.clone();A.defines.HORIZONTAL_PASS=1;let m=new Zt;m.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new ke(m,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let M=this.type;this.render=function(y,g,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===Mm&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let S=s.getRenderTarget(),b=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Er),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let B=M!==this.type;B&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(P=>P.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,P=y.length;D<P;D++){let O=y[D],H=O.shadow;if(H===void 0){ot("WebGLShadowMap:",O,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let j=H.getFrameExtents();n.multiply(j),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,H.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ro){if(O.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new qt(n.x,n.y,{format:$r,type:li,minFilter:di,magFilter:di,generateMipmaps:!1}),H.map.texture.name=O.name+".shadowMap",H.map.depthTexture=new _r(n.x,n.y,qi),H.map.depthTexture.name=O.name+".shadowMapDepth",H.map.depthTexture.format=Zn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt}else O.isPointLight?(H.map=new Al(n.x),H.map.depthTexture=new ka(n.x,Gn)):(H.map=new qt(n.x,n.y),H.map.depthTexture=new _r(n.x,n.y,Gn)),H.map.depthTexture.name=O.name+".shadowMap",H.map.depthTexture.format=Zn,this.type===ws?(H.map.depthTexture.compareFunction=G?MA:gA,H.map.depthTexture.minFilter=di,H.map.depthTexture.magFilter=di):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();O.isPointLight!==!0&&H.updateMatrices(O,_);let I=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:_.layers;for(let U=0;U<z;U++){let Y=H.getCamera(U);if(O.isPointLight){let N=H.camera,V=H.matrix,Z=O.distance||N.far;Z!==N.far&&(N.far=Z,N.updateProjectionMatrix()),ul.setFromMatrixPosition(O.matrixWorld),N.position.copy(ul),UA.copy(N.position),UA.add(Uw[U]),N.up.copy(Fw[U]),N.lookAt(UA),N.updateMatrixWorld(),V.makeTranslation(-ul.x,-ul.y,-ul.z),wg.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),H._frustum.setFromProjectionMatrix(wg,N.coordinateSystem,N.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,U),s.clear();else{U===0&&(s.setRenderTarget(H.map),s.clear());let N=H.getViewport(U);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),R.viewport(o)}i=H.getFrustum(U),x(g,_,Y,O,I,this.type)}H.isPointLightShadow!==!0&&this.type===Ro&&v(H,_),H.needsUpdate=!1}M=this.type,d.needsUpdate=!1,s.setRenderTarget(S,b,L)};function v(y,g){let _=e.update(p);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,A.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,A.needsUpdate=!0),y.mapPass===null?y.mapPass=new qt(n.x,n.y,{format:$r,type:li}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(g,null,_,f,p,null),A.uniforms.shadow_pass.value=y.mapPass.texture,A.uniforms.resolution.value.set(y.map.width,y.map.height),A.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(g,null,_,A,p,null)}function E(y,g,_,S){let b=null,L=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)b=L;else if(b=_.isPointLight===!0?l:a,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let R=b.uuid,B=g.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let P=D[B];P===void 0&&(P=b.clone(),D[B]=P,g.addEventListener("dispose",w)),b=P}if(b.visible=g.visible,b.wireframe=g.wireframe,S===Ro?b.side=g.shadowSide!==null?g.shadowSide:g.side:b.side=g.shadowSide!==null?g.shadowSide:u[g.side],b.alphaMap=g.alphaMap,b.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,b.map=g.map,b.clipShadows=g.clipShadows,b.clippingPlanes=g.clippingPlanes,b.clipIntersection=g.clipIntersection,b.displacementMap=g.displacementMap,b.displacementScale=g.displacementScale,b.displacementBias=g.displacementBias,b.wireframeLinewidth=g.wireframeLinewidth,b.linewidth=g.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=s.properties.get(b);R.light=_}return b}function x(y,g,_,S,b,L){if(y.visible===!1)return;if(y.layers.test(b)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Ro)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);let D=e.update(y),P=y.material;if(Array.isArray(P)){let O=D.groups;for(let H=0,j=O.length;H<j;H++){let G=O[H],z=P[G.materialIndex];if(z&&z.visible){let I=E(y,z,S,L);y.onBeforeShadow(s,y,g,_,D,I,G),s.renderBufferDirect(_,null,D,I,y,G),y.onAfterShadow(s,y,g,_,D,I,G)}}}else if(P.visible){let O=E(y,P,S,L);y.onBeforeShadow(s,y,g,_,D,O,null),s.renderBufferDirect(_,null,D,O,y,null),y.onAfterShadow(s,y,g,_,D,O,null)}}let B=y.children;for(let D=0,P=B.length;D<P;D++)x(B[D],g,_,S,b,L)}function w(y){y.target.removeEventListener("dispose",w);for(let _ in c){let S=c[_],b=y.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}function Nw(s,e){function t(){let k=!1,oe=new St,he=null,ve=new St(0,0,0,0);return{setMask:function(_e){he!==_e&&!k&&(s.colorMask(_e,_e,_e,_e),he=_e)},setLocked:function(_e){k=_e},setClear:function(_e,ye,Qe,le,ze){ze===!0&&(_e*=le,ye*=le,Qe*=le),oe.set(_e,ye,Qe,le),ve.equals(oe)===!1&&(s.clearColor(_e,ye,Qe,le),ve.copy(oe))},reset:function(){k=!1,he=null,ve.set(-1,0,0,0)}}}function i(){let k=!1,oe=!1,he=null,ve=null,_e=null;return{setReversed:function(ye){if(oe!==ye){let Qe=e.get("EXT_clip_control");ye?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),oe=ye;let le=_e;_e=null,this.setClear(le)}},getReversed:function(){return oe},setTest:function(ye){ye?q(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(ye){he!==ye&&!k&&(s.depthMask(ye),he=ye)},setFunc:function(ye){if(oe&&(ye=qm[ye]),ve!==ye){switch(ye){case Cc:s.depthFunc(s.NEVER);break;case Dc:s.depthFunc(s.ALWAYS);break;case Rc:s.depthFunc(s.LESS);break;case po:s.depthFunc(s.LEQUAL);break;case Bc:s.depthFunc(s.EQUAL);break;case Ic:s.depthFunc(s.GEQUAL);break;case Uc:s.depthFunc(s.GREATER);break;case Fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=ye}},setLocked:function(ye){k=ye},setClear:function(ye){_e!==ye&&(_e=ye,oe&&(ye=1-ye),s.clearDepth(ye))},reset:function(){k=!1,he=null,ve=null,_e=null,oe=!1}}}function n(){let k=!1,oe=null,he=null,ve=null,_e=null,ye=null,Qe=null,le=null,ze=null;return{setTest:function(Ee){k||(Ee?q(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(Ee){oe!==Ee&&!k&&(s.stencilMask(Ee),oe=Ee)},setFunc:function(Ee,xe,Ke){(he!==Ee||ve!==xe||_e!==Ke)&&(s.stencilFunc(Ee,xe,Ke),he=Ee,ve=xe,_e=Ke)},setOp:function(Ee,xe,Ke){(ye!==Ee||Qe!==xe||le!==Ke)&&(s.stencilOp(Ee,xe,Ke),ye=Ee,Qe=xe,le=Ke)},setLocked:function(Ee){k=Ee},setClear:function(Ee){ze!==Ee&&(s.clearStencil(Ee),ze=Ee)},reset:function(){k=!1,oe=null,he=null,ve=null,_e=null,ye=null,Qe=null,le=null,ze=null}}}let r=new t,o=new i,a=new n,l={},c=new WeakMap,h={},u={},f={},A=new WeakMap,m=[],p=null,d=!1,M=null,v=null,E=null,x=null,w=null,y=null,g=null,_=new Re(0,0,0),S=0,b=!1,L=null,R=null,B=null,D=null,P=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=j>=2);let z=null,I={},U=s.getParameter(s.SCISSOR_BOX),Y=s.getParameter(s.VIEWPORT),N=new St().fromArray(U),V=new St().fromArray(Y);function Z(k,oe,he,ve){let _e=new Uint8Array(4),ye=s.createTexture();s.bindTexture(k,ye),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<he;Qe++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(oe+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return ye}let K={};K[s.TEXTURE_2D]=Z(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=Z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=Z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=Z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(s.DEPTH_TEST),o.setFunc(po),Ae(!1),Ve(iA),q(s.CULL_FACE),Te(Er);function q(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function de(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Be(k,oe){return k===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===oe&&f[s.READ_FRAMEBUFFER]===oe?!1:(s.bindFramebuffer(s.FRAMEBUFFER,oe),f[s.DRAW_FRAMEBUFFER]=oe,f[s.READ_FRAMEBUFFER]=oe,!0):f[k]===oe?!1:(s.bindFramebuffer(k,oe),f[k]=oe,!0)}function ue(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),f[k]||null}function pe(k,oe){let he=m,ve=!1;if(k){he=A.get(oe),he===void 0&&(he=[],A.set(oe,he));let _e=k.textures;if(he.length!==_e.length||he[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,Qe=_e.length;ye<Qe;ye++)he[ye]=s.COLOR_ATTACHMENT0+ye;he.length=_e.length,ve=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,ve=!0);ve&&s.drawBuffers(he)}function Je(k){return p!==k?(s.useProgram(k),p=k,!0):!1}let Ce={[Ss]:s.FUNC_ADD,[xm]:s.FUNC_SUBTRACT,[_m]:s.FUNC_REVERSE_SUBTRACT};Ce[Em]=s.MIN,Ce[ym]=s.MAX;let De={[wm]:s.ZERO,[Sm]:s.ONE,[Tm]:s.SRC_COLOR,[sA]:s.SRC_ALPHA,[Im]:s.SRC_ALPHA_SATURATE,[Rm]:s.DST_COLOR,[Cm]:s.DST_ALPHA,[bm]:s.ONE_MINUS_SRC_COLOR,[oA]:s.ONE_MINUS_SRC_ALPHA,[Bm]:s.ONE_MINUS_DST_COLOR,[Dm]:s.ONE_MINUS_DST_ALPHA,[Um]:s.CONSTANT_COLOR,[Fm]:s.ONE_MINUS_CONSTANT_COLOR,[Pm]:s.CONSTANT_ALPHA,[Nm]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(k,oe,he,ve,_e,ye,Qe,le,ze,Ee){if(k===Er){d===!0&&(de(s.BLEND),d=!1);return}if(d===!1&&(q(s.BLEND),d=!0),k!==vm){if(k!==M||Ee!==b){if((v!==Ss||w!==Ss)&&(s.blendEquation(s.FUNC_ADD),v=Ss,w=Ss),Ee)switch(k){case Bo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zi:s.blendFunc(s.ONE,s.ONE);break;case nA:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rA:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:rt("WebGLState: Invalid blending: ",k);break}else switch(k){case Bo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nA:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rA:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",k);break}E=null,x=null,y=null,g=null,_.set(0,0,0),S=0,M=k,b=Ee}return}_e=_e||oe,ye=ye||he,Qe=Qe||ve,(oe!==v||_e!==w)&&(s.blendEquationSeparate(Ce[oe],Ce[_e]),v=oe,w=_e),(he!==E||ve!==x||ye!==y||Qe!==g)&&(s.blendFuncSeparate(De[he],De[ve],De[ye],De[Qe]),E=he,x=ve,y=ye,g=Qe),(le.equals(_)===!1||ze!==S)&&(s.blendColor(le.r,le.g,le.b,ze),_.copy(le),S=ze),M=k,b=!1}function He(k,oe){k.side===jt?de(s.CULL_FACE):q(s.CULL_FACE);let he=k.side===Xt;oe&&(he=!he),Ae(he),k.blending===Bo&&k.transparent===!1?Te(Er):Te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ve=k.stencilWrite;a.setTest(ve),ve&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),me(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(k){L!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),L=k)}function Ve(k){k!==mm?(q(s.CULL_FACE),k!==R&&(k===iA?s.cullFace(s.BACK):k===gm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),R=k}function be(k){k!==B&&(H&&s.lineWidth(k),B=k)}function me(k,oe,he){k?(q(s.POLYGON_OFFSET_FILL),(D!==oe||P!==he)&&(D=oe,P=he,o.getReversed()&&(oe=-oe,he=-he),s.polygonOffset(oe,he))):de(s.POLYGON_OFFSET_FILL)}function st(k){k?q(s.SCISSOR_TEST):de(s.SCISSOR_TEST)}function Ne(k){k===void 0&&(k=s.TEXTURE0+O-1),z!==k&&(s.activeTexture(k),z=k)}function Q(k,oe,he){he===void 0&&(z===null?he=s.TEXTURE0+O-1:he=z);let ve=I[he];ve===void 0&&(ve={type:void 0,texture:void 0},I[he]=ve),(ve.type!==k||ve.texture!==oe)&&(z!==he&&(s.activeTexture(he),z=he),s.bindTexture(k,oe||K[k]),ve.type=k,ve.texture=oe)}function Ue(){let k=I[z];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{s.compressedTexImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Xe(){try{s.compressedTexImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function ae(){try{s.texSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function et(){try{s.texSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function Le(){try{s.compressedTexSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Ye(){try{s.compressedTexSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function F(){try{s.texStorage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function T(){try{s.texStorage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function X(){try{s.texImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function $(){try{s.texImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function ne(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function fe(k,oe){u[k]!==oe&&(s.pixelStorei(k,oe),u[k]=oe)}function ge(k){N.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),N.copy(k))}function ie(k){V.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function re(k,oe){let he=c.get(oe);he===void 0&&(he=new WeakMap,c.set(oe,he));let ve=he.get(k);ve===void 0&&(ve=s.getUniformBlockIndex(oe,k.name),s.uniformBlockBinding(oe,ve,ve),he.set(k,ve))}function Me(k,oe,he){let _e=c.get(oe).get(k);l[_e]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,_e,he),l[_e]=he)}function Oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,I={},f={},l={},A=new WeakMap,m=[],p=null,d=!1,M=null,v=null,E=null,x=null,w=null,y=null,g=null,_=new Re(0,0,0),S=0,b=!1,L=null,R=null,B=null,D=null,P=null,N.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:de,bindFramebuffer:Be,getBoundFramebuffer:ue,drawBuffers:pe,useProgram:Je,setBlending:Te,setMaterial:He,setFlipSided:Ae,setCullFace:Ve,setLineWidth:be,setPolygonOffset:me,setScissorTest:st,activeTexture:Ne,bindTexture:Q,unbindTexture:Ue,compressedTexImage2D:tt,compressedTexImage3D:Xe,texImage2D:X,texImage3D:$,pixelStorei:fe,getParameter:ne,updateUBOMapping:re,uniformBlockBinding:Me,texStorage2D:F,texStorage3D:T,texSubImage2D:ae,texSubImage3D:et,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ye,scissor:ge,viewport:ie,reset:Oe}}function Lw(s,e,t,i,n,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,u=new Set,f,A=new WeakMap,m=new Set,p=new FinalizationRegistry(F=>m.delete(F)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(F,T){return d?new OffscreenCanvas(F,T):Ta("canvas")}function v(F,T,X){let $=1,ne=Ye(F);if((ne.width>X||ne.height>X)&&($=X/Math.max(ne.width,ne.height)),$<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let fe=Math.floor($*ne.width),ge=Math.floor($*ne.height);f===void 0&&(f=M(fe,ge));let ie=T?M(fe,ge):f;return ie.width=fe,ie.height=ge,ie.getContext("2d").drawImage(F,0,0,fe,ge),ot("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+ge+")."),ie}else return"data"in F&&ot("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),F;return F}function E(F){return F.type===qi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function x(F){s.generateMipmap(F)}function w(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(F,T,X,$,ne,fe=!1){if(F!==null){if(s[F]!==void 0)return s[F];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ge;$&&(ge=e.get("EXT_texture_norm16"),ge||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===s.RED&&(X===s.FLOAT&&(ie=s.R32F),X===s.HALF_FLOAT&&(ie=s.R16F),X===s.UNSIGNED_BYTE&&(ie=s.R8),X===s.UNSIGNED_SHORT&&ge&&(ie=ge.R16_EXT),X===s.SHORT&&ge&&(ie=ge.R16_SNORM_EXT)),T===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(ie=s.R8UI),X===s.UNSIGNED_SHORT&&(ie=s.R16UI),X===s.UNSIGNED_INT&&(ie=s.R32UI),X===s.BYTE&&(ie=s.R8I),X===s.SHORT&&(ie=s.R16I),X===s.INT&&(ie=s.R32I)),T===s.RG&&(X===s.FLOAT&&(ie=s.RG32F),X===s.HALF_FLOAT&&(ie=s.RG16F),X===s.UNSIGNED_BYTE&&(ie=s.RG8),X===s.UNSIGNED_SHORT&&ge&&(ie=ge.RG16_EXT),X===s.SHORT&&ge&&(ie=ge.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(ie=s.RG8UI),X===s.UNSIGNED_SHORT&&(ie=s.RG16UI),X===s.UNSIGNED_INT&&(ie=s.RG32UI),X===s.BYTE&&(ie=s.RG8I),X===s.SHORT&&(ie=s.RG16I),X===s.INT&&(ie=s.RG32I)),T===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),X===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),X===s.UNSIGNED_INT&&(ie=s.RGB32UI),X===s.BYTE&&(ie=s.RGB8I),X===s.SHORT&&(ie=s.RGB16I),X===s.INT&&(ie=s.RGB32I)),T===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),X===s.UNSIGNED_INT&&(ie=s.RGBA32UI),X===s.BYTE&&(ie=s.RGBA8I),X===s.SHORT&&(ie=s.RGBA16I),X===s.INT&&(ie=s.RGBA32I)),T===s.RGB&&(X===s.UNSIGNED_SHORT&&ge&&(ie=ge.RGB16_EXT),X===s.SHORT&&ge&&(ie=ge.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),T===s.RGBA){let re=fe?Sa:ut.getTransfer(ne);X===s.FLOAT&&(ie=s.RGBA32F),X===s.HALF_FLOAT&&(ie=s.RGBA16F),X===s.UNSIGNED_BYTE&&(ie=re===wt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&ge&&(ie=ge.RGBA16_EXT),X===s.SHORT&&ge&&(ie=ge.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(F,T){let X;return F?T===null||T===Gn||T===Cs?X=s.DEPTH24_STENCIL8:T===qi?X=s.DEPTH32F_STENCIL8:T===Io&&(X=s.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gn||T===Cs?X=s.DEPTH_COMPONENT24:T===qi?X=s.DEPTH_COMPONENT32F:T===Io&&(X=s.DEPTH_COMPONENT16),X}function _(F,T){return E(F)===!0||F.isFramebufferTexture&&F.minFilter!==Vt&&F.minFilter!==di?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function S(F){let T=new WeakRef(F);i.get(F).__ref=T,m.add(T),p.register(F,T,T)}function b(F){let T=i.get(F).__ref;T!==void 0&&(m.delete(T),p.unregister(T))}function L(F){B(F.target)}function R(F){D(F.target)}function B(F){F.removeEventListener("dispose",L),b(F),O(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function D(F){F.removeEventListener("dispose",R),b(F),j(F)}function P(){for(let F of m){let T=F.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):B(T))}m.clear(),u.clear()}function O(F){let T=i.get(F);if(T.__webglInit===void 0)return;let X=F.source,$=A.get(X);if($){let ne=$[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(F),Object.keys($).length===0&&A.delete(X)}i.remove(F)}function H(F){let T=i.get(F);s.deleteTexture(T.__webglTexture);let X=F.source,$=A.get(X);delete $[T.__cacheKey],o.memory.textures--}function j(F){let T=i.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=F.depthTexture;if(X&&X.renderTarget===F&&B(X),F.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let fe=0;fe<T.__webglFramebuffer[ne].length;fe++)s.deleteFramebuffer(T.__webglFramebuffer[ne][fe]);else s.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)s.deleteFramebuffer(T.__webglFramebuffer[ne]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let $=F.textures;for(let ne=0,fe=$.length;ne<fe;ne++){let ge=i.get($[ne]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove($[ne])}i.remove(F)}let G=0;function z(){G=0}function I(){return G}function U(F){G=F}function Y(){let F=G;return F>=n.maxTextures&&ot("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,F}function N(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function V(F,T){let X=i.get(F);if(F.isVideoTexture&&et(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&X.__version!==F.version){let $=F.image;if($===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(X,F,T);return}}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+T)}function Z(F,T){let X=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){Te(X,F,T);return}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+T)}function K(F,T){let X=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){Te(X,F,T);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+T)}function q(F,T){let X=i.get(F);if(F.version>0&&X.__version!==F.version){He(X,F,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+T)}let de={[qn]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[Pc]:s.MIRRORED_REPEAT},Be={[Vt]:s.NEAREST,[th]:s.NEAREST_MIPMAP_NEAREST,[cA]:s.NEAREST_MIPMAP_LINEAR,[di]:s.LINEAR,[zm]:s.LINEAR_MIPMAP_NEAREST,[bs]:s.LINEAR_MIPMAP_LINEAR},ue={[Qm]:s.NEVER,[vA]:s.ALWAYS,[Vm]:s.LESS,[gA]:s.LEQUAL,[Ym]:s.EQUAL,[MA]:s.GEQUAL,[Wm]:s.GREATER,[Jm]:s.NOTEQUAL};function pe(F,T){let X=T.magFilter,$=T.minFilter;if(T.type===qi&&T.format!==Zn&&T.format!==nr&&e.has("OES_texture_float_linear")===!1&&((X!==Vt||$!==Vt&&$!==th)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Vt,$=$!==Vt&&$!==di&&T.mipmaps.length>0?th:Vt),s.texParameteri(F,s.TEXTURE_WRAP_S,de[T.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,de[T.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,de[T.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,Be[X]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,Be[$]),T.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vt||T.minFilter!==cA&&T.minFilter!==bs||T.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Je(F,T){let X=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",L),S(T));let $=T.source,ne=A.get($);ne===void 0&&(ne={},A.set($,ne));let fe=N(T);if(fe!==F.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ne[fe].usedTimes++;let ge=ne[F.__cacheKey];ge!==void 0&&(ne[F.__cacheKey].usedTimes--,ge.usedTimes===0&&H(T)),F.__cacheKey=fe,F.__webglTexture=ne[fe].texture}return X}function Ce(F,T,X){return Math.floor(Math.floor(F/X)/T)}function De(F,T,X,$){let fe=F.updateRanges;if(fe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,X,$,T.data);else{fe.sort((Oe,k)=>Oe.start-k.start);let ge=0;for(let Oe=1;Oe<fe.length;Oe++){let k=fe[ge],oe=fe[Oe],he=k.start+k.count,ve=Ce(oe.start,T.width,4),_e=Ce(k.start,T.width,4);oe.start<=he+1&&ve===_e&&Ce(oe.start+oe.count-1,T.width,4)===ve?k.count=Math.max(k.count,oe.start+oe.count-k.start):(++ge,fe[ge]=oe)}fe.length=ge+1;let ie=t.getParameter(s.UNPACK_ROW_LENGTH),re=t.getParameter(s.UNPACK_SKIP_PIXELS),Me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Oe=0,k=fe.length;Oe<k;Oe++){let oe=fe[Oe],he=Math.floor(oe.start/4),ve=Math.ceil(oe.count/4),_e=he%T.width,ye=Math.floor(he/T.width),Qe=ve,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(s.TEXTURE_2D,0,_e,ye,Qe,le,X,$,T.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ie),t.pixelStorei(s.UNPACK_SKIP_PIXELS,re),t.pixelStorei(s.UNPACK_SKIP_ROWS,Me)}}function Te(F,T,X){let $=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=s.TEXTURE_3D);let ne=Je(F,T),fe=T.source;t.bindTexture($,F.__webglTexture,s.TEXTURE0+X);let ge=i.get(fe);if(fe.version!==ge.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let le=ut.getPrimaries(ut.workingColorSpace),ze=T.colorSpace===wr?null:ut.getPrimaries(T.colorSpace),Ee=T.colorSpace===wr||le===ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let re=v(T.image,!1,n.maxTextureSize);re=Le(T,re);let Me=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),k=y(T.internalFormat,Me,Oe,T.normalized,T.colorSpace,T.isVideoTexture);pe($,T);let oe,he=T.mipmaps,ve=T.isVideoTexture!==!0,_e=ge.__version===void 0||ne===!0,ye=fe.dataReady,Qe=_(T,re);if(T.isDepthTexture)k=g(T.format===nr,T.type),_e&&(ve?t.texStorage2D(s.TEXTURE_2D,1,k,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,k,re.width,re.height,0,Me,Oe,null));else if(T.isDataTexture)if(he.length>0){ve&&_e&&t.texStorage2D(s.TEXTURE_2D,Qe,k,he[0].width,he[0].height);for(let le=0,ze=he.length;le<ze;le++)oe=he[le],ve?ye&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,oe.width,oe.height,Me,Oe,oe.data):t.texImage2D(s.TEXTURE_2D,le,k,oe.width,oe.height,0,Me,Oe,oe.data);T.generateMipmaps=!1}else ve?(_e&&t.texStorage2D(s.TEXTURE_2D,Qe,k,re.width,re.height),ye&&De(T,re,Me,Oe)):t.texImage2D(s.TEXTURE_2D,0,k,re.width,re.height,0,Me,Oe,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,k,he[0].width,he[0].height,re.depth);for(let le=0,ze=he.length;le<ze;le++)if(oe=he[le],T.format!==Tn)if(Me!==null)if(ve){if(ye)if(T.layerUpdates.size>0){let Ee=SA(oe.width,oe.height,T.format,T.type);for(let xe of T.layerUpdates){let Ke=oe.data.subarray(xe*Ee/oe.data.BYTES_PER_ELEMENT,(xe+1)*Ee/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,xe,oe.width,oe.height,1,Me,Ke)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,re.depth,Me,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,k,oe.width,oe.height,re.depth,0,oe.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,re.depth,Me,Oe,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,k,oe.width,oe.height,re.depth,0,Me,Oe,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&_e&&t.texStorage2D(s.TEXTURE_2D,Qe,k,he[0].width,he[0].height);for(let le=0,ze=he.length;le<ze;le++)oe=he[le],T.format!==Tn?Me!==null?ve?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,oe.width,oe.height,Me,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,le,k,oe.width,oe.height,0,oe.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?ye&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,oe.width,oe.height,Me,Oe,oe.data):t.texImage2D(s.TEXTURE_2D,le,k,oe.width,oe.height,0,Me,Oe,oe.data)}else if(T.isDataArrayTexture)if(ve){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,k,re.width,re.height,re.depth),ye)if(T.layerUpdates.size>0){let le=SA(re.width,re.height,T.format,T.type);for(let ze of T.layerUpdates){let Ee=re.data.subarray(ze*le/re.data.BYTES_PER_ELEMENT,(ze+1)*le/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ze,re.width,re.height,1,Me,Oe,Ee)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,Oe,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,k,re.width,re.height,re.depth,0,Me,Oe,re.data);else if(T.isData3DTexture)ve?(_e&&t.texStorage3D(s.TEXTURE_3D,Qe,k,re.width,re.height,re.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,Oe,re.data)):t.texImage3D(s.TEXTURE_3D,0,k,re.width,re.height,re.depth,0,Me,Oe,re.data);else if(T.isFramebufferTexture){if(_e)if(ve)t.texStorage2D(s.TEXTURE_2D,Qe,k,re.width,re.height);else{let le=re.width,ze=re.height;for(let Ee=0;Ee<Qe;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,k,le,ze,0,Me,Oe,null),le>>=1,ze>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let le=s.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==le){le.appendChild(re),u.add(T),le.onpaint=Ke=>{let nt=Ke.changedElements;for(let _t of u)nt.includes(_t.image)&&(_t.needsUpdate=!0)},le.requestPaint();return}let ze;try{ze=le.getElementImageDefaultSize(re)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;le.requestPaint();return}let Ee=Math.ceil(ze.width),xe=Math.ceil(ze.height);if(Ee===0||xe===0)return;(_e||F.__width!==Ee||F.__height!==xe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ee,xe,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Ee,F.__height=xe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,re,{width:Ee,height:xe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(ve&&_e){let le=Ye(he[0]);t.texStorage2D(s.TEXTURE_2D,Qe,k,le.width,le.height)}for(let le=0,ze=he.length;le<ze;le++)oe=he[le],ve?ye&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Me,Oe,oe):t.texImage2D(s.TEXTURE_2D,le,k,Me,Oe,oe);T.generateMipmaps=!1}else if(ve){if(_e){let le=Ye(re);t.texStorage2D(s.TEXTURE_2D,Qe,k,le.width,le.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Oe,re)}else t.texImage2D(s.TEXTURE_2D,0,k,Me,Oe,re);E(T)&&T.mipmapsAutoUpdate===!0&&x($),ge.__version=fe.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function He(F,T,X){if(T.image.length!==6)return;let $=Je(F,T),ne=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+X);let fe=i.get(ne);if(ne.version!==fe.__version||$===!0){t.activeTexture(s.TEXTURE0+X);let ge=ut.getPrimaries(ut.workingColorSpace),ie=T.colorSpace===wr?null:ut.getPrimaries(T.colorSpace),re=T.colorSpace===wr||ge===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Me=T.isCompressedTexture||T.image[0].isCompressedTexture,Oe=T.image[0]&&T.image[0].isDataTexture,k=[];for(let xe=0;xe<6;xe++)!Me&&!Oe?k[xe]=v(T.image[xe],!0,n.maxCubemapSize):k[xe]=Oe?T.image[xe].image:T.image[xe],k[xe]=Le(T,k[xe]);let oe=k[0],he=r.convert(T.format,T.colorSpace),ve=r.convert(T.type),_e=y(T.internalFormat,he,ve,T.normalized,T.colorSpace),ye=T.isVideoTexture!==!0,Qe=fe.__version===void 0||$===!0,le=ne.dataReady,ze=_(T,oe);pe(s.TEXTURE_CUBE_MAP,T);let Ee;if(T.isDepthTexture){if(_e=g(T.format===nr,T.type),Qe)if(ye)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,_e,oe.width,oe.height);else for(let xe=0;xe<6;xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,oe.width,oe.height,0,he,ve,null)}else if(Me){ye&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,_e,oe.width,oe.height);for(let xe=0;xe<6;xe++){Ee=k[xe].mipmaps;for(let Ke=0;Ke<Ee.length;Ke++){let nt=Ee[Ke];T.format!==Tn?he!==null?ye?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,nt.width,nt.height,he,nt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,_e,nt.width,nt.height,0,nt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,nt.width,nt.height,he,ve,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,_e,nt.width,nt.height,0,he,ve,nt.data)}}}else{if(Ee=T.mipmaps,ye&&Qe){Ee.length>0&&ze++;let xe=Ye(k[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,_e,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Oe){ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,k[xe].width,k[xe].height,he,ve,k[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,k[xe].width,k[xe].height,0,he,ve,k[xe].data);for(let Ke=0;Ke<Ee.length;Ke++){let _t=Ee[Ke].image[xe].image;ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,_t.width,_t.height,he,ve,_t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,_e,_t.width,_t.height,0,he,ve,_t.data)}}else{ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he,ve,k[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,he,ve,k[xe]);for(let Ke=0;Ke<Ee.length;Ke++){let nt=Ee[Ke];ye?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,he,ve,nt.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,_e,he,ve,nt.image[xe])}}}E(T)&&T.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),fe.__version=ne.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Ae(F,T,X,$,ne,fe){let ge=r.convert(X.format,X.colorSpace),ie=r.convert(X.type),re=y(X.internalFormat,ge,ie,X.normalized,X.colorSpace),Me=i.get(T),Oe=i.get(X);if(Oe.__renderTarget=T,!Me.__hasExternalTextures){let k=Math.max(1,T.width>>fe),oe=Math.max(1,T.height>>fe);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,re,k,oe,T.depth,0,ge,ie,null):t.texImage2D(ne,fe,re,k,oe,0,ge,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),ae(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,ne,Oe.__webglTexture,0,Xe(T)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,ne,Oe.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(F,T,X){if(s.bindRenderbuffer(s.RENDERBUFFER,F),T.depthBuffer){let $=T.depthTexture,ne=$&&$.isDepthTexture?$.type:null,fe=g(T.stencilBuffer,ne),ge=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ae(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe(T),fe,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe(T),fe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,fe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,F)}else{let $=T.textures;for(let ne=0;ne<$.length;ne++){let fe=$[ne],ge=r.convert(fe.format,fe.colorSpace),ie=r.convert(fe.type),re=y(fe.internalFormat,ge,ie,fe.normalized,fe.colorSpace);ae(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe(T),re,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe(T),re,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,re,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(F,T,X){let $=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(T.depthTexture);ne.__renderTarget=T;let fe=$?T.depthTexture.image[0]:T.depthTexture.image;(!ne.__webglTexture||fe.width!==T.width||fe.height!==T.height)&&(fe.width=T.width,fe.height=T.height,T.depthTexture.needsUpdate=!0),$?q(T.depthTexture,0):V(T.depthTexture,0);let ge=ne.__webglTexture,ie=Xe(T),re=$?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,Me=T.depthTexture.format===nr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Zn)ae(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,re,ge,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Me,re,ge,0);else if(T.depthTexture.format===nr)ae(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,re,ge,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Me,re,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(F){let T=i.get(F),X=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let $=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",ne)};$.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=$}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let $=0;$<6;$++)be(T.__webglFramebuffer[$],F,$);else F.texture.mipmaps.length>0?be(T.__webglFramebuffer[0],F,0):be(T.__webglFramebuffer,F,0);else if(X){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=s.createRenderbuffer(),Ve(T.__webglDepthbuffer[$],F,!1);else{let ne=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,fe)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ve(T.__webglDepthbuffer,F,!1);else{let ne=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,fe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function st(F,T,X){let $=i.get(F);T!==void 0&&Ae($.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&me(F)}function Ne(F){let T=F.texture,X=i.get(F),$=i.get(T);F.addEventListener("dispose",R),S(F);let ne=F.textures,fe=F.isWebGLCubeRenderTarget===!0,ge=ne.length>1;if(ge||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=T.version,o.memory.textures++),fe){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let re=0;re<T.mipmaps.length;re++)X.__webglFramebuffer[ie][re]=s.createFramebuffer()}else X.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)X.__webglFramebuffer[ie]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(ge)for(let ie=0,re=ne.length;ie<re;ie++){let Me=i.get(ne[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&ae(F)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<ne.length;ie++){let re=ne[ie];X.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);let Me=r.convert(re.format,re.colorSpace),Oe=r.convert(re.type),k=y(re.internalFormat,Me,Oe,re.normalized,re.colorSpace,F.isXRRenderTarget===!0),oe=Xe(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,k,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Ve(X.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),pe(s.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)Ae(X.__webglFramebuffer[ie][re],F,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else Ae(X.__webglFramebuffer[ie],F,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);E(T)?x(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ie=0,re=ne.length;ie<re;ie++){let Me=ne[ie],Oe=i.get(Me),k=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(k=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(k,Oe.__webglTexture),pe(k,Me),Ae(X.__webglFramebuffer,F,Me,s.COLOR_ATTACHMENT0+ie,k,0),E(Me)&&x(k)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ie=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,$.__webglTexture),pe(ie,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)Ae(X.__webglFramebuffer[re],F,T,s.COLOR_ATTACHMENT0,ie,re);else Ae(X.__webglFramebuffer,F,T,s.COLOR_ATTACHMENT0,ie,0);E(T)?x(ie):T.mipmaps.length>0&&s.texParameteri(ie,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&me(F)}function Q(F){let T=F.textures;for(let X=0,$=T.length;X<$;X++){let ne=T[X];if(E(ne)&&ne.mipmapsAutoUpdate===!0){let fe=w(F),ge=i.get(ne).__webglTexture;t.bindTexture(fe,ge),x(fe),t.unbindTexture()}}}let Ue=[];function tt(F){if(F.samples>0){if(ae(F)===!1){let T=F.textures,X=F.width,$=F.height,ne=s.COLOR_BUFFER_BIT,fe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=i.get(F),ie=T.length>1;if(ie)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Me]);let Oe=i.get(T[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Oe,0)}s.blitFramebuffer(0,0,X,$,0,0,X,$,ne,s.NEAREST),l===!0&&(Ue.length=0,Ue.push(s.COLOR_ATTACHMENT0+Me),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Ue.push(fe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Me]);let Oe=i.get(T[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,Oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let T=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Xe(F){return Math.min(n.maxSamples,F.samples)}function ae(F){let T=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function et(F){let T=o.render.frame;h.get(F)!==T&&(h.set(F,T),F.update())}function Le(F,T){let X=F.colorSpace,$=F.format,ne=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||X!==wa&&X!==wr&&(ut.getTransfer(X)===wt?($!==Tn||ne!==Ki)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",X)),T}function Ye(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=z,this.getTextureUnits=I,this.setTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=Z,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=st,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ae,this.dispose=P}function Ow(s,e){function t(i,n=wr){let r,o=ut.getTransfer(n);if(i===Ki)return s.UNSIGNED_BYTE;if(i===nh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===rh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===fA)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===AA)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===hA)return s.BYTE;if(i===uA)return s.SHORT;if(i===Io)return s.UNSIGNED_SHORT;if(i===ih)return s.INT;if(i===Gn)return s.UNSIGNED_INT;if(i===qi)return s.FLOAT;if(i===li)return s.HALF_FLOAT;if(i===dA)return s.ALPHA;if(i===pA)return s.RGB;if(i===Tn)return s.RGBA;if(i===Zn)return s.DEPTH_COMPONENT;if(i===nr)return s.DEPTH_STENCIL;if(i===sh)return s.RED;if(i===oh)return s.RED_INTEGER;if(i===$r)return s.RG;if(i===ah)return s.RG_INTEGER;if(i===lh)return s.RGBA_INTEGER;if(i===rl||i===sl||i===ol||i===al)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ch||i===hh||i===uh||i===fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ah||i===dh||i===ph||i===mh||i===gh||i===ll||i===Mh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ah||i===dh)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ph)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===mh)return r.COMPRESSED_R11_EAC;if(i===gh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ll)return r.COMPRESSED_RG11_EAC;if(i===Mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vh||i===xh||i===_h||i===Eh||i===yh||i===wh||i===Sh||i===Th||i===bh||i===Ch||i===Dh||i===Rh||i===Bh||i===Ih)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Th)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ch)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ih)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uh||i===Fh||i===Ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Uh)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nh||i===Lh||i===cl||i===Oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}function Hw(s,e){function t(d,M){d.matrixAutoUpdate===!0&&d.updateMatrix(),M.value.copy(d.matrix)}function i(d,M){M.color.getRGB(d.fogColor.value,EA(s)),M.isFog?(d.fogNear.value=M.near,d.fogFar.value=M.far):M.isFogExp2&&(d.fogDensity.value=M.density)}function n(d,M,v,E,x){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?r(d,M):M.isMeshLambertMaterial?(r(d,M),M.envMap&&(d.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(r(d,M),u(d,M)):M.isMeshPhongMaterial?(r(d,M),h(d,M),M.envMap&&(d.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(r(d,M),f(d,M),M.isMeshPhysicalMaterial&&A(d,M,x)):M.isMeshMatcapMaterial?(r(d,M),m(d,M)):M.isMeshDepthMaterial?r(d,M):M.isMeshDistanceMaterial?(r(d,M),p(d,M)):M.isMeshNormalMaterial?r(d,M):M.isLineBasicMaterial?(o(d,M),M.isLineDashedMaterial&&a(d,M)):M.isPointsMaterial?l(d,M,v,E):M.isSpriteMaterial?c(d,M):M.isShadowMaterial?(d.color.value.copy(M.color),d.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function r(d,M){d.opacity.value=M.opacity,M.color&&d.diffuse.value.copy(M.color),M.emissive&&d.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(d.map.value=M.map,t(M.map,d.mapTransform)),M.alphaMap&&(d.alphaMap.value=M.alphaMap,t(M.alphaMap,d.alphaMapTransform)),M.bumpMap&&(d.bumpMap.value=M.bumpMap,t(M.bumpMap,d.bumpMapTransform),d.bumpScale.value=M.bumpScale,M.side===Xt&&(d.bumpScale.value*=-1)),M.normalMap&&(d.normalMap.value=M.normalMap,t(M.normalMap,d.normalMapTransform),d.normalScale.value.copy(M.normalScale),M.side===Xt&&d.normalScale.value.negate()),M.displacementMap&&(d.displacementMap.value=M.displacementMap,t(M.displacementMap,d.displacementMapTransform),d.displacementScale.value=M.displacementScale,d.displacementBias.value=M.displacementBias),M.emissiveMap&&(d.emissiveMap.value=M.emissiveMap,t(M.emissiveMap,d.emissiveMapTransform)),M.specularMap&&(d.specularMap.value=M.specularMap,t(M.specularMap,d.specularMapTransform)),M.alphaTest>0&&(d.alphaTest.value=M.alphaTest);let v=e.get(M),E=v.envMap,x=v.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(Gw.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Pg),d.reflectivity.value=M.reflectivity,d.ior.value=M.ior,d.refractionRatio.value=M.refractionRatio),M.lightMap&&(d.lightMap.value=M.lightMap,d.lightMapIntensity.value=M.lightMapIntensity,t(M.lightMap,d.lightMapTransform)),M.aoMap&&(d.aoMap.value=M.aoMap,d.aoMapIntensity.value=M.aoMapIntensity,t(M.aoMap,d.aoMapTransform))}function o(d,M){d.diffuse.value.copy(M.color),d.opacity.value=M.opacity,M.map&&(d.map.value=M.map,t(M.map,d.mapTransform))}function a(d,M){d.dashSize.value=M.dashSize,d.totalSize.value=M.dashSize+M.gapSize,d.scale.value=M.scale}function l(d,M,v,E){d.diffuse.value.copy(M.color),d.opacity.value=M.opacity,d.size.value=M.size*v,d.scale.value=E*.5,M.map&&(d.map.value=M.map,t(M.map,d.uvTransform)),M.alphaMap&&(d.alphaMap.value=M.alphaMap,t(M.alphaMap,d.alphaMapTransform)),M.alphaTest>0&&(d.alphaTest.value=M.alphaTest)}function c(d,M){d.diffuse.value.copy(M.color),d.opacity.value=M.opacity,d.rotation.value=M.rotation,M.map&&(d.map.value=M.map,t(M.map,d.mapTransform)),M.alphaMap&&(d.alphaMap.value=M.alphaMap,t(M.alphaMap,d.alphaMapTransform)),M.alphaTest>0&&(d.alphaTest.value=M.alphaTest)}function h(d,M){d.specular.value.copy(M.specular),d.shininess.value=Math.max(M.shininess,1e-4)}function u(d,M){M.gradientMap&&(d.gradientMap.value=M.gradientMap)}function f(d,M){d.metalness.value=M.metalness,M.metalnessMap&&(d.metalnessMap.value=M.metalnessMap,t(M.metalnessMap,d.metalnessMapTransform)),d.roughness.value=M.roughness,M.roughnessMap&&(d.roughnessMap.value=M.roughnessMap,t(M.roughnessMap,d.roughnessMapTransform)),M.envMap&&(d.envMapIntensity.value=M.envMapIntensity)}function A(d,M,v){d.ior.value=M.ior,M.diffuseRoughness>0&&(d.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=M.diffuseRoughnessMap,t(M.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),M.sheen>0&&(d.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),d.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(d.sheenColorMap.value=M.sheenColorMap,t(M.sheenColorMap,d.sheenColorMapTransform)),M.sheenRoughnessMap&&(d.sheenRoughnessMap.value=M.sheenRoughnessMap,t(M.sheenRoughnessMap,d.sheenRoughnessMapTransform))),M.clearcoat>0&&(d.clearcoat.value=M.clearcoat,d.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(d.clearcoatMap.value=M.clearcoatMap,t(M.clearcoatMap,d.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,t(M.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(d.clearcoatNormalMap.value=M.clearcoatNormalMap,t(M.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Xt&&d.clearcoatNormalScale.value.negate())),M.dispersion>0&&(d.dispersion.value=M.dispersion),M.retroreflectivity>0&&(d.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(d.iridescence.value=M.iridescence,d.iridescenceIOR.value=M.iridescenceIOR,d.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(d.iridescenceMap.value=M.iridescenceMap,t(M.iridescenceMap,d.iridescenceMapTransform)),M.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=M.iridescenceThicknessMap,t(M.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),M.transmission>0&&(d.transmission.value=M.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),M.transmissionMap&&(d.transmissionMap.value=M.transmissionMap,t(M.transmissionMap,d.transmissionMapTransform)),d.thickness.value=M.thickness,M.thicknessMap&&(d.thicknessMap.value=M.thicknessMap,t(M.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=M.attenuationDistance,d.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(d.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(d.anisotropyMap.value=M.anisotropyMap,t(M.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=M.specularIntensity,d.specularColor.value.copy(M.specularColor),M.specularColorMap&&(d.specularColorMap.value=M.specularColorMap,t(M.specularColorMap,d.specularColorMapTransform)),M.specularIntensityMap&&(d.specularIntensityMap.value=M.specularIntensityMap,t(M.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,M){M.matcap&&(d.matcap.value=M.matcap)}function p(d,M){let v=e.get(M).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Qw(s,e,t,i){let n={},r={};function o(v,E){let x=E.program;i.uniformBlockBinding(v,x,n[v.id])}function a(v,E){let x=n[v.id];x===void 0&&(m(v),x=l(v),n[v.id]=x,v.addEventListener("dispose",d));let w=E.program;i.updateUBOMapping(v,w);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let E=s.createBuffer(),x=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,x,w),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(v){let E=n[v.id],x=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let y=0,g=x.length;y<g;y++){let _=x[y];if(Array.isArray(_))for(let S=0,b=_.length;S<b;S++)h(_[S],y,S,w);else h(_,y,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,E,x,w){if(f(v,E,x,w)===!0){let y=v.__offset,g=v.value;if(Array.isArray(g)){let _=0;for(let S=0;S<g.length;S++){let b=g[S],L=p(b,!0);u(b,v.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,v.__data)}}function u(v,E,x){typeof v=="number"||typeof v=="boolean"?E[x]=v:v.isMatrix3?(E[x]=v.elements[0],E[x+1]=v.elements[1],E[x+2]=v.elements[2],E[x+3]=0,E[x+4]=v.elements[3],E[x+5]=v.elements[4],E[x+6]=v.elements[5],E[x+7]=0,E[x+8]=v.elements[6],E[x+9]=v.elements[7],E[x+10]=v.elements[8],E[x+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-x),x):v.toArray(E,x)}function f(v,E,x,w){let y=v.value,g=E+"_"+x;if(Array.isArray(y)){w[g]===void 0&&(w[g]=[]);let _=w[g],S=!1;for(let b=0;b<y.length;b++)A(y[b],_,b)===!0&&(S=!0);return S}return A(y,w,g)}function A(v,E,x){if(E[x]===void 0)return typeof v=="number"||typeof v=="boolean"?E[x]=v:ArrayBuffer.isView(v)?E[x]=v.slice():E[x]=v.clone(),!0;{let w=E[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let E=v.uniforms,x=0,w=16;for(let g=0,_=E.length;g<_;g++){let S=Array.isArray(E[g])?E[g]:[E[g]];for(let b=0,L=S.length;b<L;b++){let R=S[b],B=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(E[g])||Array.isArray(R.value),P=x;for(let H=0,j=B.length;H<j;H++){let G=B[H],z=p(G,D),I=x%w,U=I%z.boundary,Y=I+U;x+=U,Y!==0&&w-Y<z.storage&&(x+=w-Y),H===0&&(P=x),x+=z.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((x-P)/Float32Array.BYTES_PER_ELEMENT),R.__offset=P}}let y=x%w;return y>0&&(x+=w-y),v.__size=x,v.__cache={},this}function p(v,E){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function d(v){let E=v.target;E.removeEventListener("dispose",d),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function M(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:o,update:a,dispose:M}}function Yw(){return rr===null&&(rr=new Eo(Vw,16,16,$r,li),rr.name="DFG_LUT",rr.minFilter=di,rr.magFilter=di,rr.wrapS=Kn,rr.wrapT=Kn,rr.generateMipmaps=!1,rr.needsUpdate=!0),rr}var s_,o_,a_,l_,c_,h_,u_,f_,A_,d_,p_,m_,g_,M_,v_,x_,__,E_,y_,w_,S_,T_,b_,C_,D_,R_,B_,I_,U_,F_,P_,N_,L_,O_,z_,k_,G_,H_,Q_,V_,Y_,W_,J_,X_,j_,K_,q_,Z_,$_,e1,t1,i1,n1,r1,s1,o1,a1,l1,c1,h1,u1,f1,A1,d1,p1,m1,g1,M1,v1,x1,_1,E1,y1,w1,S1,T1,b1,C1,D1,R1,B1,I1,U1,F1,P1,N1,L1,O1,z1,k1,G1,H1,Q1,V1,Y1,W1,J1,X1,j1,K1,q1,Z1,$1,eE,tE,iE,nE,rE,sE,oE,aE,lE,cE,hE,uE,fE,AE,dE,pE,mE,gE,ME,vE,xE,_E,EE,yE,wE,SE,TE,bE,CE,DE,RE,BE,IE,UE,FE,PE,NE,LE,ct,Al,Vh,OE,og,zE,FA,Pe,Hn,Hh,GE,Tg,ag,JE,XE,bg,Cg,jE,KE,qE,Fo,ly,Dg,Rg,Bg,Ig,Ug,Fg,lg,cg,hg,ug,fg,PA,NA,LA,IA,Uo,qy,Zy,pg,iw,Qh,lw,hw,fw,dw,mw,vw,zA,kA,bw,Bw,Iw,Uw,Fw,wg,ul,UA,zw,kw,GA,HA,Gw,Pg,Vw,rr,Wh,ui=Mt(()=>{BA();BA();s_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o_=`#ifdef USE_ALPHAHASH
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
#endif`,a_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u_=`#ifdef USE_AOMAP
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
#endif`,f_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A_=`#ifdef USE_BATCHING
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
#endif`,d_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M_=`#ifdef USE_IRIDESCENCE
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
#endif`,v_=`#ifdef USE_BUMPMAP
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C_=`#define PI 3.141592653589793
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
} // validated`,D_=`vec3 transformedNormal = objectNormal;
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
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F_="gl_FragColor = linearToOutputTexel( gl_FragColor );",P_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y_=`#ifdef USE_GRADIENTMAP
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
}`,W_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K_=`#ifdef USE_ANISOTROPY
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
#endif`,q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t1=`PhysicalMaterial material;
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
#endif`,i1=`uniform sampler2D dfgLUT;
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
}`,n1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d1=`#if defined( USE_POINTS_UV )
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
#endif`,p1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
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
#endif`,v1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`#ifdef USE_MORPHTARGETS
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
#endif`,_1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b1=`#ifdef USE_NORMALMAP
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
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q1=`float getShadowMask() {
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
}`,V1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,X1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z1=`#ifdef USE_TRANSMISSION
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
#endif`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,eE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sE=`uniform sampler2D t2D;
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
}`,oE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aE=`uniform float backgroundBlurriness;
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
}`,lE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hE=`#include <common>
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
}`,uE=`#if DEPTH_PACKING == 3200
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
}`,fE=`#define DISTANCE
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
}`,AE=`#define DISTANCE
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
}`,dE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mE=`uniform float scale;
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
}`,gE=`uniform vec3 diffuse;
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
}`,ME=`#include <common>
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
}`,vE=`uniform vec3 diffuse;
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
}`,xE=`#define LAMBERT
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
}`,_E=`#define LAMBERT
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
}`,EE=`#define MATCAP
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
}`,yE=`#define MATCAP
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
}`,wE=`#define NORMAL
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
}`,SE=`#define NORMAL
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
}`,TE=`#define PHONG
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
}`,bE=`#define PHONG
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
}`,CE=`#define STANDARD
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
}`,DE=`#define STANDARD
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
}`,RE=`#define TOON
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
}`,BE=`#define TOON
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
}`,IE=`uniform float size;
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
}`,UE=`uniform vec3 diffuse;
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
}`,FE=`#include <common>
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
}`,PE=`uniform vec3 color;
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
}`,NE=`uniform float rotation;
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
}`,LE=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:s_,alphahash_pars_fragment:o_,alphamap_fragment:a_,alphamap_pars_fragment:l_,alphatest_fragment:c_,alphatest_pars_fragment:h_,aomap_fragment:u_,aomap_pars_fragment:f_,batching_pars_vertex:A_,batching_vertex:d_,begin_vertex:p_,beginnormal_vertex:m_,bsdfs:g_,iridescence_fragment:M_,bumpmap_pars_fragment:v_,clipping_planes_fragment:x_,clipping_planes_pars_fragment:__,clipping_planes_pars_vertex:E_,clipping_planes_vertex:y_,color_fragment:w_,color_pars_fragment:S_,color_pars_vertex:T_,color_vertex:b_,common:C_,defaultnormal_vertex:D_,displacementmap_pars_vertex:R_,displacementmap_vertex:B_,emissivemap_fragment:I_,emissivemap_pars_fragment:U_,colorspace_fragment:F_,colorspace_pars_fragment:P_,envmap_fragment:N_,envmap_common_pars_fragment:L_,envmap_pars_fragment:O_,envmap_pars_vertex:z_,envmap_physical_pars_fragment:K_,envmap_vertex:k_,fog_vertex:G_,fog_pars_vertex:H_,fog_fragment:Q_,fog_pars_fragment:V_,gradientmap_pars_fragment:Y_,lightmap_pars_fragment:W_,lights_lambert_fragment:J_,lights_lambert_pars_fragment:X_,lights_pars_begin:j_,lights_toon_fragment:q_,lights_toon_pars_fragment:Z_,lights_phong_fragment:$_,lights_phong_pars_fragment:e1,lights_physical_fragment:t1,lights_physical_pars_fragment:i1,lights_fragment_begin:n1,lights_fragment_maps:r1,lights_fragment_end:s1,lightprobes_pars_fragment:o1,logdepthbuf_fragment:a1,logdepthbuf_pars_fragment:l1,logdepthbuf_pars_vertex:c1,logdepthbuf_vertex:h1,map_fragment:u1,map_pars_fragment:f1,map_particle_fragment:A1,map_particle_pars_fragment:d1,metalnessmap_fragment:p1,metalnessmap_pars_fragment:m1,morphinstance_vertex:g1,morphcolor_vertex:M1,morphnormal_vertex:v1,morphtarget_pars_vertex:x1,morphtarget_vertex:_1,normal_fragment_begin:E1,normal_fragment_maps:y1,normal_pars_fragment:w1,normal_pars_vertex:S1,normal_vertex:T1,normalmap_pars_fragment:b1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:B1,opaque_fragment:I1,packing:U1,premultiplied_alpha_fragment:F1,project_vertex:P1,dithering_fragment:N1,dithering_pars_fragment:L1,roughnessmap_fragment:O1,roughnessmap_pars_fragment:z1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:G1,shadowmap_vertex:H1,shadowmask_pars_fragment:Q1,skinbase_vertex:V1,skinning_pars_vertex:Y1,skinning_vertex:W1,skinnormal_vertex:J1,specularmap_fragment:X1,specularmap_pars_fragment:j1,tonemapping_fragment:K1,tonemapping_pars_fragment:q1,transmission_fragment:Z1,transmission_pars_fragment:$1,uv_pars_fragment:eE,uv_pars_vertex:tE,uv_vertex:iE,worldpos_vertex:nE,background_vert:rE,background_frag:sE,backgroundCube_vert:oE,backgroundCube_frag:aE,cube_vert:lE,cube_frag:cE,depth_vert:hE,depth_frag:uE,distance_vert:fE,distance_frag:AE,equirect_vert:dE,equirect_frag:pE,linedashed_vert:mE,linedashed_frag:gE,meshbasic_vert:ME,meshbasic_frag:vE,meshlambert_vert:xE,meshlambert_frag:_E,meshmatcap_vert:EE,meshmatcap_frag:yE,meshnormal_vert:wE,meshnormal_frag:SE,meshphong_vert:TE,meshphong_frag:bE,meshphysical_vert:CE,meshphysical_frag:DE,meshtoon_vert:RE,meshtoon_frag:BE,points_vert:IE,points_frag:UE,shadow_vert:FE,shadow_frag:PE,sprite_vert:NE,sprite_frag:LE},Al=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Oa(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ti(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Er});r.uniforms.tEquirect.value=t;let o=new ke(n,r),a=t.minFilter;return t.minFilter===bs&&(t.minFilter=di),new Do(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(r)}},Vh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Do(1,10,null),this._boxMesh=new ke(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===yr||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};OE=256,og=256,zE=512,FA=class{constructor(e){this._cubeMapGenerator=new Vh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(kh(6/r),16),OE),a=Math.min(2*o,og),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Yh(o,!1,!1),i.texture.minFilter=di);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=kE());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===yr||e.mapping===Zr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(kh(n),og),zE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Pe={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Hn={basic:{uniforms:Ui([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Ui([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Ui([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Ui([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Ui([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Ui([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Ui([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Ui([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Ui([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Ui([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Ui([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Ui([Pe.common,Pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Ui([Pe.lights,Pe.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Hn.physical={uniforms:Ui([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};Hh={r:0,b:0,g:0},GE=new At,Tg=new at;Tg.set(-1,0,0,0,1,0,0,0,1);ag=256,JE=3,XE=20,bg=256,Cg=16,jE=3,KE=new W,qE=new Re,Fo=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:o=256,position:a=KE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,A=l.autoClearDepth,m=l.autoClearStencil,p=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(e.background=l.getClearColor(qE));let d=new Do(i,n,h);return d.position.copy(a),d.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=A,l.autoClearStencil=m,e.background=p,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ag,kh(e))}_fromTexture(e,t){e.mapping===yr||e.mapping===Zr?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Yh(e,!1,!1),i=Math.log2(e)-JE;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ZE(),this._integrationMaterial=$E());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cg);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-jE)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(bg*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ey());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};ly={[Ka]:"LINEAR_TONE_MAPPING",[qa]:"REINHARD_TONE_MAPPING",[Za]:"CINEON_TONE_MAPPING",[Ts]:"ACES_FILMIC_TONE_MAPPING",[el]:"AGX_TONE_MAPPING",[tl]:"NEUTRAL_TONE_MAPPING",[$a]:"CUSTOM_TONE_MAPPING"};Dg=new si,Rg=new _r(1,1),Bg=new ka(1),Ig=new Ca,Ug=new kc,Fg=new Oa,lg=[],cg=[],hg=new Float32Array(16),ug=new Float32Array(9),fg=new Float32Array(4);PA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dy(t.type)}},NA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}},LA=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(e,t[a.id],i)}}},IA=/(\w+)(\])?(\[|\.)?/g;Uo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ky(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let o=e[n];o.id in t&&i.push(o)}return i}};qy=37297,Zy=0;pg=new at;iw={[Ka]:"Linear",[qa]:"Reinhard",[Za]:"Cineon",[Ts]:"ACESFilmic",[el]:"AgX",[tl]:"Neutral",[$a]:"Custom"};Qh=new W;lw=/^[ \t]*#include +<([\w\d./]+)>/gm;hw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;fw={[ws]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};dw={[Zr]:"ENVMAP_MODE_REFRACTION"};mw={[aA]:"ENVMAP_BLENDING_MULTIPLY",[Lm]:"ENVMAP_BLENDING_MIX",[Om]:"ENVMAP_BLENDING_ADD"};vw=0,zA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kA(e),t.set(e,i)),i}},kA=class{constructor(e){this.id=vw++,this.code=e,this.usedTimes=0}};bw=0;Bw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iw=`uniform sampler2D shadow_pass;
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
}`,Uw=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Fw=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],wg=new At,ul=new W,UA=new W;zw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kw=`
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

}`,GA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vt({vertexShader:zw,fragmentShader:kw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},HA=class extends $n{constructor(e,t){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,A=null,m=null,p=typeof XRWebGLBinding<"u",d=new GA,M={},v=t.getContextAttributes(),E=null,x=null,w=[],y=[],g=new Ie,_=null,S=null,b=new _i;b.viewport=new St;let L=new _i;L.viewport=new St;let R=[b,L],B=new $c,D=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let V=w[N];return V===void 0&&(V=new vo,w[N]=V),V.getTargetRaySpace()},this.getControllerGrip=function(N){let V=w[N];return V===void 0&&(V=new vo,w[N]=V),V.getGripSpace()},this.getHand=function(N){let V=w[N];return V===void 0&&(V=new vo,w[N]=V),V.getHandSpace()};function O(N){let V=y.indexOf(N.inputSource);if(V===-1)return;let Z=w[V];Z!==void 0&&(Z.update(N.inputSource,N.frame,c||o),Z.dispatchEvent({type:N.type,data:N.inputSource}))}function H(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",j);for(let N=0;N<w.length;N++){let V=y[N];V!==null&&(y[N]=null,w[N].disconnect(V))}D=null,P=null,d.reset();for(let N in M)delete M[N];if(e.setRenderTarget(E),A=null,f=null,u=null,n=null,x=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(g.width,g.height,!1),S!==null){let N=S.camera;N.fov=S.fov,N.zoom=S.zoom,N.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:A},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(N){if(n=N,n!==null){if(E=e.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",H),n.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(g),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,K=null,q=null;v.depth&&(q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=v.stencil?nr:Zn,K=v.stencil?Cs:Gn);let de={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(de),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new qt(f.textureWidth,f.textureHeight,{format:Tn,type:Ki,depthTexture:new _r(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(n,t,Z),n.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),x=new qt(A.framebufferWidth,A.framebufferHeight,{format:Tn,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Y.setContext(n),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function j(N){for(let V=0;V<N.removed.length;V++){let Z=N.removed[V],K=y.indexOf(Z);K>=0&&(y[K]=null,w[K].disconnect(Z))}for(let V=0;V<N.added.length;V++){let Z=N.added[V],K=y.indexOf(Z);if(K===-1){for(let de=0;de<w.length;de++)if(de>=y.length){y.push(Z),K=de;break}else if(y[de]===null){y[de]=Z,K=de;break}if(K===-1)break}let q=w[K];q&&q.connect(Z)}}function G(N,V){V===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(V.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(n===null)return;let V=N.near,Z=N.far;d.texture!==null&&(d.depthNear>0&&(V=d.depthNear),d.depthFar>0&&(Z=d.depthFar)),B.near=L.near=b.near=V,B.far=L.far=b.far=Z,(D!==B.near||P!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,P=B.far),B.layers.mask=N.layers.mask|6,b.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let K=N.parent,q=B.cameras;G(B,K);for(let de=0;de<q.length;de++)G(q[de],K);B.projectionMatrix.copy(b.projectionMatrix),B.projectionMatrixInverse.copy(b.projectionMatrixInverse),S===null&&N.isPerspectiveCamera&&(S={camera:N,fov:N.fov,zoom:N.zoom}),z(N,B,K)};function z(N,V,Z){Z===null?N.matrix.copy(V.matrixWorld):(N.matrix.copy(Z.matrixWorld),N.matrix.invert(),N.matrix.multiply(V.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(V.projectionMatrix),N.projectionMatrixInverse.copy(V.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Lc*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&A===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=N)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(B)},this.getCameraTexture=function(N){return M[N]};let I=null;function U(N,V){if(h=V.getViewerPose(c||o),m=V,h!==null){let Z=h.views;A!==null&&(e.setRenderTargetFramebuffer(x,A.framebuffer),e.setRenderTarget(x));let K=!1;Z.length!==B.cameras.length&&(B.cameras.length=0,K=!0);for(let ue=0;ue<Z.length;ue++){let pe=Z[ue],Je=null;if(A!==null)Je=A.getViewport(pe);else{let De=u.getViewSubImage(f,pe);Je=De.viewport,ue===0&&(e.setRenderTargetTextures(x,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(x))}let Ce=R[ue];Ce===void 0&&(Ce=new _i,Ce.layers.enable(ue),Ce.viewport=new St,R[ue]=Ce),Ce.matrix.fromArray(pe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(pe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Je.x,Je.y,Je.width,Je.height),ue===0&&(B.matrix.copy(Ce.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),K===!0&&B.cameras.push(Ce)}let q=n.enabledFeatures;if(q&&q.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&p){u=i.getBinding();let ue=u.getDepthInformation(Z[0]);ue&&ue.isValid&&ue.texture&&d.init(ue,n.renderState)}if(q&&q.includes("camera-access")&&p){e.state.unbindTexture(),u=i.getBinding();for(let ue=0;ue<Z.length;ue++){let pe=Z[ue].camera;if(pe){let Je=M[pe];Je||(Je=new Ga,M[pe]=Je);let Ce=u.getCameraImage(pe);Je.sourceTexture=Ce}}}}for(let Z=0;Z<w.length;Z++){let K=y[Z],q=w[Z];K!==null&&q!==void 0&&q.update(K,V,c||o)}I&&I(N,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),m=null}let Y=new Sg;Y.setAnimationLoop(U),this.setAnimationLoop=function(N){I=N},this.dispose=function(){}}},Gw=new At,Pg=new at;Pg.set(-1,0,0,0,1,0,0,0,1);Vw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rr=null;Wh=class{constructor(e={}){let{canvas:t=Xm(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:A=Ki}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let p=A,d=new Set([lh,ah,oh]),M=new Set([Ki,Gn,Io,Cs,nh,rh]),v=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,g=[],_=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,L=!1,R=null,B=null,D=null,P=null;this._outputColorSpace=ri;let O=0,H=0,j=null,G=-1,z=null,I=new St,U=new St,Y=null,N=new Re(0),V=0,Z=t.width,K=t.height,q=1,de=null,Be=null,ue=new St(0,0,Z,K),pe=new St(0,0,Z,K),Je=!1,Ce=new Xr,De=new Hc,Te=!1,He=!1,Ae=new At,Ve=new W,be=new St,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function Ne(){return j===null?q:1}let Q=i;function Ue(C,J){return t.getContext(C,J)}let tt,Xe,ae,et,Le,Ye,F,T,X,$,ne,fe,ge,ie,re,Me,Oe,k,oe,he,ve,_e,ye;try{let C={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",xe,!1),Q===null){let J="webgl2";if(Q=Ue(J,C),Q===null)throw Ue(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(C){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),rt("WebGLRenderer: "+C.message),C}function Qe(){tt=new iy(Q),tt.init(),ve=new Ow(Q,tt),Xe=new YE(Q,tt,e,ve),ae=new Nw(Q,tt),Xe.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),B=Q.createFramebuffer(),D=Q.createFramebuffer(),P=Q.createFramebuffer(),et=new sy(Q),Le=new Ew,Ye=new Lw(Q,tt,ae,Le,Xe,ve,et),F=new ty(b),T=new r_(Q),_e=new QE(Q,T),X=new ny(Q,T,et,_e),$=new ay(Q,X,T,_e,et),k=new oy(Q,Xe,Ye),re=new WE(Le),ne=new _w(b,F,tt,Xe,_e,re),fe=new Hw(b,Le),ge=new ww,ie=new Rw(tt),Oe=new HE(b,F,ae,$,m,l),Me=new Pw(b,$,Xe),ye=new Qw(Q,et,Xe,ae),oe=new VE(Q,tt,et),he=new ry(Q,tt,et),et.programs=ne.programs,b.capabilities=Xe,b.extensions=tt,b.properties=Le,b.renderLists=ge,b.shadowMap=Me,b.state=ae,b.info=et}p!==Ki&&(S=new cy(p,t.width,t.height,a,n,r));let le=new HA(b,Q);this.xr=le,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C===void 0||C===q||(q=C,this.setSize(Z,K,!1))},this.getSize=function(C){return C.set(Z,K)},this.setSize=function(C,J,se=!0){if(le.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=C,K=J,t.width=Math.floor(C*q),t.height=Math.floor(J*q),se===!0&&(t.style.width=C+"px",t.style.height=J+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(Z*q,K*q).floor()},this.setDrawingBufferSize=function(C,J,se){Z=C,K=J,q=se,t.width=Math.floor(C*se),t.height=Math.floor(J*se),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,C,J)},this.setEffects=function(C){if(p===Ki){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let J=0;J<C.length;J++)if(C[J].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,J,se,ee){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,J,se,ee),ae.viewport(I.copy(ue).multiplyScalar(Ne()).round())},this.getScissor=function(C){return C.copy(pe)},this.setScissor=function(C,J,se,ee){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,J,se,ee),ae.scissor(U.copy(pe).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(C){ae.setScissorTest(Je=C)},this.setOpaqueSort=function(C){de=C},this.setTransparentSort=function(C){Be=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,se=!0){let ee=0;if(C){let te=!1;if(j!==null){let we=j.texture.format;te=d.has(we)}if(te){let we=j.texture.type,We=M.has(we),Se=Oe.getClearColor(),Fe=Oe.getClearAlpha(),$e=Se.r,it=Se.g,ht=Se.b;We?(v[0]=$e,v[1]=it,v[2]=ht,v[3]=Fe,Q.clearBufferuiv(Q.COLOR,0,v)):(E[0]=$e,E[1]=it,E[2]=ht,E[3]=Fe,Q.clearBufferiv(Q.COLOR,0,E))}else ee|=Q.COLOR_BUFFER_BIT}J&&(ee|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&Q.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),S!==null&&S.dispose(),Oe.dispose(),ge.dispose(),ie.dispose(),Ye.dispose(),Le.dispose(),F.dispose(),$.dispose(),X.dispose(),_e.dispose(),ye.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",fi),le.removeEventListener("sessionend",en),Mi.stop()};function ze(C){C.preventDefault(),ba("WebGLRenderer: Context Lost."),L=!0}function Ee(){ba("WebGLRenderer: Context Restored."),L=!1;let C=et.autoReset,J=Me.enabled,se=Me.autoUpdate,ee=Me.needsUpdate,te=Me.type;Qe(),et.autoReset=C,Me.enabled=J,Me.autoUpdate=se,Me.needsUpdate=ee,Me.type=te}function xe(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ke(C){let J=C.target;J.removeEventListener("dispose",Ke),nt(J)}function nt(C){_t(C),Le.remove(C)}function _t(C){let J=Le.get(C).programs;J!==void 0&&(J.forEach(function(se){ne.releaseProgram(se)}),(C.isShaderMaterial||C.isNodeMaterial)&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,se,ee,te,we){J===null&&(J=me);let We=te.isMesh&&te.matrixWorld.determinantAffine()<0,Se=_u(C,J,se,ee,te);ae.setMaterial(ee,We);let Fe=se.index,$e=1;if(ee.wireframe===!0){if(Fe=X.getWireframeAttribute(se),Fe===void 0)return;$e=2}let it=se.drawRange,ht=se.attributes.position,qe=it.start*$e,lt=(it.start+it.count)*$e;we!==null&&(qe=Math.max(qe,we.start*$e),lt=Math.min(lt,(we.start+we.count)*$e)),Fe!==null?(qe=Math.max(qe,0),lt=Math.min(lt,Fe.count)):ht!=null&&(qe=Math.max(qe,0),lt=Math.min(lt,ht.count));let xt=lt-qe;if(xt<0||xt===1/0)return;_e.setup(te,ee,Se,se,Fe);let Dt,Et=oe;if(Fe!==null&&(Dt=T.get(Fe),Et=he,Et.setIndex(Dt)),te.isMesh)ee.wireframe===!0?(ae.setLineWidth(ee.wireframeLinewidth*Ne()),Et.setMode(Q.LINES)):Et.setMode(Q.TRIANGLES);else if(te.isLine){let Yt=ee.linewidth;Yt===void 0&&(Yt=1),ae.setLineWidth(Yt*Ne()),te.isLineSegments?Et.setMode(Q.LINES):te.isLineLoop?Et.setMode(Q.LINE_LOOP):Et.setMode(Q.LINE_STRIP)}else te.isPoints?Et.setMode(Q.POINTS):te.isSprite&&Et.setMode(Q.TRIANGLES);if(te.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Et.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Yt=te._multiDrawStarts,je=te._multiDrawCounts,$t=te._multiDrawCount,pt=Fe?T.get(Fe).bytesPerElement:1,Rn=Le.get(ee).currentProgram.getUniforms();for(let ii=0;ii<$t;ii++)Rn.setValue(Q,"_gl_DrawID",ii),Et.render(Yt[ii]/pt,je[ii])}else if(te.isInstancedMesh)Et.renderInstances(qe,xt,te.count);else if(se.isInstancedBufferGeometry){let Yt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,je=Math.min(se.instanceCount,Yt);Et.renderInstances(qe,xt,je)}else Et.render(qe,xt)};function Lt(C,J,se,ee){R!==null&&C.isNodeMaterial&&R.setObject(ee,C),Te===!0&&re.setState(C,se,!1),C.transparent===!0&&C.side===jt&&C.forceSinglePass===!1?(C.side=Xt,C.needsUpdate=!0,lr(C,J,ee),C.side=kn,C.needsUpdate=!0,lr(C,J,ee),C.side=jt):lr(C,J,ee)}this.compile=function(C,J,se=null){se===null&&(se=C),R!==null&&R.renderStart(C,J,se),y=ie.get(se),y.init(J),_.push(y),se.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),C!==se&&C.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),y.setupLights(),R!==null&&R.updateLights(y.state.lightsArray),He=this.localClippingEnabled,Te=re.init(this.clippingPlanes,He),Te===!0&&re.setGlobalState(this.clippingPlanes,J),R!==null&&Me.render(y.state.shadowsArray,se,J);let ee=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let we=te.material;if(we)if(Array.isArray(we))for(let We=0;We<we.length;We++){let Se=we[We];Lt(Se,se,J,te),ee.add(Se)}else Lt(we,se,J,te),ee.add(we)}),y=_.pop(),R!==null&&R.renderEnd(),ee},this.compileAsync=function(C,J,se=null){let ee=this.compile(C,J,se);return new Promise(te=>{function we(){if(ee.forEach(function(We){let Fe=Le.get(We).currentProgram;(Fe===void 0||Fe.isReady())&&ee.delete(We)}),ee.size===0){te(C);return}setTimeout(we,10)}tt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ct=null;function zt(C){Ct&&Ct(C)}function fi(){Mi.stop()}function en(){Mi.start()}let Mi=new Sg;Mi.setAnimationLoop(zt),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(C){Ct=C,le.setAnimationLoop(C),C===null?Mi.stop():Mi.start()},le.addEventListener("sessionstart",fi),le.addEventListener("sessionend",en),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;R!==null&&R.renderStart(C,J);let se=le.enabled===!0&&le.isPresenting===!0,ee=S!==null&&(j===null||se)&&S.begin(b,j);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(J),J=le.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,J,j),y=ie.get(C,_.length),y.init(J),y.state.textureUnits=Ye.getTextureUnits(),_.push(y),Ae.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?De.setFromArrayCamera(J):Ce.setFromProjectionMatrix(Ae,yn,J.reversedDepth),He=this.localClippingEnabled,Te=re.init(this.clippingPlanes,He),w=ge.get(C,g.length),w.init(),g.push(w),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let We=b.xr.getDepthSensingMesh();We!==null&&Cn(We,J,-1/0,b.sortObjects)}Cn(C,J,0,b.sortObjects),w.finish(),R!==null&&R.updateLights(y.state.lightsArray),b.sortObjects===!0&&w.sort(de,Be),st=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,st&&Oe.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),Te===!0&&re.beginShadows();let te=y.state.shadowsArray;if(Me.render(te,C,J),Te===!0&&re.endShadows(),(ee&&S.hasRenderPass())===!1){let We=w.opaque,Se=w.transmissive;if(y.setupLights(),J.isArrayCamera){let Fe=J.cameras;if(Se.length>0)for(let $e=0,it=Fe.length;$e<it;$e++){let ht=Fe[$e];Dn(We,Se,C,ht)}st&&Oe.render(C);for(let $e=0,it=Fe.length;$e<it;$e++){let ht=Fe[$e];gn(w,C,ht,ht.viewport)}}else Se.length>0&&Dn(We,Se,C,J),st&&Oe.render(C),gn(w,C,J)}j!==null&&H===0&&(Ye.updateMultisampleRenderTarget(j),Ye.updateRenderTargetMipmap(j)),ee&&S.end(b),C.isScene===!0&&C.onAfterRender(b,C,J),_e.resetDefaultState(),G=-1,z=null,_.pop(),_.length>0?(y=_[_.length-1],Ye.setTextureUnits(y.state.textureUnits),Te===!0&&re.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,R!==null&&R.renderEnd()};function Cn(C,J,se,ee){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let We=J.isArrayCamera?De:Ce;if(!C.frustumCulled||C.intersectsFrustum(We)){ee&&be.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ae);let Se=$.update(C),Fe=C.material;Fe.visible&&w.push(C,Se,Fe,se,be.z,null,J)}}else if(C.isMesh||C.isLine||C.isPoints){let We=J.isArrayCamera?De:Ce;if(!C.frustumCulled||C.intersectsFrustum(We)){let Se=$.update(C),Fe=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),be.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),be.copy(Se.boundingSphere.center)),be.applyMatrix4(C.matrixWorld).applyMatrix4(Ae)),Array.isArray(Fe)){let $e=Se.groups;for(let it=0,ht=$e.length;it<ht;it++){let qe=$e[it],lt=Fe[qe.materialIndex];lt&&lt.visible&&w.push(C,Se,lt,se,be.z,qe,J)}}else Fe.visible&&w.push(C,Se,Fe,se,be.z,null,J)}}}let we=C.children;for(let We=0,Se=we.length;We<Se;We++)Cn(we[We],J,se,ee)}function gn(C,J,se,ee){let{opaque:te,transmissive:we,transparent:We}=C;y.setupLightsView(se),Te===!0&&re.setGlobalState(b.clippingPlanes,se),ee&&ae.viewport(I.copy(ee)),te.length>0&&Fi(te,J,se),we.length>0&&Fi(we,J,se),We.length>0&&Fi(We,J,se),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Dn(C,J,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ee.id]===void 0){let qe=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ee.id]=new qt(1,1,{generateMipmaps:!0,type:qe?li:Ki,minFilter:bs,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let we=y.state.transmissionRenderTarget[ee.id],We=ee.viewport||I;we.setSize(We.z*b.transmissionResolutionScale,We.w*b.transmissionResolutionScale);let Se=b.getRenderTarget(),Fe=b.getActiveCubeFace(),$e=b.getActiveMipmapLevel();b.setRenderTarget(we),b.getClearColor(N),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),st&&Oe.render(se);let it=b.toneMapping;b.toneMapping=ir;let ht=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),y.setupLightsView(ee),Te===!0&&re.setGlobalState(b.clippingPlanes,ee),Fi(C,se,ee),Ye.updateMultisampleRenderTarget(we),Ye.updateRenderTargetMipmap(we),tt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let lt=0,xt=J.length;lt<xt;lt++){let Dt=J[lt],{object:Et,geometry:Yt,material:je,group:$t}=Dt;if(je.side===jt&&Et.layers.test(ee.layers)){let pt=je.side;je.side=Xt,je.needsUpdate=!0,ar(Et,se,ee,Yt,je,$t),je.side=pt,je.needsUpdate=!0,qe=!0}}qe===!0&&(Ye.updateMultisampleRenderTarget(we),Ye.updateRenderTargetMipmap(we))}b.setRenderTarget(Se,Fe,$e),b.setClearColor(N,V),ht!==void 0&&(ee.viewport=ht),b.toneMapping=it}function Fi(C,J,se){let ee=J.isScene===!0?J.overrideMaterial:null;for(let te=0,we=C.length;te<we;te++){let We=C[te],{object:Se,geometry:Fe,group:$e}=We,it=We.material;it.allowOverride===!0&&ee!==null&&(it=ee),Se.layers.test(se.layers)&&ar(Se,J,se,Fe,it,$e)}}function ar(C,J,se,ee,te,we){R!==null&&te.isNodeMaterial&&R.setObject(C,te),C.onBeforeRender(b,J,se,ee,te,we),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(b,J,se,ee,C,we),te.transparent===!0&&te.side===jt&&te.forceSinglePass===!1?(te.side=Xt,te.needsUpdate=!0,b.renderBufferDirect(se,J,ee,te,C,we),te.side=kn,te.needsUpdate=!0,b.renderBufferDirect(se,J,ee,te,C,we),te.side=jt):b.renderBufferDirect(se,J,ee,te,C,we),C.onAfterRender(b,J,se,ee,te,we)}function ss(C){let J=0;for(let se of C)se.texture!==null&&J++;return J}function lr(C,J,se){J.isScene!==!0&&(J=me);let ee=Le.get(C),te=y.state.lights,we=y.state.shadowsArray,We=te.state.version,Se=ne.getParameters(C,te.state,we,J,se,y.state.lightProbeGridArray),Fe=ne.getProgramCacheKey(Se),$e=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?J.environment:null,ee.fog=J.fog;let it=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=F.get(C.envMap||ee.environment,it),ee.envMapRotation=ee.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",Ke),$e=new Map,ee.programs=$e,ee.programVariants=new Map);let ht=$e.get(Fe);if(ht!==void 0){if(ee.currentProgram===ht&&ee.lightsStateVersion===We)return Cr(C,Se),ht}else Se.uniforms=ne.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,se,Se),C.onBeforeCompile(Se,b),ht=ne.acquireProgram(Se,Fe),$e.set(Fe,ht),ee.uniforms=Se.uniforms;let qe=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=re.uniform),Cr(C,Se),ee.needsLights=Os(C),ee.lightsStateVersion=We,ee.needsLights&&(qe.ambientLightColor.value=te.state.ambient,qe.sunLights.value=te.state.sun,qe.sunLightShadows.value=te.state.sunShadow,qe.directionalLights.value=te.state.directional,qe.directionalLightShadows.value=te.state.directionalShadow,qe.spotLights.value=te.state.spot,qe.spotLightShadows.value=te.state.spotShadow,qe.rectAreaLights.value=te.state.rectArea,qe.ltc_1.value=te.state.rectAreaLTC1,qe.ltc_2.value=te.state.rectAreaLTC2,qe.pointLights.value=te.state.point,qe.pointLightShadows.value=te.state.pointShadow,qe.hemisphereLights.value=te.state.hemi,qe.sunShadowMatrix.value=te.state.sunShadowMatrix,qe.sunShadowCascade.value=te.state.sunShadowCascade,qe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,qe.spotLightMatrix.value=te.state.spotLightMatrix,qe.spotLightMap.value=te.state.spotLightMap,qe.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=ss(y.state.lightProbeGridArray),ee.currentProgram=ht,ee.uniformsList=null,ht}function Wo(C,J,se,ee,te){let we=Le.get(C),We=we.currentProgram.id+","+ee+","+te,Se=we.programVariants.get(We);return Se===void 0?(Se=lr(C,J,se),we.programVariants.set(We,Se)):(we.currentProgram=Se,we.uniformsList=null,we.outputColorSpace=ee,we.toneMapping=te),Se}function Ze(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=Uo.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function Cr(C,J){let se=Le.get(C);se.outputColorSpace=J.outputColorSpace,se.batching=J.batching,se.batchingColor=J.batchingColor,se.instancing=J.instancing,se.instancingColor=J.instancingColor,se.instancingMorph=J.instancingMorph,se.skinning=J.skinning,se.morphTargets=J.morphTargets,se.morphNormals=J.morphNormals,se.morphColors=J.morphColors,se.morphTargetsCount=J.morphTargetsCount,se.numClippingPlanes=J.numClippingPlanes,se.numIntersection=J.numClipIntersection,se.vertexAlphas=J.vertexAlphas,se.vertexTangents=J.vertexTangents,se.toneMapping=J.toneMapping}function _u(C,J,se,ee,te){J.isScene!==!0&&(J=me),Ye.resetTextureUnits();let we=J.fog,We=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?J.environment:null,Se=j===null?b.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ut.workingColorSpace,Fe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,$e=F.get(ee.envMap||We,Fe),it=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ht=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!se.morphAttributes.position,lt=!!se.morphAttributes.normal,xt=!!se.morphAttributes.color,Dt=ir;ee.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Dt=b.toneMapping);let Et=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Yt=Et!==void 0?Et.length:0,je=Le.get(ee),$t=y.state.lights;if(Te===!0&&(He===!0||C!==z)){let yt=C===z&&ee.id===G;re.setState(ee,C,yt)}let pt=!1,Rn=!1;ee.version===je.__version?je.needsLights&&je.lightsStateVersion!==$t.state.version||te.isBatchedMesh&&je.batching===!1||!te.isBatchedMesh&&je.batching===!0||te.isBatchedMesh&&je.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&je.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&je.instancing===!1||!te.isInstancedMesh&&je.instancing===!0||te.isSkinnedMesh&&je.skinning===!1||!te.isSkinnedMesh&&je.skinning===!0||te.isInstancedMesh&&je.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&je.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&je.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&je.instancingMorph===!1&&te.morphTexture!==null||je.envMap!==$e||ee.fog===!0&&je.fog!==we||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==re.numPlanes||je.numIntersection!==re.numIntersection)||je.vertexAlphas!==it||je.vertexTangents!==ht||je.morphTargets!==qe||je.morphNormals!==lt||je.morphColors!==xt||je.morphTargetsCount!==Yt||je.numLightProbeGrids!==ss(y.state.lightProbeGridArray)?pt=!0:(je.outputColorSpace!==Se||je.toneMapping!==Dt)&&(Rn=!0):(pt=!0,je.__version=ee.version);let ii=je.currentProgram;(pt===!0||Rn===!0)&&(ii=Rn===!0?Wo(ee,J,te,Se,Dt):lr(ee,J,te),R&&ee.isNodeMaterial&&R.onUpdateProgram(ee,ii,je));let os=!1,Mn=!1,tn=!1,mt=ii.getUniforms(),kt=je.uniforms;if(ae.useProgram(ii.program)&&(os=!0,Mn=!0,tn=!0),ee.id!==G&&(G=ee.id,Mn=!0),os||z!==C){ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),mt.setValue(Q,"projectionMatrix",C.projectionMatrix),mt.setValue(Q,"viewMatrix",C.matrixWorldInverse);let Pt=mt.map.cameraPosition;Pt!==void 0&&Pt.setValue(Q,Ve.setFromMatrixPosition(C.matrixWorld)),Xe.logarithmicDepthBuffer&&mt.setValue(Q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&mt.setValue(Q,"isOrthographic",C.isOrthographicCamera===!0),z!==C&&(z=C,Mn=!0,tn=!0)}if(je.needsLights&&($t.state.sunShadowMap.length>0&&mt.setValue(Q,"sunShadowMap",$t.state.sunShadowMap,Ye),$t.state.directionalShadowMap.length>0&&mt.setValue(Q,"directionalShadowMap",$t.state.directionalShadowMap,Ye),$t.state.spotShadowMap.length>0&&mt.setValue(Q,"spotShadowMap",$t.state.spotShadowMap,Ye),$t.state.pointShadowMap.length>0&&mt.setValue(Q,"pointShadowMap",$t.state.pointShadowMap,Ye)),te.isSkinnedMesh){mt.setOptional(Q,te,"bindMatrix"),mt.setOptional(Q,te,"bindMatrixInverse");let yt=te.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),mt.setValue(Q,"boneTexture",yt.boneTexture,Ye))}te.isBatchedMesh&&(mt.setOptional(Q,te,"batchingTexture"),mt.setValue(Q,"batchingTexture",te._matricesTexture,Ye),mt.setOptional(Q,te,"batchingIdTexture"),mt.setValue(Q,"batchingIdTexture",te._indirectTexture,Ye),mt.setOptional(Q,te,"batchingColorTexture"),te._colorsTexture!==null&&mt.setValue(Q,"batchingColorTexture",te._colorsTexture,Ye));let Ai=se.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&k.update(te,se,ii),(Mn||je.receiveShadow!==te.receiveShadow)&&(je.receiveShadow=te.receiveShadow,mt.setValue(Q,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&J.environment!==null&&(kt.envMapIntensity.value=J.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Yw()),Mn){if(mt.setValue(Q,"toneMappingExposure",b.toneMappingExposure),je.needsLights&&Dr(kt,tn),we&&ee.fog===!0&&fe.refreshFogUniforms(kt,we),fe.refreshMaterialUniforms(kt,ee,q,K,y.state.transmissionRenderTarget[C.id]),je.needsLights&&je.numLightProbeGrids>0){let yt=x,Pt=0;for(let nn of y.state.lightProbeGridArray)nn.texture!==null&&(yt.textures[Pt]=nn.texture,yt.min[Pt]=nn.boundingBox.min,yt.max[Pt]=nn.boundingBox.max,yt.resolution[Pt]=nn.resolution,yt.intensity[Pt]=nn.intensity,Pt++);for(let nn in yt)yt[nn].length=Pt;kt.probesSH.value=yt.textures,kt.probesMin.value=yt.min,kt.probesMax.value=yt.max,kt.probesResolution.value=yt.resolution,kt.probesIntensity.value=yt.intensity}Uo.upload(Q,Ze(je),kt,Ye)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Uo.upload(Q,Ze(je),kt,Ye),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&mt.setValue(Q,"center",te.center),mt.setValue(Q,"modelViewMatrix",te.modelViewMatrix),mt.setValue(Q,"normalMatrix",te.normalMatrix),mt.setValue(Q,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let yt=ee.uniformsGroups;for(let Pt=0,nn=yt.length;Pt<nn;Pt++){let Rr=yt[Pt];ye.update(Rr,ii),ye.bind(Rr,ii)}}return ii}function Dr(C,J){C.ambientLightColor.needsUpdate=J,C.sunLights.needsUpdate=J,C.sunLightShadows.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function Os(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,J,se){let ee=Le.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Le.get(C.texture).__webglTexture=J,Le.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){let se=Le.get(C);se.__webglFramebuffer=J,se.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,se=0){j=C,O=J,H=se;let ee=null,te=!1,we=!1;if(C){let Se=Le.get(C);if(Se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(Q.FRAMEBUFFER,Se.__webglFramebuffer),I.copy(C.viewport),U.copy(C.scissor),Y=C.scissorTest,ae.viewport(I),ae.scissor(U),ae.setScissorTest(Y),G=-1;return}else if(Se.__webglFramebuffer===void 0)Ye.setupRenderTarget(C);else if(Se.__hasExternalTextures)Ye.rebindTextures(C,Le.get(C.texture).__webglTexture,Le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let it=C.depthTexture;if(Se.__boundDepthTexture!==it){if(it!==null&&Le.has(it)&&(C.width!==it.image.width||C.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(C)}}let Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(we=!0);let $e=Le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[J])?ee=$e[J][se]:ee=$e[J],te=!0):C.samples>0&&Ye.useMultisampledRTT(C)===!1?ee=Le.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?ee=$e[se]:ee=$e,I.copy(C.viewport),U.copy(C.scissor),Y=C.scissorTest}else I.copy(ue).multiplyScalar(q).round(),U.copy(pe).multiplyScalar(q).round(),Y=Je;if(se!==0&&(ee=B),ae.bindFramebuffer(Q.FRAMEBUFFER,ee)&&ae.drawBuffers(C,ee),ae.viewport(I),ae.scissor(U),ae.setScissorTest(Y),te){let Se=Le.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se.__webglTexture,se)}else if(we){let Se=J;for(let Fe=0;Fe<C.textures.length;Fe++){let $e=Le.get(C.textures[Fe]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Fe,$e.__webglTexture,se,Se)}}else if(C!==null&&se!==0){let Se=Le.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Se.__webglTexture,se)}G=-1};function Jo(C){let J=Le.get(C);return(J.__readFormat!==C.format||J.__readType!==C.type)&&(J.__readFormat=C.format,J.__readType=C.type,J.__formatReadable=Xe.textureFormatReadable(C.format),J.__typeReadable=Xe.textureTypeReadable(C.type)),J}this.readRenderTargetPixels=function(C,J,se,ee,te,we,We,Se=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let $e=ae.getBoundFramebuffer(Q.READ_FRAMEBUFFER);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,Fe);try{let it=C.textures[Se],ht=it.format,qe=it.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Se);let lt=Jo(it);if(lt.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-ee&&se>=0&&se<=C.height-te&&Q.readPixels(J,se,ee,te,ve.convert(ht),ve.convert(qe),we)}finally{ae.bindFramebuffer(Q.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,J,se,ee,te,we,We,Se=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(J>=0&&J<=C.width-ee&&se>=0&&se<=C.height-te){let $e=ae.getBoundFramebuffer(Q.READ_FRAMEBUFFER);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,Fe);let it=C.textures[Se],ht=it.format,qe=it.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Se);let lt=Jo(it);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,xt),Q.bufferData(Q.PIXEL_PACK_BUFFER,we.byteLength,Q.STREAM_READ),Q.readPixels(J,se,ee,te,ve.convert(ht),ve.convert(qe),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(Q.READ_FRAMEBUFFER,$e);let Dt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Km(Q,Dt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,xt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,we),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(xt),Q.deleteSync(Dt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,se=0){let ee=Math.pow(2,-se),te=Math.floor(C.image.width*ee),we=Math.floor(C.image.height*ee),We=J!==null?J.x:0,Se=J!==null?J.y:0;Ye.setTexture2D(C,0),ae.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,se,0,0,We,Se,te,we),ae.unbindTexture()},this.copyTextureToTexture=function(C,J,se=null,ee=null,te=0,we=0){let We,Se,Fe,$e,it,ht,qe,lt,xt,Dt=C.isCompressedTexture?C.mipmaps[we]:C.image;if(se!==null)We=se.max.x-se.min.x,Se=se.max.y-se.min.y,Fe=se.isBox3?se.max.z-se.min.z:1,$e=se.min.x,it=se.min.y,ht=se.isBox3?se.min.z:0;else{let mt=Math.pow(2,-te);We=Math.floor(C.width*mt),Se=Math.floor(C.height*mt),C.isDataArrayTexture?Fe=Dt.depth:C.isData3DTexture?Fe=Math.floor(Dt.depth*mt):Fe=1,$e=0,it=0,ht=0}ee!==null?(qe=ee.x,lt=ee.y,xt=ee.z):(qe=0,lt=0,xt=0);let Et=ve.convert(J.format),Yt=ve.convert(J.type),je;J.isData3DTexture?(Ye.setTexture3D(J,0),je=Q.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ye.setTexture2DArray(J,0),je=Q.TEXTURE_2D_ARRAY):(Ye.setTexture2D(J,0),je=Q.TEXTURE_2D),ae.activeTexture(Q.TEXTURE0),ae.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,J.flipY),ae.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),ae.pixelStorei(Q.UNPACK_ALIGNMENT,J.unpackAlignment);let $t=ae.getParameter(Q.UNPACK_ROW_LENGTH),pt=ae.getParameter(Q.UNPACK_IMAGE_HEIGHT),Rn=ae.getParameter(Q.UNPACK_SKIP_PIXELS),ii=ae.getParameter(Q.UNPACK_SKIP_ROWS),os=ae.getParameter(Q.UNPACK_SKIP_IMAGES);ae.pixelStorei(Q.UNPACK_ROW_LENGTH,Dt.width),ae.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Dt.height),ae.pixelStorei(Q.UNPACK_SKIP_PIXELS,$e),ae.pixelStorei(Q.UNPACK_SKIP_ROWS,it),ae.pixelStorei(Q.UNPACK_SKIP_IMAGES,ht);let Mn=C.isDataArrayTexture||C.isData3DTexture,tn=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){let mt=Le.get(C),kt=Le.get(J),Ai=Le.get(mt.__renderTarget),yt=Le.get(kt.__renderTarget);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,Ai.__webglFramebuffer),ae.bindFramebuffer(Q.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Pt=0;Pt<Fe;Pt++)Mn&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Le.get(C).__webglTexture,te,ht+Pt),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Le.get(J).__webglTexture,we,xt+Pt)),Q.blitFramebuffer($e,it,$e+We,it+Se,qe,lt,qe+We,lt+Se,Q.DEPTH_BUFFER_BIT,Q.NEAREST);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ae.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||Le.has(C)){let mt=Le.get(C),kt=Le.get(J);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,D),ae.bindFramebuffer(Q.DRAW_FRAMEBUFFER,P);for(let Ai=0;Ai<Fe;Ai++)Mn?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,mt.__webglTexture,te,ht+Ai):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,mt.__webglTexture,te),tn?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,kt.__webglTexture,we,xt+Ai):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,kt.__webglTexture,we),te!==0?Q.blitFramebuffer($e,it,$e+We,it+Se,qe,lt,qe+We,lt+Se,Q.COLOR_BUFFER_BIT,Q.NEAREST):tn?Q.copyTexSubImage3D(je,we,qe,lt,xt+Ai,$e,it,We,Se):Q.copyTexSubImage2D(je,we,qe,lt,$e,it,We,Se);ae.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ae.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else tn?C.isDataTexture||C.isData3DTexture?Q.texSubImage3D(je,we,qe,lt,xt,We,Se,Fe,Et,Yt,Dt.data):J.isCompressedArrayTexture?Q.compressedTexSubImage3D(je,we,qe,lt,xt,Dt.width,Dt.height,Fe,Et,Dt.data):Q.texSubImage3D(je,we,qe,lt,xt,We,Se,Fe,Et,Yt,Dt):C.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,we,qe,lt,We,Se,Et,Yt,Dt.data):C.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,we,qe,lt,Dt.width,Dt.height,Et,Dt.data):Q.texSubImage2D(Q.TEXTURE_2D,we,qe,lt,We,Se,Et,Yt,Dt);ae.pixelStorei(Q.UNPACK_ROW_LENGTH,$t),ae.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,pt),ae.pixelStorei(Q.UNPACK_SKIP_PIXELS,Rn),ae.pixelStorei(Q.UNPACK_SKIP_ROWS,ii),ae.pixelStorei(Q.UNPACK_SKIP_IMAGES,os),we===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&Q.generateMipmap(je),ae.unbindTexture()},this.initRenderTarget=function(C){Le.get(C).__webglFramebuffer===void 0&&Ye.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ye.setTextureCube(C,0):C.isData3DTexture?Ye.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ye.setTexture2DArray(C,0):Ye.setTexture2D(C,0),ae.unbindTexture()},this.resetState=function(){O=0,H=0,j=null,ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}});var pn,Ww,QA,Jw,ts,Lo=Mt(()=>{ui();pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ww=new Es(-1,1,1,-1,0,1),QA=class extends Zt{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}},Jw=new QA,ts=class{constructor(e){this._mesh=new ke(Jw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ww)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Oo,Ng=Mt(()=>{ui();Lo();Oo=class extends pn{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Re}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}}});var Og,Lg=Mt(()=>{Og='<svg xmlns="http://www.w3.org/2000/svg" width="828" height="192" viewBox="0 0 207 48"><g transform="translate(-4 -4)"><path fill="#1e8f8e" fill-rule="evenodd" d="M23.33 50.37C23.06 50.23 22.61 49.95 22.32 49.73C22.03 49.52 21.19 48.95 20.46 48.47C19.73 47.99 18.63 47.26 18.00 46.84C17.37 46.43 16.62 45.92 16.32 45.70C16.02 45.49 15.15 44.88 14.38 44.34C13.60 43.81 12.32 42.92 11.53 42.37C10.74 41.82 9.88 41.24 9.62 41.08C9.37 40.92 8.47 40.32 7.62 39.74C4.45 37.55 4.36 37.48 4.15 36.83C3.97 36.27 3.96 14.02 4.15 13.54C4.40 12.89 4.76 12.90 5.76 13.61C7.00 14.48 9.32 16.05 11.50 17.50C13.62 18.91 14.26 19.34 15.21 20.03C15.70 20.37 16.46 20.91 16.91 21.21C17.35 21.51 18.06 22.00 18.48 22.30C20.00 23.38 22.94 25.31 23.47 25.57C23.91 25.78 24.44 25.81 24.77 25.65C24.98 25.54 25.45 25.22 28.09 23.41C28.99 22.79 30.14 22.01 30.66 21.67C31.17 21.33 31.80 20.91 32.06 20.73C34.32 19.22 35.29 18.55 36.09 17.97C38.02 16.57 38.50 16.24 39.73 15.43C40.42 14.97 41.40 14.32 41.89 13.98C43.33 13.01 43.89 12.98 44.13 13.88C44.28 14.45 44.17 36.68 44.01 37.04C43.81 37.47 43.50 37.76 42.44 38.46C41.17 39.29 40.45 39.78 39.82 40.23C39.52 40.45 38.82 40.94 38.25 41.32C37.68 41.71 36.97 42.21 36.66 42.44C36.35 42.67 35.71 43.10 35.25 43.40C34.42 43.94 34.25 44.06 32.69 45.11C32.26 45.40 31.68 45.78 31.41 45.95C31.13 46.12 30.55 46.52 30.12 46.84C29.70 47.16 29.08 47.59 28.75 47.81C28.42 48.03 28.03 48.31 27.88 48.44C27.24 48.96 25.14 50.34 24.67 50.55C24.31 50.70 23.86 50.65 23.33 50.37ZM24.75 45.81C24.90 45.74 25.34 45.45 25.73 45.15C26.12 44.86 26.79 44.39 27.23 44.10C27.67 43.81 28.17 43.48 28.34 43.36C28.52 43.24 29.43 42.63 30.37 42.00C31.31 41.38 32.34 40.67 32.65 40.44C32.96 40.21 33.57 39.79 34.00 39.50C34.43 39.21 35.08 38.76 35.44 38.50C35.80 38.24 36.44 37.80 36.86 37.53C40.09 35.43 40.11 35.41 40.19 33.70C40.32 31.02 39.75 30.34 38.30 31.46C37.64 31.96 36.80 32.55 35.72 33.27C35.10 33.68 34.37 34.17 34.09 34.35C33.82 34.54 33.14 34.99 32.58 35.36C32.02 35.73 31.12 36.35 30.58 36.73C27.65 38.82 25.01 40.59 24.64 40.72C23.92 40.96 23.73 40.88 21.55 39.39C19.11 37.73 17.41 36.59 16.56 36.05C16.17 35.80 15.49 35.33 15.06 35.00C14.29 34.42 11.76 32.67 10.77 32.02C10.48 31.84 10.10 31.57 9.92 31.43C8.53 30.32 8.00 30.76 8.00 33.02C8.00 35.02 8.12 35.28 9.45 36.23C10.50 36.97 13.13 38.77 13.50 39.00C14.01 39.31 16.65 41.12 17.62 41.81C20.06 43.55 20.09 43.57 22.50 45.16C23.77 46.00 24.11 46.10 24.75 45.81ZM24.74 35.51C25.06 35.39 25.60 35.04 26.22 34.56C26.43 34.40 26.85 34.10 27.16 33.90C27.47 33.69 28.11 33.24 28.59 32.89C29.07 32.54 30.04 31.88 30.73 31.43C32.33 30.37 34.66 28.80 35.75 28.03C36.21 27.70 37.20 27.02 37.94 26.51C40.15 25.00 40.30 24.75 40.21 22.53C40.13 20.31 39.74 20.22 37.34 21.85C36.69 22.30 35.96 22.78 35.72 22.93C35.48 23.08 35.08 23.34 34.84 23.51C34.60 23.68 33.65 24.34 32.72 24.99C31.79 25.63 30.82 26.32 30.56 26.51C30.30 26.70 29.71 27.10 29.25 27.40C28.79 27.70 28.20 28.09 27.94 28.27C24.10 30.87 24.08 30.88 22.57 29.84C21.12 28.85 20.79 28.62 19.94 27.99C19.44 27.63 18.69 27.11 18.28 26.85C16.85 25.94 12.94 23.28 11.22 22.06C8.12 19.86 8.03 19.88 8.03 22.78C8.03 24.90 8.15 25.18 9.44 25.96C9.66 26.10 10.36 26.56 11.00 27.00C11.64 27.43 12.41 27.95 12.72 28.14C13.03 28.34 13.58 28.72 13.94 29.00C14.30 29.28 14.85 29.67 15.16 29.88C15.47 30.08 16.04 30.46 16.42 30.73C18.13 31.92 19.23 32.66 20.28 33.35C20.90 33.75 21.67 34.27 22.00 34.50C23.48 35.56 24.06 35.77 24.74 35.51Z"></path><path fill="#FFFFFF" fill-rule="evenodd" d="M197.34 37.65C193.81 37.35 190.62 35.61 188.76 32.96C186.06 29.13 185.47 22.86 187.47 19.31C187.62 19.05 187.87 18.58 188.03 18.25C188.99 16.34 190.10 15.23 192.45 13.82C195.21 12.17 200.09 11.92 202.88 13.30C206.38 15.04 207.57 16.17 209.09 19.19C210.00 20.98 210.33 22.43 210.33 24.56C210.33 30.36 207.77 34.57 202.86 36.83C201.67 37.37 198.94 37.78 197.34 37.65ZM175.52 37.43C175.30 37.29 175.12 37.04 174.95 36.62C174.85 36.36 174.84 35.70 174.81 26.53C174.78 15.51 174.82 16.37 174.31 15.91C173.90 15.54 173.91 15.54 170.09 15.50C166.64 15.47 166.59 15.47 166.24 15.33C164.80 14.75 164.75 13.36 166.16 12.99C166.70 12.85 185.60 12.87 186.06 13.01C187.06 13.32 187.26 14.53 186.40 15.12C185.91 15.46 185.86 15.46 182.06 15.50C176.94 15.55 177.34 15.14 177.41 20.16C177.52 28.52 177.48 36.13 177.33 36.50C176.97 37.40 176.13 37.83 175.52 37.43ZM64.00 37.40C63.61 37.23 63.32 36.88 63.18 36.41C63.14 36.30 63.12 32.28 63.12 26.84C63.13 16.21 63.13 16.40 62.66 15.88C62.33 15.52 62.46 15.53 58.62 15.50C54.74 15.46 54.74 15.46 54.20 15.06C53.34 14.44 53.51 13.37 54.52 13.02C55.02 12.85 73.83 12.84 74.39 13.02C75.60 13.39 75.57 14.76 74.34 15.32C74.03 15.47 74.03 15.47 70.44 15.50C66.37 15.54 66.46 15.52 66.11 16.05C65.81 16.48 65.82 16.26 65.86 26.34C65.89 35.14 65.89 35.93 65.79 36.26C65.53 37.15 64.68 37.69 64.00 37.40ZM144.84 37.37C144.54 37.28 144.16 36.91 143.99 36.55C143.83 36.18 143.72 14.74 143.88 13.95C144.25 12.14 146.02 12.26 147.38 14.20C147.96 15.04 148.19 15.35 149.98 17.75C150.53 18.49 151.15 19.35 151.36 19.66C151.57 19.97 151.98 20.52 152.26 20.89C152.55 21.25 153.04 21.93 153.36 22.39C153.68 22.84 154.09 23.42 154.28 23.66C154.47 23.90 154.82 24.39 155.07 24.75C155.32 25.11 155.82 25.80 156.18 26.29C157.44 27.96 158.40 29.29 159.02 30.19C160.35 32.14 160.97 32.12 160.95 30.12C160.84 16.32 160.86 13.95 161.10 13.49C161.60 12.50 162.82 12.46 163.40 13.40C163.64 13.79 163.72 35.59 163.48 36.20C162.86 37.81 161.07 37.57 159.68 35.68C158.52 34.10 158.16 33.61 157.24 32.37C156.74 31.70 156.23 30.98 156.10 30.78C155.97 30.57 155.67 30.17 155.44 29.88C155.21 29.58 154.78 29.01 154.50 28.59C154.21 28.18 153.58 27.31 153.09 26.66C152.60 26.00 152.13 25.35 152.04 25.21C151.95 25.06 151.49 24.43 151.02 23.80C150.54 23.17 149.83 22.21 149.44 21.67C147.66 19.23 147.55 19.10 147.05 19.02C146.50 18.93 146.39 19.35 146.51 21.02C146.68 23.35 146.63 36.09 146.45 36.48C146.13 37.19 145.47 37.55 144.84 37.37ZM71.85 37.29C71.22 37.05 70.92 36.36 71.13 35.59C71.19 35.38 73.08 31.52 73.62 30.50C73.73 30.31 73.95 29.86 74.12 29.50C74.29 29.14 74.51 28.69 74.62 28.50C74.72 28.31 76.48 24.78 78.54 20.66C82.51 12.68 82.46 12.78 82.95 12.54C84.04 11.99 84.53 12.45 85.89 15.28C86.05 15.62 86.29 16.09 86.41 16.31C86.53 16.54 86.75 16.97 86.89 17.28C87.04 17.59 87.26 18.04 87.39 18.28C87.52 18.52 87.75 18.97 87.89 19.28C88.04 19.59 88.26 20.04 88.39 20.28C88.52 20.52 88.75 20.97 88.89 21.28C89.04 21.59 89.26 22.04 89.39 22.28C89.52 22.52 89.75 22.97 89.89 23.28C90.04 23.59 90.26 24.04 90.39 24.28C90.52 24.52 90.75 24.97 90.89 25.28C91.04 25.59 91.26 26.04 91.39 26.28C91.52 26.52 91.75 26.97 91.89 27.28C92.04 27.59 92.26 28.04 92.39 28.28C92.52 28.52 92.75 28.97 92.89 29.28C93.04 29.59 93.26 30.04 93.39 30.28C93.52 30.52 93.75 30.97 93.89 31.28C94.04 31.59 94.26 32.04 94.39 32.28C94.52 32.52 94.73 32.93 94.85 33.19C94.97 33.45 95.19 33.88 95.33 34.16C95.84 35.15 95.94 35.37 96.01 35.71C96.16 36.48 95.84 37.09 95.16 37.28C94.27 37.54 93.52 36.93 92.88 35.44C91.57 32.36 90.81 31.11 90.11 30.91C89.47 30.72 77.26 30.80 76.84 30.99C76.32 31.22 75.91 31.82 75.15 33.44C75.00 33.76 74.82 34.14 74.74 34.28C74.67 34.42 74.39 34.98 74.11 35.52C73.33 37.08 72.68 37.59 71.85 37.29ZM116.62 37.25C115.93 37.04 114.03 35.18 112.12 32.84C111.75 32.40 110.86 31.41 110.13 30.65C108.28 28.69 108.70 28.85 105.17 28.82C100.80 28.79 101.17 28.42 101.12 32.88C101.09 35.12 101.06 36.10 101.00 36.27C100.55 37.70 98.76 37.53 98.44 36.04C98.23 35.09 98.40 14.30 98.61 13.86C98.84 13.41 99.06 13.19 99.50 13.02C99.86 12.87 109.80 12.85 110.90 12.99C114.37 13.43 117.33 15.85 118.09 18.87C119.11 22.95 117.30 26.80 113.82 27.97C113.04 28.23 112.79 28.37 112.66 28.65C112.39 29.23 112.59 29.55 114.34 31.38C114.72 31.77 115.29 32.40 115.60 32.78C115.90 33.15 116.48 33.81 116.87 34.25C117.70 35.17 117.91 35.46 118.00 35.90C118.20 36.77 117.45 37.51 116.62 37.25ZM129.96 37.19C121.66 37.15 122.08 37.21 121.64 35.92C121.48 35.45 121.44 15.16 121.60 14.54C121.88 13.44 122.33 13.05 123.45 12.93C124.71 12.81 138.85 12.89 139.20 13.02C140.13 13.38 140.27 14.57 139.43 15.00C138.99 15.23 138.20 15.25 131.69 15.25C124.25 15.24 124.58 15.19 124.31 16.26C124.19 16.72 124.18 22.52 124.30 22.92C124.59 23.89 124.19 23.84 131.59 23.88C138.46 23.91 138.26 23.90 138.77 24.26C139.44 24.74 139.27 25.77 138.45 26.17C138.09 26.34 138.09 26.34 131.66 26.38C124.48 26.41 124.96 26.38 124.58 26.85C124.24 27.26 124.22 27.44 124.22 30.56C124.22 33.75 124.24 33.91 124.61 34.32C125.05 34.80 124.64 34.78 132.11 34.79C139.59 34.80 139.25 34.78 139.70 35.26C140.21 35.79 140.07 36.68 139.42 37.01C139.14 37.15 138.28 37.25 137.50 37.23C137.24 37.23 133.85 37.21 129.96 37.19ZM200.41 34.85C202.18 34.48 204.22 33.29 205.22 32.03C206.53 30.38 206.82 29.72 207.32 27.34C208.54 21.43 205.52 16.37 200.03 15.14C199.46 15.01 197.13 15.00 196.41 15.12C195.78 15.22 194.51 15.70 193.50 16.22C191.74 17.11 190.03 19.57 189.30 22.25C189.01 23.28 189.07 26.37 189.40 27.70C190.42 31.81 193.35 34.50 197.31 34.96C197.79 35.02 199.98 34.94 200.41 34.85ZM88.26 28.21C89.08 27.83 88.97 27.24 87.59 24.69C87.47 24.46 87.27 24.07 87.15 23.81C87.03 23.55 86.78 23.04 86.59 22.66C86.40 22.29 86.14 21.74 86.03 21.43C85.91 21.13 85.65 20.56 85.45 20.17C85.26 19.79 84.99 19.24 84.86 18.97C84.44 18.03 83.83 17.31 83.47 17.31C83.07 17.31 81.66 19.92 80.06 23.59C79.90 23.97 79.67 24.45 79.55 24.66C78.07 27.26 78.00 28.14 79.26 28.31C80.24 28.44 87.95 28.35 88.26 28.21ZM110.51 26.09C112.32 25.86 113.56 25.29 114.50 24.27C116.08 22.55 115.95 19.35 114.25 17.63C112.29 15.64 111.19 15.36 105.46 15.39C100.63 15.41 101.16 14.76 101.14 20.70C101.12 25.85 101.11 25.81 101.91 26.09C102.29 26.23 109.43 26.23 110.51 26.09ZM23.79 20.87C23.17 20.72 21.30 19.41 20.99 18.91C20.61 18.29 21.15 17.79 24.84 15.35C27.38 13.68 29.43 12.27 31.34 10.89C32.82 9.82 33.32 9.79 34.65 10.67C36.02 11.58 36.31 11.89 36.31 12.43C36.31 12.98 35.46 13.63 29.72 17.44C27.05 19.21 26.57 19.54 25.78 20.10C24.70 20.87 24.35 21.00 23.79 20.87ZM15.37 15.13C15.11 15.05 14.83 14.88 13.97 14.31C12.18 13.11 12.17 12.67 13.91 11.48C14.87 10.82 16.97 9.42 17.59 9.02C17.90 8.82 18.86 8.15 19.72 7.54C24.66 3.98 24.77 3.94 26.26 4.94C28.47 6.43 28.54 6.89 26.76 8.08C26.39 8.32 25.70 8.81 25.22 9.15C24.41 9.74 23.70 10.24 22.11 11.33C21.78 11.56 21.08 12.03 20.55 12.38C20.02 12.73 19.43 13.13 19.22 13.27C17.07 14.72 16.77 14.90 16.39 15.04C15.96 15.19 15.66 15.21 15.37 15.13Z"></path></g></svg>'});function Tr(s,{srgb:e=!0,repeat:t=!1,aniso:i=8}={}){let n=new za(s);return e&&(n.colorSpace=ri),n.anisotropy=i,t&&(n.wrapS=n.wrapT=qn),n}function dl(s,e,t,i=4){let n=new Float32Array(s*e),r={},o=(a,l)=>{let c=a+","+l;return c in r||(r[c]=jw()),r[c]};for(let a=0;a<i;a++){let l=t/Math.pow(2,a),c=Math.pow(.5,a);for(let h=0;h<e;h++)for(let u=0;u<s;u++){let f=u/l,A=h/l,m=Math.floor(f),p=Math.floor(A),d=f-m,M=A-p,v=d*d*(3-2*d),E=M*M*(3-2*M),x=o(m+a*97,p),w=o(m+1+a*97,p),y=o(m+a*97,p+1),g=o(m+1+a*97,p+1);n[h*s+u]+=(x+(w-x)*v+(y+(g-y)*v-(x+(w-x)*v))*E)*c}}return n}function zg(){return new Promise(s=>{let e=Og.replace(/#FFFFFF/gi,"#16114B"),t=new Image;t.onload=()=>{Bs=t,s()},t.onerror=()=>s(),t.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e)})}function jh({w:s=768,height:e=31,circ:t=11.6,livery:i="core",index:n=0}={}){let r=Math.round(s*e/t),[o,a]=Sr(s,r),[l,c]=Sr(s,r),h=r/e;a.fillStyle="#E9E6DF",a.fillRect(0,0,s,r);let u=dl(s>>3,(r>>3)+1,48,4),f=a.getImageData(0,0,s,r),A=f.data;for(let v=0;v<r;v++)for(let E=0;E<s;E++){let x=u[(v>>3)*(s>>3)+(E>>3)]-1,w=(v*s+E)*4,y=Math.pow(v/r,6)*.22;A[w]=Math.max(0,A[w]+x*10-y*120),A[w+1]=Math.max(0,A[w+1]+x*10-y*128),A[w+2]=Math.max(0,A[w+2]+x*9-y*130)}a.putImageData(f,0,0),c.fillStyle="#808080",c.fillRect(0,0,s,r);let m=2.3*h;for(let v=m*.5;v<r;v+=m){a.fillStyle="rgba(60,58,70,.22)",a.fillRect(0,v,s,2),c.fillStyle="#3a3a3a",c.fillRect(0,v-1,s,4);for(let E=0;E<s;E+=14)c.fillStyle="#b0b0b0",c.fillRect(E,v+7,3,3),c.fillRect(E,v-9,3,3)}for(let v=0;v<4;v++){let E=v/4*s+s*.125;a.fillStyle="rgba(60,58,70,.16)",a.fillRect(E,0,2,r),c.fillStyle="#404040",c.fillRect(E-1,0,4,r)}if(i==="core"){a.fillStyle="#16114B",a.fillRect(0,r*.035,s,.7*h),a.fillStyle="#EE7B30",a.fillRect(0,r*.035+.85*h,s,.22*h);let v=dl(128,128,18,3);for(let E=0;E<r*.36;E+=2)for(let x=0;x<s;x+=2){let w=v[(E*.25|0)%128*128+(x>>3)%128],y=Math.min(1,Math.min(E-r*.18,r*.36-E)/(r*.03));E>r*.18&&w>1.02-y*.15&&(a.fillStyle=`rgba(236,242,255,${Math.min(.55,(w-.85)*1.4)*y})`,a.fillRect(x,E,2,2),c.fillStyle=`rgba(200,200,200,${.3*y})`,c.fillRect(x,E,2,2))}if(Bs){let E=15.5*h,x=E*48/207;a.save(),a.translate(s*.5,r*.6),a.rotate(-Math.PI/2),a.drawImage(Bs,-E/2,-x/2,E,x),a.restore()}a.save(),a.translate(s*.22,r*.5),a.rotate(-Math.PI/2),a.fillStyle="#121019",a.font=`600 ${.95*h|0}px Lexend, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText("TRON 3.0",0,0),a.restore(),a.fillStyle="rgba(18,16,25,.75)",a.font=`500 ${.22*h|0}px Lexend, sans-serif`,a.textAlign="left",a.fillText("TRN-3 \xB7 AGENTIC OUTBOUND",s*.57,r*.9),a.fillText("FDE CREW ONLY",s*.57,r*.9+.32*h)}if(i==="booster"){if(a.fillStyle="#16114B",a.fillRect(0,r*.06,s,.55*h),Bs){let v=4.2*h,E=v*48/207;a.save(),a.translate(s*.5,r*.62),a.rotate(-Math.PI/2),a.drawImage(Bs,-v/2,-E/2,v,E),a.restore()}a.fillStyle="#121019",a.font=`600 ${.95*h|0}px Lexend, sans-serif`,a.textAlign="center",a.textBaseline="middle"}let p=i==="core"?.375:.5,d=Tr(o);d.wrapS=qn,d.offset.x=p;let M=Tr(l,{srgb:!1});return M.wrapS=qn,M.offset.x=p,{map:d,bump:M}}function kg(){let[s,e]=Sr(512,512);e.fillStyle="#17161c",e.fillRect(0,0,512,512);for(let i=0;i<512;i+=8)for(let n=0;n<512;n+=8){let r=(n+i)/8%2;e.fillStyle=r?"rgba(255,255,255,.035)":"rgba(0,0,0,.25)",e.fillRect(n,i,8,4)}let t=Tr(s,{repeat:!0});return t.repeat.set(6,2),t}function Gg(){let[e,t]=Sr(512,512),[i,n]=Sr(512,512),r=dl(128,128,10,5),o=t.createImageData(512,512),a=n.createImageData(512,512);for(let l=0;l<512;l++)for(let c=0;c<512;c++){let h=r[(l>>2)*128+(c>>2)],u=(l*512+c)*4,f=Math.abs(Math.sin(h*5))*.5+.35;o.data[u]=170+f*50,o.data[u+1]=120+f*45,o.data[u+2]=45+f*20,o.data[u+3]=255;let A=f*255|0;a.data[u]=a.data[u+1]=a.data[u+2]=A,a.data[u+3]=255}return t.putImageData(o,0,0),n.putImageData(a,0,0),{map:Tr(e,{repeat:!0}),bump:Tr(i,{srgb:!1,repeat:!0})}}function Hg(){let[e,t]=Sr(2048,2048),[i,n]=Sr(2048,2048);t.fillStyle="#1b1a22",t.fillRect(0,0,2048,2048);let r=dl(256,256,40,5),o=t.getImageData(0,0,2048,2048),a=n.createImageData(2048,2048);for(let h=0;h<2048;h++)for(let u=0;u<2048;u++){let f=r[(h>>3)*256+(u>>3)],A=(h*2048+u)*4;o.data[A]+=(f-1)*12,o.data[A+1]+=(f-1)*11,o.data[A+2]+=(f-1)*14;let m=70+Math.max(0,Math.min(1,(f-.85)*2.2))*140;a.data[A]=a.data[A+1]=a.data[A+2]=Math.max(20,Math.min(255,m)),a.data[A+3]=255}t.putImageData(o,0,0),n.putImageData(a,0,0),t.strokeStyle="rgba(0,0,0,.45)",t.lineWidth=3;for(let h=0;h<=2048;h+=2048/16)t.beginPath(),t.moveTo(h,0),t.lineTo(h,2048),t.stroke(),t.beginPath(),t.moveTo(0,h),t.lineTo(2048,h),t.stroke();t.strokeStyle="rgba(255,196,107,.55)",t.lineWidth=6,[.1,.13].forEach(h=>{t.beginPath(),t.arc(2048/2,2048/2,2048*h,0,Math.PI*2),t.stroke()});for(let h=0;h<72;h++){let u=h/72*Math.PI*2;t.save(),t.translate(2048/2+Math.cos(u)*2048*.115,2048/2+Math.sin(u)*2048*.115),t.rotate(u),t.fillStyle=h%2?"rgba(255,196,107,.5)":"rgba(0,0,0,0)",t.fillRect(-6,-26,12,52),t.restore()}if(Bs){t.globalAlpha=.28;let h=2048*.36,u=h*48/207;t.drawImage(Bs,2048*.5-h/2,2048*.72,h,u),t.globalAlpha=1}let l=Tr(e),c=Tr(i,{srgb:!1});return{map:l,rough:c}}function Qg(){let[e,t]=Sr(256,256),i=dl(64,64,10,4),n=t.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=o/256-.5,l=r/256-.5,c=Math.sqrt(a*a+l*l)*2,h=i[(r>>2)*64+(o>>2)],u=Math.max(0,1-c)**1.8*(.55+.45*Math.min(1,Math.max(0,h-.3)*1.4)),f=(r*256+o)*4;n.data[f]=n.data[f+1]=n.data[f+2]=255,n.data[f+3]=u*255}return t.putImageData(n,0,0),Tr(e,{srgb:!1})}function Vg(){let[e,t]=Sr(128,128),i=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.12,"rgba(255,240,220,.85)"),i.addColorStop(.4,"rgba(255,200,140,.18)"),i.addColorStop(1,"rgba(255,180,120,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),Tr(e,{srgb:!1})}var Sr,jw,Bs,pl=Mt(()=>{ui();Lg();Sr=(s,e)=>{let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]},jw=(s=>()=>(s=s*16807%2147483647)/2147483647)(7);Bs=null});function is(s,e=64,t=0,i=Math.PI*2){return new Qa(s.map(n=>new Ie(n[0],n[1])),e,t,i)}function Wg(s,e,t,i=18){let n=[];for(let r=0;r<=i;r++){let o=r/i;n.push([s+(e-s)*Math.pow(o,.62),-t*o])}return n}function VA(s,e,t,i=22,n=.04){let r=[];for(let o=0;o<=i;o++){let a=o/i;r.push([Math.max(n*(1-a),s*Math.sqrt(1-Math.pow(a,1.9))),e+t*Math.pow(a,.92)])}return r.push([0,e+t+.04]),r}var Zi,sr,Yg,Kh,Jg=Mt(()=>{ui();pl();Zi=1.85,sr=1.05,Yg=Zi+sr+.1;Kh=class{constructor({envMap:e}={}){this.root=new Ut,this.root.name="rocket",this.thrust={core:0,boosters:[0,0,0,0]};let t=jh({livery:"core"}),i=jh({livery:"plain",height:7,w:512}),n=kg();this.hullMat=new Sn({map:t.map,bumpMap:t.bump,bumpScale:.9,roughness:.42,clearcoat:.45,clearcoatRoughness:.32,sheen:.2,sheenColor:new Re("#d9d3ff")});let r=new Sn({map:i.map,bumpMap:i.bump,bumpScale:.6,roughness:.4,clearcoat:.45,clearcoatRoughness:.3}),o=new Sn({color:"#1a1920",map:n,roughness:.5,metalness:.25,clearcoat:.4,clearcoatRoughness:.4}),a=new pi({color:"#7d766f",metalness:1,roughness:.3});this.bellInner=new pi({color:"#2a201c",metalness:.6,roughness:.45,emissive:new Re("#ff7a2a"),emissiveIntensity:0,side:Xt});let l=new Sn({color:"#EEEBE5",roughness:.36,clearcoat:.55,clearcoatRoughness:.25,side:jt}),c=new Sn({color:"#E2652A",roughness:.38,clearcoat:.7,clearcoatRoughness:.2,sheen:.4,sheenColor:new Re("#ffb960")});this.materials=[this.hullMat,r,o,a,this.bellInner,l,c];let h=new Ut;this.core=h,this.root.add(h),h.add(new ke(is([[Zi+.14,0],[Zi+.14,.32],[Zi+.02,1.05],[Zi,3.02]],96),o));let u=new ke(new oi(Zi,Zi,31,128,1,!0),this.hullMat);u.position.y=18.5,h.add(u);let f=new ke(new oi(Zi,Zi,4,96,1,!0),o);f.position.y=36,h.add(f);let A=new ke(new oi(Zi,Zi,7,96,1,!0),r);A.position.y=41.5,h.add(A);let m=new ke(new ti(.24,30.5,.2),r);m.position.set(Math.sin(1.05)*(Zi+.08),18.6,Math.cos(1.05)*(Zi+.08)),m.rotation.y=1.05,h.add(m);let p=is(Wg(.24,.6,1.75),40),d=[[0,0]];for(let D=0;D<6;D++)d.push([Math.cos(D/6*Math.PI*2)*1.12,Math.sin(D/6*Math.PI*2)*1.12]);d.forEach(([D,P])=>{let O=new ke(p,a),H=new ke(p,this.bellInner);O.position.set(D,.05,P),H.position.copy(O.position),h.add(O,H)});let M=[[Zi,44.98],[2.08,45.2],[2.08,49.4],...VA(2.08,49.4,6.8).slice(1)];this.fairing=[0,1].map(D=>{let P=new Ut;P.position.set(D?2.08:-2.08,45,0);let O=new ke(is(M,64,D?0:Math.PI,Math.PI),l);return O.position.set(D?-2.08:2.08,-45,0),P.add(O),h.add(P),P});let v=new ke(is(VA(.62,55,1.25),48),c);h.add(v),this.tip=v;let E=new ke(new oi(2.1,2.1,.5,96,1,!0),o);E.position.y=45.25,h.add(E);let x=Gg();x.map.repeat.set(2,2),x.bump.repeat.set(2,2);let w=new Sn({map:x.map,bumpMap:x.bump,bumpScale:1.2,metalness:1,roughness:.38,clearcoat:.3,envMapIntensity:.7});this.payload=new Ut,this.payload.position.y=46,h.add(this.payload);let y=new ke(new oi(1.3,1.3,3.4,8),w);y.position.y=1.9,this.payload.add(y);let g=new ke(new oi(1.32,1.32,.18,8),o);g.position.y=3.68,this.payload.add(g),this.prizeMat=new pi({color:"#2a1a08",emissive:new Re("#ffb960"),emissiveIntensity:.4,roughness:.25,metalness:.4});let _=new ke(new oi(.16,.16,.5,16),this.prizeMat);_.position.set(-.6,3.95,-.4),this.payload.add(_),this.orb=_;let S=new Sn({color:"#1b1f4a",metalness:.6,roughness:.25,clearcoat:1,clearcoatRoughness:.1});[-1,1].forEach(D=>{let P=new ke(new ti(.08,2.9,1.5),S);P.position.set(D*1.38,1.9,0),this.payload.add(P)});let b=new ke(is([[.02,0],[.5,.12],[.85,.34]],32),r);b.position.set(0,3.8,.9),b.rotation.x=.9,this.payload.add(b);let L=new ke(new oi(1,1.6,.6,32),a);L.position.y=.3,this.payload.add(L),this.boosters=[];let R=[[-1,0],[1,0],[0,1],[0,-1]],B=is(Wg(.26,.66,1.9),40);R.forEach(([D,P],O)=>{let H=jh({livery:"booster",index:O,height:25.8,circ:Math.PI*2*sr,w:512}),j=new Sn({map:H.map,bumpMap:H.bump,bumpScale:.8,roughness:.42,clearcoat:.45,clearcoatRoughness:.32});this.materials.push(j);let G=new Ut;G.position.set(D*Yg,0,P*Yg);let z=new Ut;G.add(z),z.add(new ke(is([[sr+.12,0],[sr+.12,.3],[sr,1.2]],64),o));let I=new ke(new oi(sr,sr,25.8,96,1,!0),j);I.position.y=14.1,z.add(I),z.add(new ke(is(VA(sr,27,4.6),64),c));let U=new ke(B,a),Y=new ke(B,this.bellInner);U.position.y=Y.position.y=.05,z.add(U,Y),[4.2,25.5].forEach(N=>{let V=new ke(new ti(.5,.35,.5),o);V.position.set(-D*(sr+.05),N,-P*(sr+.05)),z.add(V)}),I.rotation.y=0,this.root.add(G),this.boosters.push({pivot:G,g:z,dir:new W(D,0,P),sep:0})}),this.root.traverse(D=>{D.isMesh&&(D.castShadow=!0,D.receiveShadow=!0)}),this._v=new W}setSeparation(e,t){let i=this.boosters[e];if(i.sep===t)return;i.sep=t;let n=.9*t+7*t*t,r=30*t*t,o=i.dir;i.g.position.set(o.x*n,-r,o.z*n),i.g.rotation.set(o.z*.55*Math.pow(t,1.4),t*.6,-o.x*.55*Math.pow(t,1.4)),i.pivot.visible=t<1.6}setFairing(e){let t=Math.pow(Math.min(e,1),1.3),i=Math.max(0,e-1);this.fairing[0].rotation.z=t*1.35+i*1.6,this.fairing[1].rotation.z=-(t*1.35+i*1.6),this.fairing[0].rotation.x=this.fairing[1].rotation.x=i*.9,this.fairing[0].position.x=-2.08-t*7-i*26,this.fairing[1].position.x=2.08+t*7+i*26,this.fairing[0].position.y=this.fairing[1].position.y=45-t*6-i*i*90,this.fairing.forEach(n=>{n.visible=e<2.2}),this.tip.visible=e<.02}setThrust(e,t,i){this.thrust.core=e,this.thrust.boosters=t;let n=1+.06*Math.sin(i*43)+.04*Math.sin(i*71);this.bellInner.emissiveIntensity=Math.min(6,4.5*Math.max(e,...t)*n)}setPrizeGlow(e){this.prizeMat.emissiveIntensity=e}nozzle(e,t){return e==="core"?this.core.localToWorld(t.set(0,-1.75,0)):this.boosters[e].g.localToWorld(t.set(0,-1.9,0))}boosterVisible(e){return this.boosters[e].pivot.visible&&this.boosters[e].sep<.15}}});function Kw(){var s=Object.create(null);function e(n,r){var o=n.id,a=n.name,l=n.dependencies;l===void 0&&(l=[]);var c=n.init;c===void 0&&(c=function(){});var h=n.getTransferables;if(h===void 0&&(h=null),!s[o])try{l=l.map(function(f){return f&&f.isWorkerModule&&(e(f,function(A){if(A instanceof Error)throw A}),f=s[f.id].value),f}),c=i("<"+a+">.init",c),h&&(h=i("<"+a+">.getTransferables",h));var u=null;typeof c=="function"?u=c.apply(void 0,l):console.error("worker module init function failed to rehydrate"),s[o]={id:o,value:u,getTransferables:h},r(u)}catch(f){f&&f.noLog||console.error(f),r(f)}}function t(n,r){var o,a=n.id,l=n.args;(!s[a]||typeof s[a].value!="function")&&r(new Error("Worker module "+a+": not found or its 'init' did not return a function"));try{var c=(o=s[a]).value.apply(o,l);c&&typeof c.then=="function"?c.then(h,function(u){return r(u instanceof Error?u:new Error(""+u))}):h(c)}catch(u){r(u)}function h(u){try{var f=s[a].getTransferables&&s[a].getTransferables(u);(!f||!Array.isArray(f)||!f.length)&&(f=void 0),r(u,f)}catch(A){console.error(A),r(A)}}}function i(n,r){var o=void 0;self.troikaDefine=function(l){return o=l};var a=URL.createObjectURL(new Blob(["/** "+n.replace(/\*/g,"")+` **/

troikaDefine(
`+r+`
)`],{type:"application/javascript"}));try{importScripts(a)}catch(l){console.error(l)}return URL.revokeObjectURL(a),delete self.troikaDefine,o}self.addEventListener("message",function(n){var r=n.data,o=r.messageId,a=r.action,l=r.data;try{a==="registerModule"&&e(l,function(c){c instanceof Error?postMessage({messageId:o,success:!1,error:c.message}):postMessage({messageId:o,success:!0,result:{isCallable:typeof c=="function"}})}),a==="callModule"&&t(l,function(c,h){c instanceof Error?postMessage({messageId:o,success:!1,error:c.message}):postMessage({messageId:o,success:!0,result:c},h||void 0)})}catch(c){postMessage({messageId:o,success:!1,error:c.stack})}})}function qw(s){var e=function(){for(var t=[],i=arguments.length;i--;)t[i]=arguments[i];return e._getInitResult().then(function(n){if(typeof n=="function")return n.apply(void 0,t);throw new Error("Worker module function was called but `init` did not return a callable function")})};return e._getInitResult=function(){var t=s.dependencies,i=s.init;t=Array.isArray(t)?t.map(function(r){return r&&(r=r.onMainThread||r,r._getInitResult&&(r=r._getInitResult())),r}):[];var n=Promise.all(t).then(function(r){return i.apply(null,r)});return e._getInitResult=function(){return n},n},e}function Is(s){if((!s||typeof s.init!="function")&&!YA)throw new Error("requires `options.init` function");var e=s.dependencies,t=s.init,i=s.getTransferables,n=s.workerId,r=qw(s);n==null&&(n="#default");var o="workerModule"+ ++Zw,a=s.name||o,l=null;e=e&&e.map(function(h){return typeof h=="function"&&!h.workerModuleData&&(YA=!0,h=Is({workerId:n,name:"<"+a+"> function dependency: "+h.name,init:`function(){return (
`+qh(h)+`
)}`}),YA=!1),h&&h.workerModuleData&&(h=h.workerModuleData),h});function c(){for(var h=[],u=arguments.length;u--;)h[u]=arguments[u];if(!jg())return r.apply(void 0,h);if(!l){l=Xg(n,"registerModule",c.workerModuleData);var f=function(){l=null,gl[n].delete(f)};(gl[n]||(gl[n]=new Set)).add(f)}return l.then(function(A){var m=A.isCallable;if(m)return Xg(n,"callModule",{id:o,args:h});throw new Error("Worker module function was called but `init` did not return a callable function")})}return c.workerModuleData={isWorkerModule:!0,id:o,name:a,dependencies:e,init:qh(t),getTransferables:i&&qh(i)},c.onMainThread=r,c}function Kg(s){gl[s]&&gl[s].forEach(function(e){e()}),ml[s]&&(ml[s].terminate(),delete ml[s])}function qh(s){var e=s.toString();return!/^function/.test(e)&&/^\w+\s*\(/.test(e)&&(e="function "+e),e}function eS(s){var e=ml[s];if(!e){var t=qh(Kw);e=ml[s]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+s.replace(/\*/g,"")+` **/

;(`+t+")()"],{type:"application/javascript"}))),e.onmessage=function(i){var n=i.data,r=n.messageId,o=WA[r];if(!o)throw new Error("WorkerModule response with empty or unknown messageId");delete WA[r],o(n)}}return e}function Xg(s,e,t){return new Promise(function(i,n){var r=++$w;WA[r]=function(o){o.success?i(o.result):n(new Error("Error in worker "+e+" call: "+o.error))},eS(s).postMessage({messageId:r,action:e,data:t})})}var jg,Zw,$w,YA,ml,gl,WA,qg=Mt(()=>{jg=function(){var s=!1;if(typeof window<"u"&&typeof window.document<"u")try{var e=new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"})));e.terminate(),s=!0}catch(t){typeof process<"u",console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+t.message+"]")}return jg=function(){return s},s},Zw=0,$w=0,YA=!1,ml=Object.create(null),gl=Object.create(null),WA=Object.create(null)});function JA(){var s=(function(e){function t(G,z,I,U,Y,N,V,Z){var K=1-V;Z.x=K*K*G+2*K*V*I+V*V*Y,Z.y=K*K*z+2*K*V*U+V*V*N}function i(G,z,I,U,Y,N,V,Z,K,q){var de=1-K;q.x=de*de*de*G+3*de*de*K*I+3*de*K*K*Y+K*K*K*V,q.y=de*de*de*z+3*de*de*K*U+3*de*K*K*N+K*K*K*Z}function n(G,z){for(var I=/([MLQCZ])([^MLQCZ]*)/g,U,Y,N,V,Z;U=I.exec(G);){var K=U[2].replace(/^\s*|\s*$/g,"").split(/[,\s]+/).map(function(q){return parseFloat(q)});switch(U[1]){case"M":V=Y=K[0],Z=N=K[1];break;case"L":(K[0]!==V||K[1]!==Z)&&z("L",V,Z,V=K[0],Z=K[1]);break;case"Q":{z("Q",V,Z,V=K[2],Z=K[3],K[0],K[1]);break}case"C":{z("C",V,Z,V=K[4],Z=K[5],K[0],K[1],K[2],K[3]);break}case"Z":(V!==Y||Z!==N)&&z("L",V,Z,Y,N);break}}}function r(G,z,I){I===void 0&&(I=16);var U={x:0,y:0};n(G,function(Y,N,V,Z,K,q,de,Be,ue){switch(Y){case"L":z(N,V,Z,K);break;case"Q":{for(var pe=N,Je=V,Ce=1;Ce<I;Ce++)t(N,V,q,de,Z,K,Ce/(I-1),U),z(pe,Je,U.x,U.y),pe=U.x,Je=U.y;break}case"C":{for(var De=N,Te=V,He=1;He<I;He++)i(N,V,q,de,Be,ue,Z,K,He/(I-1),U),z(De,Te,U.x,U.y),De=U.x,Te=U.y;break}}})}var o="precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",a="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}",l=new WeakMap,c={premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1,depth:!1};function h(G,z){var I=G.getContext?G.getContext("webgl",c):G,U=l.get(I);if(!U){let de=function(De){var Te=N[De];if(!Te&&(Te=N[De]=I.getExtension(De),!Te))throw new Error(De+" not supported");return Te},Be=function(De,Te){var He=I.createShader(Te);return I.shaderSource(He,De),I.compileShader(He),He},ue=function(De,Te,He,Ae){if(!V[De]){var Ve={},be={},me=I.createProgram();I.attachShader(me,Be(Te,I.VERTEX_SHADER)),I.attachShader(me,Be(He,I.FRAGMENT_SHADER)),I.linkProgram(me),V[De]={program:me,transaction:function(Ne){I.useProgram(me),Ne({setUniform:function(Ue,tt){for(var Xe=[],ae=arguments.length-2;ae-- >0;)Xe[ae]=arguments[ae+2];var et=be[tt]||(be[tt]=I.getUniformLocation(me,tt));I["uniform"+Ue].apply(I,[et].concat(Xe))},setAttribute:function(Ue,tt,Xe,ae,et){var Le=Ve[Ue];Le||(Le=Ve[Ue]={buf:I.createBuffer(),loc:I.getAttribLocation(me,Ue),data:null}),I.bindBuffer(I.ARRAY_BUFFER,Le.buf),I.vertexAttribPointer(Le.loc,tt,I.FLOAT,!1,0,0),I.enableVertexAttribArray(Le.loc),Y?I.vertexAttribDivisor(Le.loc,ae):de("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(Le.loc,ae),et!==Le.data&&(I.bufferData(I.ARRAY_BUFFER,et,Xe),Le.data=et)}})}}}V[De].transaction(Ae)},pe=function(De,Te){K++;try{I.activeTexture(I.TEXTURE0+K);var He=Z[De];He||(He=Z[De]=I.createTexture(),I.bindTexture(I.TEXTURE_2D,He),I.texParameteri(I.TEXTURE_2D,I.TEXTURE_MIN_FILTER,I.NEAREST),I.texParameteri(I.TEXTURE_2D,I.TEXTURE_MAG_FILTER,I.NEAREST)),I.bindTexture(I.TEXTURE_2D,He),Te(He,K)}finally{K--}},Je=function(De,Te,He){var Ae=I.createFramebuffer();q.push(Ae),I.bindFramebuffer(I.FRAMEBUFFER,Ae),I.activeTexture(I.TEXTURE0+Te),I.bindTexture(I.TEXTURE_2D,De),I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,De,0);try{He(Ae)}finally{I.deleteFramebuffer(Ae),I.bindFramebuffer(I.FRAMEBUFFER,q[--q.length-1]||null)}},Ce=function(){N={},V={},Z={},K=-1,q.length=0};var Y=typeof WebGL2RenderingContext<"u"&&I instanceof WebGL2RenderingContext,N={},V={},Z={},K=-1,q=[];I.canvas.addEventListener("webglcontextlost",function(De){Ce(),De.preventDefault()},!1),l.set(I,U={gl:I,isWebGL2:Y,getExtension:de,withProgram:ue,withTexture:pe,withTextureFramebuffer:Je,handleContextLoss:Ce})}z(U)}function u(G,z,I,U,Y,N,V,Z){V===void 0&&(V=15),Z===void 0&&(Z=null),h(G,function(K){var q=K.gl,de=K.withProgram,Be=K.withTexture;Be("copy",function(ue,pe){q.texImage2D(q.TEXTURE_2D,0,q.RGBA,Y,N,0,q.RGBA,q.UNSIGNED_BYTE,z),de("copy",o,a,function(Je){var Ce=Je.setUniform,De=Je.setAttribute;De("aUV",2,q.STATIC_DRAW,0,new Float32Array([0,0,2,0,0,2])),Ce("1i","image",pe),q.bindFramebuffer(q.FRAMEBUFFER,Z||null),q.disable(q.BLEND),q.colorMask(V&8,V&4,V&2,V&1),q.viewport(I,U,Y,N),q.scissor(I,U,Y,N),q.drawArrays(q.TRIANGLES,0,3)})})})}function f(G,z,I){var U=G.width,Y=G.height;h(G,function(N){var V=N.gl,Z=new Uint8Array(U*Y*4);V.readPixels(0,0,U,Y,V.RGBA,V.UNSIGNED_BYTE,Z),G.width=z,G.height=I,u(V,Z,0,0,U,Y)})}var A=Object.freeze({__proto__:null,withWebGLContext:h,renderImageData:u,resizeWebGLCanvasWithoutClearing:f});function m(G,z,I,U,Y,N){N===void 0&&(N=1);var V=new Uint8Array(G*z),Z=U[2]-U[0],K=U[3]-U[1],q=[];r(I,function(De,Te,He,Ae){q.push({x1:De,y1:Te,x2:He,y2:Ae,minX:Math.min(De,He),minY:Math.min(Te,Ae),maxX:Math.max(De,He),maxY:Math.max(Te,Ae)})}),q.sort(function(De,Te){return De.maxX-Te.maxX});for(var de=0;de<G;de++)for(var Be=0;Be<z;Be++){var ue=Je(U[0]+Z*(de+.5)/G,U[1]+K*(Be+.5)/z),pe=Math.pow(1-Math.abs(ue)/Y,N)/2;ue<0&&(pe=1-pe),pe=Math.max(0,Math.min(255,Math.round(pe*255))),V[Be*G+de]=pe}return V;function Je(De,Te){for(var He=1/0,Ae=1/0,Ve=q.length;Ve--;){var be=q[Ve];if(be.maxX+Ae<=De)break;if(De+Ae>be.minX&&Te-Ae<be.maxY&&Te+Ae>be.minY){var me=M(De,Te,be.x1,be.y1,be.x2,be.y2);me<He&&(He=me,Ae=Math.sqrt(He))}}return Ce(De,Te)&&(Ae=-Ae),Ae}function Ce(De,Te){for(var He=0,Ae=q.length;Ae--;){var Ve=q[Ae];if(Ve.maxX<=De)break;var be=Ve.y1>Te!=Ve.y2>Te&&De<(Ve.x2-Ve.x1)*(Te-Ve.y1)/(Ve.y2-Ve.y1)+Ve.x1;be&&(He+=Ve.y1<Ve.y2?1:-1)}return He!==0}}function p(G,z,I,U,Y,N,V,Z,K,q){N===void 0&&(N=1),Z===void 0&&(Z=0),K===void 0&&(K=0),q===void 0&&(q=0),d(G,z,I,U,Y,N,V,null,Z,K,q)}function d(G,z,I,U,Y,N,V,Z,K,q,de){N===void 0&&(N=1),K===void 0&&(K=0),q===void 0&&(q=0),de===void 0&&(de=0);for(var Be=m(G,z,I,U,Y,N),ue=new Uint8Array(Be.length*4),pe=0;pe<Be.length;pe++)ue[pe*4+de]=Be[pe];u(V,ue,K,q,G,z,1<<3-de,Z)}function M(G,z,I,U,Y,N){var V=Y-I,Z=N-U,K=V*V+Z*Z,q=K?Math.max(0,Math.min(1,((G-I)*V+(z-U)*Z)/K)):0,de=G-(I+q*V),Be=z-(U+q*Z);return de*de+Be*Be}var v=Object.freeze({__proto__:null,generate:m,generateIntoCanvas:p,generateIntoFramebuffer:d}),E="precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",x="precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}",w="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}",y=new Float32Array([0,0,2,0,0,2]),g=null,_=!1,S={},b=new WeakMap;function L(G){if(!_&&!P(G))throw new Error("WebGL generation not supported")}function R(G,z,I,U,Y,N,V){if(N===void 0&&(N=1),V===void 0&&(V=null),!V&&(V=g,!V)){var Z=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1):typeof document<"u"?document.createElement("canvas"):null;if(!Z)throw new Error("OffscreenCanvas or DOM canvas not supported");V=g=Z.getContext("webgl",{depth:!1})}L(V);var K=new Uint8Array(G*z*4);h(V,function(ue){var pe=ue.gl,Je=ue.withTexture,Ce=ue.withTextureFramebuffer;Je("readable",function(De,Te){pe.texImage2D(pe.TEXTURE_2D,0,pe.RGBA,G,z,0,pe.RGBA,pe.UNSIGNED_BYTE,null),Ce(De,Te,function(He){D(G,z,I,U,Y,N,pe,He,0,0,0),pe.readPixels(0,0,G,z,pe.RGBA,pe.UNSIGNED_BYTE,K)})})});for(var q=new Uint8Array(G*z),de=0,Be=0;de<K.length;de+=4)q[Be++]=K[de];return q}function B(G,z,I,U,Y,N,V,Z,K,q){N===void 0&&(N=1),Z===void 0&&(Z=0),K===void 0&&(K=0),q===void 0&&(q=0),D(G,z,I,U,Y,N,V,null,Z,K,q)}function D(G,z,I,U,Y,N,V,Z,K,q,de){N===void 0&&(N=1),K===void 0&&(K=0),q===void 0&&(q=0),de===void 0&&(de=0),L(V);var Be=[];r(I,function(ue,pe,Je,Ce){Be.push(ue,pe,Je,Ce)}),Be=new Float32Array(Be),h(V,function(ue){var pe=ue.gl,Je=ue.isWebGL2,Ce=ue.getExtension,De=ue.withProgram,Te=ue.withTexture,He=ue.withTextureFramebuffer,Ae=ue.handleContextLoss;if(Te("rawDistances",function(Ve,be){(G!==Ve._lastWidth||z!==Ve._lastHeight)&&pe.texImage2D(pe.TEXTURE_2D,0,pe.RGBA,Ve._lastWidth=G,Ve._lastHeight=z,0,pe.RGBA,pe.UNSIGNED_BYTE,null),De("main",E,x,function(me){var st=me.setAttribute,Ne=me.setUniform,Q=!Je&&Ce("ANGLE_instanced_arrays"),Ue=!Je&&Ce("EXT_blend_minmax");st("aUV",2,pe.STATIC_DRAW,0,y),st("aLineSegment",4,pe.DYNAMIC_DRAW,1,Be),Ne.apply(void 0,["4f","uGlyphBounds"].concat(U)),Ne("1f","uMaxDistance",Y),Ne("1f","uExponent",N),He(Ve,be,function(tt){pe.enable(pe.BLEND),pe.colorMask(!0,!0,!0,!0),pe.viewport(0,0,G,z),pe.scissor(0,0,G,z),pe.blendFunc(pe.ONE,pe.ONE),pe.blendEquationSeparate(pe.FUNC_ADD,Je?pe.MAX:Ue.MAX_EXT),pe.clear(pe.COLOR_BUFFER_BIT),Je?pe.drawArraysInstanced(pe.TRIANGLES,0,3,Be.length/4):Q.drawArraysInstancedANGLE(pe.TRIANGLES,0,3,Be.length/4)})}),De("post",o,w,function(me){me.setAttribute("aUV",2,pe.STATIC_DRAW,0,y),me.setUniform("1i","tex",be),pe.bindFramebuffer(pe.FRAMEBUFFER,Z),pe.disable(pe.BLEND),pe.colorMask(de===0,de===1,de===2,de===3),pe.viewport(K,q,G,z),pe.scissor(K,q,G,z),pe.drawArrays(pe.TRIANGLES,0,3)})}),pe.isContextLost())throw Ae(),new Error("webgl context lost")})}function P(G){var z=!G||G===g?S:G.canvas||G,I=b.get(z);if(I===void 0){_=!0;var U=null;try{var Y=[97,106,97,61,99,137,118,80,80,118,137,99,61,97,106,97],N=R(4,4,"M8,8L16,8L24,24L16,24Z",[0,0,32,32],24,1,G);I=N&&Y.length===N.length&&N.every(function(V,Z){return V===Y[Z]}),I||(U="bad trial run results",console.info(Y,N))}catch(V){I=!1,U=V.message}U&&console.warn("WebGL SDF generation not supported:",U),_=!1,b.set(z,I)}return I}var O=Object.freeze({__proto__:null,generate:R,generateIntoCanvas:B,generateIntoFramebuffer:D,isSupported:P});function H(G,z,I,U,Y,N){Y===void 0&&(Y=Math.max(U[2]-U[0],U[3]-U[1])/2),N===void 0&&(N=1);try{return R.apply(O,arguments)}catch(V){return console.info("WebGL SDF generation failed, falling back to JS",V),m.apply(v,arguments)}}function j(G,z,I,U,Y,N,V,Z,K,q){Y===void 0&&(Y=Math.max(U[2]-U[0],U[3]-U[1])/2),N===void 0&&(N=1),Z===void 0&&(Z=0),K===void 0&&(K=0),q===void 0&&(q=0);try{return B.apply(O,arguments)}catch(de){return console.info("WebGL SDF generation failed, falling back to JS",de),p.apply(v,arguments)}}return e.forEachPathCommand=n,e.generate=H,e.generateIntoCanvas=j,e.javascript=v,e.pathToLineSegments=r,e.webgl=O,e.webglUtils=A,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return s}var Zg=Mt(()=>{});function $g(){var s=(function(e){var t={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},i={},n={};i.L=1,n[1]="L",Object.keys(t).forEach(function(Ae,Ve){i[Ae]=1<<Ve+1,n[i[Ae]]=Ae}),Object.freeze(i);var r=i.LRI|i.RLI|i.FSI,o=i.L|i.R|i.AL,a=i.B|i.S|i.WS|i.ON|i.FSI|i.LRI|i.RLI|i.PDI,l=i.BN|i.RLE|i.LRE|i.RLO|i.LRO|i.PDF,c=i.S|i.WS|i.B|r|i.PDI|l,h=null;function u(){if(!h){h=new Map;var Ae=0;for(var Ve in t)if(t.hasOwnProperty(Ve))for(var be=t[Ve],me="",st=void 0,Ne=!1,Q=0,Ue=0;Ue<=be.length+1;Ue+=1){var tt=be[Ue];if(tt!==","&&Ue!==be.length)tt==="+"?(Ne=!0,Q=Ae=Q+parseInt(me,36),me=""):me+=tt;else{Ne?st=Ae+parseInt(me,36):(Q=Ae=Q+parseInt(me,36),st=Ae),Ne=!1,me="",Q=st;for(var Xe=Ae;Xe<st+1;Xe+=1)h.set(Xe,i[Ve])}}}}function f(Ae){return u(),h.get(Ae.codePointAt(0))||i.L}function A(Ae){return n[f(Ae)]}var m={pairs:"14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",canonical:"6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"};function p(Ae,Ve){var be=36,me=0,st=new Map,Ne=Ve&&new Map,Q;return Ae.split(",").forEach(function Ue(tt){if(tt.indexOf("+")!==-1)for(var Xe=+tt;Xe--;)Ue(Q);else{Q=tt;var ae=tt.split(">"),et=ae[0],Le=ae[1];et=String.fromCodePoint(me+=parseInt(et,be)),Le=String.fromCodePoint(me+=parseInt(Le,be)),st.set(et,Le),Ve&&Ne.set(Le,et)}}),{map:st,reverseMap:Ne}}var d,M,v;function E(){if(!d){var Ae=p(m.pairs,!0),Ve=Ae.map,be=Ae.reverseMap;d=Ve,M=be,v=p(m.canonical,!1).map}}function x(Ae){return E(),d.get(Ae)||null}function w(Ae){return E(),M.get(Ae)||null}function y(Ae){return E(),v.get(Ae)||null}var g=i.L,_=i.R,S=i.EN,b=i.ES,L=i.ET,R=i.AN,B=i.CS,D=i.B,P=i.S,O=i.ON,H=i.BN,j=i.NSM,G=i.AL,z=i.LRO,I=i.RLO,U=i.LRE,Y=i.RLE,N=i.PDF,V=i.LRI,Z=i.RLI,K=i.FSI,q=i.PDI;function de(Ae,Ve){for(var be=125,me=new Uint32Array(Ae.length),st=0;st<Ae.length;st++)me[st]=f(Ae[st]);var Ne=new Map;function Q(Qi,In){var Vi=me[Qi];me[Qi]=In,Ne.set(Vi,Ne.get(Vi)-1),Vi&a&&Ne.set(a,Ne.get(a)-1),Ne.set(In,(Ne.get(In)||0)+1),In&a&&Ne.set(a,(Ne.get(a)||0)+1)}for(var Ue=new Uint8Array(Ae.length),tt=new Map,Xe=[],ae=null,et=0;et<Ae.length;et++)ae||Xe.push(ae={start:et,end:Ae.length-1,level:Ve==="rtl"?1:Ve==="ltr"?0:vd(et,!1)}),me[et]&D&&(ae.end=et,ae=null);for(var Le=Y|U|I|z|r|q|N|D,Ye=function(Qi){return Qi+(Qi&1?1:2)},F=function(Qi){return Qi+(Qi&1?2:1)},T=0;T<Xe.length;T++){ae=Xe[T];var X=[{_level:ae.level,_override:0,_isolate:0}],$=void 0,ne=0,fe=0,ge=0;Ne.clear();for(var ie=ae.start;ie<=ae.end;ie++){var re=me[ie];if($=X[X.length-1],Ne.set(re,(Ne.get(re)||0)+1),re&a&&Ne.set(a,(Ne.get(a)||0)+1),re&Le)if(re&(Y|U)){Ue[ie]=$._level;var Me=(re===Y?F:Ye)($._level);Me<=be&&!ne&&!fe?X.push({_level:Me,_override:0,_isolate:0}):ne||fe++}else if(re&(I|z)){Ue[ie]=$._level;var Oe=(re===I?F:Ye)($._level);Oe<=be&&!ne&&!fe?X.push({_level:Oe,_override:re&I?_:g,_isolate:0}):ne||fe++}else if(re&r){re&K&&(re=vd(ie+1,!0)===1?Z:V),Ue[ie]=$._level,$._override&&Q(ie,$._override);var k=(re===Z?F:Ye)($._level);k<=be&&ne===0&&fe===0?(ge++,X.push({_level:k,_override:0,_isolate:1,_isolInitIndex:ie})):ne++}else if(re&q){if(ne>0)ne--;else if(ge>0){for(fe=0;!X[X.length-1]._isolate;)X.pop();var oe=X[X.length-1]._isolInitIndex;oe!=null&&(tt.set(oe,ie),tt.set(ie,oe)),X.pop(),ge--}$=X[X.length-1],Ue[ie]=$._level,$._override&&Q(ie,$._override)}else re&N?(ne===0&&(fe>0?fe--:!$._isolate&&X.length>1&&(X.pop(),$=X[X.length-1])),Ue[ie]=$._level):re&D&&(Ue[ie]=ae.level);else Ue[ie]=$._level,$._override&&re!==H&&Q(ie,$._override)}for(var he=[],ve=null,_e=ae.start;_e<=ae.end;_e++){var ye=me[_e];if(!(ye&l)){var Qe=Ue[_e],le=ye&r,ze=ye===q;ve&&Qe===ve._level?(ve._end=_e,ve._endsWithIsolInit=le):he.push(ve={_start:_e,_end:_e,_level:Qe,_startsWithPDI:ze,_endsWithIsolInit:le})}}for(var Ee=[],xe=0;xe<he.length;xe++){var Ke=he[xe];if(!Ke._startsWithPDI||Ke._startsWithPDI&&!tt.has(Ke._start)){for(var nt=[ve=Ke],_t=void 0;ve&&ve._endsWithIsolInit&&(_t=tt.get(ve._end))!=null;)for(var Lt=xe+1;Lt<he.length;Lt++)if(he[Lt]._start===_t){nt.push(ve=he[Lt]);break}for(var Ct=[],zt=0;zt<nt.length;zt++)for(var fi=nt[zt],en=fi._start;en<=fi._end;en++)Ct.push(en);for(var Mi=Ue[Ct[0]],Cn=ae.level,gn=Ct[0]-1;gn>=0;gn--)if(!(me[gn]&l)){Cn=Ue[gn];break}var Dn=Ct[Ct.length-1],Fi=Ue[Dn],ar=ae.level;if(!(me[Dn]&r)){for(var ss=Dn+1;ss<=ae.end;ss++)if(!(me[ss]&l)){ar=Ue[ss];break}}Ee.push({_seqIndices:Ct,_sosType:Math.max(Cn,Mi)%2?_:g,_eosType:Math.max(ar,Fi)%2?_:g})}}for(var lr=0;lr<Ee.length;lr++){var Wo=Ee[lr],Ze=Wo._seqIndices,Cr=Wo._sosType,_u=Wo._eosType,Dr=Ue[Ze[0]]&1?_:g;if(Ne.get(j))for(var Os=0;Os<Ze.length;Os++){var Jo=Ze[Os];if(me[Jo]&j){for(var C=Cr,J=Os-1;J>=0;J--)if(!(me[Ze[J]]&l)){C=me[Ze[J]];break}Q(Jo,C&(r|q)?O:C)}}if(Ne.get(S))for(var se=0;se<Ze.length;se++){var ee=Ze[se];if(me[ee]&S)for(var te=se-1;te>=-1;te--){var we=te===-1?Cr:me[Ze[te]];if(we&o){we===G&&Q(ee,R);break}}}if(Ne.get(G))for(var We=0;We<Ze.length;We++){var Se=Ze[We];me[Se]&G&&Q(Se,_)}if(Ne.get(b)||Ne.get(B))for(var Fe=1;Fe<Ze.length-1;Fe++){var $e=Ze[Fe];if(me[$e]&(b|B)){for(var it=0,ht=0,qe=Fe-1;qe>=0&&(it=me[Ze[qe]],!!(it&l));qe--);for(var lt=Fe+1;lt<Ze.length&&(ht=me[Ze[lt]],!!(ht&l));lt++);it===ht&&(me[$e]===b?it===S:it&(S|R))&&Q($e,it)}}if(Ne.get(S))for(var xt=0;xt<Ze.length;xt++){var Dt=Ze[xt];if(me[Dt]&S){for(var Et=xt-1;Et>=0&&me[Ze[Et]]&(L|l);Et--)Q(Ze[Et],S);for(xt++;xt<Ze.length&&me[Ze[xt]]&(L|l|S);xt++)me[Ze[xt]]!==S&&Q(Ze[xt],S)}}if(Ne.get(L)||Ne.get(b)||Ne.get(B))for(var Yt=0;Yt<Ze.length;Yt++){var je=Ze[Yt];if(me[je]&(L|b|B)){Q(je,O);for(var $t=Yt-1;$t>=0&&me[Ze[$t]]&l;$t--)Q(Ze[$t],O);for(var pt=Yt+1;pt<Ze.length&&me[Ze[pt]]&l;pt++)Q(Ze[pt],O)}}if(Ne.get(S))for(var Rn=0,ii=Cr;Rn<Ze.length;Rn++){var os=Ze[Rn],Mn=me[os];Mn&S?ii===g&&Q(os,g):Mn&o&&(ii=Mn)}if(Ne.get(a)){var tn=_|S|R,mt=tn|g,kt=[];{for(var Ai=[],yt=0;yt<Ze.length;yt++)if(me[Ze[yt]]&a){var Pt=Ae[Ze[yt]],nn=void 0;if(x(Pt)!==null)if(Ai.length<63)Ai.push({char:Pt,seqIndex:yt});else break;else if((nn=w(Pt))!==null)for(var Rr=Ai.length-1;Rr>=0;Rr--){var Eu=Ai[Rr].char;if(Eu===nn||Eu===w(y(Pt))||x(y(Eu))===Pt){kt.push([Ai[Rr].seqIndex,yt]),Ai.length=Rr;break}}}kt.sort(function(Qi,In){return Qi[0]-In[0]})}for(var yu=0;yu<kt.length;yu++){for(var ud=kt[yu],bl=ud[0],wu=ud[1],fd=!1,Bn=0,Su=bl+1;Su<wu;Su++){var Ad=Ze[Su];if(me[Ad]&mt){fd=!0;var dd=me[Ad]&tn?_:g;if(dd===Dr){Bn=dd;break}}}if(fd&&!Bn){Bn=Cr;for(var Tu=bl-1;Tu>=0;Tu--){var pd=Ze[Tu];if(me[pd]&mt){var md=me[pd]&tn?_:g;md!==Dr?Bn=md:Bn=Dr;break}}}if(Bn){if(me[Ze[bl]]=me[Ze[wu]]=Bn,Bn!==Dr){for(var Xo=bl+1;Xo<Ze.length;Xo++)if(!(me[Ze[Xo]]&l)){f(Ae[Ze[Xo]])&j&&(me[Ze[Xo]]=Bn);break}}if(Bn!==Dr){for(var jo=wu+1;jo<Ze.length;jo++)if(!(me[Ze[jo]]&l)){f(Ae[Ze[jo]])&j&&(me[Ze[jo]]=Bn);break}}}}for(var Br=0;Br<Ze.length;Br++)if(me[Ze[Br]]&a){for(var gd=Br,bu=Br,Cu=Cr,Ko=Br-1;Ko>=0;Ko--)if(me[Ze[Ko]]&l)gd=Ko;else{Cu=me[Ze[Ko]]&tn?_:g;break}for(var Md=_u,qo=Br+1;qo<Ze.length;qo++)if(me[Ze[qo]]&(a|l))bu=qo;else{Md=me[Ze[qo]]&tn?_:g;break}for(var Du=gd;Du<=bu;Du++)me[Ze[Du]]=Cu===Md?Cu:Dr;Br=bu}}}for(var rn=ae.start;rn<=ae.end;rn++){var dM=Ue[rn],Cl=me[rn];if(dM&1?Cl&(g|S|R)&&Ue[rn]++:Cl&_?Ue[rn]++:Cl&(R|S)&&(Ue[rn]+=2),Cl&l&&(Ue[rn]=rn===0?ae.level:Ue[rn-1]),rn===ae.end||f(Ae[rn])&(P|D))for(var Dl=rn;Dl>=0&&f(Ae[Dl])&c;Dl--)Ue[Dl]=ae.level}}return{levels:Ue,paragraphs:Xe};function vd(Qi,In){for(var Vi=Qi;Vi<Ae.length;Vi++){var Ir=me[Vi];if(Ir&(_|G))return 1;if(Ir&(D|g)||In&&Ir===q)return 0;if(Ir&r){var xd=pM(Vi);Vi=xd===-1?Ae.length:xd}}return 0}function pM(Qi){for(var In=1,Vi=Qi+1;Vi<Ae.length;Vi++){var Ir=me[Vi];if(Ir&D)break;if(Ir&q){if(--In===0)return Vi}else Ir&r&&In++}return-1}}var Be="14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",ue;function pe(){if(!ue){var Ae=p(Be,!0),Ve=Ae.map,be=Ae.reverseMap;be.forEach(function(me,st){Ve.set(st,me)}),ue=Ve}}function Je(Ae){return pe(),ue.get(Ae)||null}function Ce(Ae,Ve,be,me){var st=Ae.length;be=Math.max(0,be==null?0:+be),me=Math.min(st-1,me==null?st-1:+me);for(var Ne=new Map,Q=be;Q<=me;Q++)if(Ve[Q]&1){var Ue=Je(Ae[Q]);Ue!==null&&Ne.set(Q,Ue)}return Ne}function De(Ae,Ve,be,me){var st=Ae.length;be=Math.max(0,be==null?0:+be),me=Math.min(st-1,me==null?st-1:+me);var Ne=[];return Ve.paragraphs.forEach(function(Q){var Ue=Math.max(be,Q.start),tt=Math.min(me,Q.end);if(Ue<tt){for(var Xe=Ve.levels.slice(Ue,tt+1),ae=tt;ae>=Ue&&f(Ae[ae])&c;ae--)Xe[ae]=Q.level;for(var et=Q.level,Le=1/0,Ye=0;Ye<Xe.length;Ye++){var F=Xe[Ye];F>et&&(et=F),F<Le&&(Le=F|1)}for(var T=et;T>=Le;T--)for(var X=0;X<Xe.length;X++)if(Xe[X]>=T){for(var $=X;X+1<Xe.length&&Xe[X+1]>=T;)X++;X>$&&Ne.push([$+Ue,X+Ue])}}}),Ne}function Te(Ae,Ve,be,me){var st=He(Ae,Ve,be,me),Ne=[].concat(Ae);return st.forEach(function(Q,Ue){Ne[Ue]=(Ve.levels[Q]&1?Je(Ae[Q]):null)||Ae[Q]}),Ne.join("")}function He(Ae,Ve,be,me){for(var st=De(Ae,Ve,be,me),Ne=[],Q=0;Q<Ae.length;Q++)Ne[Q]=Q;return st.forEach(function(Ue){for(var tt=Ue[0],Xe=Ue[1],ae=Ne.slice(tt,Xe+1),et=ae.length;et--;)Ne[Xe-et]=ae[et]}),Ne}return e.closingToOpeningBracket=w,e.getBidiCharType=f,e.getBidiCharTypeName=A,e.getCanonicalBracket=y,e.getEmbeddingLevels=de,e.getMirroredCharacter=Je,e.getMirroredCharactersMap=Ce,e.getReorderSegments=De,e.getReorderedIndices=He,e.getReorderedString=Te,e.openingToClosingBracket=x,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return s}var e0=Mt(()=>{});function XA(s){let e=/^[ \t]*#include +<([\w\d./]+)>/gm;function t(i,n){let r=ct[n];return r?XA(r):i}return s.replace(e,t)}function tS(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yi[s&255]+yi[s>>8&255]+yi[s>>16&255]+yi[s>>24&255]+"-"+yi[e&255]+yi[e>>8&255]+"-"+yi[e>>16&15|64]+yi[e>>24&255]+"-"+yi[t&63|128]+yi[t>>8&255]+"-"+yi[t>>16&255]+yi[t>>24&255]+yi[i&255]+yi[i>>8&255]+yi[i>>16&255]+yi[i>>24&255]).toUpperCase()}function Zh(s,e){let t=aS(e),i=t0.get(s);if(i||t0.set(s,i=Object.create(null)),i[t])return new i[t];let n=`_onBeforeCompile${t}`,r=function(c,h){s.onBeforeCompile.call(this,c,h);let u=this.customProgramCacheKey()+"|"+c.vertexShader+"|"+c.fragmentShader,f=i0[u];if(!f){let A=rS(this,c,e,t);f=i0[u]=A}c.vertexShader=f.vertexShader,c.fragmentShader=f.fragmentShader,Us(c.uniforms,this.uniforms),e.timeUniform&&(c.uniforms[e.timeUniform]={get value(){return Date.now()-iS}}),this[n]&&this[n](c)},o=function(){return a(e.chained?s:s.clone())},a=function(c){let h=Object.create(c,l);return Object.defineProperty(h,"baseMaterial",{value:s}),Object.defineProperty(h,"id",{value:nS++}),h.uuid=tS(),h.uniforms=Us({},c.uniforms,e.uniforms),h.defines=Us({},c.defines,e.defines),h.defines[`TROIKA_DERIVED_MATERIAL_${t}`]="",h.extensions=Us({},c.extensions,e.extensions),h._listeners=void 0,h},l={constructor:{value:o},isDerivedMaterial:{value:!0},type:{get:()=>s.type,set:c=>{s.type=c}},isDerivedFrom:{writable:!0,configurable:!0,value:function(c){let h=this.baseMaterial;return c===h||h.isDerivedMaterial&&h.isDerivedFrom(c)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return s.customProgramCacheKey()+"|"+t}},onBeforeCompile:{get(){return r},set(c){this[n]=c}},copy:{writable:!0,configurable:!0,value:function(c){return s.copy.call(this,c),!s.isShaderMaterial&&!s.isDerivedMaterial&&(Us(this.extensions,c.extensions),Us(this.defines,c.defines),Us(this.uniforms,dn.clone(c.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){let c=new s.constructor;return a(c).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let c=this._depthMaterial;return c||(c=this._depthMaterial=Zh(s.isDerivedMaterial?s.getDepthMaterial():new So({depthPacking:mA}),e),c.defines.IS_DEPTH_MATERIAL="",c.uniforms=this.uniforms),c}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let c=this._distanceMaterial;return c||(c=this._distanceMaterial=Zh(s.isDerivedMaterial?s.getDistanceMaterial():new To,e),c.defines.IS_DISTANCE_MATERIAL="",c.uniforms=this.uniforms),c}},dispose:{writable:!0,configurable:!0,value(){let{_depthMaterial:c,_distanceMaterial:h}=this;c&&c.dispose(),h&&h.dispose(),s.dispose.call(this)}}};return i[t]=o,new o}function rS(s,{vertexShader:e,fragmentShader:t},i,n){let{vertexDefs:r,vertexMainIntro:o,vertexMainOutro:a,vertexTransform:l,fragmentDefs:c,fragmentMainIntro:h,fragmentMainOutro:u,fragmentColorTransform:f,customRewriter:A,timeUniform:m}=i;if(r=r||"",o=o||"",a=a||"",c=c||"",h=h||"",u=u||"",(l||A)&&(e=XA(e)),(f||A)&&(t=t.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),t=XA(t)),A){let p=A({vertexShader:e,fragmentShader:t});e=p.vertexShader,t=p.fragmentShader}if(f){let p=[];t=t.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,d=>(p.push(d),"")),u=`${f}
${p.join(`
`)}
${u}`}if(m){let p=`
uniform float ${m};
`;r=p+r,c=p+c}return l&&(e=`vec3 troika_position_${n};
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
`,e=e.replace(/\b(position|normal|uv)\b/g,(p,d,M,v)=>/\battribute\s+vec[23]\s+$/.test(v.substr(0,M))?d:`troika_${d}_${n}`),s.map&&s.map.channel>0||(e=e.replace(/\bMAP_UV\b/g,`troika_uv_${n}`))),e=n0(e,n,r,o,a),t=n0(t,n,c,h,u),{vertexShader:e,fragmentShader:t}}function n0(s,e,t,i,n){return(i||n||t)&&(s=s.replace(jA,`
${t}
void troikaOrigMain${e}() {`),s+=`
void main() {
  ${i}
  troikaOrigMain${e}();
  ${n}
}`),s}function sS(s,e){return s==="uniforms"?void 0:typeof e=="function"?e.toString():e}function aS(s){let e=JSON.stringify(s,sS),t=r0.get(e);return t==null&&r0.set(e,t=++oS),t}var jA,yi,Us,iS,t0,i0,nS,oS,r0,s0=Mt(()=>{ui();jA=/\bvoid\s+main\s*\(\s*\)\s*{/g;yi=[];for(let s=0;s<256;s++)yi[s]=(s<16?"0":"")+s.toString(16);Us=Object.assign||function(){let s=arguments[0];for(let e=1,t=arguments.length;e<t;e++){let i=arguments[e];if(i)for(let n in i)Object.prototype.hasOwnProperty.call(i,n)&&(s[n]=i[n])}return s},iS=Date.now(),t0=new WeakMap,i0=new Map,nS=1e10;oS=0,r0=new Map});function lS(){return typeof window>"u"&&(self.window=self),(function(s){var e={parse:function(n){var r=e._bin,o=new Uint8Array(n);if(r.readASCII(o,0,4)=="ttcf"){var a=4;r.readUshort(o,a),a+=2,r.readUshort(o,a),a+=2;var l=r.readUint(o,a);a+=4;for(var c=[],h=0;h<l;h++){var u=r.readUint(o,a);a+=4,c.push(e._readFont(o,u))}return c}return[e._readFont(o,0)]},_readFont:function(n,r){var o=e._bin,a=r;o.readFixed(n,r),r+=4;var l=o.readUshort(n,r);r+=2,o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2;for(var c=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],h={_data:n,_offset:a},u={},f=0;f<l;f++){var A=o.readASCII(n,r,4);r+=4,o.readUint(n,r),r+=4;var m=o.readUint(n,r);r+=4;var p=o.readUint(n,r);r+=4,u[A]={offset:m,length:p}}for(f=0;f<c.length;f++){var d=c[f];u[d]&&(h[d.trim()]=e[d.trim()].parse(n,u[d].offset,u[d].length,h))}return h},_tabOffset:function(n,r,o){for(var a=e._bin,l=a.readUshort(n,o+4),c=o+12,h=0;h<l;h++){var u=a.readASCII(n,c,4);c+=4,a.readUint(n,c),c+=4;var f=a.readUint(n,c);if(c+=4,a.readUint(n,c),c+=4,u==r)return f}return 0}};e._bin={readFixed:function(n,r){return(n[r]<<8|n[r+1])+(n[r+2]<<8|n[r+3])/65540},readF2dot14:function(n,r){return e._bin.readShort(n,r)/16384},readInt:function(n,r){return e._bin._view(n).getInt32(r)},readInt8:function(n,r){return e._bin._view(n).getInt8(r)},readShort:function(n,r){return e._bin._view(n).getInt16(r)},readUshort:function(n,r){return e._bin._view(n).getUint16(r)},readUshorts:function(n,r,o){for(var a=[],l=0;l<o;l++)a.push(e._bin.readUshort(n,r+2*l));return a},readUint:function(n,r){return e._bin._view(n).getUint32(r)},readUint64:function(n,r){return 4294967296*e._bin.readUint(n,r)+e._bin.readUint(n,r+4)},readASCII:function(n,r,o){for(var a="",l=0;l<o;l++)a+=String.fromCharCode(n[r+l]);return a},readUnicode:function(n,r,o){for(var a="",l=0;l<o;l++){var c=n[r++]<<8|n[r++];a+=String.fromCharCode(c)}return a},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(n,r,o){var a=e._bin._tdec;return a&&r==0&&o==n.length?a.decode(n):e._bin.readASCII(n,r,o)},readBytes:function(n,r,o){for(var a=[],l=0;l<o;l++)a.push(n[r+l]);return a},readASCIIArray:function(n,r,o){for(var a=[],l=0;l<o;l++)a.push(String.fromCharCode(n[r+l]));return a},_view:function(n){return n._dataView||(n._dataView=n.buffer?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(new Uint8Array(n).buffer))}},e._lctf={},e._lctf.parse=function(n,r,o,a,l){var c=e._bin,h={},u=r;c.readFixed(n,r),r+=4;var f=c.readUshort(n,r);r+=2;var A=c.readUshort(n,r);r+=2;var m=c.readUshort(n,r);return r+=2,h.scriptList=e._lctf.readScriptList(n,u+f),h.featureList=e._lctf.readFeatureList(n,u+A),h.lookupList=e._lctf.readLookupList(n,u+m,l),h},e._lctf.readLookupList=function(n,r,o){var a=e._bin,l=r,c=[],h=a.readUshort(n,r);r+=2;for(var u=0;u<h;u++){var f=a.readUshort(n,r);r+=2;var A=e._lctf.readLookupTable(n,l+f,o);c.push(A)}return c},e._lctf.readLookupTable=function(n,r,o){var a=e._bin,l=r,c={tabs:[]};c.ltype=a.readUshort(n,r),r+=2,c.flag=a.readUshort(n,r),r+=2;var h=a.readUshort(n,r);r+=2;for(var u=c.ltype,f=0;f<h;f++){var A=a.readUshort(n,r);r+=2;var m=o(n,u,l+A,c);c.tabs.push(m)}return c},e._lctf.numOfOnes=function(n){for(var r=0,o=0;o<32;o++)(n>>>o&1)!=0&&r++;return r},e._lctf.readClassDef=function(n,r){var o=e._bin,a=[],l=o.readUshort(n,r);if(r+=2,l==1){var c=o.readUshort(n,r);r+=2;var h=o.readUshort(n,r);r+=2;for(var u=0;u<h;u++)a.push(c+u),a.push(c+u),a.push(o.readUshort(n,r)),r+=2}if(l==2){var f=o.readUshort(n,r);for(r+=2,u=0;u<f;u++)a.push(o.readUshort(n,r)),r+=2,a.push(o.readUshort(n,r)),r+=2,a.push(o.readUshort(n,r)),r+=2}return a},e._lctf.getInterval=function(n,r){for(var o=0;o<n.length;o+=3){var a=n[o],l=n[o+1];if(n[o+2],a<=r&&r<=l)return o}return-1},e._lctf.readCoverage=function(n,r){var o=e._bin,a={};a.fmt=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);return r+=2,a.fmt==1&&(a.tab=o.readUshorts(n,r,l)),a.fmt==2&&(a.tab=o.readUshorts(n,r,3*l)),a},e._lctf.coverageIndex=function(n,r){var o=n.tab;if(n.fmt==1)return o.indexOf(r);if(n.fmt==2){var a=e._lctf.getInterval(o,r);if(a!=-1)return o[a+2]+(r-o[a])}return-1},e._lctf.readFeatureList=function(n,r){var o=e._bin,a=r,l=[],c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=o.readASCII(n,r,4);r+=4;var f=o.readUshort(n,r);r+=2;var A=e._lctf.readFeatureTable(n,a+f);A.tag=u.trim(),l.push(A)}return l},e._lctf.readFeatureTable=function(n,r){var o=e._bin,a=r,l={},c=o.readUshort(n,r);r+=2,c>0&&(l.featureParams=a+c);var h=o.readUshort(n,r);r+=2,l.tab=[];for(var u=0;u<h;u++)l.tab.push(o.readUshort(n,r+2*u));return l},e._lctf.readScriptList=function(n,r){var o=e._bin,a=r,l={},c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=o.readASCII(n,r,4);r+=4;var f=o.readUshort(n,r);r+=2,l[u.trim()]=e._lctf.readScriptTable(n,a+f)}return l},e._lctf.readScriptTable=function(n,r){var o=e._bin,a=r,l={},c=o.readUshort(n,r);r+=2,c>0&&(l.default=e._lctf.readLangSysTable(n,a+c));var h=o.readUshort(n,r);r+=2;for(var u=0;u<h;u++){var f=o.readASCII(n,r,4);r+=4;var A=o.readUshort(n,r);r+=2,l[f.trim()]=e._lctf.readLangSysTable(n,a+A)}return l},e._lctf.readLangSysTable=function(n,r){var o=e._bin,a={};o.readUshort(n,r),r+=2,a.reqFeature=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);return r+=2,a.features=o.readUshorts(n,r,l),a},e.CFF={},e.CFF.parse=function(n,r,o){var a=e._bin;(n=new Uint8Array(n.buffer,r,o))[r=0],n[++r],n[++r],n[++r],r++;var l=[];r=e.CFF.readIndex(n,r,l);for(var c=[],h=0;h<l.length-1;h++)c.push(a.readASCII(n,r+l[h],l[h+1]-l[h]));r+=l[l.length-1];var u=[];r=e.CFF.readIndex(n,r,u);var f=[];for(h=0;h<u.length-1;h++)f.push(e.CFF.readDict(n,r+u[h],r+u[h+1]));r+=u[u.length-1];var A=f[0],m=[];r=e.CFF.readIndex(n,r,m);var p=[];for(h=0;h<m.length-1;h++)p.push(a.readASCII(n,r+m[h],m[h+1]-m[h]));if(r+=m[m.length-1],e.CFF.readSubrs(n,r,A),A.CharStrings){r=A.CharStrings,m=[],r=e.CFF.readIndex(n,r,m);var d=[];for(h=0;h<m.length-1;h++)d.push(a.readBytes(n,r+m[h],m[h+1]-m[h]));A.CharStrings=d}if(A.ROS){r=A.FDArray;var M=[];for(r=e.CFF.readIndex(n,r,M),A.FDArray=[],h=0;h<M.length-1;h++){var v=e.CFF.readDict(n,r+M[h],r+M[h+1]);e.CFF._readFDict(n,v,p),A.FDArray.push(v)}r+=M[M.length-1],r=A.FDSelect,A.FDSelect=[];var E=n[r];if(r++,E!=3)throw E;var x=a.readUshort(n,r);for(r+=2,h=0;h<x+1;h++)A.FDSelect.push(a.readUshort(n,r),n[r+2]),r+=3}return A.Encoding&&(A.Encoding=e.CFF.readEncoding(n,A.Encoding,A.CharStrings.length)),A.charset&&(A.charset=e.CFF.readCharset(n,A.charset,A.CharStrings.length)),e.CFF._readFDict(n,A,p),A},e.CFF._readFDict=function(n,r,o){var a;for(var l in r.Private&&(a=r.Private[1],r.Private=e.CFF.readDict(n,a,a+r.Private[0]),r.Private.Subrs&&e.CFF.readSubrs(n,a+r.Private.Subrs,r.Private)),r)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(l)!=-1&&(r[l]=o[r[l]-426+35])},e.CFF.readSubrs=function(n,r,o){var a=e._bin,l=[];r=e.CFF.readIndex(n,r,l);var c,h=l.length;c=h<1240?107:h<33900?1131:32768,o.Bias=c,o.Subrs=[];for(var u=0;u<l.length-1;u++)o.Subrs.push(a.readBytes(n,r+l[u],l[u+1]-l[u]))},e.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],e.CFF.glyphByUnicode=function(n,r){for(var o=0;o<n.charset.length;o++)if(n.charset[o]==r)return o;return-1},e.CFF.glyphBySE=function(n,r){return r<0||r>255?-1:e.CFF.glyphByUnicode(n,e.CFF.tableSE[r])},e.CFF.readEncoding=function(n,r,o){e._bin;var a=[".notdef"],l=n[r];if(r++,l!=0)throw"error: unknown encoding format: "+l;var c=n[r];r++;for(var h=0;h<c;h++)a.push(n[r+h]);return a},e.CFF.readCharset=function(n,r,o){var a=e._bin,l=[".notdef"],c=n[r];if(r++,c==0)for(var h=0;h<o;h++){var u=a.readUshort(n,r);r+=2,l.push(u)}else{if(c!=1&&c!=2)throw"error: format: "+c;for(;l.length<o;){u=a.readUshort(n,r),r+=2;var f=0;for(c==1?(f=n[r],r++):(f=a.readUshort(n,r),r+=2),h=0;h<=f;h++)l.push(u),u++}}return l},e.CFF.readIndex=function(n,r,o){var a=e._bin,l=a.readUshort(n,r)+1,c=n[r+=2];if(r++,c==1)for(var h=0;h<l;h++)o.push(n[r+h]);else if(c==2)for(h=0;h<l;h++)o.push(a.readUshort(n,r+2*h));else if(c==3)for(h=0;h<l;h++)o.push(16777215&a.readUint(n,r+3*h-1));else if(l!=1)throw"unsupported offset size: "+c+", count: "+l;return(r+=l*c)-1},e.CFF.getCharString=function(n,r,o){var a=e._bin,l=n[r],c=n[r+1];n[r+2],n[r+3],n[r+4];var h=1,u=null,f=null;l<=20&&(u=l,h=1),l==12&&(u=100*l+c,h=2),21<=l&&l<=27&&(u=l,h=1),l==28&&(f=a.readShort(n,r+1),h=3),29<=l&&l<=31&&(u=l,h=1),32<=l&&l<=246&&(f=l-139,h=1),247<=l&&l<=250&&(f=256*(l-247)+c+108,h=2),251<=l&&l<=254&&(f=256*-(l-251)-c-108,h=2),l==255&&(f=a.readInt(n,r+1)/65535,h=5),o.val=f??"o"+u,o.size=h},e.CFF.readCharString=function(n,r,o){for(var a=r+o,l=e._bin,c=[];r<a;){var h=n[r],u=n[r+1];n[r+2],n[r+3],n[r+4];var f=1,A=null,m=null;h<=20&&(A=h,f=1),h==12&&(A=100*h+u,f=2),h!=19&&h!=20||(A=h,f=2),21<=h&&h<=27&&(A=h,f=1),h==28&&(m=l.readShort(n,r+1),f=3),29<=h&&h<=31&&(A=h,f=1),32<=h&&h<=246&&(m=h-139,f=1),247<=h&&h<=250&&(m=256*(h-247)+u+108,f=2),251<=h&&h<=254&&(m=256*-(h-251)-u-108,f=2),h==255&&(m=l.readInt(n,r+1)/65535,f=5),c.push(m??"o"+A),r+=f}return c},e.CFF.readDict=function(n,r,o){for(var a=e._bin,l={},c=[];r<o;){var h=n[r],u=n[r+1];n[r+2],n[r+3],n[r+4];var f=1,A=null,m=null;if(h==28&&(m=a.readShort(n,r+1),f=3),h==29&&(m=a.readInt(n,r+1),f=5),32<=h&&h<=246&&(m=h-139,f=1),247<=h&&h<=250&&(m=256*(h-247)+u+108,f=2),251<=h&&h<=254&&(m=256*-(h-251)-u-108,f=2),h==255)throw m=a.readInt(n,r+1)/65535,f=5,"unknown number";if(h==30){var p=[];for(f=1;;){var d=n[r+f];f++;var M=d>>4,v=15&d;if(M!=15&&p.push(M),v!=15&&p.push(v),v==15)break}for(var E="",x=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],w=0;w<p.length;w++)E+=x[p[w]];m=parseFloat(E)}h<=21&&(A=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][h],f=1,h==12&&(A=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][u],f=2)),A!=null?(l[A]=c.length==1?c[0]:c,c=[]):c.push(m),r+=f}return l},e.cmap={},e.cmap.parse=function(n,r,o){n=new Uint8Array(n.buffer,r,o),r=0;var a=e._bin,l={};a.readUshort(n,r),r+=2;var c=a.readUshort(n,r);r+=2;var h=[];l.tables=[];for(var u=0;u<c;u++){var f=a.readUshort(n,r);r+=2;var A=a.readUshort(n,r);r+=2;var m=a.readUint(n,r);r+=4;var p="p"+f+"e"+A,d=h.indexOf(m);if(d==-1){var M;d=l.tables.length,h.push(m);var v=a.readUshort(n,m);v==0?M=e.cmap.parse0(n,m):v==4?M=e.cmap.parse4(n,m):v==6?M=e.cmap.parse6(n,m):v==12?M=e.cmap.parse12(n,m):console.debug("unknown format: "+v,f,A,m),l.tables.push(M)}if(l[p]!=null)throw"multiple tables for one platform+encoding";l[p]=d}return l},e.cmap.parse0=function(n,r){var o=e._bin,a={};a.format=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);r+=2,o.readUshort(n,r),r+=2,a.map=[];for(var c=0;c<l-6;c++)a.map.push(n[r+c]);return a},e.cmap.parse4=function(n,r){var o=e._bin,a=r,l={};l.format=o.readUshort(n,r),r+=2;var c=o.readUshort(n,r);r+=2,o.readUshort(n,r),r+=2;var h=o.readUshort(n,r);r+=2;var u=h/2;l.searchRange=o.readUshort(n,r),r+=2,l.entrySelector=o.readUshort(n,r),r+=2,l.rangeShift=o.readUshort(n,r),r+=2,l.endCount=o.readUshorts(n,r,u),r+=2*u,r+=2,l.startCount=o.readUshorts(n,r,u),r+=2*u,l.idDelta=[];for(var f=0;f<u;f++)l.idDelta.push(o.readShort(n,r)),r+=2;for(l.idRangeOffset=o.readUshorts(n,r,u),r+=2*u,l.glyphIdArray=[];r<a+c;)l.glyphIdArray.push(o.readUshort(n,r)),r+=2;return l},e.cmap.parse6=function(n,r){var o=e._bin,a={};a.format=o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2,o.readUshort(n,r),r+=2,a.firstCode=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);r+=2,a.glyphIdArray=[];for(var c=0;c<l;c++)a.glyphIdArray.push(o.readUshort(n,r)),r+=2;return a},e.cmap.parse12=function(n,r){var o=e._bin,a={};a.format=o.readUshort(n,r),r+=2,r+=2,o.readUint(n,r),r+=4,o.readUint(n,r),r+=4;var l=o.readUint(n,r);r+=4,a.groups=[];for(var c=0;c<l;c++){var h=r+12*c,u=o.readUint(n,h+0),f=o.readUint(n,h+4),A=o.readUint(n,h+8);a.groups.push([u,f,A])}return a},e.glyf={},e.glyf.parse=function(n,r,o,a){for(var l=[],c=0;c<a.maxp.numGlyphs;c++)l.push(null);return l},e.glyf._parseGlyf=function(n,r){var o=e._bin,a=n._data,l=e._tabOffset(a,"glyf",n._offset)+n.loca[r];if(n.loca[r]==n.loca[r+1])return null;var c={};if(c.noc=o.readShort(a,l),l+=2,c.xMin=o.readShort(a,l),l+=2,c.yMin=o.readShort(a,l),l+=2,c.xMax=o.readShort(a,l),l+=2,c.yMax=o.readShort(a,l),l+=2,c.xMin>=c.xMax||c.yMin>=c.yMax)return null;if(c.noc>0){c.endPts=[];for(var h=0;h<c.noc;h++)c.endPts.push(o.readUshort(a,l)),l+=2;var u=o.readUshort(a,l);if(l+=2,a.length-l<u)return null;c.instructions=o.readBytes(a,l,u),l+=u;var f=c.endPts[c.noc-1]+1;for(c.flags=[],h=0;h<f;h++){var A=a[l];if(l++,c.flags.push(A),(8&A)!=0){var m=a[l];l++;for(var p=0;p<m;p++)c.flags.push(A),h++}}for(c.xs=[],h=0;h<f;h++){var d=(2&c.flags[h])!=0,M=(16&c.flags[h])!=0;d?(c.xs.push(M?a[l]:-a[l]),l++):M?c.xs.push(0):(c.xs.push(o.readShort(a,l)),l+=2)}for(c.ys=[],h=0;h<f;h++)d=(4&c.flags[h])!=0,M=(32&c.flags[h])!=0,d?(c.ys.push(M?a[l]:-a[l]),l++):M?c.ys.push(0):(c.ys.push(o.readShort(a,l)),l+=2);var v=0,E=0;for(h=0;h<f;h++)v+=c.xs[h],E+=c.ys[h],c.xs[h]=v,c.ys[h]=E}else{var x;c.parts=[];do{x=o.readUshort(a,l),l+=2;var w={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(c.parts.push(w),w.glyphIndex=o.readUshort(a,l),l+=2,1&x){var y=o.readShort(a,l);l+=2;var g=o.readShort(a,l);l+=2}else y=o.readInt8(a,l),l++,g=o.readInt8(a,l),l++;2&x?(w.m.tx=y,w.m.ty=g):(w.p1=y,w.p2=g),8&x?(w.m.a=w.m.d=o.readF2dot14(a,l),l+=2):64&x?(w.m.a=o.readF2dot14(a,l),l+=2,w.m.d=o.readF2dot14(a,l),l+=2):128&x&&(w.m.a=o.readF2dot14(a,l),l+=2,w.m.b=o.readF2dot14(a,l),l+=2,w.m.c=o.readF2dot14(a,l),l+=2,w.m.d=o.readF2dot14(a,l),l+=2)}while(32&x);if(256&x){var _=o.readUshort(a,l);for(l+=2,c.instr=[],h=0;h<_;h++)c.instr.push(a[l]),l++}}return c},e.GDEF={},e.GDEF.parse=function(n,r,o,a){var l=r;r+=4;var c=e._bin.readUshort(n,r);return{glyphClassDef:c===0?null:e._lctf.readClassDef(n,l+c)}},e.GPOS={},e.GPOS.parse=function(n,r,o,a){return e._lctf.parse(n,r,o,a,e.GPOS.subt)},e.GPOS.subt=function(n,r,o,a){var l=e._bin,c=o,h={};if(h.fmt=l.readUshort(n,o),o+=2,r==1||r==2||r==3||r==7||r==8&&h.fmt<=2){var u=l.readUshort(n,o);o+=2,h.coverage=e._lctf.readCoverage(n,u+c)}if(r==1&&h.fmt==1){var f=l.readUshort(n,o);o+=2,f!=0&&(h.pos=e.GPOS.readValueRecord(n,o,f))}else if(r==2&&h.fmt>=1&&h.fmt<=2){f=l.readUshort(n,o),o+=2;var A=l.readUshort(n,o);o+=2;var m=e._lctf.numOfOnes(f),p=e._lctf.numOfOnes(A);if(h.fmt==1){h.pairsets=[];var d=l.readUshort(n,o);o+=2;for(var M=0;M<d;M++){var v=c+l.readUshort(n,o);o+=2;var E=l.readUshort(n,v);v+=2;for(var x=[],w=0;w<E;w++){var y=l.readUshort(n,v);v+=2,f!=0&&(R=e.GPOS.readValueRecord(n,v,f),v+=2*m),A!=0&&(B=e.GPOS.readValueRecord(n,v,A),v+=2*p),x.push({gid2:y,val1:R,val2:B})}h.pairsets.push(x)}}if(h.fmt==2){var g=l.readUshort(n,o);o+=2;var _=l.readUshort(n,o);o+=2;var S=l.readUshort(n,o);o+=2;var b=l.readUshort(n,o);for(o+=2,h.classDef1=e._lctf.readClassDef(n,c+g),h.classDef2=e._lctf.readClassDef(n,c+_),h.matrix=[],M=0;M<S;M++){var L=[];for(w=0;w<b;w++){var R=null,B=null;f!=0&&(R=e.GPOS.readValueRecord(n,o,f),o+=2*m),A!=0&&(B=e.GPOS.readValueRecord(n,o,A),o+=2*p),L.push({val1:R,val2:B})}h.matrix.push(L)}}}else if(r==4&&h.fmt==1)h.markCoverage=e._lctf.readCoverage(n,l.readUshort(n,o)+c),h.baseCoverage=e._lctf.readCoverage(n,l.readUshort(n,o+2)+c),h.markClassCount=l.readUshort(n,o+4),h.markArray=e.GPOS.readMarkArray(n,l.readUshort(n,o+6)+c),h.baseArray=e.GPOS.readBaseArray(n,l.readUshort(n,o+8)+c,h.markClassCount);else if(r==6&&h.fmt==1)h.mark1Coverage=e._lctf.readCoverage(n,l.readUshort(n,o)+c),h.mark2Coverage=e._lctf.readCoverage(n,l.readUshort(n,o+2)+c),h.markClassCount=l.readUshort(n,o+4),h.mark1Array=e.GPOS.readMarkArray(n,l.readUshort(n,o+6)+c),h.mark2Array=e.GPOS.readBaseArray(n,l.readUshort(n,o+8)+c,h.markClassCount);else{if(r==9&&h.fmt==1){var D=l.readUshort(n,o);o+=2;var P=l.readUint(n,o);if(o+=4,a.ltype==9)a.ltype=D;else if(a.ltype!=D)throw"invalid extension substitution";return e.GPOS.subt(n,a.ltype,c+P)}console.debug("unsupported GPOS table LookupType",r,"format",h.fmt)}return h},e.GPOS.readValueRecord=function(n,r,o){var a=e._bin,l=[];return l.push(1&o?a.readShort(n,r):0),r+=1&o?2:0,l.push(2&o?a.readShort(n,r):0),r+=2&o?2:0,l.push(4&o?a.readShort(n,r):0),r+=4&o?2:0,l.push(8&o?a.readShort(n,r):0),r+=8&o?2:0,l},e.GPOS.readBaseArray=function(n,r,o){var a=e._bin,l=[],c=r,h=a.readUshort(n,r);r+=2;for(var u=0;u<h;u++){for(var f=[],A=0;A<o;A++)f.push(e.GPOS.readAnchorRecord(n,c+a.readUshort(n,r))),r+=2;l.push(f)}return l},e.GPOS.readMarkArray=function(n,r){var o=e._bin,a=[],l=r,c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=e.GPOS.readAnchorRecord(n,o.readUshort(n,r+2)+l);u.markClass=o.readUshort(n,r),a.push(u),r+=4}return a},e.GPOS.readAnchorRecord=function(n,r){var o=e._bin,a={};return a.fmt=o.readUshort(n,r),a.x=o.readShort(n,r+2),a.y=o.readShort(n,r+4),a},e.GSUB={},e.GSUB.parse=function(n,r,o,a){return e._lctf.parse(n,r,o,a,e.GSUB.subt)},e.GSUB.subt=function(n,r,o,a){var l=e._bin,c=o,h={};if(h.fmt=l.readUshort(n,o),o+=2,r!=1&&r!=2&&r!=4&&r!=5&&r!=6)return null;if(r==1||r==2||r==4||r==5&&h.fmt<=2||r==6&&h.fmt<=2){var u=l.readUshort(n,o);o+=2,h.coverage=e._lctf.readCoverage(n,c+u)}if(r==1&&h.fmt>=1&&h.fmt<=2){if(h.fmt==1)h.delta=l.readShort(n,o),o+=2;else if(h.fmt==2){var f=l.readUshort(n,o);o+=2,h.newg=l.readUshorts(n,o,f),o+=2*h.newg.length}}else if(r==2&&h.fmt==1){f=l.readUshort(n,o),o+=2,h.seqs=[];for(var A=0;A<f;A++){var m=l.readUshort(n,o)+c;o+=2;var p=l.readUshort(n,m);h.seqs.push(l.readUshorts(n,m+2,p))}}else if(r==4)for(h.vals=[],f=l.readUshort(n,o),o+=2,A=0;A<f;A++){var d=l.readUshort(n,o);o+=2,h.vals.push(e.GSUB.readLigatureSet(n,c+d))}else if(r==5&&h.fmt==2){if(h.fmt==2){var M=l.readUshort(n,o);o+=2,h.cDef=e._lctf.readClassDef(n,c+M),h.scset=[];var v=l.readUshort(n,o);for(o+=2,A=0;A<v;A++){var E=l.readUshort(n,o);o+=2,h.scset.push(E==0?null:e.GSUB.readSubClassSet(n,c+E))}}}else if(r==6&&h.fmt==3){if(h.fmt==3){for(A=0;A<3;A++){f=l.readUshort(n,o),o+=2;for(var x=[],w=0;w<f;w++)x.push(e._lctf.readCoverage(n,c+l.readUshort(n,o+2*w)));o+=2*f,A==0&&(h.backCvg=x),A==1&&(h.inptCvg=x),A==2&&(h.ahedCvg=x)}f=l.readUshort(n,o),o+=2,h.lookupRec=e.GSUB.readSubstLookupRecords(n,o,f)}}else{if(r==7&&h.fmt==1){var y=l.readUshort(n,o);o+=2;var g=l.readUint(n,o);if(o+=4,a.ltype==9)a.ltype=y;else if(a.ltype!=y)throw"invalid extension substitution";return e.GSUB.subt(n,a.ltype,c+g)}console.debug("unsupported GSUB table LookupType",r,"format",h.fmt)}return h},e.GSUB.readSubClassSet=function(n,r){var o=e._bin.readUshort,a=r,l=[],c=o(n,r);r+=2;for(var h=0;h<c;h++){var u=o(n,r);r+=2,l.push(e.GSUB.readSubClassRule(n,a+u))}return l},e.GSUB.readSubClassRule=function(n,r){var o=e._bin.readUshort,a={},l=o(n,r),c=o(n,r+=2);r+=2,a.input=[];for(var h=0;h<l-1;h++)a.input.push(o(n,r)),r+=2;return a.substLookupRecords=e.GSUB.readSubstLookupRecords(n,r,c),a},e.GSUB.readSubstLookupRecords=function(n,r,o){for(var a=e._bin.readUshort,l=[],c=0;c<o;c++)l.push(a(n,r),a(n,r+2)),r+=4;return l},e.GSUB.readChainSubClassSet=function(n,r){var o=e._bin,a=r,l=[],c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=o.readUshort(n,r);r+=2,l.push(e.GSUB.readChainSubClassRule(n,a+u))}return l},e.GSUB.readChainSubClassRule=function(n,r){for(var o=e._bin,a={},l=["backtrack","input","lookahead"],c=0;c<l.length;c++){var h=o.readUshort(n,r);r+=2,c==1&&h--,a[l[c]]=o.readUshorts(n,r,h),r+=2*a[l[c]].length}return h=o.readUshort(n,r),r+=2,a.subst=o.readUshorts(n,r,2*h),r+=2*a.subst.length,a},e.GSUB.readLigatureSet=function(n,r){var o=e._bin,a=r,l=[],c=o.readUshort(n,r);r+=2;for(var h=0;h<c;h++){var u=o.readUshort(n,r);r+=2,l.push(e.GSUB.readLigature(n,a+u))}return l},e.GSUB.readLigature=function(n,r){var o=e._bin,a={chain:[]};a.nglyph=o.readUshort(n,r),r+=2;var l=o.readUshort(n,r);r+=2;for(var c=0;c<l-1;c++)a.chain.push(o.readUshort(n,r)),r+=2;return a},e.head={},e.head.parse=function(n,r,o){var a=e._bin,l={};return a.readFixed(n,r),r+=4,l.fontRevision=a.readFixed(n,r),r+=4,a.readUint(n,r),r+=4,a.readUint(n,r),r+=4,l.flags=a.readUshort(n,r),r+=2,l.unitsPerEm=a.readUshort(n,r),r+=2,l.created=a.readUint64(n,r),r+=8,l.modified=a.readUint64(n,r),r+=8,l.xMin=a.readShort(n,r),r+=2,l.yMin=a.readShort(n,r),r+=2,l.xMax=a.readShort(n,r),r+=2,l.yMax=a.readShort(n,r),r+=2,l.macStyle=a.readUshort(n,r),r+=2,l.lowestRecPPEM=a.readUshort(n,r),r+=2,l.fontDirectionHint=a.readShort(n,r),r+=2,l.indexToLocFormat=a.readShort(n,r),r+=2,l.glyphDataFormat=a.readShort(n,r),r+=2,l},e.hhea={},e.hhea.parse=function(n,r,o){var a=e._bin,l={};return a.readFixed(n,r),r+=4,l.ascender=a.readShort(n,r),r+=2,l.descender=a.readShort(n,r),r+=2,l.lineGap=a.readShort(n,r),r+=2,l.advanceWidthMax=a.readUshort(n,r),r+=2,l.minLeftSideBearing=a.readShort(n,r),r+=2,l.minRightSideBearing=a.readShort(n,r),r+=2,l.xMaxExtent=a.readShort(n,r),r+=2,l.caretSlopeRise=a.readShort(n,r),r+=2,l.caretSlopeRun=a.readShort(n,r),r+=2,l.caretOffset=a.readShort(n,r),r+=2,r+=8,l.metricDataFormat=a.readShort(n,r),r+=2,l.numberOfHMetrics=a.readUshort(n,r),r+=2,l},e.hmtx={},e.hmtx.parse=function(n,r,o,a){for(var l=e._bin,c={aWidth:[],lsBearing:[]},h=0,u=0,f=0;f<a.maxp.numGlyphs;f++)f<a.hhea.numberOfHMetrics&&(h=l.readUshort(n,r),r+=2,u=l.readShort(n,r),r+=2),c.aWidth.push(h),c.lsBearing.push(u);return c},e.kern={},e.kern.parse=function(n,r,o,a){var l=e._bin,c=l.readUshort(n,r);if(r+=2,c==1)return e.kern.parseV1(n,r-2,o,a);var h=l.readUshort(n,r);r+=2;for(var u={glyph1:[],rval:[]},f=0;f<h;f++){r+=2,o=l.readUshort(n,r),r+=2;var A=l.readUshort(n,r);r+=2;var m=A>>>8;if((m&=15)!=0)throw"unknown kern table format: "+m;r=e.kern.readFormat0(n,r,u)}return u},e.kern.parseV1=function(n,r,o,a){var l=e._bin;l.readFixed(n,r),r+=4;var c=l.readUint(n,r);r+=4;for(var h={glyph1:[],rval:[]},u=0;u<c;u++){l.readUint(n,r),r+=4;var f=l.readUshort(n,r);r+=2,l.readUshort(n,r),r+=2;var A=f>>>8;if((A&=15)!=0)throw"unknown kern table format: "+A;r=e.kern.readFormat0(n,r,h)}return h},e.kern.readFormat0=function(n,r,o){var a=e._bin,l=-1,c=a.readUshort(n,r);r+=2,a.readUshort(n,r),r+=2,a.readUshort(n,r),r+=2,a.readUshort(n,r),r+=2;for(var h=0;h<c;h++){var u=a.readUshort(n,r);r+=2;var f=a.readUshort(n,r);r+=2;var A=a.readShort(n,r);r+=2,u!=l&&(o.glyph1.push(u),o.rval.push({glyph2:[],vals:[]}));var m=o.rval[o.rval.length-1];m.glyph2.push(f),m.vals.push(A),l=u}return r},e.loca={},e.loca.parse=function(n,r,o,a){var l=e._bin,c=[],h=a.head.indexToLocFormat,u=a.maxp.numGlyphs+1;if(h==0)for(var f=0;f<u;f++)c.push(l.readUshort(n,r+(f<<1))<<1);if(h==1)for(f=0;f<u;f++)c.push(l.readUint(n,r+(f<<2)));return c},e.maxp={},e.maxp.parse=function(n,r,o){var a=e._bin,l={},c=a.readUint(n,r);return r+=4,l.numGlyphs=a.readUshort(n,r),r+=2,c==65536&&(l.maxPoints=a.readUshort(n,r),r+=2,l.maxContours=a.readUshort(n,r),r+=2,l.maxCompositePoints=a.readUshort(n,r),r+=2,l.maxCompositeContours=a.readUshort(n,r),r+=2,l.maxZones=a.readUshort(n,r),r+=2,l.maxTwilightPoints=a.readUshort(n,r),r+=2,l.maxStorage=a.readUshort(n,r),r+=2,l.maxFunctionDefs=a.readUshort(n,r),r+=2,l.maxInstructionDefs=a.readUshort(n,r),r+=2,l.maxStackElements=a.readUshort(n,r),r+=2,l.maxSizeOfInstructions=a.readUshort(n,r),r+=2,l.maxComponentElements=a.readUshort(n,r),r+=2,l.maxComponentDepth=a.readUshort(n,r),r+=2),l},e.name={},e.name.parse=function(n,r,o){var a=e._bin,l={};a.readUshort(n,r),r+=2;var c=a.readUshort(n,r);r+=2,a.readUshort(n,r);for(var h,u=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],f=r+=2,A=0;A<c;A++){var m=a.readUshort(n,r);r+=2;var p=a.readUshort(n,r);r+=2;var d=a.readUshort(n,r);r+=2;var M=a.readUshort(n,r);r+=2;var v=a.readUshort(n,r);r+=2;var E=a.readUshort(n,r);r+=2;var x,w=u[M],y=f+12*c+E;if(m==0)x=a.readUnicode(n,y,v/2);else if(m==3&&p==0)x=a.readUnicode(n,y,v/2);else if(p==0)x=a.readASCII(n,y,v);else if(p==1)x=a.readUnicode(n,y,v/2);else if(p==3)x=a.readUnicode(n,y,v/2);else{if(m!=1)throw"unknown encoding "+p+", platformID: "+m;x=a.readASCII(n,y,v),console.debug("reading unknown MAC encoding "+p+" as ASCII")}var g="p"+m+","+d.toString(16);l[g]==null&&(l[g]={}),l[g][w!==void 0?w:M]=x,l[g]._lang=d}for(var _ in l)if(l[_].postScriptName!=null&&l[_]._lang==1033)return l[_];for(var _ in l)if(l[_].postScriptName!=null&&l[_]._lang==0)return l[_];for(var _ in l)if(l[_].postScriptName!=null&&l[_]._lang==3084)return l[_];for(var _ in l)if(l[_].postScriptName!=null)return l[_];for(var _ in l){h=_;break}return console.debug("returning name table with languageID "+l[h]._lang),l[h]},e["OS/2"]={},e["OS/2"].parse=function(n,r,o){var a=e._bin.readUshort(n,r);r+=2;var l={};if(a==0)e["OS/2"].version0(n,r,l);else if(a==1)e["OS/2"].version1(n,r,l);else if(a==2||a==3||a==4)e["OS/2"].version2(n,r,l);else{if(a!=5)throw"unknown OS/2 table version: "+a;e["OS/2"].version5(n,r,l)}return l},e["OS/2"].version0=function(n,r,o){var a=e._bin;return o.xAvgCharWidth=a.readShort(n,r),r+=2,o.usWeightClass=a.readUshort(n,r),r+=2,o.usWidthClass=a.readUshort(n,r),r+=2,o.fsType=a.readUshort(n,r),r+=2,o.ySubscriptXSize=a.readShort(n,r),r+=2,o.ySubscriptYSize=a.readShort(n,r),r+=2,o.ySubscriptXOffset=a.readShort(n,r),r+=2,o.ySubscriptYOffset=a.readShort(n,r),r+=2,o.ySuperscriptXSize=a.readShort(n,r),r+=2,o.ySuperscriptYSize=a.readShort(n,r),r+=2,o.ySuperscriptXOffset=a.readShort(n,r),r+=2,o.ySuperscriptYOffset=a.readShort(n,r),r+=2,o.yStrikeoutSize=a.readShort(n,r),r+=2,o.yStrikeoutPosition=a.readShort(n,r),r+=2,o.sFamilyClass=a.readShort(n,r),r+=2,o.panose=a.readBytes(n,r,10),r+=10,o.ulUnicodeRange1=a.readUint(n,r),r+=4,o.ulUnicodeRange2=a.readUint(n,r),r+=4,o.ulUnicodeRange3=a.readUint(n,r),r+=4,o.ulUnicodeRange4=a.readUint(n,r),r+=4,o.achVendID=[a.readInt8(n,r),a.readInt8(n,r+1),a.readInt8(n,r+2),a.readInt8(n,r+3)],r+=4,o.fsSelection=a.readUshort(n,r),r+=2,o.usFirstCharIndex=a.readUshort(n,r),r+=2,o.usLastCharIndex=a.readUshort(n,r),r+=2,o.sTypoAscender=a.readShort(n,r),r+=2,o.sTypoDescender=a.readShort(n,r),r+=2,o.sTypoLineGap=a.readShort(n,r),r+=2,o.usWinAscent=a.readUshort(n,r),r+=2,o.usWinDescent=a.readUshort(n,r),r+=2},e["OS/2"].version1=function(n,r,o){var a=e._bin;return r=e["OS/2"].version0(n,r,o),o.ulCodePageRange1=a.readUint(n,r),r+=4,o.ulCodePageRange2=a.readUint(n,r),r+=4},e["OS/2"].version2=function(n,r,o){var a=e._bin;return r=e["OS/2"].version1(n,r,o),o.sxHeight=a.readShort(n,r),r+=2,o.sCapHeight=a.readShort(n,r),r+=2,o.usDefault=a.readUshort(n,r),r+=2,o.usBreak=a.readUshort(n,r),r+=2,o.usMaxContext=a.readUshort(n,r),r+=2},e["OS/2"].version5=function(n,r,o){var a=e._bin;return r=e["OS/2"].version2(n,r,o),o.usLowerOpticalPointSize=a.readUshort(n,r),r+=2,o.usUpperOpticalPointSize=a.readUshort(n,r),r+=2},e.post={},e.post.parse=function(n,r,o){var a=e._bin,l={};return l.version=a.readFixed(n,r),r+=4,l.italicAngle=a.readFixed(n,r),r+=4,l.underlinePosition=a.readShort(n,r),r+=2,l.underlineThickness=a.readShort(n,r),r+=2,l},e==null&&(e={}),e.U==null&&(e.U={}),e.U.codeToGlyph=function(n,r){var o=n.cmap,a=-1;if(o.p0e4!=null?a=o.p0e4:o.p3e1!=null?a=o.p3e1:o.p1e0!=null?a=o.p1e0:o.p0e3!=null&&(a=o.p0e3),a==-1)throw"no familiar platform and encoding!";var l=o.tables[a];if(l.format==0)return r>=l.map.length?0:l.map[r];if(l.format==4){for(var c=-1,h=0;h<l.endCount.length;h++)if(r<=l.endCount[h]){c=h;break}return c==-1||l.startCount[c]>r?0:65535&(l.idRangeOffset[c]!=0?l.glyphIdArray[r-l.startCount[c]+(l.idRangeOffset[c]>>1)-(l.idRangeOffset.length-c)]:r+l.idDelta[c])}if(l.format==12){if(r>l.groups[l.groups.length-1][1])return 0;for(h=0;h<l.groups.length;h++){var u=l.groups[h];if(u[0]<=r&&r<=u[1])return u[2]+(r-u[0])}return 0}throw"unknown cmap table format "+l.format},e.U.glyphToPath=function(n,r){var o={cmds:[],crds:[]};if(n.SVG&&n.SVG.entries[r]){var a=n.SVG.entries[r];return a==null?o:(typeof a=="string"&&(a=e.SVG.toPath(a),n.SVG.entries[r]=a),a)}if(n.CFF){var l={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:n.CFF.Private?n.CFF.Private.defaultWidthX:0,open:!1},c=n.CFF,h=n.CFF.Private;if(c.ROS){for(var u=0;c.FDSelect[u+2]<=r;)u+=2;h=c.FDArray[c.FDSelect[u+1]].Private}e.U._drawCFF(n.CFF.CharStrings[r],l,c,h,o)}else n.glyf&&e.U._drawGlyf(r,n,o);return o},e.U._drawGlyf=function(n,r,o){var a=r.glyf[n];a==null&&(a=r.glyf[n]=e.glyf._parseGlyf(r,n)),a!=null&&(a.noc>-1?e.U._simpleGlyph(a,o):e.U._compoGlyph(a,r,o))},e.U._simpleGlyph=function(n,r){for(var o=0;o<n.noc;o++){for(var a=o==0?0:n.endPts[o-1]+1,l=n.endPts[o],c=a;c<=l;c++){var h=c==a?l:c-1,u=c==l?a:c+1,f=1&n.flags[c],A=1&n.flags[h],m=1&n.flags[u],p=n.xs[c],d=n.ys[c];if(c==a)if(f){if(!A){e.U.P.moveTo(r,p,d);continue}e.U.P.moveTo(r,n.xs[h],n.ys[h])}else A?e.U.P.moveTo(r,n.xs[h],n.ys[h]):e.U.P.moveTo(r,(n.xs[h]+p)/2,(n.ys[h]+d)/2);f?A&&e.U.P.lineTo(r,p,d):m?e.U.P.qcurveTo(r,p,d,n.xs[u],n.ys[u]):e.U.P.qcurveTo(r,p,d,(p+n.xs[u])/2,(d+n.ys[u])/2)}e.U.P.closePath(r)}},e.U._compoGlyph=function(n,r,o){for(var a=0;a<n.parts.length;a++){var l={cmds:[],crds:[]},c=n.parts[a];e.U._drawGlyf(c.glyphIndex,r,l);for(var h=c.m,u=0;u<l.crds.length;u+=2){var f=l.crds[u],A=l.crds[u+1];o.crds.push(f*h.a+A*h.b+h.tx),o.crds.push(f*h.c+A*h.d+h.ty)}for(u=0;u<l.cmds.length;u++)o.cmds.push(l.cmds[u])}},e.U._getGlyphClass=function(n,r){var o=e._lctf.getInterval(r,n);return o==-1?0:r[o+2]},e.U._applySubs=function(n,r,o,a){for(var l=n.length-r-1,c=0;c<o.tabs.length;c++)if(o.tabs[c]!=null){var h,u=o.tabs[c];if(!u.coverage||(h=e._lctf.coverageIndex(u.coverage,n[r]))!=-1){if(o.ltype==1)n[r],u.fmt==1?n[r]=n[r]+u.delta:n[r]=u.newg[h];else if(o.ltype==4)for(var f=u.vals[h],A=0;A<f.length;A++){var m=f[A],p=m.chain.length;if(!(p>l)){for(var d=!0,M=0,v=0;v<p;v++){for(;n[r+M+(1+v)]==-1;)M++;m.chain[v]!=n[r+M+(1+v)]&&(d=!1)}if(d){for(n[r]=m.nglyph,v=0;v<p+M;v++)n[r+v+1]=-1;break}}}else if(o.ltype==5&&u.fmt==2)for(var E=e._lctf.getInterval(u.cDef,n[r]),x=u.cDef[E+2],w=u.scset[x],y=0;y<w.length;y++){var g=w[y],_=g.input;if(!(_.length>l)){for(d=!0,v=0;v<_.length;v++){var S=e._lctf.getInterval(u.cDef,n[r+1+v]);if(E==-1&&u.cDef[S+2]!=_[v]){d=!1;break}}if(d){var b=g.substLookupRecords;for(A=0;A<b.length;A+=2)b[A],b[A+1]}}}else if(o.ltype==6&&u.fmt==3){if(!e.U._glsCovered(n,u.backCvg,r-u.backCvg.length)||!e.U._glsCovered(n,u.inptCvg,r)||!e.U._glsCovered(n,u.ahedCvg,r+u.inptCvg.length))continue;var L=u.lookupRec;for(y=0;y<L.length;y+=2){E=L[y];var R=a[L[y+1]];e.U._applySubs(n,r+E,R,a)}}}}},e.U._glsCovered=function(n,r,o){for(var a=0;a<r.length;a++)if(e._lctf.coverageIndex(r[a],n[o+a])==-1)return!1;return!0},e.U.glyphsToPath=function(n,r,o){for(var a={cmds:[],crds:[]},l=0,c=0;c<r.length;c++){var h=r[c];if(h!=-1){for(var u=c<r.length-1&&r[c+1]!=-1?r[c+1]:0,f=e.U.glyphToPath(n,h),A=0;A<f.crds.length;A+=2)a.crds.push(f.crds[A]+l),a.crds.push(f.crds[A+1]);for(o&&a.cmds.push(o),A=0;A<f.cmds.length;A++)a.cmds.push(f.cmds[A]);o&&a.cmds.push("X"),l+=n.hmtx.aWidth[h],c<r.length-1&&(l+=e.U.getPairAdjustment(n,h,u))}}return a},e.U.P={},e.U.P.moveTo=function(n,r,o){n.cmds.push("M"),n.crds.push(r,o)},e.U.P.lineTo=function(n,r,o){n.cmds.push("L"),n.crds.push(r,o)},e.U.P.curveTo=function(n,r,o,a,l,c,h){n.cmds.push("C"),n.crds.push(r,o,a,l,c,h)},e.U.P.qcurveTo=function(n,r,o,a,l){n.cmds.push("Q"),n.crds.push(r,o,a,l)},e.U.P.closePath=function(n){n.cmds.push("Z")},e.U._drawCFF=function(n,r,o,a,l){for(var c=r.stack,h=r.nStems,u=r.haveWidth,f=r.width,A=r.open,m=0,p=r.x,d=r.y,M=0,v=0,E=0,x=0,w=0,y=0,g=0,_=0,S=0,b=0,L={val:0,size:0};m<n.length;){e.CFF.getCharString(n,m,L);var R=L.val;if(m+=L.size,R=="o1"||R=="o18")c.length%2!=0&&!u&&(f=c.shift()+a.nominalWidthX),h+=c.length>>1,c.length=0,u=!0;else if(R=="o3"||R=="o23")c.length%2!=0&&!u&&(f=c.shift()+a.nominalWidthX),h+=c.length>>1,c.length=0,u=!0;else if(R=="o4")c.length>1&&!u&&(f=c.shift()+a.nominalWidthX,u=!0),A&&e.U.P.closePath(l),d+=c.pop(),e.U.P.moveTo(l,p,d),A=!0;else if(R=="o5")for(;c.length>0;)p+=c.shift(),d+=c.shift(),e.U.P.lineTo(l,p,d);else if(R=="o6"||R=="o7")for(var B=c.length,D=R=="o6",P=0;P<B;P++){var O=c.shift();D?p+=O:d+=O,D=!D,e.U.P.lineTo(l,p,d)}else if(R=="o8"||R=="o24"){B=c.length;for(var H=0;H+6<=B;)M=p+c.shift(),v=d+c.shift(),E=M+c.shift(),x=v+c.shift(),p=E+c.shift(),d=x+c.shift(),e.U.P.curveTo(l,M,v,E,x,p,d),H+=6;R=="o24"&&(p+=c.shift(),d+=c.shift(),e.U.P.lineTo(l,p,d))}else{if(R=="o11")break;if(R=="o1234"||R=="o1235"||R=="o1236"||R=="o1237")R=="o1234"&&(v=d,E=(M=p+c.shift())+c.shift(),b=x=v+c.shift(),y=x,_=d,p=(g=(w=(S=E+c.shift())+c.shift())+c.shift())+c.shift(),e.U.P.curveTo(l,M,v,E,x,S,b),e.U.P.curveTo(l,w,y,g,_,p,d)),R=="o1235"&&(M=p+c.shift(),v=d+c.shift(),E=M+c.shift(),x=v+c.shift(),S=E+c.shift(),b=x+c.shift(),w=S+c.shift(),y=b+c.shift(),g=w+c.shift(),_=y+c.shift(),p=g+c.shift(),d=_+c.shift(),c.shift(),e.U.P.curveTo(l,M,v,E,x,S,b),e.U.P.curveTo(l,w,y,g,_,p,d)),R=="o1236"&&(M=p+c.shift(),v=d+c.shift(),E=M+c.shift(),b=x=v+c.shift(),y=x,g=(w=(S=E+c.shift())+c.shift())+c.shift(),_=y+c.shift(),p=g+c.shift(),e.U.P.curveTo(l,M,v,E,x,S,b),e.U.P.curveTo(l,w,y,g,_,p,d)),R=="o1237"&&(M=p+c.shift(),v=d+c.shift(),E=M+c.shift(),x=v+c.shift(),S=E+c.shift(),b=x+c.shift(),w=S+c.shift(),y=b+c.shift(),g=w+c.shift(),_=y+c.shift(),Math.abs(g-p)>Math.abs(_-d)?p=g+c.shift():d=_+c.shift(),e.U.P.curveTo(l,M,v,E,x,S,b),e.U.P.curveTo(l,w,y,g,_,p,d));else if(R=="o14"){if(c.length>0&&!u&&(f=c.shift()+o.nominalWidthX,u=!0),c.length==4){var j=c.shift(),G=c.shift(),z=c.shift(),I=c.shift(),U=e.CFF.glyphBySE(o,z),Y=e.CFF.glyphBySE(o,I);e.U._drawCFF(o.CharStrings[U],r,o,a,l),r.x=j,r.y=G,e.U._drawCFF(o.CharStrings[Y],r,o,a,l)}A&&(e.U.P.closePath(l),A=!1)}else if(R=="o19"||R=="o20")c.length%2!=0&&!u&&(f=c.shift()+a.nominalWidthX),h+=c.length>>1,c.length=0,u=!0,m+=h+7>>3;else if(R=="o21")c.length>2&&!u&&(f=c.shift()+a.nominalWidthX,u=!0),d+=c.pop(),p+=c.pop(),A&&e.U.P.closePath(l),e.U.P.moveTo(l,p,d),A=!0;else if(R=="o22")c.length>1&&!u&&(f=c.shift()+a.nominalWidthX,u=!0),p+=c.pop(),A&&e.U.P.closePath(l),e.U.P.moveTo(l,p,d),A=!0;else if(R=="o25"){for(;c.length>6;)p+=c.shift(),d+=c.shift(),e.U.P.lineTo(l,p,d);M=p+c.shift(),v=d+c.shift(),E=M+c.shift(),x=v+c.shift(),p=E+c.shift(),d=x+c.shift(),e.U.P.curveTo(l,M,v,E,x,p,d)}else if(R=="o26")for(c.length%2&&(p+=c.shift());c.length>0;)M=p,v=d+c.shift(),p=E=M+c.shift(),d=(x=v+c.shift())+c.shift(),e.U.P.curveTo(l,M,v,E,x,p,d);else if(R=="o27")for(c.length%2&&(d+=c.shift());c.length>0;)v=d,E=(M=p+c.shift())+c.shift(),x=v+c.shift(),p=E+c.shift(),d=x,e.U.P.curveTo(l,M,v,E,x,p,d);else if(R=="o10"||R=="o29"){var N=R=="o10"?a:o;if(c.length==0)console.debug("error: empty stack");else{var V=c.pop(),Z=N.Subrs[V+N.Bias];r.x=p,r.y=d,r.nStems=h,r.haveWidth=u,r.width=f,r.open=A,e.U._drawCFF(Z,r,o,a,l),p=r.x,d=r.y,h=r.nStems,u=r.haveWidth,f=r.width,A=r.open}}else if(R=="o30"||R=="o31"){var K=c.length,q=(H=0,R=="o31");for(H+=K-(B=-3&K);H<B;)q?(v=d,E=(M=p+c.shift())+c.shift(),d=(x=v+c.shift())+c.shift(),B-H==5?(p=E+c.shift(),H++):p=E,q=!1):(M=p,v=d+c.shift(),E=M+c.shift(),x=v+c.shift(),p=E+c.shift(),B-H==5?(d=x+c.shift(),H++):d=x,q=!0),e.U.P.curveTo(l,M,v,E,x,p,d),H+=4}else{if((R+"").charAt(0)=="o")throw console.debug("Unknown operation: "+R,n),R;c.push(R)}}}r.x=p,r.y=d,r.nStems=h,r.haveWidth=u,r.width=f,r.open=A};var t=e,i={Typr:t};return s.Typr=t,s.default=i,Object.defineProperty(s,"__esModule",{value:!0}),s})({}).Typr}function cS(){return(function(s){var e=Uint8Array,t=Uint16Array,i=Uint32Array,n=new e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),r=new e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),o=new e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(R,B){for(var D=new t(31),P=0;P<31;++P)D[P]=B+=1<<R[P-1];var O=new i(D[30]);for(P=1;P<30;++P)for(var H=D[P];H<D[P+1];++H)O[H]=H-D[P]<<5|P;return[D,O]},l=a(n,2),c=l[0],h=l[1];c[28]=258,h[258]=28;for(var u=a(r,0)[0],f=new t(32768),A=0;A<32768;++A){var m=(43690&A)>>>1|(21845&A)<<1;m=(61680&(m=(52428&m)>>>2|(13107&m)<<2))>>>4|(3855&m)<<4,f[A]=((65280&m)>>>8|(255&m)<<8)>>>1}var p=function(R,B,D){for(var P=R.length,O=0,H=new t(B);O<P;++O)++H[R[O]-1];var j,G=new t(B);for(O=0;O<B;++O)G[O]=G[O-1]+H[O-1]<<1;if(D){j=new t(1<<B);var z=15-B;for(O=0;O<P;++O)if(R[O])for(var I=O<<4|R[O],U=B-R[O],Y=G[R[O]-1]++<<U,N=Y|(1<<U)-1;Y<=N;++Y)j[f[Y]>>>z]=I}else for(j=new t(P),O=0;O<P;++O)R[O]&&(j[O]=f[G[R[O]-1]++]>>>15-R[O]);return j},d=new e(288);for(A=0;A<144;++A)d[A]=8;for(A=144;A<256;++A)d[A]=9;for(A=256;A<280;++A)d[A]=7;for(A=280;A<288;++A)d[A]=8;var M=new e(32);for(A=0;A<32;++A)M[A]=5;var v=p(d,9,1),E=p(M,5,1),x=function(R){for(var B=R[0],D=1;D<R.length;++D)R[D]>B&&(B=R[D]);return B},w=function(R,B,D){var P=B/8|0;return(R[P]|R[P+1]<<8)>>(7&B)&D},y=function(R,B){var D=B/8|0;return(R[D]|R[D+1]<<8|R[D+2]<<16)>>(7&B)},g=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],_=function(R,B,D){var P=new Error(B||g[R]);if(P.code=R,Error.captureStackTrace&&Error.captureStackTrace(P,_),!D)throw P;return P},S=function(R,B,D){var P=R.length;if(!P||D&&!D.l&&P<5)return B||new e(0);var O=!B||D,H=!D||D.i;D||(D={}),B||(B=new e(3*P));var j,G=function($){var ne=B.length;if($>ne){var fe=new e(Math.max(2*ne,$));fe.set(B),B=fe}},z=D.f||0,I=D.p||0,U=D.b||0,Y=D.l,N=D.d,V=D.m,Z=D.n,K=8*P;do{if(!Y){D.f=z=w(R,I,1);var q=w(R,I+1,3);if(I+=3,!q){var de=R[(be=((j=I)/8|0)+(7&j&&1)+4)-4]|R[be-3]<<8,Be=be+de;if(Be>P){H&&_(0);break}O&&G(U+de),B.set(R.subarray(be,Be),U),D.b=U+=de,D.p=I=8*Be;continue}if(q==1)Y=v,N=E,V=9,Z=5;else if(q==2){var ue=w(R,I,31)+257,pe=w(R,I+10,15)+4,Je=ue+w(R,I+5,31)+1;I+=14;for(var Ce=new e(Je),De=new e(19),Te=0;Te<pe;++Te)De[o[Te]]=w(R,I+3*Te,7);I+=3*pe;var He=x(De),Ae=(1<<He)-1,Ve=p(De,He,1);for(Te=0;Te<Je;){var be,me=Ve[w(R,I,Ae)];if(I+=15&me,(be=me>>>4)<16)Ce[Te++]=be;else{var st=0,Ne=0;for(be==16?(Ne=3+w(R,I,3),I+=2,st=Ce[Te-1]):be==17?(Ne=3+w(R,I,7),I+=3):be==18&&(Ne=11+w(R,I,127),I+=7);Ne--;)Ce[Te++]=st}}var Q=Ce.subarray(0,ue),Ue=Ce.subarray(ue);V=x(Q),Z=x(Ue),Y=p(Q,V,1),N=p(Ue,Z,1)}else _(1);if(I>K){H&&_(0);break}}O&&G(U+131072);for(var tt=(1<<V)-1,Xe=(1<<Z)-1,ae=I;;ae=I){var et=(st=Y[y(R,I)&tt])>>>4;if((I+=15&st)>K){H&&_(0);break}if(st||_(2),et<256)B[U++]=et;else{if(et==256){ae=I,Y=null;break}var Le=et-254;if(et>264){var Ye=n[Te=et-257];Le=w(R,I,(1<<Ye)-1)+c[Te],I+=Ye}var F=N[y(R,I)&Xe],T=F>>>4;if(F||_(3),I+=15&F,Ue=u[T],T>3&&(Ye=r[T],Ue+=y(R,I)&(1<<Ye)-1,I+=Ye),I>K){H&&_(0);break}O&&G(U+131072);for(var X=U+Le;U<X;U+=4)B[U]=B[U-Ue],B[U+1]=B[U+1-Ue],B[U+2]=B[U+2-Ue],B[U+3]=B[U+3-Ue];U=X}}D.l=Y,D.p=ae,D.b=U,Y&&(z=1,D.m=V,D.d=N,D.n=Z)}while(!z);return U==B.length?B:(function($,ne,fe){(ne==null||ne<0)&&(ne=0),(fe==null||fe>$.length)&&(fe=$.length);var ge=new($ instanceof t?t:$ instanceof i?i:e)(fe-ne);return ge.set($.subarray(ne,fe)),ge})(B,0,U)},b=new e(0),L=typeof TextDecoder<"u"&&new TextDecoder;try{L.decode(b,{stream:!0})}catch{}return s.convert_streams=function(R){var B=new DataView(R),D=0;function P(){var ue=B.getUint16(D);return D+=2,ue}function O(){var ue=B.getUint32(D);return D+=4,ue}function H(ue){de.setUint16(Be,ue),Be+=2}function j(ue){de.setUint32(Be,ue),Be+=4}for(var G={signature:O(),flavor:O(),length:O(),numTables:P(),reserved:P(),totalSfntSize:O(),majorVersion:P(),minorVersion:P(),metaOffset:O(),metaLength:O(),metaOrigLength:O(),privOffset:O(),privLength:O()},z=0;Math.pow(2,z)<=G.numTables;)z++;z--;for(var I=16*Math.pow(2,z),U=16*G.numTables-I,Y=12,N=[],V=0;V<G.numTables;V++)N.push({tag:O(),offset:O(),compLength:O(),origLength:O(),origChecksum:O()}),Y+=16;var Z,K=new Uint8Array(12+16*N.length+N.reduce((function(ue,pe){return ue+pe.origLength+4}),0)),q=K.buffer,de=new DataView(q),Be=0;return j(G.flavor),H(G.numTables),H(I),H(z),H(U),N.forEach((function(ue){j(ue.tag),j(ue.origChecksum),j(Y),j(ue.origLength),ue.outOffset=Y,(Y+=ue.origLength)%4!=0&&(Y+=4-Y%4)})),N.forEach((function(ue){var pe,Je=R.slice(ue.offset,ue.offset+ue.compLength);if(ue.compLength!=ue.origLength){var Ce=new Uint8Array(ue.origLength);pe=new Uint8Array(Je,2),S(pe,Ce)}else Ce=new Uint8Array(Je);K.set(Ce,ue.outOffset);var De=0;(Y=ue.outOffset+ue.origLength)%4!=0&&(De=4-Y%4),K.set(new Uint8Array(De).buffer,ue.outOffset+ue.origLength),Z=Y+De})),q.slice(0,Z)},Object.defineProperty(s,"__esModule",{value:!0}),s})({}).convert_streams}function hS(s,e){let t={M:2,L:2,Q:4,C:6,Z:0},i={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},n=1,r=2,o=4,a=8,l=16,c=32,h;function u(g){if(!h){let _={R:r,L:n,D:o,C:l,U:c,T:a};h=new Map;for(let S in i){let b=0;i[S].split(",").forEach(L=>{let[R,B]=L.split("+");R=parseInt(R,36),B=B?parseInt(B,36):0,h.set(b+=R,_[S]);for(let D=B;D--;)h.set(++b,_[S])})}}return h.get(g)||c}let f=1,A=2,m=3,p=4,d=[null,"isol","init","fina","medi"];function M(g){let _=new Uint8Array(g.length),S=c,b=f,L=-1;for(let R=0;R<g.length;R++){let B=g.codePointAt(R),D=u(B)|0,P=f;D&a||(S&(n|o|l)?D&(r|o|l)?(P=m,(b===f||b===m)&&_[L]++):D&(n|c)&&(b===A||b===p)&&_[L]--:S&(r|c)&&(b===A||b===p)&&_[L]--,b=_[R]=P,S=D,L=R,B>65535&&R++)}return _}function v(g,_){let S=[];for(let L=0;L<_.length;L++){let R=_.codePointAt(L);R>65535&&L++,S.push(s.U.codeToGlyph(g,R))}let b=g.GSUB;if(b){let{lookupList:L,featureList:R}=b,B,D=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,P=[];R.forEach(O=>{if(D.test(O.tag))for(let H=0;H<O.tab.length;H++){if(P[O.tab[H]])continue;P[O.tab[H]]=!0;let j=L[O.tab[H]],G=/^(isol|init|fina|medi)$/.test(O.tag);G&&!B&&(B=M(_));for(let z=0;z<S.length;z++)(!B||!G||d[B[z]]===O.tag)&&s.U._applySubs(S,z,j,L)}})}return S}function E(g,_){let S=new Int16Array(_.length*3),b=0;for(;b<_.length;b++){let D=_[b];if(D===-1)continue;S[b*3+2]=g.hmtx.aWidth[D];let P=g.GPOS;if(P){let O=P.lookupList;for(let H=0;H<O.length;H++){let j=O[H];for(let G=0;G<j.tabs.length;G++){let z=j.tabs[G];if(j.ltype===1){if(s._lctf.coverageIndex(z.coverage,D)!==-1&&z.pos){B(z.pos,b);break}}else if(j.ltype===2){let I=null,U=L();if(U!==-1){let Y=s._lctf.coverageIndex(z.coverage,_[U]);if(Y!==-1){if(z.fmt===1){let N=z.pairsets[Y];for(let V=0;V<N.length;V++)N[V].gid2===D&&(I=N[V])}else if(z.fmt===2){let N=s.U._getGlyphClass(_[U],z.classDef1),V=s.U._getGlyphClass(D,z.classDef2);I=z.matrix[N][V]}if(I){I.val1&&B(I.val1,U),I.val2&&B(I.val2,b);break}}}}else if(j.ltype===4){let I=s._lctf.coverageIndex(z.markCoverage,D);if(I!==-1){let U=L(R),Y=U===-1?-1:s._lctf.coverageIndex(z.baseCoverage,_[U]);if(Y!==-1){let N=z.markArray[I],V=z.baseArray[Y][N.markClass];S[b*3]=V.x-N.x+S[U*3]-S[U*3+2],S[b*3+1]=V.y-N.y+S[U*3+1];break}}}else if(j.ltype===6){let I=s._lctf.coverageIndex(z.mark1Coverage,D);if(I!==-1){let U=L();if(U!==-1){let Y=_[U];if(x(g,Y)===3){let N=s._lctf.coverageIndex(z.mark2Coverage,Y);if(N!==-1){let V=z.mark1Array[I],Z=z.mark2Array[N][V.markClass];S[b*3]=Z.x-V.x+S[U*3]-S[U*3+2],S[b*3+1]=Z.y-V.y+S[U*3+1];break}}}}}}}}else if(g.kern&&!g.cff){let O=L();if(O!==-1){let H=g.kern.glyph1.indexOf(_[O]);if(H!==-1){let j=g.kern.rval[H].glyph2.indexOf(D);j!==-1&&(S[O*3+2]+=g.kern.rval[H].vals[j])}}}}return S;function L(D){for(let P=b-1;P>=0;P--)if(_[P]!==-1&&(!D||D(_[P])))return P;return-1}function R(D){return x(g,D)===1}function B(D,P){for(let O=0;O<3;O++)S[P*3+O]+=D[O]||0}}function x(g,_){let S=g.GDEF&&g.GDEF.glyphClassDef;return S?s.U._getGlyphClass(_,S):0}function w(...g){for(let _=0;_<g.length;_++)if(typeof g[_]=="number")return g[_]}function y(g){let _=Object.create(null),S=g["OS/2"],b=g.hhea,L=g.head.unitsPerEm,R=w(S&&S.sTypoAscender,b&&b.ascender,L),B={unitsPerEm:L,ascender:R,descender:w(S&&S.sTypoDescender,b&&b.descender,0),capHeight:w(S&&S.sCapHeight,R),xHeight:w(S&&S.sxHeight,R),lineGap:w(S&&S.sTypoLineGap,b&&b.lineGap),supportsCodePoint(D){return s.U.codeToGlyph(g,D)>0},forEachGlyph(D,P,O,H){let j=0,G=1/B.unitsPerEm*P,z=v(g,D),I=0,U=E(g,z);return z.forEach((Y,N)=>{if(Y!==-1){let V=_[Y];if(!V){let{cmds:Z,crds:K}=s.U.glyphToPath(g,Y),q="",de=0;for(let Ce=0,De=Z.length;Ce<De;Ce++){let Te=t[Z[Ce]];q+=Z[Ce];for(let He=1;He<=Te;He++)q+=(He>1?",":"")+K[de++]}let Be,ue,pe,Je;if(K.length){Be=ue=1/0,pe=Je=-1/0;for(let Ce=0,De=K.length;Ce<De;Ce+=2){let Te=K[Ce],He=K[Ce+1];Te<Be&&(Be=Te),He<ue&&(ue=He),Te>pe&&(pe=Te),He>Je&&(Je=He)}}else Be=pe=ue=Je=0;V=_[Y]={index:Y,advanceWidth:g.hmtx.aWidth[Y],xMin:Be,yMin:ue,xMax:pe,yMax:Je,path:q}}H.call(null,V,j+U[N*3]*G,U[N*3+1]*G,I),j+=U[N*3+2]*G,O&&(j+=O*P)}I+=D.codePointAt(I)>65535?2:1}),j}};return B}return function(_){let S=new Uint8Array(_,0,4),b=s._bin.readASCII(S,0,4);if(b==="wOFF")_=e(_);else if(b==="wOF2")throw new Error("woff2 fonts not supported");return y(s.parse(_)[0])}}function fS(){return(function(s){var e=function(){this.buckets=new Map};e.prototype.add=function(E){var x=E>>5;this.buckets.set(x,(this.buckets.get(x)||0)|1<<(31&E))},e.prototype.has=function(E){var x=this.buckets.get(E>>5);return x!==void 0&&(x&1<<(31&E))!=0},e.prototype.serialize=function(){var E=[];return this.buckets.forEach((function(x,w){E.push((+w).toString(36)+":"+x.toString(36))})),E.join(",")},e.prototype.deserialize=function(E){var x=this;this.buckets.clear(),E.split(",").forEach((function(w){var y=w.split(":");x.buckets.set(parseInt(y[0],36),parseInt(y[1],36))}))};var t=Math.pow(2,8),i=t-1,n=~i;function r(E){var x=(function(y){return y&n})(E).toString(16),w=(function(y){return(y&n)+t-1})(E).toString(16);return"codepoint-index/plane"+(E>>16)+"/"+x+"-"+w+".json"}function o(E,x){var w=E&i,y=x.codePointAt(w/6|0);return((y=(y||48)-48)&1<<w%6)!=0}function a(E,x){var w;(w=E,w.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(y){return y.split("-").map((function(g){return parseInt(g.trim(),16)}))}))).forEach((function(y){var g=y[0],_=y[1];_===void 0&&(_=g),x(g,_)}))}function l(E,x){a(E,(function(w,y){for(var g=w;g<=y;g++)x(g)}))}var c={},h={},u=new WeakMap,f="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function A(E){var x=u.get(E);return x||(x=new e,l(E.ranges,(function(w){return x.add(w)})),u.set(E,x)),x}var m,p=new Map;function d(E,x,w){return E[x]?x:E[w]?w:(function(y){for(var g in y)return g})(E)}function M(E,x){var w=x;if(!E.includes(w)){w=1/0;for(var y=0;y<E.length;y++)Math.abs(E[y]-x)<Math.abs(w-x)&&(w=E[y])}return w}function v(E){return m||(m=new Set,l("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(x){m.add(x)}))),m.has(E)}return s.CodePointSet=e,s.clearCache=function(){c={},h={}},s.getFontsForString=function(E,x){x===void 0&&(x={});var w,y=x.lang;y===void 0&&(y=/\p{Script=Hangul}/u.test(w=E)?"ko":/\p{Script=Hiragana}|\p{Script=Katakana}/u.test(w)?"ja":"en");var g=x.category;g===void 0&&(g="sans-serif");var _=x.style;_===void 0&&(_="normal");var S=x.weight;S===void 0&&(S=400);var b=(x.dataUrl||f).replace(/\/$/g,""),L=new Map,R=new Uint8Array(E.length),B={},D={},P=new Array(E.length),O=new Map,H=!1;function j(I){var U=p.get(I);return U||(U=fetch(b+"/"+I).then((function(Y){if(!Y.ok)throw new Error(Y.statusText);return Y.json().then((function(N){if(!Array.isArray(N)||N[0]!==1)throw new Error("Incorrect schema version; need 1, got "+N[0]);return N[1]}))})).catch((function(Y){if(b!==f)return H||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+b+'", trying default CDN. '+Y.message),H=!0),b=f,p.delete(I),j(I);throw Y})),p.set(I,U)),U}for(var G=function(I){var U=E.codePointAt(I),Y=r(U);P[I]=Y,c[Y]||O.has(Y)||O.set(Y,j(Y).then((function(N){c[Y]=N}))),U>65535&&(I++,z=I)},z=0;z<E.length;z++)G(z);return Promise.all(O.values()).then((function(){O.clear();for(var I=function(Y){var N=E.codePointAt(Y),V=null,Z=c[P[Y]],K=void 0;for(var q in Z){var de=D[q];if(de===void 0&&(de=D[q]=new RegExp(q).test(y||"en")),de){for(var Be in K=q,Z[q])if(o(N,Z[q][Be])){V=Be;break}break}}if(!V){e:for(var ue in Z)if(ue!==K){for(var pe in Z[ue])if(o(N,Z[ue][pe])){V=pe;break e}}}V||(console.debug("No font coverage for U+"+N.toString(16)),V="latin"),P[Y]=V,h[V]||O.has(V)||O.set(V,j("font-meta/"+V+".json").then((function(Je){h[V]=Je}))),N>65535&&(Y++,U=Y)},U=0;U<E.length;U++)I(U);return Promise.all(O.values())})).then((function(){for(var I,U=null,Y=0;Y<E.length;Y++){var N=E.codePointAt(Y);if(U&&(v(N)||A(U).has(N)))R[Y]=R[Y-1];else{U=h[P[Y]];var V=B[U.id];if(!V){var Z=U.typeforms,K=d(Z,g,"sans-serif"),q=d(Z[K],_,"normal"),de=M((I=Z[K])===null||I===void 0?void 0:I[q],S);V=B[U.id]=b+"/font-files/"+U.id+"/"+K+"."+q+"."+de+".woff"}var Be=L.get(V);Be==null&&(Be=L.size,L.set(V,Be)),R[Y]=Be}N>65535&&(Y++,R[Y]=R[Y-1])}return{fontUrls:Array.from(L.keys()),chars:R}}))},Object.defineProperty(s,"__esModule",{value:!0}),s})({})}function AS(s,e){let t=Object.create(null),i=Object.create(null);function n(o,a,l){let c=h=>{let u=h instanceof Error?h.message:String(h);h=new Error(`Failure loading font ${o}: ${u}`),console.error(h),l(h)};try{let h=new XMLHttpRequest;h.open("get",o,!0),h.responseType="arraybuffer",h.onload=function(){if(h.status>=400||h.status===0)c(new Error(`HTTP ${h.status} ${h.statusText}`.trim()));else{let u;try{u=s(h.response),u.src=o}catch(f){c(f);return}a(u)}},h.onerror=()=>c(new Error("Network error")),h.send()}catch(h){c(h)}}function r(o,a,l){let c=t[o],h={onLoad:a,onError:l};c?a(c):i[o]?i[o].push(h):(i[o]=[h],n(o,u=>{u.src=o,t[o]=u;let f=i[o];delete i[o],f.forEach(A=>A.onLoad(u))},u=>{let f=i[o];delete i[o],f.forEach(A=>A.onError(u))}))}return function(o,a,{lang:l,fonts:c=[],style:h="normal",weight:u="normal",styleRanges:f,unicodeFontsURL:A}={},m){let p=!1;function d(_){p||(p=!0,m&&m(_ instanceof Error?_:new Error(""+_)))}let M=new Uint8Array(o.length),v=[];o.length||y();let E=new Map,x=[];if(h!=="italic"&&(h="normal"),typeof u!="number"&&(u=u==="bold"?700:400),c&&!Array.isArray(c)&&(c=[c]),c=c.map(_=>typeof _=="string"?{src:_}:_).filter(_=>!_.lang||_.lang.test(l)).reverse(),c.length){let L=0;(function R(B=0){for(let D=B,P=o.length;D<P;D++){let O=o.codePointAt(D);if((L===1&&v[M[D-1]].supportsCodePoint(O)||D>0&&/\s/.test(o[D]))&&!(f&&f[D]&&f[D].font))M[D]=M[D-1],L===2&&(x[x.length-1][1]=D);else{let H=!1;if(f&&f[D]&&f[D].font){let j=t[f[D].font];if(!j){r(f[D].font,()=>{R(D)},d);return}if(j.supportsCodePoint(O)){let G=E.get(j);typeof G!="number"&&(G=v.length,v.push(j),E.set(j,G)),M[D]=G,L=1,H=!0}}if(!H)for(let j=M[D],G=c.length;j<=G;j++)if(j===G){let z=L===2?x[(x.length||1)-1]:x[x.length]=[D,D];z[1]=D,L=2}else{M[D]=j;let{src:z,unicodeRange:I}=c.find(U=>U.label==="default")||c[0]||{};if(z&&(!I||g(O,I))){let U=t[z];if(!U){r(z,()=>{R(D)},d);return}if(U.supportsCodePoint(O)){let Y=E.get(U);typeof Y!="number"&&(Y=v.length,v.push(U),E.set(U,Y)),M[D]=Y,L=1;break}}}}O>65535&&D+1<P&&(M[D+1]=M[D],D++,L===2&&(x[x.length-1][1]=D))}w()})()}else x.push([0,o.length-1]),w();function w(){if(x.length){let _=x.map(S=>o.substring(S[0],S[1]+1)).join(`
`);e.getFontsForString(_,{lang:l||void 0,style:h,weight:u,dataUrl:A}).then(({fontUrls:S,chars:b})=>{let L=v.length,R=0;x.forEach(D=>{for(let P=0,O=D[1]-D[0];P<=O;P++)M[D[0]+P]=b[R++]+L;R++});let B=0;S.length?S.forEach((D,P)=>{r(D,O=>{v[P+L]=O,++B===S.length&&y()},d)}):y()},d)}else y()}function y(){p||(p=!0,a({chars:M,fonts:v}))}function g(_,S){for(let b=0;b<S.length;b++){let[L,R=L]=S[b];if(L<=_&&_<=R)return!0}return!1}}}function pS(s,e){let i=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,n="[^\\S\\u00A0]",r=new RegExp(`${n}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function o(p,d){let M=Object.keys(d).map(Number).sort((E,x)=>E-x),v=[];for(let E of p){let x=E.start,w;for(let y of M)if(y<=x)w=d[y];else break;for(let y of M)y>x&&y<=E.end&&(v.push({start:x,end:y-1,fontObj:E.fontObj,fontSize:w}),x=y,w=d[y]);v.push({start:x,end:E.end,fontObj:E.fontObj,fontSize:w})}return v}function a({text:p,lang:d,fonts:M,style:v,weight:E,preResolvedFonts:x,unicodeFontsURL:w,styleRanges:y},g,_){let S=({chars:b,fonts:L})=>{let R,B,D=[];for(let P=0;P<b.length;P++)b[P]!==B?(B=b[P],D.push(R={start:P,end:P,fontObj:L[b[P]]})):R.end=P;g(D)};x?S(x):s(p,S,{lang:d,fonts:M,style:v,weight:E,styleRanges:y,unicodeFontsURL:w},_)}function l({text:p="",font:d,lang:M,sdfGlyphSize:v=64,fontSize:E=400,fontWeight:x=1,fontStyle:w="normal",letterSpacing:y=0,lineHeight:g="normal",maxWidth:_=1/0,direction:S,textAlign:b="left",textIndent:L=0,whiteSpace:R="normal",overflowWrap:B="normal",anchorX:D=0,anchorY:P=0,metricsOnly:O=!1,unicodeFontsURL:H,preResolvedFonts:j=null,includeCaretPositions:G=!1,chunkedBoundsSize:z=8192,colorRanges:I=null,styleRanges:U=null,sizeRanges:Y=null,valignRanges:N=null},V,Z){let K=f(),q={fontLoad:0,typesetting:0};p.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),p=p.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),E=+E,y=+y,_=+_,g=g||"normal",L=+L,a({text:p,lang:M,style:w,weight:x,fonts:typeof d=="string"?[{src:d}]:d,unicodeFontsURL:H,preResolvedFonts:j,styleRanges:U},de=>{q.fontLoad=f()-K;let Be=isFinite(_),ue=null,pe=null,Je=null,Ce=null,De=null,Te=null,He=null,Ae=null,Ve=null,be=0,me=0,st=R!=="nowrap",Ne=new Map,Q=f(),Ue=L,tt=0,Xe=new A,ae=[Xe],et=null;if(N){let $=Object.keys(N).map(Number).sort((ge,ie)=>ge-ie);et=new Array(p.length).fill(null);let ne=null,fe=0;for(let ge=0;ge<p.length;ge++){for(;fe<$.length&&$[fe]<=ge;)ne=N[$[fe++]];et[ge]=ne}}(Y?o(de,Y):de).forEach($=>{let{fontObj:ne}=$,{ascender:fe,descender:ge,unitsPerEm:ie,lineGap:re,capHeight:Me,xHeight:Oe}=ne,k=$.fontSize||E,oe=Y?`${ne.src}:${k}`:ne,he=Ne.get(oe);if(!he){let le=k/ie,ze=g==="normal"?(fe-ge+re)*le:g*k,Ee=(ze-(fe-ge)*le)/2,xe=Math.min(ze,(fe-ge)*le),Ke=(fe+ge)/2*le+xe/2;he={index:Ne.size,src:ne.src,fontObj:ne,fontSizeMult:le,unitsPerEm:ie,ascender:fe*le,descender:ge*le,capHeight:Me*le,xHeight:Oe*le,lineHeight:ze,baseline:-Ee-fe*le,caretTop:Ke,caretBottom:Ke-xe},Ne.set(oe,he)}let{fontSizeMult:ve}=he,_e=p.slice($.start,$.end+1),ye,Qe;ne.forEachGlyph(_e,k,y,(le,ze,Ee,xe)=>{ze+=tt,xe+=$.start,ye=ze,Qe=le;let Ke=p.charAt(xe),nt=le.advanceWidth*ve,_t=Xe.count,Lt;if("isEmpty"in le||(le.isWhitespace=!!Ke&&new RegExp(n).test(Ke),le.canBreakAfter=!!Ke&&r.test(Ke),le.isEmpty=le.xMin===le.xMax||le.yMin===le.yMax||i.test(Ke)),!le.isWhitespace&&!le.isEmpty&&me++,st&&Be&&!le.isWhitespace&&ze+nt+Ue>_&&_t){if(Xe.glyphAt(_t-1).glyphObj.canBreakAfter)Lt=new A,Ue=-ze;else for(let fi=_t;fi--;)if(fi===0&&B==="break-word"){Lt=new A,Ue=-ze;break}else if(Xe.glyphAt(fi).glyphObj.canBreakAfter){Lt=Xe.splitAt(fi+1);let en=Lt.glyphAt(0).x;Ue-=en;for(let Mi=Lt.count;Mi--;)Lt.glyphAt(Mi).x-=en;break}Lt&&(Xe.isSoftWrapped=!0,Xe=Lt,ae.push(Xe),be=_)}let Ct=Xe.glyphAt(Xe.count);Ct.glyphObj=le,Ct.x=ze+Ue;let zt=et&&et[xe];Ct.y=Ee+(typeof zt=="number"?zt:0),Ct.width=nt,Ct.charIndex=xe,Ct.fontData=he,Ke===`
`&&(Xe=new A,ae.push(Xe),Ue=-(ze+nt+y*k)+L)}),tt=ye+Qe.advanceWidth*ve+y*k});let Ye=0;ae.forEach($=>{let ne=!0;for(let fe=$.count;fe--;){let ge=$.glyphAt(fe);ne&&!ge.glyphObj.isWhitespace&&($.width=ge.x+ge.width,$.width>be&&(be=$.width),ne=!1);let{lineHeight:ie,capHeight:re,xHeight:Me,baseline:Oe,ascender:k,descender:oe}=ge.fontData;ie>$.lineHeight&&($.lineHeight=ie);let he=Oe-$.baseline;he<0&&($.baseline+=he,$.cap+=he,$.ex+=he),$.cap=Math.max($.cap,$.baseline+re),$.ex=Math.max($.ex,$.baseline+Me),k>$.ascender&&($.ascender=k),oe<$.descender&&($.descender=oe)}$.baseline-=Ye,$.cap-=Ye,$.ex-=Ye,Ye+=$.lineHeight});let F=0,T=0;if(D&&(typeof D=="number"?F=-D:typeof D=="string"&&(F=-be*(D==="left"?0:D==="center"?.5:D==="right"?1:h(D)))),P&&(typeof P=="number"?T=-P:typeof P=="string"&&(T=P==="top"?0:P==="top-baseline"?-ae[0].baseline:P==="top-cap"?-ae[0].cap:P==="top-ex"?-ae[0].ex:P==="middle"?Ye/2:P==="bottom"?Ye:P==="bottom-baseline"?-ae[ae.length-1].baseline:h(P)*Ye)),!O){let $=e.getEmbeddingLevels(p,S);ue=new Uint16Array(me),pe=new Uint8Array(me),Je=new Float32Array(me*2),Ce={},Ae=[1/0,1/0,-1/0,-1/0],Ve=[],G&&(He=new Float32Array(p.length*4)),I&&(De=new Uint8Array(me*3)),Y&&(Te=new Float32Array(me));let ne=0,fe=-1,ge=-1,ie,re;if(ae.forEach((Me,Oe)=>{let{count:k,width:oe}=Me;if(k>0){let he=0;for(let ze=k;ze--&&Me.glyphAt(ze).glyphObj.isWhitespace;)he++;let ve=0,_e=0;if(b==="center")ve=(be-oe)/2;else if(b==="right")ve=be-oe;else if(b==="justify"&&Me.isSoftWrapped){let ze=0;for(let Ee=k-he;Ee--;)Me.glyphAt(Ee).glyphObj.isWhitespace&&ze++;_e=(be-oe)/ze}if(_e||ve){let ze=0;for(let Ee=0;Ee<k;Ee++){let xe=Me.glyphAt(Ee),Ke=xe.glyphObj;xe.x+=ve+ze,_e!==0&&Ke.isWhitespace&&Ee<k-he&&(ze+=_e,xe.width+=_e)}}let ye=e.getReorderSegments(p,$,Me.glyphAt(0).charIndex,Me.glyphAt(Me.count-1).charIndex);for(let ze=0;ze<ye.length;ze++){let[Ee,xe]=ye[ze],Ke=1/0,nt=-1/0;for(let _t=0;_t<k;_t++)if(Me.glyphAt(_t).charIndex>=Ee){let Lt=_t,Ct=_t;for(;Ct<k;Ct++){let zt=Me.glyphAt(Ct);if(zt.charIndex>xe)break;Ct<k-he&&(Ke=Math.min(Ke,zt.x),nt=Math.max(nt,zt.x+zt.width))}for(let zt=Lt;zt<Ct;zt++){let fi=Me.glyphAt(zt);fi.x=nt-(fi.x+fi.width-Ke)}break}}let Qe,le=ze=>Qe=ze;for(let ze=0;ze<k;ze++){let Ee=Me.glyphAt(ze);Qe=Ee.glyphObj;let xe=Qe.index,Ke=$.levels[Ee.charIndex]&1;if(Ke){let nt=e.getMirroredCharacter(p[Ee.charIndex]);nt&&Ee.fontData.fontObj.forEachGlyph(nt,0,0,le)}if(G){let{charIndex:nt,fontData:_t}=Ee,Lt=Ee.x+F,Ct=Ee.x+Ee.width+F;He[nt*4]=Ke?Ct:Lt,He[nt*4+1]=Ke?Lt:Ct,He[nt*4+2]=Me.baseline+_t.caretBottom+T,He[nt*4+3]=Me.baseline+_t.caretTop+T;let zt=nt-fe;zt>1&&u(He,fe,zt),fe=nt}if(I){let{charIndex:nt}=Ee;for(;nt>ge;)ge++,I.hasOwnProperty(ge)&&(re=I[ge])}if(!Qe.isWhitespace&&!Qe.isEmpty){let nt=ne++,{fontSizeMult:_t,src:Lt,index:Ct}=Ee.fontData,zt=Ce[Lt]||(Ce[Lt]={});zt[xe]||(zt[xe]={path:Qe.path,pathBounds:[Qe.xMin,Qe.yMin,Qe.xMax,Qe.yMax]});let fi=Ee.x+F,en=Ee.y+Me.baseline+T;Je[nt*2]=fi,Je[nt*2+1]=en;let Mi=fi+Qe.xMin*_t,Cn=en+Qe.yMin*_t,gn=fi+Qe.xMax*_t,Dn=en+Qe.yMax*_t;Mi<Ae[0]&&(Ae[0]=Mi),Cn<Ae[1]&&(Ae[1]=Cn),gn>Ae[2]&&(Ae[2]=gn),Dn>Ae[3]&&(Ae[3]=Dn),nt%z===0&&(ie={start:nt,end:nt,rect:[1/0,1/0,-1/0,-1/0]},Ve.push(ie)),ie.end++;let Fi=ie.rect;if(Mi<Fi[0]&&(Fi[0]=Mi),Cn<Fi[1]&&(Fi[1]=Cn),gn>Fi[2]&&(Fi[2]=gn),Dn>Fi[3]&&(Fi[3]=Dn),ue[nt]=xe,pe[nt]=Ct,I){let ar=nt*3;De[ar]=re>>16&255,De[ar+1]=re>>8&255,De[ar+2]=re&255}Te&&(Te[nt]=Ee.fontData.fontSizeMult)}}}}),He){let Me=p.length-fe;Me>1&&u(He,fe,Me)}}let X=[];Ne.forEach(({index:$,src:ne,unitsPerEm:fe,ascender:ge,descender:ie,lineHeight:re,capHeight:Me,xHeight:Oe})=>{X[$]={src:ne,unitsPerEm:fe,ascender:ge,descender:ie,lineHeight:re,capHeight:Me,xHeight:Oe}}),q.typesetting=f()-Q,V({glyphIds:ue,glyphFontIndices:pe,glyphPositions:Je,glyphData:Ce,fontData:X,caretPositions:He,glyphColors:De,glyphFontSizeMultipliers:Te,chunkedBounds:Ve,fontSize:E,topBaseline:T+ae[0].baseline,blockBounds:[F,T-Ye,F+be,T],visibleBounds:Ae,timings:q})},Z)}function c(p,d,M){l({...p,metricsOnly:!0},v=>{let[E,x,w,y]=v.blockBounds;d({width:w-E,height:y-x})},M)}function h(p){let d=p.match(/^([\d.]+)%$/),M=d?parseFloat(d[1]):NaN;return isNaN(M)?0:M/100}function u(p,d,M){let v=p[d*4],E=p[d*4+1],x=p[d*4+2],w=p[d*4+3],y=(E-v)/M;for(let g=0;g<M;g++){let _=(d+g)*4;p[_]=v+y*g,p[_+1]=v+y*(g+1),p[_+2]=x,p[_+3]=w}}function f(){return(self.performance||Date).now()}function A(){this.data=[]}let m=["glyphObj","x","y","width","charIndex","fontData"];return A.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,ascender:0,descender:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/m.length)},glyphAt(p){let d=A.flyweight;return d.data=this.data,d.index=p,d},splitAt(p){let d=new A;return d.data=this.data.splice(p*m.length),d}},A.flyweight=m.reduce((p,d,M,v)=>(Object.defineProperty(p,d,{get(){return this.data[this.index*m.length+M]},set(E){this.data[this.index*m.length+M]=E}}),p),{data:null,index:0}),{typeset:l,measure:c}}function mS(s,e,t,i,n,r,o,a,l,c,h=!0){return h?MS(s,e,t,i,n,r,o,a,l,c).then(null,u=>(o0||(console.warn("WebGL SDF generation failed, falling back to JS",u),o0=!0),l0(s,e,t,i,n,r,o,a,l,c))):l0(s,e,t,i,n,r,o,a,l,c)}function p0(){let s=Ps();for(;iu.length&&Ps()-s<gS;)iu.shift()();$A=iu.length?setTimeout(p0,0):0}function l0(s,e,t,i,n,r,o,a,l,c){let h="TroikaTextSDFGenerator_JS_"+_S++%vS,u=a0[h];return u||(u=a0[h]={workerModule:Is({name:h,workerId:h,dependencies:[JA,Ps],init(f,A){let m=f().javascript.generate;return function(...p){let d=A();return{textureData:m(...p),timing:A()-d}}},getTransferables(f){return[f.textureData.buffer]}}),requests:0,idleTimer:null}),u.requests++,clearTimeout(u.idleTimer),u.workerModule(s,e,t,i,n,r).then(({textureData:f,timing:A})=>{let m=Ps(),p=new Uint8Array(f.length*4);for(let d=0;d<f.length;d++)p[d*4+c]=f[d];return nu.webglUtils.renderImageData(o,p,a,l,s,e,1<<3-c),A+=Ps()-m,--u.requests===0&&(u.idleTimer=setTimeout(()=>{Kg(h)},xS)),{timing:A}})}function ES(s){s._warm||(nu.webgl.isSupported(s),s._warm=!0)}function zo(){return(self.performance||Date).now()}function SS(s,e){wS=!0,s=bS({},s);let t=zo(),{defaultFontURL:i}=Fs,n=[];if(i&&n.push({label:"system",src:eu(i)}),s.font&&n.push({label:"default",src:eu(s.font)}),typeof s.text<"u"?s.text=""+s.text:s.text="",s.sdfGlyphSize=s.sdfGlyphSize||Fs.sdfGlyphSize,s.unicodeFontsURL=s.unicodeFontsURL||Fs.unicodeFontsURL,s.styleRanges){s.colorRanges={0:KA.set(s.color).getHex()};for(let[m,p]of Object.entries(s.styleRanges)){if(p===null&&(p={color:null,font:null,size:null,valign:null},s.styleRanges[m]=p),p.color!==void 0&&p.color!==null){let d=p.color;typeof d!="number"&&(d=KA.set(d).getHex()),s.colorRanges[m]=d}else p.color===null&&(s.colorRanges[m]=KA.set(s.color).getHex());if(p.font){let d=eu(p.font);s.styleRanges[m].font=d,n.map(M=>M.src).indexOf(d)===-1&&n.push({label:"style",src:d})}else p.font===null&&s.font&&(s.styleRanges[m].font=eu(s.font));if(p.size!==void 0&&p.size!==null){let d=+p.size;!isNaN(d)&&d>0&&(s.sizeRanges||(s.sizeRanges={}),s.sizeRanges[m]=d)}else p.size===null&&(s.sizeRanges||(s.sizeRanges={}),s.sizeRanges[m]=s.fontSize);p.valign!==void 0&&(s.valignRanges||(s.valignRanges={}),s.valignRanges[m]=p.valign)}}s.font=n,Object.freeze(s);let{textureWidth:r,sdfExponent:o}=Fs,{sdfGlyphSize:a}=s,l=r/a*4,c=c0[a];if(!c){let m=document.createElement("canvas");m.width=r,m.height=a*256/l,c=c0[a]={glyphCount:0,sdfGlyphSize:a,sdfCanvas:m,sdfTexture:new si(m,void 0,void 0,void 0,di,di),contextLost:!1,glyphsByFont:new Map},c.sdfTexture.generateMipmaps=!1,TS(c)}let{sdfTexture:h,sdfCanvas:u}=c;(Fs.useWorker?M0:DS)(s).then(m=>{let{glyphIds:p,glyphFontIndices:d,fontData:M,glyphPositions:v,fontSize:E,glyphFontSizeMultipliers:x,timings:w}=m,y=[],g=new Float32Array(p.length*4),_=0,S=0,b=zo(),L=M.map(O=>{let H=c.glyphsByFont.get(O.src);return H||c.glyphsByFont.set(O.src,H=new Map),H});p.forEach((O,H)=>{let j=d[H],{src:G,unitsPerEm:z}=M[j],I=L[j].get(O);if(!I){let{path:Z,pathBounds:K}=m.glyphData[G][O],q=Math.max(K[2]-K[0],K[3]-K[1])/a*(Fs.sdfMargin*a+.5),de=c.glyphCount++,Be=[K[0]-q,K[1]-q,K[2]+q,K[3]+q];L[j].set(O,I={path:Z,atlasIndex:de,sdfViewBox:Be}),y.push(I)}let{sdfViewBox:U}=I,Y=v[S++],N=v[S++],V=x?x[H]:E/z;g[_++]=Y+U[0]*V,g[_++]=N+U[1]*V,g[_++]=Y+U[2]*V,g[_++]=N+U[3]*V,p[H]=I.atlasIndex}),w.quads=(w.quads||0)+(zo()-b);let R=zo();w.sdf={};let B=u.height,D=Math.ceil(c.glyphCount/l),P=Math.pow(2,Math.ceil(Math.log2(D*a)));P>B&&(console.info(`Increasing SDF texture size ${B}->${P}`),yS(u,r,P),h.dispose()),Promise.all(y.map(O=>m0(O,c,s.gpuAccelerateSDF).then(({timing:H})=>{w.sdf[O.atlasIndex]=H}))).then(()=>{y.length&&!c.contextLost&&(g0(c),h.needsUpdate=!0),w.sdfTotal=zo()-R,w.total=zo()-t,e(Object.freeze({parameters:s,sdfTexture:h,sdfGlyphSize:a,sdfExponent:o,glyphBounds:g,glyphAtlasIndices:p,glyphColors:m.glyphColors,caretPositions:m.caretPositions,chunkedBounds:m.chunkedBounds,ascender:m.ascender,descender:m.descender,lineHeight:m.lineHeight,capHeight:m.capHeight,xHeight:m.xHeight,topBaseline:m.topBaseline,blockBounds:m.blockBounds,visibleBounds:m.visibleBounds,timings:m.timings}))},A)},A);function A(m){e(null,m)}Promise.resolve().then(()=>{c.contextLost||ES(u)})}function m0({path:s,atlasIndex:e,sdfViewBox:t},{sdfGlyphSize:i,sdfCanvas:n,contextLost:r},o){if(r)return Promise.resolve({timing:-1});let{textureWidth:a,sdfExponent:l}=Fs,c=Math.max(t[2]-t[0],t[3]-t[1]),h=Math.floor(e/4),u=h%(a/i)*i,f=Math.floor(h/(a/i))*i,A=e%4;return mS(i,i,s,t,c,l,n,u,f,A,o)}function TS(s){let e=s.sdfCanvas;e.addEventListener("webglcontextlost",t=>{console.log("Context Lost",t),t.preventDefault(),s.contextLost=!0}),e.addEventListener("webglcontextrestored",t=>{console.log("Context Restored",t),s.contextLost=!1;let i=[];s.glyphsByFont.forEach(n=>{n.forEach(r=>{i.push(m0(r,s,!0))})}),Promise.all(i).then(()=>{g0(s),s.sdfTexture.needsUpdate=!0})})}function bS(s,e){for(let t in e)e.hasOwnProperty(t)&&(s[t]=e[t]);return s}function eu(s){return $h||($h=typeof document>"u"?{}:document.createElement("a")),$h.href=s,$h.href}function g0(s){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");let{sdfCanvas:e,sdfTexture:t}=s,{width:i,height:n}=e,r=s.sdfCanvas.getContext("webgl"),o=t.image.data;(!o||o.length!==i*n*4)&&(o=new Uint8Array(i*n*4),t.image={width:i,height:n,data:o},t.flipY=!1,t.isDataTexture=!0),r.readPixels(0,0,i,n,r.RGBA,r.UNSIGNED_BYTE,o)}}function RS(s){let e=h0[s];return e||(e=h0[s]=new ai(1,1,s,s).translate(.5,.5,0)),e}function LS(s){let e=Zh(s,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new Ie},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new St(0,0,0,0)},uTroikaClipRect:{value:new St(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new Ie},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new Re},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new at},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:US,vertexTransform:FS,fragmentDefs:PS,fragmentColorTransform:NS,customRewriter({vertexShader:t,fragmentShader:i}){let n=/\buniform\s+vec3\s+diffuse\b/;return n.test(i)&&(i=i.replace(n,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),n.test(t)||(t=t.replace(jA,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:t,fragmentShader:i}}});return e.transparent=!0,e.forceSinglePass=!0,Object.defineProperties(e,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),e}function d0(s){return Array.isArray(s)?s[0]:s}var uS,dS,Ps,nu,o0,iu,gS,$A,MS,vS,xS,a0,_S,yS,Fs,KA,wS,c0,$h,CS,M0,DS,h0,BS,u0,IS,ed,US,FS,PS,NS,td,f0,A0,tu,qA,Ml,OS,ZA,v0,x0,zS,kS,_0,GS,ko,lD,cD,E0=Mt(()=>{ui();qg();Zg();e0();s0();uS=Is({name:"Typr Font Parser",dependencies:[lS,cS,hS],init(s,e,t){let i=s(),n=e();return t(i,n)}});dS=Is({name:"FontResolver",dependencies:[AS,uS,fS],init(s,e,t){return s(e,t())}});Ps=()=>(self.performance||Date).now(),nu=JA();iu=[],gS=5,$A=0;MS=(...s)=>new Promise((e,t)=>{iu.push(()=>{let i=Ps();try{nu.webgl.generateIntoCanvas(...s),e({timing:Ps()-i})}catch(n){t(n)}}),$A||($A=setTimeout(p0,0))}),vS=4,xS=2e3,a0={},_S=0;yS=nu.webglUtils.resizeWebGLCanvasWithoutClearing,Fs={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},KA=new Re,wS=!1;c0=Object.create(null);CS=Is({name:"Typesetter",dependencies:[pS,dS,$g],init(s,e,t){return s(e,t())}}),M0=Is({name:"Typesetter",dependencies:[CS],init(s){return function(e){return new Promise((t,i)=>{s.typeset(e,t,i)})}},getTransferables(s){let e=[];for(let t in s)s[t]&&s[t].buffer&&e.push(s[t].buffer);return e}}),DS=M0.onMainThread,h0={};BS="aTroikaGlyphBounds",u0="aTroikaGlyphIndex",IS="aTroikaGlyphColor",ed=class extends ys{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new On,this.boundingBox=new fn,this.instanceCount=0,this.setDrawRange(0,0)}computeBoundingSphere(){}computeBoundingBox(){}set detail(e){if(e!==this._detail){this._detail=e,(typeof e!="number"||e<1)&&(e=1);let t=RS(e);["position","normal","uv"].forEach(i=>{this.attributes[i]=t.attributes[i].clone()}),this.setIndex(t.getIndex().clone())}}get detail(){return this._detail}set curveRadius(e){e!==this._curveRadius&&(this._curveRadius=e,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(e,t,i,n,r){this.updateAttributeData(BS,e,4),this.updateAttributeData(u0,t,1),this.updateAttributeData(IS,r,3),this._blockBounds=i,this._chunkedBounds=n,this.instanceCount=t.length,this.setDrawRange(0,1/0),this._updateBounds()}_updateBounds(){let e=this._blockBounds;if(e){let{curveRadius:t,boundingBox:i}=this;if(t){let{PI:n,floor:r,min:o,max:a,sin:l,cos:c}=Math,h=n/2,u=n*2,f=Math.abs(t),A=e[0]/f,m=e[2]/f,p=r((A+h)/u)!==r((m+h)/u)?-f:o(l(A)*f,l(m)*f),d=r((A-h)/u)!==r((m-h)/u)?f:a(l(A)*f,l(m)*f),M=r((A+n)/u)!==r((m+n)/u)?f*2:a(f-c(A)*f,f-c(m)*f);i.min.set(p,e[1],t<0?-M:0),i.max.set(d,e[3],t<0?0:M)}else i.min.set(e[0],e[1],0),i.max.set(e[2],e[3],0);i.getBoundingSphere(this.boundingSphere)}}applyClipRect(e){let t=this.getAttribute(u0).count,i=this._chunkedBounds;if(i)for(let n=i.length;n--;){t=i[n].end;let r=i[n].rect;if(r[1]<e.w&&r[3]>e.y&&r[0]<e.z&&r[2]>e.x)break}this.instanceCount=t}updateAttributeData(e,t,i){let n=this.getAttribute(e);if(t)if(n&&n.array.length===t.length)n.array.set(t),n.updateRange===void 0&&(n.updateRange={offset:0,count:-1}),n.needsUpdate=!0;else{let r=new tr(t,i);r.updateRange===void 0&&(r.updateRange={offset:0,count:-1}),this.setAttribute(e,r),delete this._maxInstanceCount,this.dispose()}else n&&this.deleteAttribute(e)}},US=`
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
`,FS=`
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
`,PS=`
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
`,NS=`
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
`;td=new Ii({color:16777215,side:jt,transparent:!0}),f0=8421504,A0=new At,tu=new W,qA=new W,Ml=[],OS=new W,ZA="+x+y";v0=()=>{let s=new ke(new ai(1,1),td);return v0=()=>s,s},x0=()=>{let s=new ke(new ai(1,1,32,1),td);return x0=()=>s,s},zS={type:"syncstart"},kS={type:"synccomplete"},_0=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","styleRanges","sdfGlyphSize"],GS=_0.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail"),ko=class extends ke{constructor(){let e=new ed;super(e,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.styleRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=f0,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=ZA,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(e){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(e):(this._isSyncing=!0,this.dispatchEvent(zS),SS({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,color:this.color,styleRanges:this.styleRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},(t,i)=>{this._isSyncing=!1,i||(this._textRenderInfo=t,this.geometry.updateGlyphs(t.glyphBounds,t.glyphAtlasIndices,t.blockBounds,t.chunkedBounds,t.glyphColors));let n=this._queuedSyncs;n&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(r=>{n.forEach(o=>o&&o(r))})),i?this.dispatchEvent({type:"syncerror",error:i}):this.dispatchEvent(kS),e&&e(i)})))}onBeforeRender(e,t,i,n,r,o){this.sync(),r.isTroikaTextMaterial&&this._prepareForRender(r)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(e){return LS(e)}get material(){let e=this._derivedMaterial,t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=td.clone());if((!e||!e.isDerivedFrom(t))&&(e=this._derivedMaterial=this.createDerivedMaterial(t),t.addEventListener("dispose",function i(){t.removeEventListener("dispose",i),e.dispose()})),this.hasOutline()){let i=e._outlineMtl;return i||(i=e._outlineMtl=Object.create(e,{id:{value:e.id+.1}}),i.isTextOutlineMaterial=!0,i.depthWrite=!1,i.map=null,e.addEventListener("dispose",function n(){e.removeEventListener("dispose",n),i.dispose()})),[i,e]}else return e}set material(e){e&&e.isTroikaTextMaterial?(this._derivedMaterial=e,this._baseMaterial=e.baseMaterial):this._baseMaterial=e}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(e){this.geometry.detail=e}get curveRadius(){return this.geometry.curveRadius}set curveRadius(e){this.geometry.curveRadius=e}get customDepthMaterial(){return d0(this.material).getDepthMaterial()}set customDepthMaterial(e){}get customDistanceMaterial(){return d0(this.material).getDistanceMaterial()}set customDistanceMaterial(e){}_prepareForRender(e){let t=e.isTextOutlineMaterial,i=e.uniforms,n=this.textRenderInfo;if(n){let{sdfTexture:a,blockBounds:l}=n;i.uTroikaSDFTexture.value=a,i.uTroikaSDFTextureSize.value.set(a.image.width,a.image.height),i.uTroikaSDFGlyphSize.value=n.sdfGlyphSize,i.uTroikaSDFExponent.value=n.sdfExponent,i.uTroikaTotalBounds.value.fromArray(l),i.uTroikaUseGlyphColors.value=!t&&!!n.glyphColors;let c=0,h=0,u=0,f,A,m,p=0,d=0;if(t){let{outlineWidth:v,outlineOffsetX:E,outlineOffsetY:x,outlineBlur:w,outlineOpacity:y}=this;c=this._parsePercent(v)||0,h=Math.max(0,this._parsePercent(w)||0),f=y,p=this._parsePercent(E)||0,d=this._parsePercent(x)||0}else u=Math.max(0,this._parsePercent(this.strokeWidth)||0),u&&(m=this.strokeColor,i.uTroikaStrokeColor.value.set(m??f0),A=this.strokeOpacity,A==null&&(A=1)),f=this.fillOpacity;i.uTroikaEdgeOffset.value=c,i.uTroikaPositionOffset.value.set(p,d),i.uTroikaBlurRadius.value=h,i.uTroikaStrokeWidth.value=u,i.uTroikaStrokeOpacity.value=A,i.uTroikaFillOpacity.value=f??1,i.uTroikaCurveRadius.value=this.curveRadius||0;let M=this.clipRect;if(M&&Array.isArray(M)&&M.length===4)i.uTroikaClipRect.value.fromArray(M);else{let v=(this.fontSize||.1)*100;i.uTroikaClipRect.value.set(l[0]-v,l[1]-v,l[2]+v,l[3]+v)}this.geometry.applyClipRect(i.uTroikaClipRect.value)}i.uTroikaSDFDebug.value=!!this.debugSDF,e.polygonOffset=!!this.depthOffset,e.polygonOffsetFactor=e.polygonOffsetUnits=this.depthOffset||0;let r=t?this.outlineColor||0:this.color;if(r==null)delete e.color;else{let a=e.hasOwnProperty("color")?e.color:e.color=new Re;(r!==a._input||typeof r=="object")&&a.set(a._input=r)}let o=this.orientation||ZA;if(o!==e._orientation){let a=i.uTroikaOrient.value;o=o.replace(/[^-+xyz]/g,"");let l=o!==ZA&&o.match(/^([-+])([xyz])([-+])([xyz])$/);if(l){let[,c,h,u,f]=l;tu.set(0,0,0)[h]=c==="-"?1:-1,qA.set(0,0,0)[f]=u==="-"?-1:1,A0.lookAt(OS,tu.cross(qA),qA),a.setFromMatrix4(A0)}else a.identity();e._orientation=o}}_parsePercent(e){if(typeof e=="string"){let t=e.match(/^(-?[\d.]+)%$/),i=t?parseFloat(t[1]):NaN;e=(isNaN(i)?0:i/100)*this.fontSize}return e}localPositionToTextCoords(e,t=new Ie){t.copy(e);let i=this.curveRadius;return i&&(t.x=Math.atan2(e.x,Math.abs(i)-Math.abs(e.z))*Math.abs(i)),t}worldPositionToTextCoords(e,t=new Ie){return tu.copy(e),this.localPositionToTextCoords(this.worldToLocal(tu),t)}raycast(e,t){let{textRenderInfo:i,curveRadius:n}=this;if(i){let r=i.blockBounds,o=n?x0():v0(),a=o.geometry,{position:l,uv:c}=a.attributes;for(let h=0;h<c.count;h++){let u=r[0]+c.getX(h)*(r[2]-r[0]),f=r[1]+c.getY(h)*(r[3]-r[1]),A=0;n&&(A=n-Math.cos(u/n)*n,u=Math.sin(u/n)*n),l.setXYZ(h,u,f,A)}a.boundingSphere=this.geometry.boundingSphere,a.boundingBox=this.geometry.boundingBox,o.matrixWorld=this.matrixWorld,o.material.side=this.material.side,Ml.length=0,o.raycast(e,Ml);for(let h=0;h<Ml.length;h++)Ml[h].object=this,t.push(Ml[h])}}copy(e){let t=this.geometry;return super.copy(e),this.geometry=t,GS.forEach(i=>{this[i]=e[i]}),this}clone(){return new this.constructor().copy(this)}};_0.forEach(s=>{let e="_private_"+s;Object.defineProperty(ko.prototype,s,{get(){return this[e]},set(t){t!==this[e]&&(this[e]=t,this._needsSync=!0)}})});lD=new fn,cD=new Re});var y0,w0=Mt(()=>{y0="data:font/ttf;base64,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"});var S0,T0=Mt(()=>{S0="data:font/ttf;base64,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AAEAAP////oAKAPjBHIGBgAIAAD////6ACgEIgRyBgYABAAA////+gAoA+MEcgYGAAgAAP////oAKAT+BHIGBgAKAAD////6ACgEIgRyBgYABgAA////+gAoBCIEcgYGAAMAAP////oAKAQiBHIGBgADAAD////6/2AEIgRyBgYADAAA////+gAoBCIEcgYGAAQAAP////oAKAPjBHIGBgAHAAD////6ACgEIgRyBgYABgAA////+gAoBCIEcgYGAAMAAP////oAKAQiBHIGBgADAAD////6ACgE/gRyBgYACwAA////+gAoBCIEcgYGAAMAAP////oAKAQiBHIGBgADAAD////6ACgD4wRyBgYABwAA////+AAWAaoDpAQGAA0AAP////oAKAQiBHIGBgADAAD////6ACgBrgRyBAYAAgAA////+gAoA+MEcgYGAAcAAAAB//oAKAQiBHIACQAAQREjISEjETMhIQQi9P7c/uT09AEgASAEcvu2BEoA////+AGSAvoC3AYGAA4AAP////oAKAQiBHIGBgAFAAAAAf/6ACgCzQRyAAUAAEMhIRMhIQYBbAFiBf6Z/pQEcvu2////+AAWAaoB7AYGAA8AAP////gB3gGqBGwGBgAQAAD////6ACgD4wRyBgYACAAA////+gAoBCIEcgYGAAUAAP////oAKAPjBHIGBgAHAAD////6ACgD4wRyBgYABwAA////+gAoA+MEcgYGAAcAAAAAAAAACABmAAMAAQQJAAAAkAAAAAMAAQQJAAEACACQAAMAAQQJAAIADgCYAAMAAQQJAAMALgCmAAMAAQQJAAQAGADUAAMAAQQJAAUAGgDsAAMAAQQJAAYAGAEGAAMAAQQJAA4ANgEeAEMAbwBwAHkAcgBpAGcAaAB0ACAAMgAwADIAMwAgAFQAaABlACAASABvAG4AawAgAFAAcgBvAGoAZQBjAHQAIABBAHUAdABoAG8AcgBzACAAKABoAHQAdABwAHMAOgAvAC8AZwBpAHQAaAB1AGIALgBjAG8AbQAvAEUAawBUAHkAcABlAC8ASABvAG4AawApAEgAbwBuAGsAUgBlAGcAdQBsAGEAcgAxAC4AMAAwADAAOwBFAEsAVABGADsASABvAG4AawAtAFIAZQBnAHUAbABhAHIASABvAG4AawAgAFIAZQBnAHUAbABhAHIAVgBlAHIAcwBpAG8AbgAgADEALgAwADAAMABIAG8AbgBrAC0AUgBlAGcAdQBsAGEAcgBoAHQAdABwAHMAOgAvAC8AcwBjAHIAaQBwAHQAcwAuAHMAaQBsAC4AbwByAGcALwBPAEYATAAAAAMAAAAAAAD/nAAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAB//8ADw=="});var b0,C0=Mt(()=>{b0="data:font/ttf;base64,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bnVtcghzaXgubnVtcgpzZXZlbi5udW1yCmVpZ2h0Lm51bXIJbmluZS5udW1yB3VuaTAwQjkHdW5pMDBCMgd1bmkwMEIzAkNSB3VuaTAwQTAHdW5pMjAwOQd1bmkyMDBCFnBlcmlvZGNlbnRlcmVkLmxvY2xDQVQbcGVyaW9kY2VudGVyZWQubG9jbENBVC5jYXNlB3VuaTAwQUQGc2Vjb25kBEV1cm8HdW5pMjIxNQd1bmkwMEI1B3VuaTAzMDgLdW5pMDMwODAzMDELdW5pMDMwODAzMDQHdW5pMDMwNwlncmF2ZWNvbWIJYWN1dGVjb21iB3VuaTAzMDIHdW5pMDMwQQl0aWxkZWNvbWILdW5pMDMwMzAzMDgTdGlsZGVjb21iX2FjdXRlY29tYgt1bmkwMzAzMDMwNAd1bmkwMzA0C3VuaTAzMDQwMzA4C3VuaTAzMDQwMzAwC3VuaTAzMDQwMzAxDWhvb2thYm92ZWNvbWIMZG90YmVsb3djb21iB3VuaTAzMjcMdW5pMDMwOC5jYXNlEHVuaTAzMDgwMzAxLmNhc2UQdW5pMDMwODAzMDQuY2FzZQ5ncmF2ZWNvbWIuY2FzZQ5hY3V0ZWNvbWIuY2FzZQx1bmkwMzAyLmNhc2UMdW5pMDMwNi5jYXNlDHVuaTAzMEEuY2FzZQ50aWxkZWNvbWIuY2FzZRB1bmkwMzAzMDMwOC5jYXNlGHRpbGRlY29tYl9hY3V0ZWNvbWIuY2FzZRB1bmkwMzAzMDMwNC5jYXNlDHVuaTAzMDQuY2FzZRB1bmkwMzA0MDMwOC5jYXNlEHVuaTAzMDQwMzAwLmNhc2UQdW5pMDMwNDAzMDEuY2FzZRJob29rYWJvdmVjb21iLmNhc2UMdW5pMDMyNy5jYXNlB3VuaTAyQkMHdW5pMDJCQgAAAAEAAf//AA8AAQACAA4AAABIAAAAlAACAAkAAQBHAAEASQBXAAEAWQB6AAEAewB/AAIA8wD1AAMA9wD4AAMA+wEEAAMBDgESAAMBFgEeAAMADgAFABgAIAAuADwARAACAAEAewB/AAAAAQAEAAEBgQACAAYACgABAVwAAQK5AAIABgAKAAEBYAABAsAAAQAEAAEBUQABAAQAAQFLAAEAAgAAAAwAAAASAAEAAQEEAAIABQDzAPUAAAD3APgAAwD7AQMABQEOARIADgEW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AAAAAAAA//b//wAAAAAAAAAAAAD/7AAAAAAAAAAAAAD/7P/ZAAAAAAAAAAAAAAAA/9D/6f/x//D/9gAAAAAAAAAAAAAAAP/x/+z/7P/2AAD/7AAA/+wAAP/s/+wAAP/2AAAAAP/n/7AAAP+6/7UAAAAAAAD/zv+1/9gAAAAAAAD/9gAAAAAAAP/7/87/0wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//sAAAAAAAAAAAAAAAD/9gAAAAD/9gAAAAAAAAAAAAD/9gAAAAAAAAAAAAAAAAAA//YAAAAAAAAAAP/xAAAAAAAAAAAAAAAA/+wAFAAA//YAAP/2AAAAAP/0/8sAAAAAAAAAAAAAAAD/v//k//YAAAAAAAAAAAAAAAAAAAAA//T/+gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//b/3QAAAAAAAAAAAAAAAP/T/+z/9v/2AAAAAP/7AAAAAAAAAAD/9v/2//0AAAAAAAAAAAAA/+wAAAAAAAAAAAAAAAAAAP/2AAAAAAAAAAD/9v/2AAAAAAAA//YAAAAAAAAAAAAAAAAAAAAAAAD/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//EAAAAAAAAAAAAAAAD/4v/2//YAAAAAAAD/9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/9gAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAP/iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+//nAAAAAAAAAAAAAAAA/+L/4gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/sAAAAAAAAAAAAAP/OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+z/7P/YAAAAAP/2AAD/7AAAAAAAAAAA//sAAAAA//H/4v/yAAAAAAAAAAAAAP/n/+L/7AAAAAAAAP/2AAAAAAAA//3/5//xAAAAAAAA//YAAAAA/+cAAAAAAAAAAAAA/+wAAP/2AAAAAAAAAAAAAAAA//YAAAAA/+z/9gAA//EAAP/Y//YAAAAAAAAAAAAAAAD/zgAA/+L/tf/OAAAAAP/O/9gAAP/YAAAAAAA8AFAAAP/OAAAAAAAAAAAAAAAA/7r/zv/Y/87/2AAA/9j/7AAA/+wAAP/2AAAAAP+/AAgAAAAA//sAAAAAAAoAAAAAAB4AMgAA/7UAAAAAAAAACP/x//H/4//2AAAAAAAAAA8ACgAPAAAAAAAA/7AAAP/d/7AAAP/2AAD/7P/p/5z/9gAAAAAAAAAAAAD/iP/nAAoAAAAAAAAAAP+I/7D/6/+I/9wAAP/2//b/7P/2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/x/90AAAAAAB4AAAAAAAD/4v/x//b/+wAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAD/7AAAAAAAAAAAAAAAAAAA/9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/2P/YAAAAAAAA/+wAAAAA/+wAAAAAAAAAAAAAAAAAAAAyAAAAHgAoAAAAAAAAADwANwAyADIAMgAAAAAAAAAAAAAAAwAKAAIAAAAEAAAAAAAAAAD/tQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+IAAAAAAAAAAAAAAAAAAD/2AAAAAD/2AAAAAAAAAAAAAAAAP//AAAAAAAAAAAAAP/9AAAAAAAAAAD/6QAAAAAAAAAAAAAAAP/x//j/+v/0AAAAAP/7AAAAAAAAAAAAAAAA//0AAAAA//EAAP/3/8QAAAAAAAD/8f/3AAAAAAAAAAAAAAAA/4z/iP/7AA8AAAAA//sAAP+w//b/9/+w//YAAP/7AAD/8f/7AAAAAAAAAAD/9gAAAAAAAAAAAAAAAAAA/+gAAAAAAAAAAAAAAAD/5//x//YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/TAAD/0wAAAAD/8QAA//T/+AAA/9gAFAAAAAAAAAAA/+L/9gAA//v/+wAAAAAAAAAA//gAAP/8//3/2P/YAAAAAAAA/+wAAP/sAAAAAP/sAAAAAAAAAAD/2P+IAAD/iP+cAAAAAAAA/6z/tf+1AAAAAAAAAAAAAAAAAAD/+//o//sAAAAUAAD/7AAA//YAAAAA//sAAP/2AAAAAAAA/84AAAAAAAAAAP/iAAD/7P/i//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/8QAAAAAAAAAAAAAAAAAAAAAAAP/xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/5wAAP/i/84AAAAAAAD/nP/EAAD/zgAKAAAAAAAA/5D/sAAAAB4ACgAKAAAAAP+c/9P/7P+c/5wAAP/2/7r/8f+6AAD/xAAA/+L/tQAAAAAAAP/n/+z/nAAAAAAAAAAAAAD/hP+c//YACgAAAAAAAAAA/4j/7P/z/5z/8QAAAAAAAAAA//sAAP/nAAD/+//YAAAAAAAA//b//f+6AAAAAAAAAAAAAAAA/7D/9gAKAAAAAAAAAAD/sP/s//3/sAAAAAAAAAAAAAAAAAAA/+cAAP/dAAAAAP/2AAD/9gAA/7D/6AAAAAAAAAAAAAAAAP/xAAAAAAAAAAAAAAAA//4AAAAAAAAAAP/m/+8AAAAAAAD/+wAA//sAAAAAAAAAAP/7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/2//EAAAAAAAD/+AAAAAAAAP/xAAoAAAAAAAAAAP/7AAAAAAAAAAAAAP/+AAAAAAAA//YAAAAAAAAAAAAAAAD/6gAA//YAAAAAAAD/+//7AAAAAAAA/+z/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/7AAAAAD/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/8QAUAAAAAAAAAAAAAP/s//kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9gAAAAAAAAAAAAAAAAAAP/iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/84AAAAAAAAAAAAAAAAAAAAAAAD/6gAAAAD/4gAAAAAAAAAAAAD/4gAAAAD/9gAAADIAAAAAAAD/9gAAAAD/8QAA/7r/8QAA/44AAAAUADIAMgAAAAAAAAAAAAD/+wAAAAAAAAAAAAAAAAAAAAD/7AAAAAAAAAAAAAAAAP/T//sAAP/7AAAAAAAAAAAAAAAAAAAAAAAA//sAAAAA//sAAAAAAAD/5wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/s//sAAAAAABQAAAAAAAAAAAAAAAD/8QAAAAD/5wAAAAAAAAAAAAD/7AAA//YAAAAAAAAAAAAAAAD/9gAAAAD/5v/sAAD/9gAA/9j/+wAyADIAAAAAAAAAAP/xAAAAAP/7AAAAAAAAAAAAAP/sAAD/9gAAAAAAAAAAAAAAAP/2AAAAAP/v//sAAP/xAAD/2P/7ADIAKAAAAAAAAAAA/+IAAP/2AAAAAP/7AAD/+wAA/9gAAP/sAAAAAAAAAAAAAAAA//EAAAAAAAAAAAAAAAAAAAAA//sAAAAAAAAAAAAAAAD/9gAAAAAAAAAAAAAAAAAAAAAAAAAA//YAAAAAAAAAAAAAAAD/9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAJAAEACgAAAA0AFQAKABwAHgATACIAQgAWAEQAfwA3AKwArQBzAMQAxgB1AMoAygB4AMwAzQB5AAIAOwABAAgAAgAJAAkABAAKAAoAFQAPABMABAAUABQAFgAVABUAFwAcABwADgAdAB0AGAAeAB4AGQApACkABAAqACsADwAtAC0AGgAuAC4AGwAvAC8AHAAwADQABwA1ADUAHQA2ADYAHgA3ADcAHwA4ADkAEAA6ADoAIAA7ADsADgA8AEIABQBEAEQAAQBFAEYAEQBHAEcAIQBJAE0ABgBOAE4AEwBPAE8AIgBQAFAACgBRAFcAAwBYAFkACQBaAFoAIwBbAFsADABcAF4ACgBfAGUAAQBmAGYABgBnAGgAAQBpAGkAJABqAGoAJgBrAGsAJwBsAGwAAQBtAG0AKABuAHIACABzAHMAKQB0AHQAKgB1AHUAKwB2AHgADQB5AHkALAB6AHoACQB7AHsAEwB8AHwACQB9AH0ADAB+AH4AAwB/AH8ADACsAK0AEgDEAMYACwDKAMoAFADMAMwAFADNAM0AJQACADQAAQAIAAQACQAJABAACgAKAAIACwAMAAMADQAUAAIAFQAVAAMAFgAWAAIAHAAcABEAHQAhAAIAIgApAAMAKgArAAIALAAsAAMALQAtAAIALgAuABIALwAvABMAMAA0AAYANQA1ABQANgA2ABUANwA3ABYAOAA5AAwAOgA6ABcAPABCAAEARABEAAcARQBNAAEATgBOAAUATwBPABkAUABQAAcAWABZAA0AWgBbAAcAXABeAAkAXwBmAAEAZwBnABoAaABoAAcAaQBpAAEAagBqAAkAawBrABwAbABsAAUAbQBtAB0AbgByAAgAcwBzAB4AdAB0AB8AdQB1ACAAdgB4AAsAeQB5ACEAewB/AAUArACsABsArQCtABgAxADGAAoAygDKAA4AywDLAA8AzADMAA4AzQDNAA8ABAAAAAEACAABBV4ADAACBYoAKAACAAQAAQA6AAAAPABHADoASQBXAEYAWQB5AFUAdgHaAvQB4AL0AewC9AHsAvQB7AL0A1QC9AHmAvQB7AL0AfIB+AH+AgQCCgJSAgoCEAIWAhwCFgIcAvoEaAIiBGgCKARoAigEaAIuBGgCNAI6AkACRgJMAlICWAJwAl4CcAJkAnACZAJwAmoCcAJ2AnwCggKIAo4DBgKUApoCoAKsAqYCrALiAugCsgLoAsoC6ALKAugCuALoAr4CxALKAugC0ALWAtwDigLcA4oC4gLoAu4C9AL6A2YDAAMGAwwDJAMSAyQDGAMkAxgDJAMeAyQDKgMwAzYDPANCA0gDTgNaA1QDWgNgA2YDbAOKA4QDigOEA4oDcgOKA3gDigN+A4oDhAOKA5ADlgOcBIwE/gOiBP4DqAOuBIADtAPMA7oDzAO6A8wDwAPMA8YDzAZOBlQD0gPYA94ESgPkA+oD8AQIA/YECAP2BAgD/AQIA/wECAQCBAgEDgQUBBoEIAQmBCwEMgQ4BD4ESgREBEoEXARoBGIEaARiBGgEUARoBFYEaARcBGgEYgRoBG4EdAR6BIAEegSABIYEjASSBJgEngaIBKQEqgSwBLYEvATUBMIE1ATCBNQEyATUBM4E1ATaBOAE5gTsBPIE+AT+BRAFBAUQBQoFEAUWBRwAAQFdArwAAQFlA2AAAQFdA2gAAQFdA2AAAQKfArwAAQH4AAAAAQFYArwAAQFYAAAAAQGNArwAAQGA/wsAAQF6ArwAAQF6AAAAAQFUA2AAAQFMA2AAAQFHA2AAAQEwArwAAQEwAAAAAQGWArwAAQGCAAAAAQGAArwAAQGAAAAAAQD9ArwAAQEFA2AAAQD9A2AAAQD3A2AAAQD9AAAAAQGjArwAAQFFAAAAAQFvArwAAQFvAAAAAQChArwAAQGyArwAAQGyAAAAAQGPArwAAQGPA2AAAQGPAAAAAQGUA2AAAQGGA2AAAQGIArwAAQGIAAAAAQGMA2AAAQILArwAAQILAAAAAQFCArwAAQGMArwAAQGMAAAAAQFDArwAAQFdAAAAAQFMArwAAQEuArwAAQEuAAAAAQF2ArwAAQF+A2AAAQF2A2AAAQFxA2AAAQF2AAAAAQFlArwAAQFlAAAAAQHxArwAAQHxAAAAAQFaArwAAQFaAAAAAQFPArwAAQFXA2AAAQFPAAAAAQFOArwAAQFOAAAAAQFCAg8AAQFCAtIAAQEuAtAAAQFCAwcAAQFCAtAAAQFCAAAAAQHEAg8AAQHCAAAAAQFAAuQAAQErAAAAAQEr/wsAAQFBAuQAAQEzAg8AAQEzAtAAAQEzAtIAAQEfAtAAAQE/AAAAAQFIAg8AAQFI/xoAAQExAuQAAQCSAtAAAQCSAAAAAQCBAg8AAQCBAtAAAQCBAtIAAQBtAtAAAQCBAAAAAQCTAg8AAQCM/xoAAQEmAuQAAQEmAAAAAQCHAuQAAQCHAAAAAQHUAg8AAQHUAAAAAQFPAg8AAQFPAtAAAQExAAAAAQE4AtIAAQEkAtAAAQE4Ag8AAQE4AtAAAQE4AAAAAQICAg4AAQIBAAAAAQFBAg8AAQFBAAAAAQFAAg8AAQFAAAAAAQD5Ag8AAQCEAAAAAQDzAg8AAQFNAg8AAQFNAAAAAQDCAmQAAQDDAAAAAQE2Ag8AAQE2AtAAAQE2AtIAAQEiAtAAAQE2AAAAAQElAg8AAQElAAAAAQGWAg8AAQGWAAAAAQEhAg8AAQEhAAAAAQEqAg8AAQEqAtAAAQEqAtIAAQHlAAAAAQD+Ag8AAQD+AAAABQAAAAEACAABAAwALgACADgArgACAAUA8wD1AAAA9wD4AAMA+wEEAAUBDgESAA8BFgEeABQAAgABAHsAfwAAAB0AAAHsAAAB4AAAAewAAAHmAAAB7AAAAfIAAAHyAAAB8gAAAewAAAHsAAAB7AAAAewAAAHsAAAB8gABASYAAAIEAAACBAAAAgQAAAH4AAAB/gAAAgoAAAIEAAACBAAAAgQAAAIKAAACBAAAAgQAAAIEAAACCgAFAAwAFgAwAFYAbAACAGoAcAAyADgAAwBgAGYAKAAuAA4AFAABA6QC0AABA6QAAAADAEYATAAOABQAGgAgAAECTgLkAAECTgAAAAEDmQLkAAEDmQAAAAIAIAAmAAoAEAABAhsC0AABAhsAAAACAAoAEAAWABwAAQDFAuQAAQDFAAAAAQIQAuQAAQIQAAAABgAQAAEACgAAAAEADAAMAAEAEgAeAAEAAQEEAAEAAAAGAAEA+gAAAAEABAABAPr/LAAGABAAAQAKAAEAAQAMAAwAAQAuANAAAgAFAPMA9QAAAPcA+AADAPsBAwAFAQ4BEgAOARYBHgATABwAAAB+AAAAcgAAAH4AAAB4AAAAfgAAAIQAAACEAAAAhAAAAH4AAAB+AAAAfgAAAH4AAAB+AAAAhAAAAJYAAACWAAAAlgAAAIoAAACQAAAAnAAAAJYAAACWAAAAlgAAAJwAAACWAAAAlgAAAJYAAACcAAEA+QINAAEBDgINAAEA+gINAAEA+wINAAEA/wK8AAEA6wK8AAEA+gK8AAEA+wK8ABwAOgBAAEYAXgBeAHAATABSAFgAXgBkAGoAagBwAHYAfACOAIIAiACgAI4AmgCOAKAAjgCUAJoAoAABAPoC0AABAPkDGgABAPoDkQABAPoDcQABAPsDDgABAPoDjwABAPoCzgABAPoDZwABAPoCxAABAPsCzgABAPoDYAABAQIDhQABAPkDYAABAPMDYAABAPoEBQABAPQEBQABAQIEBQABAPsDYAAAAAEAAAAKAPQBpAACREZMVAAObGF0bgASAKgAAAA6AAlBWkUgAEpDQVQgAFxDUlQgAG5LQVogAIBNT0wgAKROTEQgAJJST00gAKRUQVQgALRUUksgAMYAAP//AAUAAQACAAMABAAMAAD//wAGAAAAAgADAAQABQAMAAD//wAGAAAAAgADAAQABgAMAAD//wAGAAAAAgADAAQABwAMAAD//wAGAAAAAgADAAQACAAMAAD//wAGAAAAAgADAAQACQAMAAD//wAFAAAAAgADAAQADAAA//8ABgAAAAIAAwAEAAoADAAA//8ABgAAAAIAAwAEAAsADAANY2NtcABQY2NtcABcZG5vbQBqZnJhYwBwbGlnYQB6bG9jbACAbG9jbACGbG9jbACMbG9jbACSbG9jbACYbG9jbACebG9jbACkbnVtcgCqAAAABAAAAAMABgAHAAAABQAAAAMABgAHAAcAAAABABIAAAADABMAFAAVAAAAAQAYAAAAAQAIAAAAAQAOAAAAAQAJAAAAAQAKAAAAAQANAAAAAQALAAAAAQAMAAAAAQARABkANAC0ALQBBAFCAUIBggHmAgwCDAIMAgwCDAIgAk4ChAKSAsgCpgK0AsgC4AMeAx4DNgAGAAAABAAOACAAUgBkAAMAAAABACYAAQA0AAEAAAABAAMAAAABABQAAgAcACIAAQAAAAIAAQACAFEAWAABAAEBBAABAAYA8wD3APgA+wD/AQMAAwABAOYAAQDmAAAAAQAAAAEAAwABABIAAQDUAAAAAQAAAAIAAgABAAEAOwAAAAEAAAABAAgAAgAmABAAUgBZAQ4BDwEQAREBEgEWARcBGAEZARoBGwEcAR0BHgACAAUAUQBRAAAAWABYAAEA8wD1AAIA9wD4AAUA+wEDAAcABgAAAAIACgAcAAMAAAABAF4AAQAkAAEAAAAEAAMAAQASAAEATAAAAAEAAAAFAAIAAgEOARIAAAEWAR4ABQABAAAAAQAIAAIAIgAOAQ4BDwEQAREBEgEWARcBGAEZARoBGwEcAR0BHgACAAMA8wD1AAAA9wD4AAMA+wEDAAUABAAAAAEACAABAFIAAwAMAB4AOAACAAYADAD0AAIA+AD1AAIA/wADAAgADgAUAP0AAgD4APwAAgDzAP4AAgD/AAMACAAOABQBAgACAPgBAAACAPMBAQACAPcAAQADAPMA+wD/AAIAAAABAAgAAQAKAAIAEgAYAAEAAgB+AH8AAgBOAFEAAgBOAFsAAQAAAAEACAABAAYABQABAAEAUQAEAAAAAQAIAAEAHgACAAoAFAABAAQAOwACABwAAQAEAHoAAgBYAAEAAgAYAFMABgAAAAEACAABAEoAAQAIAAIABgAWAAEAWwABAAEAWwABAAAADwABAB4AAQABAB4AAQAAABAAAQAAAAEACAABABQABgABAAAAAQAIAAEABgAHAAEAAQC1AAEAAAABAAgAAQAoAAoAAQAAAAEACAABAAb/6gABAAEAuQABAAAAAQAIAAEABgAUAAIAAQCCAIsAAAAGAAAAAgAKACIAAwABABIAAQBCAAAAAQAAABYAAQABAKMAAwABABIAAQAqAAAAAQAAABcAAgABAIwAlQAAAAEAAAABAAgAAQAG//YAAgABAJYAnwAAAAQACAABAAgAAQA2AAEACAAFAAwAFAAcACIAKAB8AAMATgBRAH0AAwBOAFsAewACAE4AfgACAFEAfwACAFsAAQABAE4AAAABAAEACAABAAAAFAABAAAAHAACd2dodAEAAAAAAgABAAAAAAEGAfQAAAAA"});function HS(s){let e=new pi({color:"#ffffff",roughness:.3,metalness:.1,emissive:new Re("#ffffff"),emissiveIntensity:s});return e.userData.u={heat:{value:0}},e.onBeforeCompile=t=>{t.uniforms.heat=e.userData.u.heat,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vGuv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vGuv = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vGuv; uniform float heat;
      vec3 honkGrad(float t){ vec3 a=vec3(1.0,.957,.871), b=vec3(1.0,.808,.525), c=vec3(1.0,.725,.376), d=vec3(.933,.482,.188);
        return t>.66 ? mix(b,a,(t-.66)/.34) : t>.33 ? mix(c,b,(t-.33)/.33) : mix(d,c,t/.33); }`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`vec3 g = pow(honkGrad(clamp(vGuv.y,0.,1.)), vec3(2.2));
        g = mix(g, vec3(1.0,.45,.12), heat * (1.-vGuv.y) * .7);
        vec4 diffuseColor = vec4( g * diffuse, opacity );`).replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive * diffuseColor.rgb;")},e}function D0(s,{size:e=1,color:t="#ffffff",anchorX:i="center",anchorY:n="middle",maxWidth:r=1/0,opacity:o=1}={}){let a=new ko;return a.text=s,a.font=b0,a.fontSize=e,a.color=t,a.anchorX=i,a.anchorY=n,a.maxWidth=r,a.material=new Ii({transparent:!0,opacity:o,depthWrite:!1,toneMapped:!1}),a.sync(),a}var ru,id=Mt(()=>{ui();E0();w0();T0();C0();ru=class{constructor(e,{size:t=8,depth:i=.55,layers:n=22,glow:r=.18,plateColor:o="#16114B",anchorX:a="center",anchorY:l="bottom",letterSpacing:c=0}={}){this.group=new Ut,this.faceMat=HS(r),this.plateMat=new pi({color:o,roughness:.62,metalness:.1,emissive:new Re("#2a1f8f"),emissiveIntensity:.08}),this.size=t,this.layers=[];let h=(f,A,m)=>{let p=new ko;return p.text=e,p.font=f,p.fontSize=t,p.anchorX=a,p.anchorY=l,p.letterSpacing=c,p.material=A,p.position.z=m,p.sdfGlyphSize=128,p.depthOffset=0,this.group.add(p),p},u=i*t/n;for(let f=n;f>=1;f--)this.layers.push(h(S0,this.plateMat,-f*u));this.stencilMat=new pi({color:o,roughness:.5,metalness:.15,emissive:new Re("#2a1f8f"),emissiveIntensity:.05}),this.stencil=h(y0,this.stencilMat,t*.012),this.ready=new Promise(f=>this.stencil.sync(()=>{let A=this.stencil.textRenderInfo,m=A.glyphBounds,p=m.length/4;this.bounds=A.blockBounds;let d=[],M=[],v=[];for(let x=0;x<p;x++){let w=m[x*4],y=m[x*4+1],g=m[x*4+2],_=m[x*4+3];if(g-w<1e-4)continue;let S=d.length/3,b=(g-w)*.03,L=(_-y)*.03;d.push(w+b,y+L,0,g-b,y+L,0,g-b,_-L,0,w+b,_-L,0),M.push(0,0,1,0,1,1,0,1),v.push(S,S+1,S+2,S,S+2,S+3)}let E=new Zt;E.setAttribute("position",new bt(d,3)),E.setAttribute("uv",new bt(M,2)),E.setIndex(v),E.computeVertexNormals(),this.face=new ke(E,this.faceMat),this.face.position.z=t*.006,this.group.add(this.face),f(this)})),this.layers.forEach(f=>f.sync())}set heat(e){this.faceMat.userData.u.heat.value=e}dispose(){this.group.traverse(e=>e.dispose&&e.dispose())}}});var vl,R0=Mt(()=>{ui();vl=class s extends ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,n=t.color!==void 0?new Re(t.color):new Re(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new un,u=new W,f=new W,A=new W,m=new At,p=new W(0,0,-1),d=new St,M=new W,v=new W,E=new St,x=new At,w=new qt(r,o,{samples:c,type:li}),y=new vt({name:l.name!==void 0?l.name:"unspecified",uniforms:dn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=w.texture,y.uniforms.color.value=n,y.uniforms.textureMatrix.value=x,this.material=y,this.onBeforeRender=function(g,_,S){let b=this.getReflectionCamera(S);if(f.setFromMatrixPosition(i.matrixWorld),A.setFromMatrixPosition(S.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),M.subVectors(f,A),M.dot(u)>0===!0&&this.forceUpdate===!1)return;M.reflect(u).negate(),M.add(f),m.extractRotation(S.matrixWorld),p.set(0,0,-1),p.applyMatrix4(m),p.add(A),v.subVectors(f,p),v.reflect(u).negate(),v.add(f),b.position.copy(M),b.up.set(0,1,0),b.up.applyMatrix4(m),b.up.reflect(u),b.lookAt(v),b.far=S.far,b.updateMatrixWorld(),b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrix.elements[8]*=-1,b.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(b.matrixWorldInverse),d.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=b.projectionMatrix;b.isOrthographicCamera?(E.x=(Math.sign(d.x)+R.elements[8])/R.elements[0],E.y=(Math.sign(d.y)+R.elements[9])/R.elements[5],E.z=-S.far,E.w=1):(E.x=(Math.sign(d.x)+R.elements[8])/R.elements[0],E.y=(Math.sign(d.y)+R.elements[9])/R.elements[5],E.z=-1,E.w=(1+R.elements[10])/R.elements[14]),d.multiplyScalar(2/d.dot(E)),R.elements[2]=d.x,R.elements[6]=d.y,b.isOrthographicCamera?(R.elements[10]=d.z-a,R.elements[14]=d.w-1):(R.elements[10]=d.z+1-a,R.elements[14]=d.w),i.visible=!1;let B=g.getRenderTarget(),D=g.xr.enabled,P=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(w),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(_,b),g.xr.enabled=D,g.shadowMap.autoUpdate=P,g.setRenderTarget(B);let O=S.viewport;O!==void 0&&g.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=()=>{super.dispose(),w.dispose(),i.material.dispose()},this.getReflectionCamera=function(g){let _=this._reflectionCameras.get(g);return _===void 0&&(_=g.clone(),this._reflectionCameras.set(g,_)),_}}};vl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function B0(s){let e=new Fo(s),t=n=>{let r=new Jr,o=new ke(new zn(50,32,16),new vt({side:Xt,uniforms:{k:{value:n==="pad"?0:1}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 p; uniform float k; void main(){ float h = normalize(p).y;
        vec3 pad = mix(vec3(.05,.035,.12), vec3(.12,.07,.32), smoothstep(-.2,.15,h)); pad = mix(pad, vec3(.02,.015,.05), smoothstep(.2,1.,h));
        vec3 sp = mix(vec3(.10,.07,.30), vec3(0.), smoothstep(-.5,.2,h));
        gl_FragColor = vec4(mix(pad, sp, k), 1.); }`}));r.add(o);let a=(l,c,h,u,f,A,m)=>{let p=new ke(new ai(l,c),new Ii({color:new Re(A).multiplyScalar(m),side:jt}));p.position.set(h,u,f),p.lookAt(0,0,0),r.add(p)};return n==="pad"?(a(16,6,-22,8,30,"#ffe1bd",7),a(10,3,30,4,18,"#ffd2a0",4),a(3,40,34,10,-26,"#8c6dff",3),a(60,4,0,-6,0,"#ff8a3c",.25)):(a(10,10,40,12,10,"#fff4e6",6),a(80,10,0,-30,0,"#5b3fd6",1.2)),e.fromScene(r,.03).texture},i={pad:t("pad"),space:t("space")};return e.dispose(),i}function I0(s={}){let e=new Ut;e.name="pad";let t=Hg(),i=new pi({map:t.map,roughnessMap:t.rough,roughness:1,metalness:.05,envMapIntensity:1.4}),n=new ke(new ai(120,120),i);n.rotation.x=-Math.PI/2,n.position.y=wi,e.add(n);let r=new ke(new Ha(3e3,64),new pi({color:"#0d0b16",roughness:.85,metalness:0}));r.rotation.x=-Math.PI/2,r.position.y=wi-.05,e.add(r);let o=new pi({color:"#2b2935",roughness:.55,metalness:.75}),a=new pi({color:"#121118",roughness:.7,metalness:.4}),l=new Ut;[[0,-4.2,13,2.2],[0,4.2,13,2.2]].forEach(([U,Y,N,V])=>{let Z=new ke(new ti(N,1.4,V),a);Z.position.set(U,-2.6,Y),l.add(Z)}),[[-5.4,0],[5.4,0]].forEach(([U,Y])=>{let N=new ke(new ti(2.2,1.4,6.2),a);N.position.set(U,-2.6,Y),l.add(N)}),[[-5.5,-4.3],[5.5,-4.3],[-5.5,4.3],[5.5,4.3]].forEach(([U,Y])=>{let N=new ke(new ti(1.6,4,1.6),a);N.position.set(U,-5.2,Y),l.add(N)}),e.add(l);let c=new ke(new ai(8,40),new Ii({color:"#050407"}));c.rotation.x=-Math.PI/2,c.position.set(0,wi+.02,-12),e.add(c);let h=new Ut;h.position.set(10.5,wi,-3.5);let u=72,f=4.6,A=[],m=(U,Y,N=.22)=>A.push([U,Y,N]),p=[[-f/2,-f/2],[f/2,-f/2],[f/2,f/2],[-f/2,f/2]];p.forEach(([U,Y])=>m(new W(U,0,Y),new W(U,u,Y),.34));for(let U=0;U<u;U+=3.2)for(let Y=0;Y<4;Y++){let[N,V]=p[Y],[Z,K]=p[(Y+1)%4];m(new W(N,U,V),new W(Z,U,K)),m(new W(N,U,V),new W(Z,U+3.2,K),.14)}let d=new ti(1,1,1),M=new Na(d,o,A.length),v=new At,E=new Ei,x=new W(0,1,0);A.forEach(([U,Y,N],V)=>{let Z=Y.clone().sub(U),K=Z.length();E.setFromUnitVectors(x,Z.normalize()),v.compose(U.clone().add(Y).multiplyScalar(.5),E,new W(N,K,N)),M.setMatrixAt(V,v)}),h.add(M);let w=new Ii({color:new Re("#ffc46b").multiplyScalar(6),toneMapped:!1}),y=new Ii({color:new Re("#ff4d3a").multiplyScalar(8),toneMapped:!1});for(let U=6;U<u;U+=9.6)[[-f/2-.2,f/2+.2],[f/2+.2,f/2+.2]].forEach(([Y,N])=>{let V=new ke(new ti(.35,.18,.18),w);V.position.set(Y,U,N),h.add(V)});let g=new ke(new zn(.35,12,8),y);g.position.set(0,u+.6,0),h.add(g);let _=D0("TRON 3.0",{size:4.6,color:"#efe7ff",anchorX:"center"});_.material.color=new Re("#efe7ff").multiplyScalar(2.6),_.rotation.z=Math.PI/2,_.position.set(-f/2-.6,40,f/2+.5),_.rotation.y=-.35,h.add(_),e.add(h);let S=[];[[38.5,6.2],[52.5,4.4]].forEach(([U,Y])=>{let N=new Ut;N.position.set(10.5-f/2,wi+U,-3.5);let V=new ke(new ti(Y,1.1,1.6),o);V.position.x=-Y/2,N.add(V);let Z=new ke(new ti(.4,.15,.15),w);Z.position.set(-Y+.4,-.6,.82),N.add(Z),e.add(N),S.push(N)});let b=Vg(),L=[];[[-46,-40],[48,-36],[-70,-80],[76,-74]].forEach(([U,Y],N)=>{let V=new ke(new ti(.6,24,.6),a);V.position.set(U,wi+12,Y),e.add(V);let Z=new ke(new ti(3.2,1.4,.4),new Ii({color:new Re("#fff1dc").multiplyScalar(5),toneMapped:!1}));Z.position.set(U,wi+24.5,Y),Z.lookAt(0,20,0),e.add(Z);let K=new Fa(new _o({map:b,color:"#ffe8cc",transparent:!0,depthWrite:!1,blending:zi,opacity:.85}));K.position.copy(Z.position),K.scale.setScalar(N<2?5:3.5),e.add(K),L.push(K)});let R=900,B=new Float32Array(R*3),D=new Float32Array(R*3);for(let U=0;U<R;U++){let Y=-.9+Math.random()*3.6+Math.PI*.5,N=1300+Math.random()*500;B.set([Math.cos(Y)*N,wi+.5+Math.random()*(Math.random()<.08?14:2),-Math.sin(Y)*N],U*3);let V=Math.random()<.7;D.set(V?[1,.72,.42]:[.75,.7,1],U*3)}let P=new Zt;P.setAttribute("position",new Oi(B,3)),P.setAttribute("color",new Oi(D,3));let O=new La(P,new yo({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:zi,fog:!1}));e.add(O),n.receiveShadow=!0;let H=(U,Y)=>new vt({transparent:!0,depthWrite:!1,blending:zi,side:jt,fog:!1,uniforms:{uC:{value:new Re(U)},uI:{value:Y},uO:{value:1}},vertexShader:"varying float vY; varying vec3 vN, vV; void main(){ vY = -position.y; vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 uC; uniform float uI, uO; varying float vY; varying vec3 vN, vV; void main(){ float f = pow(abs(dot(vN,vV)), 2.2); float l = smoothstep(0.,.05,vY) * (1.-smoothstep(.15,1.,vY)); float a = f*l*uI*uO; gl_FragColor = vec4(uC*a, a); }"}),j=[],G=(U,Y,N,V,Z)=>{let K=U.distanceTo(Y),q=new oi(.4,N,1,40,1,!0);q.translate(0,-.5,0);let de=new ke(q,H(V,Z));de.position.copy(U),de.scale.set(1,K,1),de.quaternion.setFromUnitVectors(new W(0,-1,0),Y.clone().sub(U).normalize()),de.renderOrder=4,e.add(de);let Be={m:de,from:U.clone(),len:K};return j.push(Be),Be};[[-46,-40],[48,-36]].forEach(([U,Y])=>G(new W(U,wi+24.5,Y),new W(0,26,0),9,"#ffe2c2",.14));let z=[G(new W(-60,wi+1,-40),new W(-20,400,-120),26,"#cfc4ff",.16),G(new W(70,wi+1,-30),new W(30,420,-140),26,"#cfc4ff",.16)],I=null;return s.reflect&&(I=new vl(new ai(120,120),{textureWidth:s.reflect,textureHeight:s.reflect,clipBias:.003,shader:{name:"WetPad",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tMask:{value:t.rough},uI:{value:.55}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUvR; varying vec2 vUv; void main(){ vUv = uv; vUvR = textureMatrix*vec4(position,1.); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse, tMask; uniform float uI; varying vec4 vUvR; varying vec2 vUv;
          float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
          void main(){ float m = 1. - texture2D(tMask, vUv).r; m = smoothstep(.35,.85,m);
            vec4 uvr = vUvR; uvr.xy += (vec2(h(floor(vUv*900.)), h(floor(vUv*900.)+3.)) - .5) * 1.4;
            vec3 r = texture2DProj(tDiffuse, uvr).rgb; float edge = 1. - smoothstep(.35,.5,length(vUv-.5));
            gl_FragColor = vec4(r * uI * (0.25 + m*.75) * edge, 1.); }`}}),I.material.transparent=!0,I.material.blending=zi,I.material.depthWrite=!1,I.rotation.x=-Math.PI/2,I.position.y=wi+.03,e.add(I)),{group:e,arms:S,sign:_,tower:h,padMat:i,flares:L,beams:j,search:z,mirror:I}}var wi,U0=Mt(()=>{ui();pl();R0();id();wi=-7.2});function nd({radius:s=.6,length:e=18,core:t=!0}={}){let i=new oi(1,1,1,48,64,!0);i.translate(0,-.5,0);let n=new vt({transparent:!0,depthWrite:!1,blending:zi,side:jt,toneMapped:!1,uniforms:{uT:{value:0},uP:{value:0},uLen:{value:e},uR:{value:s},uVac:{value:0},uSeed:{value:Math.random()*10}},vertexShader:`uniform float uLen, uR, uVac, uP, uT, uSeed; varying float vY; varying vec3 vN, vV;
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
        gl_FragColor = vec4(c * I * 1.25, I); }`}),r=new ke(i,n);return r.frustumCulled=!1,r.renderOrder=5,r}function F0(s=2600,e=0,t="#c8b8f0"){let i=new vt({transparent:!0,depthWrite:!1,side:jt,uniforms:{uT:{value:0},uSeed:{value:e},uTint:{value:new Re(t)},uO:{value:1},uSun:{value:.6}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float uT, uSeed, uO, uSun; uniform vec3 uTint;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*n(p); p=p*2.02+vec2(1.7,9.2); a*=.5; } return s; }
      void main(){ vec2 p = vW.xz * .0028 + uSeed; float c = fb(p + vec2(uT*.004, 0.));
        float d = smoothstep(.42, .78, c); float edge = 1. - smoothstep(.35, .5, length(vUv-.5));
        vec3 col = mix(uTint*.35, uTint*1.15, smoothstep(.45,.95,c) * uSun);
        gl_FragColor = vec4(col, d * edge * uO); }`}),n=new ke(new ai(s,s,1,1),i);return n.rotation.x=-Math.PI/2,n.renderOrder=3,n}function P0(){let s=new oi(2.2,5.5,9,64,8,!0),e=new vt({transparent:!0,depthWrite:!1,side:jt,uniforms:{uO:{value:0},uT:{value:0}},vertexShader:"varying vec3 vN, vV; varying float vY; void main(){ vY = position.y; vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*mv; }",fragmentShader:`varying vec3 vN, vV; varying float vY; uniform float uO, uT; void main(){
      float rim = pow(1.-abs(dot(vN,vV)), 1.6); float band = smoothstep(-4.5,-1.5,vY) * (1.-smoothstep(1.,4.5,vY));
      float n = .6 + .4*sin(vY*3. + uT*30.);
      gl_FragColor = vec4(vec3(.92,.9,1.), rim * band * n * uO * .85); }`});return new ke(s,e)}var su,N0=Mt(()=>{ui();pl();su=class{constructor(e=320){this.max=e,this.n=0,this.p=[];let t=new ai(1,1),i=new ys;i.index=t.index,i.attributes.position=t.attributes.position,i.attributes.uv=t.attributes.uv,this.aPos=new tr(new Float32Array(e*3),3).setUsage(hl),this.aSz=new tr(new Float32Array(e*4),4).setUsage(hl),i.setAttribute("iPos",this.aPos),i.setAttribute("iSz",this.aSz),i.instanceCount=0,this.mat=new vt({transparent:!0,depthWrite:!1,uniforms:{uTex:{value:Qg()},uFire:{value:new W},uFireI:{value:0},uAmb:{value:new Re("#6a6182")},uKey:{value:new Re("#e6d6c6")}},vertexShader:`attribute vec3 iPos; attribute vec4 iSz; varying vec2 vUv; varying float vA, vHeat; varying vec3 vW;
        void main(){ vUv = uv; vA = iSz.y; vHeat = iSz.w; float c = cos(iSz.z), s = sin(iSz.z);
          vec2 q = mat2(c,-s,s,c) * position.xy * iSz.x;
          vec4 mv = modelViewMatrix * vec4(iPos,1.); mv.xy += q; vW = iPos; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uTex; uniform vec3 uFire, uAmb, uKey; uniform float uFireI; varying vec2 vUv; varying float vA, vHeat; varying vec3 vW;
        void main(){ float a = texture2D(uTex, vUv).a * vA; if (a < .003) discard;
          float d = length(vW - uFire); float fire = uFireI / (1. + d*d*.0025);
          vec3 col = uAmb * .9 + uKey * .35 + vec3(1.,.46,.16) * (fire * .9 + vHeat * .9);
          gl_FragColor = vec4(col, a); }`}),this.mesh=new ke(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.geo=i}emit(e){this.p.length>=this.max&&this.p.shift(),this.p.push(Object.assign({t:0,r:Math.random(),rot:Math.random()*6.28,spin:(Math.random()-.5)*.4,heat:0,drag:.6,lift:.4},e))}update(e,t=-1e9){let i=this.aPos.array,n=this.aSz.array,r=[];this.time=(this.time||0)+e;let o=this.time;for(let a of this.p){if(a.t+=e,a.t>a.life)continue;r.push(a);let l=a.size*.22;a.vx+=Math.sin(a.y*.07+o*.9+a.r*3)*l*e,a.vz+=Math.cos(a.x*.06+o*.7+a.r*5)*l*e,a.vy+=Math.sin(a.x*.05+a.z*.05+o*.6)*l*.4*e;let c=Math.pow(a.drag,e);a.vx*=c,a.vy=a.vy*c+a.lift*e,a.vz*=c,a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.y<t+a.size*.25&&(a.y=t+a.size*.25,a.vy=Math.abs(a.vy)*.2),a.size+=a.grow*e,a.rot+=a.spin*e,a.heat*=Math.pow(.25,e)}this.p=r,r.forEach((a,l)=>{let c=a.t/a.life,h=a.alpha*Math.min(1,c*5)*Math.pow(1-c,1.5);i[l*3]=a.x,i[l*3+1]=a.y,i[l*3+2]=a.z,n[l*4]=a.size,n[l*4+1]=h,n[l*4+2]=a.rot,n[l*4+3]=a.heat}),this.geo.instanceCount=r.length,this.aPos.needsUpdate=this.aSz.needsUpdate=!0}clear(){this.p=[],this.geo.instanceCount=0}}});var Go,rd=Mt(()=>{Go={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Ho,sd=Mt(()=>{ui();Lo();Ho=class extends pn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dn.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ts(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var xl,ou,L0=Mt(()=>{Lo();xl=class extends pn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},ou=class extends pn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var au,O0=Mt(()=>{ui();rd();sd();L0();au=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ie);this._width=i.width,this._height=i.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ho(Go),this.copyPass.material.blending=Er,this.timer=new ja}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xl!==void 0&&(o instanceof xl?i=!0:o instanceof ou&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var z0,k0=Mt(()=>{ui();z0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Re(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Qo,G0=Mt(()=>{ui();Lo();rd();k0();Qo=class s extends pn{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new Re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,o,{type:li,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new qt(r,o,{type:li,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new qt(r,o,{type:li,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=z0;this.highPassUniforms=dn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dn.clone(Go.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:Go.vertexShader,fragmentShader:Go.fragmentShader,premultipliedAlpha:!0,blending:zi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Re,this._oldClearAlpha=1,this._basic=new Ii,this._fsQuad=new ts(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),r.push(c)}return new vt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qo.BlurDirectionX=new Ie(1,0);Qo.BlurDirectionY=new Ie(0,1)});var _l,H0=Mt(()=>{_l={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var lu,Q0=Mt(()=>{ui();Lo();H0();lu=class extends pn{constructor(){super(),this.isOutputPass=!0,this.uniforms=dn.clone(_l.uniforms),this.material=new wo({name:_l.name,uniforms:this.uniforms,vertexShader:_l.vertexShader,fragmentShader:_l.fragmentShader}),this._fsQuad=new ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ka?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ts?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===el?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$a&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function V0(s,e,t,{bloom:i=!0,half:n=!1,farScene:r=null,farCamera:o=null}={}){let a=s.getSize(new Ie),l=new au(s);if(r){l.addPass(new Oo(r,o));let u=new Oo(e,t);u.clear=!1,u.clearDepth=!0,l.addPass(u)}else l.addPass(new Oo(e,t));let c=null;i&&(c=new Qo(new Ie(a.x/(n?2:1),a.y/(n?2:1)),.85,.65,.82),l.addPass(c)),l.addPass(new lu);let h=new Ho(QS);return l.addPass(h),{composer:l,bloom:c,final:h.uniforms,setSize(u,f,A){l.setPixelRatio(A),l.setSize(u,f),h.uniforms.uRes.value.set(u*A,f*A),c&&c.resolution.set(u/(n?2:1),f/(n?2:1))}}}var QS,Y0=Mt(()=>{ui();O0();Ng();G0();Q0();sd();QS={uniforms:{tDiffuse:{value:null},uT:{value:0},uRes:{value:new Ie(1,1)},uGrain:{value:.05},uVig:{value:.85},uCA:{value:.0015},uHeat:{value:0},uHeatA:{value:new Ie(.5,.5)},uHeatB:{value:new Ie(.5,.1)},uSmoke:{value:0},uSmokeCol:{value:new Re("#a69cbc")},uVeil:{value:0},uFlash:{value:0},uFlashCol:{value:new Re("#fff1d8")},uFocus:{value:0},uShake:{value:new Ie},uSunPos:{value:new Ie(.5,.5)},uSunI:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uT, uGrain, uVig, uCA, uHeat, uSmoke, uVeil, uFlash, uFocus, uSunI; uniform vec2 uRes, uHeatA, uHeatB, uShake, uSunPos; uniform vec3 uSmokeCol, uFlashCol; varying vec2 vUv;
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
      gl_FragColor = vec4(col, 1.); }`}});async function J0(s,e){let t=new Ut,[i,n,r]=await Promise.all([cu(e.day),cu(e.night),cu(e.brc,!1)]),o={uSun:{value:new W(1,0,0)},uCam:{value:new W},uRp:{value:El},uRa:{value:W0},uDensity:{value:.0016},uT:{value:0},uExposure:{value:1}},a=new vt({uniforms:Object.assign({tDay:{value:i},tNight:{value:n},tBrc:{value:r}},o),vertexShader:"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:od+`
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
        gl_FragColor = vec4(col * uExposure, 1.); }`}),l=new ke(new zn(El,256,160),a);t.add(l);let c=new vt({transparent:!0,depthWrite:!1,uniforms:Object.assign({tBrc:{value:r}},o),vertexShader:"varying vec2 vUv; varying vec3 vW, vN; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:od+`uniform sampler2D tBrc; uniform float uT, uExposure; varying vec2 vUv; varying vec3 vW, vN;
      void main(){ float c = texture2D(tBrc, vUv + vec2(uT * .0004, 0.)).b; float det = fbm3(vW * .045) * .55 + fbm3(vW * .16) * .45; c = smoothstep(.22, .9, c * (.55 + det * .9));
        float NL = dot(normalize(vN), uSun); float lit = smoothstep(-.12, .3, NL);
        vec3 col = mix(vec3(1.,.5,.28), vec3(1.), smoothstep(.0, .35, NL)) * lit * .82 + vec3(.02,.02,.05);
        gl_FragColor = vec4(col * uExposure, c * .9 * (.25 + .75 * lit)); }`}),h=new ke(new zn(El+9,256,160),c);t.add(h);let u=new vt({transparent:!0,depthWrite:!1,blending:zi,side:kn,uniforms:o,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:od+`uniform float uExposure; varying vec3 vW; void main(){ vec3 rd = normalize(vW - uCam); vec4 a = atmosphere(uCam, rd);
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
      gl_FragColor = vec4((a.rgb * .7 + glow) * overDisc * uExposure, 1.); }`}),f=new ke(new zn(W0,256,160),u);t.add(f);let A=(w,y)=>{let g=(90-w)*Math.PI/180,_=(y/360+.5)*Math.PI*2;return new W(-Math.cos(_)*Math.sin(g),Math.cos(g),Math.sin(_)*Math.sin(g))},m=A(20.5,79),p=A(20.5,80).sub(m).normalize(),d=new Ei().setFromUnitVectors(m,new W(0,1,0)),M=p.applyQuaternion(d);M.y=0,M.normalize();let E=new Ei().setFromUnitVectors(M,new W(0,0,-1)).multiply(d);l.quaternion.copy(E),h.quaternion.copy(E);let x=E.clone();return{group:t,U:o,earth:l,clouds:h,atmo:f,baseQ:x,setInside(w){u.side=w?Xt:kn}}}async function X0(s){let e=await cu(s.sky),t=new vt({depthWrite:!1,side:Xt,uniforms:{tSky:{value:e},uI:{value:1},uTwilight:{value:0},uSunUp:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`uniform sampler2D tSky; uniform float uI, uTwilight; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); vec2 uv = vec2(atan(d.z, d.x) / 6.2831853 + .5, asin(clamp(d.y,-1.,1.)) / 3.14159265 + .5);
        vec3 s = pow(texture2D(tSky, uv).rgb, vec3(2.2)) * 1.6;
        s = mix(s, s * vec3(.85,.8,1.1), .5);                                        // grade the sky toward the brand violet
        float h = d.y;                                                               // ground twilight (only on the pad)
        vec3 zen = vec3(.006,.005,.024), mid = vec3(.03,.018,.10), hor = vec3(.20,.075,.36), band = vec3(.95,.42,.22);
        vec3 tw = mix(hor, mid, smoothstep(0.,.22,h)); tw = mix(tw, zen, smoothstep(.18,.85,h)); tw += band * exp(-abs(h+.012)*55.) * .32;
        tw = mix(tw, hor*.4, smoothstep(0.,-.04,h));
        vec3 col = mix(s * uI, tw + s * uI * .35 * smoothstep(.05, .5, h), uTwilight);
        gl_FragColor = vec4(col, 1.); }`}),i=new ke(new zn(1,64,32),t);return i.frustumCulled=!1,i.renderOrder=-10,i.scale.setScalar(5e5),i.rotation.set(.6,.2,-.9),{mesh:i,mat:t}}function j0(){let s=new vt({transparent:!0,depthWrite:!1,depthTest:!0,blending:zi,uniforms:{uI:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uI; varying vec2 vUv; void main(){ float r = length(vUv - .5) * 2.; float core = smoothstep(.09,.07,r) * 40.;
      float corona = exp(-r * 7.) * 6. + exp(-r * 2.2) * .5; vec3 c = vec3(1.,.95,.86) * (core + corona); gl_FragColor = vec4(c * uI, 1.); }`}),e=new ke(new ai(1,1),s);return e.frustumCulled=!1,e.renderOrder=-5,{mesh:e,mat:s}}var El,W0,cu,od,K0=Mt(()=>{ui();El=6371,W0=6466,cu=(s,e=!0)=>new Promise(t=>{let i=new Image;i.onload=()=>{let n=new si(i);n.needsUpdate=!0,e&&(n.colorSpace=ri),n.anisotropy=8,n.wrapS=qn,t(n)},i.onerror=()=>t(null),i.src=s}),od=`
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
  }`});function hu(s){let e=s.map(n=>{let r=new W(Math.sin(n.az)*Math.cos(n.el)*n.dist,Math.sin(n.el)*n.dist,Math.cos(n.az)*Math.cos(n.el)*n.dist).add(n.pivot),o=n.look.clone();o.x-=Math.cos(n.az)*n.so,o.z+=Math.sin(n.az)*n.so;let a=o.sub(r).normalize();return{s:n.s,px:n.pivot.x,py:n.pivot.y,pz:n.pivot.z,az:n.az,el:n.el,ld:Math.log(n.dist),dx:a.x,dy:a.y,dz:a.z,fov:n.fov,roll:n.roll}});for(let n=1;n<e.length;n++){for(;e[n].az-e[n-1].az>Math.PI;)e[n].az-=Math.PI*2;for(;e[n].az-e[n-1].az<-Math.PI;)e[n].az+=Math.PI*2}let t=e.length,i={};for(let n of $0){let r=new Array(t).fill(0);for(let o=1;o<t-1;o++){let a=e[o].s-e[o-1].s,l=e[o+1].s-e[o].s,c=(e[o][n]-e[o-1][n])/a,h=(e[o+1][n]-e[o][n])/l;r[o]=c*h<=0?0:3*(a+l)/((2*l+a)/c+(l+2*a)/h)}i[n]=r}return{pts:e,tan:i}}function YS(s,e,t){let i=s.pts,n=i.length,r=0;if(e<=i[0].s)r=0;else if(e>=i[n-1].s)r=n-2;else for(;r<n-2&&e>i[r+1].s;)r++;let o=i[r],a=i[r+1],l=a.s-o.s,c=mn((e-o.s)/l,0,1),h=c*c,u=h*c,f=2*u-3*h+1,A=u-2*h+c,m=-2*u+3*h,p=u-h;for(let v of $0)ki[v]=f*o[v]+A*l*s.tan[v][r]+m*a[v]+p*l*s.tan[v][r+1];let d=Math.exp(ki.ld);t.pivot.set(ki.px,ki.py,ki.pz),t.pos.set(Math.sin(ki.az)*Math.cos(ki.el)*d,Math.sin(ki.el)*d,Math.cos(ki.az)*Math.cos(ki.el)*d).add(t.pivot);let M=WS.set(ki.dx,ki.dy,ki.dz).normalize();return t.look.copy(t.pos).addScaledVector(M,Math.max(50,d)),t.fov=ki.fov,t.roll=ki.roll,t}var mn,yl,$i,It,VS,dt,Qn,ce,Tt,q0,Z0,$0,ki,WS,uu,eM=Mt(()=>{ui();Jg();id();U0();N0();Y0();K0();mn=(s,e,t)=>s<e?e:s>t?t:s,yl=s=>mn(s,0,1),$i=(s,e,t)=>s+(e-s)*t,It=s=>(s=yl(s),s*s*(3-2*s)),VS=s=>(s=yl(s),s*s*s*(s*(s*6-15)+10)),dt=(s,e,t)=>yl((s-e)/(t-e)),Qn=(s,e,t,i,n)=>It(dt(s,e,t))*(1-It(dt(s,i,n))),ce={dolly:.55,macro:.95,dim:1.3,ignite:1.86,release:2.02,cut:2.68,mission:3.3,turn:3.6,who:4.15,seats:5.05,plan:5.87,sunrise:6.12,prizes:6.77,finale:7.42,flare:7.87,end:8.12},Tt=(s,e,t,i,n,r,o,a=0,l=0)=>({s,pivot:new W(...e),az:t,el:i,dist:n,look:new W(...r),fov:o,so:a,roll:l}),q0=s=>[Tt(0,[0,1,0],s?.1:.38,s?.04:.05,s?215:96,s?[0,44,8]:[-14,15.5,6],s?44:34),Tt(.24,[0,1,0],s?.09:.33,s?.04:.045,s?200:86,s?[0,40,8]:[-12,14.5,6],s?44:35),Tt(.58,[0,-3.5,0],.08,0,s?40:32,[0,6,0],s?52:44),Tt(.96,[0,15.5,0],.78,.03,10.5,[0,15.5,0],34,0,.03),Tt(1.18,[0,24,0],.9,.05,11.5,[0,25.5,0],34,0,.02),Tt(1.46,[0,10,0],.32,-.02,s?110:82,[0,26,0],s?44:36,s?0:-6),Tt(1.66,[0,8,0],.4,-.03,s?96:70,[0,22,0],s?44:37,s?0:-4),Tt(1.86,[0,-3,0],.56,-.06,s?44:36,[0,5,0],s?48:40),Tt(2.04,[0,-3,0],.6,-.06,s?54:44,[0,7,0],s?48:40),Tt(2.24,[0,6,0],.22,-.02,s?190:140,[0,30,0],s?46:36),Tt(2.68,[0,12,0],.2,-.01,s?200:150,[0,34,0],s?50:40)],Z0=s=>[Tt(2.68,[0,24,0],3,-.35,s?120:92,[0,34,0],s?50:40),Tt(2.98,[0,24,0],2.85,-.18,s?170:130,[0,36,0],s?48:39,s?0:40),Tt(3.3,[0,24,0],2.55,.02,s?420:320,[0,40,0],s?46:38,s?0:135),Tt(3.52,[0,24,0],2.45,.04,s?440:340,[0,42,0],s?46:38,s?0:135),Tt(3.8,[0,0,-10],2.2,.25,s?120:92,[0,0,-14],s?46:38),Tt(4.15,[0,0,-10],1.62,.12,s?130:84,[0,s?-62:-14,-10],s?46:38,s?0:-34),Tt(4.48,[0,0,-10],1.45,.1,s?132:88,[0,s?-62:-14,-10],s?46:38,s?0:-34),Tt(4.72,[0,0,-20],1.5,-.08,s?200:118,[0,s?46:26,s?-108:-114],s?46:38,0,-.05),Tt(4.86,[0,0,-26],1.42,-.18,s?236:132,[0,s?90:48,s?-100:-106],s?46:38,0,-.13),Tt(5.05,[0,0,-26],1.32,-.2,s?240:136,[0,s?68:38,s?-38:-42],s?46:38,0,-.15),Tt(5.26,[0,0,-26],1.16,-.16,s?244:142,[0,s?50:31,-16],s?46:38,0,-.12),Tt(5.67,[0,0,-6],.6,.04,s?330:240,[s?-190:-225,s?14:16,-260],s?48:40,0,-.04),Tt(5.95,[0,0,0],0,.05,s?520:360,[0,-120,-900],s?50:42),Tt(6.17,[0,0,0],.12,.045,s?540:380,[0,-110,-900],s?50:42),Tt(6.49,[0,0,-40],1.2,.16,s?200:150,[0,-6,-44],s?46:38,s?0:14),Tt(6.82,[0,0,-52],2.05,.3,s?52:40,[0,0,-52],34,s?0:15),Tt(7.07,[0,0,-52],2.2,.22,s?58:46,[0,0,-52],34,s?0:15),Tt(7.31,[0,0,-30],1.3,.26,s?190:150,[0,-10,-40],s?48:40),Tt(7.67,[0,0,-24],.7,.14,s?130:96,[0,-60,-900],s?50:42),Tt(8.12,[0,0,-24],.5,.12,s?130:96,[0,-60,-900],s?50:42)],$0=["px","py","pz","az","el","ld","dx","dy","dz","fov","roll"];ki={};WS=new W,uu=class{constructor(e,{quality:t="high",tex:i,onReady:n}={}){this.q=t,this.mob=innerWidth<900;let r=this.renderer=new Wh({canvas:e,antialias:t!=="low",powerPreference:"high-performance",stencil:!1});r.toneMapping=Ts,r.toneMappingExposure=.95,r.outputColorSpace=ri,r.shadowMap.enabled=t!=="low",r.shadowMap.type=ws,this.far=new Jr,this.farCam=new _i(36,1,.5,2e6),this.sun=j0(),this.far.add(this.sun.mesh),this.scene=new Jr,this.scene.fog=new Ra("#2a1650",.0019),this.camera=new _i(34,1,.5,3e4),this.env=B0(r),this.scene.environment=this.env.pad,this.hemi=new Ya("#5a46b8","#07050d",.32),this.scene.add(this.hemi),this.key=new Co("#ffe0bd",3.2),this.key.position.set(-70,46,52),this.key.target.position.set(0,20,0),this.scene.add(this.key,this.key.target),this.key.castShadow=t!=="low";let o=this.key.shadow.camera;o.left=-34,o.right=34,o.top=70,o.bottom=-16,o.near=10,o.far=220,this.key.shadow.mapSize.set(t==="high"?2048:1024,t==="high"?2048:1024),this.key.shadow.bias=-4e-4,this.key.shadow.normalBias=.04,this.rim=new Co("#8f73ff",1.4),this.rim.position.set(50,30,-60),this.scene.add(this.rim),this.fire=new Xa("#ff8a3d",0,300,1.6),this.scene.add(this.fire),this.act1=new Ut,this.scene.add(this.act1),this.pad=I0({reflect:t==="high"?1024:t==="mid"?512:0}),this.act1.add(this.pad.group),this.word=new ru("HACKATHON",{size:this.mob?6.2:7.2,depth:.5,layers:t==="low"?10:20,glow:.22}),this.word.group.position.set(this.mob?0:-9,wi+.05,24),this.word.group.rotation.y=this.mob?.04:.2,this.act1.add(this.word.group),this.act2=new Ut,this.act2.visible=!1,this.scene.add(this.act2),this.clouds=[0,1,2,3].map(a=>{let l=F0(4200,a*13.7,a%2?"#f2c7b0":"#d9b6c8");return this.act2.add(l),l}),this.rocket=new Kh,this.scene.add(this.rocket.root),this.plumes={core:nd({radius:1.15,length:46}),b:[0,1,2,3].map(()=>nd({radius:.6,length:30}))},this.plumes.core.position.y=-1.7,this.rocket.core.add(this.plumes.core),this.plumes.b.forEach((a,l)=>{a.position.y=-1.85,this.rocket.boosters[l].g.add(a)}),this.cone=P0(),this.cone.position.y=33,this.rocket.core.add(this.cone),this.smoke=new su(t==="low"?160:t==="mid"?260:420),this.scene.add(this.smoke.mesh),this.post=V0(r,this.scene,this.camera,{bloom:!0,half:t!=="high",farScene:this.far,farCamera:this.farCam}),this.cam={pivot:new W,pos:new W,look:new W,fov:34,roll:0},this.s=0,this.sS=0,this.vel=0,this.time=0,this.mx=0,this.my=0,this.mxs=0,this.mys=0,this.acc={vent:0,smoke:0,steam:0,spark:0},this.lastSep=[0,0,0,0],this.lastFair=0,this.v=[new W,new W,new W,new W],this.q=t,this.sunDir=new W(0,0,1),this._dq=new Ei,this._ax=new W(1,0,0),this.shots1=hu(q0(this.mob)),this.shots2=hu(Z0(this.mob)),this.ready=(async()=>{let[a,l]=await Promise.all([J0(r,i),X0(i)]);this.planet=a,this.sky=l,this.far.add(l.mesh,a.group),await this.word.ready,n&&n()})(),this.resize()}resize(){let e=innerWidth,t=innerHeight,i=e<900,n=Math.min(devicePixelRatio||1,this.q==="high"?1.75:this.q==="mid"?1.35:1);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=this.farCam.aspect=e/t,this.camera.updateProjectionMatrix(),this.farCam.updateProjectionMatrix(),this.post.setSize(e,t,n),i!==this.mob&&(this.mob=i,this.shots1=hu(q0(i)),this.shots2=hu(Z0(i)))}degrade(){this.pad.mirror&&(this.pad.mirror.visible=!1,this.pad.mirror=null),this.renderer.shadowMap.enabled=!1,this.key.castShadow=!1;let e=Math.max(.75,this.renderer.getPixelRatio()-.25);this.renderer.setPixelRatio(e),this.post.setSize(innerWidth,innerHeight,e)}setScroll(e){this.s=e}setSmoothing(e){this.smooth=e}setPointer(e,t){this.mx=e,this.my=t}project(e,t){let i=this.v[3].copy(e).project(this.camera);return t.x=(i.x+1)/2*innerWidth,t.y=(1-i.y)/2*innerHeight,t.z=i.z,t}sunAt(e,t){let i=e<ce.cut?-.12:e<ce.turn+.3?$i(.02,-.5,It(dt(e,ce.cut+.3,ce.turn+.3))):0;if(e<ce.turn+.3)return t.set(0,Math.sin(i),Math.cos(i)).normalize();let n=$i(-.62,-.12,It(dt(e,ce.plan-.2,ce.flare+.2)));return t.set(0,Math.sin(n),-Math.cos(n)).normalize()}update(e){e=Math.min(e,.05),this.time+=e;let t=this.time,i=this.mob,n=this.sS;this.sS=this.smooth?this.sS+(this.s-this.sS)*(1-Math.exp(-e/.07)):this.s;let r=this.sS,o=(r-n)/Math.max(e,.001);this.vel=$i(this.vel,o,1-Math.exp(-e/.15));let a=mn(Math.abs(this.vel)/2.2,0,1);this.mxs+=(this.mx-this.mxs)*(1-Math.exp(-e/.4)),this.mys+=(this.my-this.mys)*(1-Math.exp(-e/.4));let l=r>=ce.cut;this.act1.visible=!l,this.act2.visible=l,l!==this.lastAct&&(this.smoke.clear(),this.lastAct=l);let c=this.post.final,h=this.rocket,[u,f,A]=this.v;YS(l?this.shots2:this.shots1,r,this.cam);let m=this.cam;if(!l&&r>ce.release){let z=dt(r,ce.release,ce.cut),I=360*Math.pow(z,2.3)+12;m.look.y=$i(m.look.y,I,It(dt(r,ce.release+.12,ce.release+.5))*.8)}let p=1-.6*dt(r,0,.6),d=l?0:Qn(r,ce.ignite,ce.release,ce.release+.3,ce.cut)*.55,M=(Math.sin(t*31)+Math.sin(t*57+1)*.6)*.4*d,v=(Math.sin(t*37+2)+Math.sin(t*71)*.6)*.4*d;m.pos.x+=this.mxs*2.6*p+M*.25,m.pos.y+=-this.mys*1.2*p+v*.25;let E=this.camera;E.position.copy(m.pos),E.lookAt(m.look),E.rotateZ(m.roll);let x=E.position.distanceTo(m.look);E.near=mn(x*.006,.25,40),E.far=6e4,(E.fov!==m.fov||this._n!==E.near)&&(E.fov=m.fov,this._n=E.near,E.updateProjectionMatrix());let w=It(dt(r,ce.ignite,ce.ignite+.08)),y=It(dt(r,ce.ignite+.04,ce.release));if(l){let z=It(dt(r,ce.mission+.1,ce.who-.1))*Math.PI/2;h.root.position.set(0,0,0);let I=VS(dt(r,ce.seats-.2,ce.seats+.55))*Math.PI*2;h.root.rotation.set(-z,I+Math.sin(t*.2)*.01,Math.sin(t*.27)*.006);let U=dt(r,ce.finale+.05,ce.flare);if(U>0){let Y=Math.pow(U,3.2);h.root.position.set(0,-50*Y,-4200*Y)}}else{let z=dt(r,ce.release,ce.cut);h.root.position.set(Math.sin(z*2)*z*2,360*Math.pow(z,2.3),0);let I=Math.max(0,r-ce.release);h.root.rotation.set(Math.sin(I*38)*.006*Math.exp(-I*7),z*.18,-z*.02+Math.sin(I*29+1)*.005*Math.exp(-I*6))}h.root.visible=!(l&&r>ce.flare+.02);let g=[ce.turn+.15,ce.who+.1,ce.plan-.15,ce.prizes-.25];g.forEach((z,I)=>{let U=l?Math.max(0,(r-z)/.5):0;h.setSeparation(I,Math.min(U,1.7)),U>.02&&this.lastSep[I]<=.02&&this.vel>0&&this.puff(I),this.lastSep[I]=U});let _=l?It(dt(r,ce.prizes-.32,ce.prizes+.05))+dt(r,ce.prizes+.1,ce.finale-.05)*1.3:0;h.setFairing(_),_>.02&&this.lastFair<=.02&&this.vel>0&&this.puff("fairing"),this.lastFair=_,h.payload.visible=_>.01||r>ce.finale,h.setPrizeGlow(.12);let S=l?r>ce.finale?$i(.7,1.3,It(dt(r,ce.finale,ce.finale+.25))):.62:w;l&&(S+=Qn(r,ce.seats-.24,ce.seats-.04,ce.seats+.2,ce.seats+.55)*.55-Qn(r,ce.seats-.42,ce.seats-.3,ce.seats-.28,ce.seats-.18)*.22),S+=a*.3;let b=l?0:Qn(r,ce.dim+.32,ce.ignite-.06,ce.ignite,ce.ignite+.05)*.18,L=[0,1,2,3].map(z=>l?Math.max(0,1-Math.max(0,(r-g[z])/.5)*5)*.9:y);h.setThrust(Math.max(S,b),L,t);let R=l?It(dt(r,ce.cut+.2,ce.turn)):0,B=(z,I,U)=>{let Y=z.material.uniforms;Y.uT.value=t,Y.uP.value=I,Y.uVac.value=R,Y.uLen.value=U,z.visible=I>.01};B(this.plumes.core,mn(S,0,1.4),(l?60:46)*(1+a*.5)*(r>ce.finale?1.6:1)),this.plumes.b.forEach((z,I)=>B(z,mn(L[I],0,1.3),30*(1+a*.4))),this.cone.material.uniforms.uO.value=l?Qn(r,ce.cut+.12,ce.cut+.22,ce.cut+.38,ce.cut+.5):0,this.cone.material.uniforms.uT.value=t,h.nozzle("core",u),this.fire.position.copy(u).add(f.set(0,-4,0)),this.fire.intensity=(l?400:2600)*mn(S,0,1.4)*(.92+.08*Math.sin(t*37))+b*600,this.smoke.mat.uniforms.uFire.value.copy(this.fire.position),this.smoke.mat.uniforms.uFireI.value=mn(S,0,1.4)*(l?.2:1);let D=this.sunAt(r,this.sunDir),P=l?$i(3,400,Math.pow(It(dt(r,ce.cut,ce.who)),1.4)):.002,O=this.farCam;if(O.quaternion.copy(E.quaternion),O.fov=E.fov,O.updateProjectionMatrix(),O.position.set(E.position.x/1e3,El+P+E.position.y/1e3,E.position.z/1e3),this.planet){let z=this.planet.U;z.uSun.value.copy(D),z.uCam.value.copy(O.position),z.uT.value=t,this.planet.group.visible=l,this.planet.setInside(P<95);let I=l?1-It(dt(r,ce.sunrise-.15,ce.flare)):0;z.uExposure.value=$i(1,1.5,I*It(dt(r,ce.turn,ce.who)));let U=.87*dt(r,ce.who+.35,ce.plan-.2),Y=Math.max(0,r-ce.cut-U)*.011+t*3e-5;this.planet.earth.quaternion.copy(this._dq.setFromAxisAngle(this._ax,Y)).multiply(this.planet.baseQ),this.planet.clouds.quaternion.copy(this.planet.earth.quaternion),this.sky.mesh.position.copy(O.position),this.sky.mat.uniforms.uTwilight.value=l?1-It(dt(r,ce.cut,ce.mission+.2)):1,this.sky.mat.uniforms.uI.value=l?$i(.6,1,It(dt(r,ce.mission,ce.who)))*(1-.85*It(dt(r,ce.flare-.3,ce.flare+.4)))*(1+1.8*Qn(r,ce.seats-.45,ce.seats-.1,ce.seats+.25,ce.seats+.6)):.5}if(this.sun.mesh.position.copy(O.position).addScaledVector(D,2e5),this.sun.mesh.scale.setScalar(l?9e3:.01),this.sun.mesh.lookAt(O.position),this.sun.mat.uniforms.uI.value=l?$i(1,2.2,It(dt(r,ce.flare-.2,ce.flare))):0,l){this.scene.environment=this.env.space,this.scene.fog.density=$i(8e-4,0,dt(r,ce.cut,ce.mission));let z=yl(D.y*4+1.4);this.key.position.copy(D).multiplyScalar(200),this.key.color.set(D.y<.05?"#ffb27a":"#fff2e2"),this.key.intensity=$i(.25,2.6,It(dt(r,ce.sunrise-.1,ce.prizes-.2)))*(r<ce.turn+.3?2.2:1),this.hemi.color.set("#3a3a9a"),this.hemi.groundColor.set(r<ce.turn?"#ff9a6a":"#1a2a66"),this.hemi.intensity=$i(.45,.22,It(dt(r,ce.cut,ce.who))),this.rim.position.set(-40,10,-90),this.rim.intensity=$i(1.2,.6,z);let I=Math.pow(yl((r-ce.cut)/1),1.4)*1400;this.clouds.forEach((U,Y)=>{U.position.y=40+Y*60-I*(1+Y*.15)-90,U.material.uniforms.uT.value=t,U.material.uniforms.uO.value=1-dt(r,ce.mission+.15,ce.turn+.1),U.material.uniforms.uSun.value=1,U.visible=U.material.uniforms.uO.value>.01}),c.uVeil.value=Math.max(0,...this.clouds.map(U=>U.visible?(1-mn(Math.abs(U.position.y-E.position.y)/40,0,1))*U.material.uniforms.uO.value:0))*.8}else{this.scene.environment=this.env.pad,this.scene.fog.density=.0019;let z=[0,1,2,3].map(I=>{let U=ce.dim+I*.1,Y=1-It(dt(r,U,U+.08)),N=r>U-.05&&r<U+.04?Math.sin(t*47+I*3)>.2?1:.45:1;return Y*N});this.pad.flares.forEach((I,U)=>{I.material.opacity=.85*z[U]}),this.pad.beams.forEach((I,U)=>{I.m.material.uniforms.uO.value=U<2?z[U]:Math.max(.25,z[3])*(1-w*.6),U>=2&&(I.m.rotation.z=Math.sin(t*.18+U*2)*.22)}),this.key.intensity=3.2*(.25+.75*(z[0]+z[1])/2)*(1-w*.4),this.key.position.set(-70,46,52),this.key.color.set("#ffe0bd"),this.hemi.intensity=.32,this.rim.intensity=1.4,this.pad.mirror&&(this.pad.mirror.material.uniforms.uI.value=.5+mn(S,0,1)*.6),this.pad.arms.forEach((I,U)=>{I.rotation.y=It(dt(r,ce.dim+.1+U*.12,ce.dim+.45+U*.12))*-1.25}),this.word.heat=mn(S,0,1),this.emitPad(e,r,S,w)}l||(c.uVeil.value=0),c.uT.value=t,c.uSmoke.value=l?1-It(dt(r,ce.cut,ce.cut+.14)):It(dt(r,ce.cut-.16,ce.cut))*1.02,c.uFlash.value=Qn(r,ce.ignite-.004,ce.ignite+.015,ce.ignite+.02,ce.ignite+.12)*.32+(l?Qn(r,ce.flare-.04,ce.flare,ce.flare+.01,ce.flare+.14)*.42:0),c.uFlashCol.value.set(l?"#fff1dc":"#ffe2c0"),c.uCA.value=.001+a*.004,c.uFocus.value=Qn(r,.4,.55,.62,.8)*.9+Qn(r,.8,.95,1.05,1.2)*.35,c.uShake.value.set(M*8e-4,v*8e-4);let H={},j={};h.nozzle("core",u),this.project(u,H),this.project(u.add(f.set(0,-30,0)),j),c.uHeatA.value.set(H.x/innerWidth,1-H.y/innerHeight),c.uHeatB.value.set(j.x/innerWidth,1-j.y/innerHeight),c.uHeat.value=l?.12*S:mn(S+b*2,0,1.2);let G={};this.v[3].copy(this.farCam.position).addScaledVector(D,2e5).project(this.farCam),c.uSunPos.value.set((this.v[3].x+1)/2,(this.v[3].y+1)/2),c.uSunI.value=l&&this.v[3].z<1?It(dt(r,ce.sunrise-.1,ce.flare-.1))*(.6+.4*Qn(r,ce.flare-.3,ce.flare,ce.flare+.05,ce.end)):0,this.renderer.toneMappingExposure=l?$i(1.05,.82,It(dt(r,ce.sunrise,ce.flare))):.95,this.post.bloom&&(this.post.bloom.strength=.55+mn(S,0,1.3)*.15),this.smoke.update(e,l?-1e9:wi),this.post.composer.render(e),this.state={s:r,act2:l,vn:a}}emitPad(e,t,i,n){let r=this.smoke,o=this.rocket,a=this.q==="low"?.45:this.q==="mid"?.7:1;if(t<ce.release+.3)for(this.acc.vent+=e*(3+6*It(dt(t,ce.dim,ce.ignite)))*a;this.acc.vent>1;){this.acc.vent--;let c=Math.random()*Math.PI*2,h=22+Math.random()*20;r.emit({x:o.root.position.x+Math.cos(c)*2.1,y:o.root.position.y+h,z:Math.sin(c)*2.1+.4,vx:Math.cos(c)*1.1,vy:-2-Math.random()*2.2,vz:Math.sin(c)*1.1+.3,size:2.2,grow:2.2,alpha:.2,life:4+Math.random()*2,drag:.7,lift:-.3})}if(t>ce.ignite-.2&&t<ce.ignite+.02)for(this.acc.spark+=e*40*a;this.acc.spark>1;)this.acc.spark--,r.emit({x:(Math.random()-.5)*3,y:-2.2,z:(Math.random()-.5)*3,vx:(Math.random()-.5)*18,vy:-6-Math.random()*10,vz:(Math.random()-.5)*18,size:.25,grow:0,alpha:.9,life:.35+Math.random()*.3,drag:.5,lift:-9,heat:2.5});if(t>ce.ignite-.12&&t<ce.release+.25)for(this.acc.steam+=e*(8+50*n)*a;this.acc.steam>1;){this.acc.steam--;let c=Math.random()*Math.PI*2,h=6+Math.random()*4;r.emit({x:Math.cos(c)*h,y:wi+1.5,z:Math.sin(c)*h,vx:Math.cos(c)*(4+14*n),vy:3+Math.random()*6*(.3+n),vz:Math.sin(c)*(4+14*n),size:4+Math.random()*3,grow:5+10*n,alpha:.35+.25*n,life:3+Math.random()*3,drag:.55,lift:1.2,heat:.4*n})}let l=i*(1-dt(t,ce.release+.45,ce.cut));if(l>.05)for(this.acc.smoke+=e*80*l*a;this.acc.smoke>1;){this.acc.smoke--;let c=Math.random()<.5?-1:1,h=20+Math.random()*36*l,u=(Math.random()-.5)*1.2;r.emit({x:Math.sin(u)*3+c*4,y:wi+1+Math.random()*2,z:-2+Math.cos(u)*2,vx:c*h*Math.cos(u*.4),vy:2+Math.random()*7,vz:(Math.random()-.35)*h*.8,size:7+Math.random()*7,grow:10+Math.random()*9,alpha:.55,life:6+Math.random()*4,drag:.55,lift:1.6,heat:.9})}}puff(e){let t=this.smoke,i=this.rocket,n=this.v[2],r=this.q==="low"?8:16;for(let o=0;o<r;o++){if(e==="fairing")i.core.localToWorld(n.set((Math.random()-.5)*4,45+Math.random()*3,(Math.random()-.5)*4));else{let a=i.boosters[e];i.core.localToWorld(n.set(a.dir.x*(1.9+Math.random()),4+Math.random()*24,a.dir.z*(1.9+Math.random())))}t.emit({x:n.x,y:n.y,z:n.z,vx:(Math.random()-.5)*6,vy:(Math.random()-.5)*6,vz:(Math.random()-.5)*6,size:2.5,grow:4,alpha:.45,life:2.5+Math.random()*1.5,drag:.8,lift:0})}}}});var cT=MM(()=>{Tp();Np();eM();pl();var rs=document.documentElement,Ft=(s,e)=>(e||document).querySelector(s),gi=(s,e)=>Array.from((e||document).querySelectorAll(s)),aM=(s,e,t)=>s<e?e:s>t?t:s,lM=s=>aM(s,0,1),fu=s=>(s=lM(s),s*s*(3-2*s)),Mu=rs.classList.contains("film"),du=matchMedia("(hover: none)").matches,JS=matchMedia("(max-width: 899px)"),Hi=window.TRON_CONTENT||{},mi=null,bn=null,or=innerHeight,cd=()=>(mi?mi.animatedScroll:scrollY)/or,XS='<abbr title="To be announced">TBA</abbr>',vu=s=>{let e=s?new Date(s):null;return e&&!isNaN(e)?e:null},Gi=vu(Hi.launch),gu=vu(Hi.finale),Vo=vu(Hi.registrationCloses),jS=vu(Hi.launchEnd),KS=Hi.timezoneLabel?" "+Hi.timezoneLabel:"",pu=s=>s.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),cM=s=>s.toLocaleDateString("en-GB",{day:"numeric",month:"short"}),qS=s=>s.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})+KS,ad=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ns=Hi.prizes||{},ZS={launchShort:Gi?cM(Gi)+" "+Gi.getFullYear():null,launchDate:Gi?pu(Gi):null,launchTime:Gi?qS(Gi):"",finaleDate:gu?pu(gu):null,closingDate:Vo?pu(Vo):null,venue:Hi.venue,teamSize:Hi.teamSize,prize1:ns.first,prize2:ns.second,prize3:ns.third},Au={planHeadline:Gi?"Clear your calendar for <em>"+ad(cM(Gi))+".</em>":null,rewardHeadline:ns.top?"The best agent brings home <em>"+ad(ns.top)+".</em>":null,closingLine:Vo?"Seats are for certified FDEs. Registration closes on <strong>"+ad(pu(Vo))+"</strong>.":null,rewardNote:ns.first||ns.second||ns.third?"":null};gi("[data-field]").forEach(s=>{let e=s.dataset.field;if(e in Au){Au[e]!==null&&(s.innerHTML=Au[e],Au[e]===""&&(s.hidden=!0));return}let t=ZS[e];if(t!==void 0)if(t===null||t===""){if(e==="launchTime"){s.textContent="";return}s.innerHTML=XS,s.classList.add("is-tba"),s.hasAttribute("data-classified")&&s.classList.add("is-classified")}else s.textContent=t});var hM=Vo&&Date.now()>Vo.getTime(),Tl=Hi.registration&&Hi.registration.endpoint,tM=Hi.registration&&Hi.registration.externalUrl,Yo=gi(".block").map(s=>({el:s,c:+s.dataset.c,kids:Array.from(s.children)}));function uM(){or=innerHeight,Mu&&(rs.style.setProperty("--film",(ce.end+1).toFixed(2)),Yo.forEach(s=>{if(s.el.classList.contains("hero"))return;let e=s.el.offsetHeight;s.el.style.top=(s.c+.5)*or-e/2+"px",s.h=e}))}function fM(s,e={}){let t=s==="top"?0:(Yo.find(l=>l.el.id===s)||{}).c;if(t==null)return;if(!Mu){(s==="top"?document.body:document.getElementById(s)).scrollIntoView();return}let i=t*or,n=Math.abs(i-(mi?mi.animatedScroll:scrollY))/or,r=e.duration||aM(.9+n*.22,.9,2.6),o=l=>l<.5?4*l*l*l:1-Math.pow(-2*l+2,3)/2;if(mi)mi.scrollTo(i,{duration:r,easing:o});else{let l=scrollY,c=performance.now(),h=u=>{let f=lM((u-c)/(r*1e3));scrollTo(0,l+(i-l)*o(f)),f<1&&requestAnimationFrame(h)};requestAnimationFrame(h)}let a=s==="top"?null:document.getElementById(s);a&&setTimeout(()=>{a.setAttribute("tabindex","-1"),a.focus({preventScroll:!0})},r*1e3)}document.addEventListener("click",s=>{let e=s.target.closest("[data-go]");e&&(s.preventDefault(),xu(!1),fM(e.dataset.go),history.replaceState&&history.replaceState(null,"",e.dataset.go==="top"?location.pathname:"#"+e.dataset.go))});var $S=gi(".nav a"),eT=Ft(".hero-cta"),tT=Ft(".join"),iM=Ft(".join-cta"),nM="",rM=null;function hd(s){let e=or/2;for(let a of Yo){if(a.el.classList.contains("hero")){let u=fu(s/.55);a.kids.forEach((f,A)=>{f.style.transform=`translate3d(0,${(-u*(40+A*26)).toFixed(1)}px,0)`,f.style.opacity=(1-fu((s-.05*A)/.45)).toFixed(3)});continue}let l=a.el.getBoundingClientRect(),c=(l.top+l.height/2-e)/or;if(Math.abs(c)>1.4){a.off||(a.off=!0,a.el.style.visibility="hidden");continue}a.off&&(a.off=!1,a.el.style.visibility="");let h=1-fu((Math.abs(c)-.22)/.27);a.kids.forEach((u,f)=>{let A=1+f*.22;u.style.transform=`translate3d(0,${(c*70*A).toFixed(1)}px,0)`,u.style.opacity=h.toFixed(3)}),a.el.toggleAttribute("inert",h<.25)}let t=fu((s-(ce.flare-.06))/.22);iM.style.transform=`scale(${(.35+.65*t).toFixed(3)})`,iM.style.opacity=t.toFixed(3);let i=eT.getBoundingClientRect(),n=tT.getBoundingClientRect(),r=i.bottom<70&&!(n.top<or*.85&&n.bottom>0);r!==rM&&(rM=r,rs.classList.toggle("show-reg",r));let o="";for(let a of["mission","who","schedule","prizes"]){let l=Yo.find(c=>c.el.id===a);s>=l.c-.45&&(o=a)}if(s>ce.finale+.05&&(o=""),o!==nM&&(nM=o,$S.forEach(a=>a.toggleAttribute("aria-current",a.dataset.go===o))),bn&&bn.state){let a=Math.round(bn.state.vn*20)/20;a!==hd.v&&(hd.v=a,rs.style.setProperty("--shln-v",a),gi(".trio .honk").forEach(l=>l.style.setProperty("--shln",(50+a*50).toFixed(0))))}}async function iT(){let s=new URLSearchParams(location.search).get("q")||(du||JS.matches?"low":devicePixelRatio>2?"mid":"high");await new Promise(a=>{let l=document.createElement("script");l.src="js/tex-"+(s==="low"?"lo":"hi")+".js",l.onload=a,l.onerror=a,document.head.append(l)}),await Promise.race([Promise.all([document.fonts.load("600 40px Lexend"),zg()]),new Promise(a=>setTimeout(a,2500))]),bn=new uu(Ft("#gl"),{quality:s,tex:window.TRON_TEX,onReady:()=>rs.classList.add("ready")}),setTimeout(()=>rs.classList.add("ready"),7e3),du||(mi=new Fp({lerp:.09,wheelMultiplier:.9,autoRaf:!1}));let e=performance.now(),t=0,i=0;Un.ticker.add(()=>{let a=performance.now(),l=(a-e)/1e3;e=a,mi&&mi.raf(a),bn.setScroll(cd()),bn.update(l),hd(bn.state?bn.state.s:cd()),++t>90&&t<500&&(i=l>.026?i+1:Math.max(0,i-1),i>45&&(i=0,bn.degrade()))}),Un.ticker.lagSmoothing(0),addEventListener("pointermove",a=>bn.setPointer(a.clientX/innerWidth*2-1,a.clientY/innerHeight*2-1),{passive:!0});let n=innerWidth,r=0;addEventListener("resize",()=>{du&&innerWidth===n||(n=innerWidth,clearTimeout(r),r=setTimeout(()=>{uM(),bn.resize()},120))});let o=location.hash.slice(1);o&&Yo.some(a=>a.el.id===o)&&requestAnimationFrame(()=>{let a=Yo.find(l=>l.el.id===o).c*or;mi?mi.scrollTo(a,{immediate:!0}):scrollTo(0,a)})}var Ls=null,mu=null;function nT(s){if(s==="register"&&tM){open(tM,"_blank","noopener");return}let e=Ft("#d-"+s);e&&(Ls&&xu(!1),mu=document.activeElement,Ls=e,e.hidden=!1,gi('[aria-controls="d-'+s+'"]').forEach(t=>t.setAttribute("aria-expanded","true")),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("is-open"))),mi&&mi.stop(),rs.style.overflow="hidden",setTimeout(()=>{(e.querySelector("form:not([hidden]) input, [data-done]:not([hidden]), .menu-list a, .drawer-panel")||e).focus({preventScroll:!0})},80))}function xu(s=!0){if(!Ls)return;let e=Ls;Ls=null,e.classList.remove("is-open"),gi('[aria-controls="'+e.id+'"]').forEach(t=>t.setAttribute("aria-expanded","false")),setTimeout(()=>{e.classList.contains("is-open")||(e.hidden=!0)},600),mi&&mi.start(),rs.style.overflow="",s&&mu&&mu.focus&&mu.focus({preventScroll:!0})}document.addEventListener("click",s=>{let e=s.target.closest("[data-open]");if(e){s.preventDefault(),nT(e.dataset.open);return}s.target.closest("[data-close]")&&xu()});document.addEventListener("keydown",s=>{if(s.key==="Escape"&&xu(),s.key==="Tab"&&Ls){let e=gi('a[href],button:not([disabled]),input,[tabindex="0"]',Ls).filter(n=>n.offsetParent!==null),t=e[0],i=e[e.length-1];if(!t)return;s.shiftKey&&document.activeElement===t?(s.preventDefault(),i.focus()):!s.shiftKey&&document.activeElement===i&&(s.preventDefault(),t.focus())}});document.addEventListener("focusin",s=>{if(!Mu||s.target.closest(".drawer"))return;let e=s.target.closest(".block");if(!e||e.classList.contains("hero"))return;let t=+e.dataset.c;if(Math.abs(cd()-t)>.35){let i=t*or;mi?mi.scrollTo(i,{immediate:!0}):scrollTo(0,i)}});gi("[data-answer]").forEach(s=>s.addEventListener("click",()=>{let e=s.dataset.answer==="yes";if(gi("[data-answer]").forEach(t=>t.setAttribute("aria-pressed",String(t===s))),Ft(".pf-yes").hidden=!e,Ft(".pf-no").hidden=e,Un.fromTo(e?".pf-yes":".pf-no",{opacity:0,y:8},{opacity:1,y:0,duration:.5,ease:"expo.out"}),e){let t=Ft("#f-fde");t.checked=!0,Sl(t,!0)}}));gi(".podium li").forEach(s=>{let e=Ft(".pv",s);if(!e||!e.classList.contains("is-classified"))return;e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-label",Ft("b",s).textContent+" prize: to be announced");let t=()=>s.classList.toggle("is-peek");e.addEventListener("click",t),e.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),t())})});var rT=Ft("[data-countdown]"),sM=Ft("[data-countdown-value]");function oM(){if(!Gi)return;rT.hidden=!1;let s=Gi-Date.now();if(s>0){let e=Math.floor(s/1e3),t=Math.floor(e/86400),i=Math.floor(e%86400/3600),n=Math.floor(e%3600/60),r=o=>String(o).padStart(2,"0");sM.innerHTML=`${t}<span class="u">days</span>${r(i)}<span class="u">h</span>${r(n)}<span class="u">m</span>`}else sM.textContent=gu&&Date.now()<gu?"Live now":"Complete"}Gi&&(oM(),setInterval(oM,3e4),gi("[data-calendar]").forEach(s=>s.hidden=!1));gi("[data-ics]").forEach(s=>s.addEventListener("click",()=>{if(!Gi)return;let e=jS||new Date(+Gi+8*36e5),t=r=>r.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,""),i=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Tarento//TRON 3.0//EN","BEGIN:VEVENT","UID:tron3-launch@tarento","DTSTAMP:"+t(new Date),"DTSTART:"+t(Gi),"DTEND:"+t(e),"SUMMARY:TRON 3.0: Agentic Outbound Hackathon","DESCRIPTION:Build AI agents that find, reach and win customers.",Hi.venue?"LOCATION:"+Hi.venue:"","END:VEVENT","END:VCALENDAR"].filter(Boolean).join(`\r
`),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([i],{type:"text/calendar"})),n.download="tron-3-launch.ics",document.body.append(n),n.click(),n.remove()}));var Si=Ft("[data-form]"),wl=Ft("[data-done]"),sT=Ft("[data-closed]"),Ns=Ft("[data-submit]"),br=Ft("[data-status]"),oT=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,aT={name:"Enter your full name so we know who is on the crew.",email:"Enter a valid work email, like name@company.com.",fde:"TRON 3.0 is for certified FDEs. Tick this to confirm you are one."};function Sl(s,e){if(s.name==="team")return!0;let t=s.closest(".field"),i=Ft(".field-err",t),n=s.name==="name"?s.value.trim().length>=2:s.name==="email"?oT.test(s.value.trim()):s.checked;return t.classList.toggle("is-invalid",!n&&!e),t.classList.toggle("is-valid",n&&s.type!=="checkbox"&&s.value.trim()!==""),s.setAttribute("aria-invalid",String(!n&&!e)),i&&(i.textContent=n||e?"":aT[s.name]),n}Tl||(Ft("[data-preview]").hidden=!1);hM&&(Si.hidden=!0,sT.hidden=!1);gi("input",Si).forEach(s=>{s.addEventListener("blur",()=>{s.value&&Sl(s)}),s.addEventListener("input",()=>Sl(s,!s.closest(".field").classList.contains("is-invalid"))),s.type==="checkbox"&&s.addEventListener("change",()=>Sl(s))});Si.addEventListener("submit",s=>{if(s.preventDefault(),Ns.classList.contains("is-loading"))return;let e=gi("input[required]",Si).filter(i=>!Sl(i));if(e.length){e[0].focus(),br.className="form-status is-error",br.textContent=e.length===1?"One thing to fix.":e.length+" things to fix.";return}let t={name:Si.name.value.trim(),email:Si.email.value.trim(),team:Si.team.value.trim(),fde:Si.fde.checked,source:"tron-3-website"};ld(!0),lT(t).then(()=>{ld(!1),AM(t)},i=>{ld(!1),br.className="form-status is-error",br.textContent=i&&i.message==="timeout"?"The connection timed out. Your details are still here: try again.":"We couldn't register you just now. Your details are still here: try again.",Ns.classList.remove("is-error"),Ns.offsetWidth,Ns.classList.add("is-error"),Ft("[data-submit-label]").textContent="Try again"})});function ld(s){Ns.classList.toggle("is-loading",s),Ns.disabled=s,Ns.setAttribute("aria-busy",String(s)),gi("input",Si).forEach(e=>e.readOnly=s),s?(br.className="form-status",br.textContent="Registering you\u2026"):br.classList.contains("is-error")||(br.textContent="")}function lT(s){if(!Tl)return new Promise((i,n)=>setTimeout(()=>/[?&]demo=error/.test(location.search)?n(new Error("demo")):i(),1300));let e=new AbortController,t=setTimeout(()=>e.abort(),15e3);return fetch(Tl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s),signal:e.signal}).then(i=>{if(clearTimeout(t),!i.ok)throw new Error("http")},i=>{throw clearTimeout(t),new Error(i.name==="AbortError"?"timeout":"network")})}function AM(s){br.textContent="",Ft("[data-done-name]").textContent=s.name.split(/\s+/)[0],Ft("[data-done-email]").textContent=s.email,Un.to(Si,{opacity:0,y:-14,duration:.3,ease:"power2.in",onComplete:()=>{Si.hidden=!0,Un.set(Si,{clearProps:"all"}),wl.hidden=!1,wl.focus({preventScroll:!0}),Un.from(gi(".done > *",wl),{y:20,opacity:0,duration:.9,ease:"expo.out",stagger:.07}),Un.fromTo(Ft(".done-word",wl),{"--morf":45,"--shln":100},{"--morf":15,"--shln":70,duration:1.6,ease:"power3.out"})}}),gi(".top-reg, .pill-reg").forEach(t=>{t.classList.add("is-done"),t.querySelector(".btn-label").textContent="You're in"});let e=Ft("[data-join-label]");if(e&&(e.textContent="You're on the manifest \u2713"),Tl)try{localStorage.setItem("tron3-registered",JSON.stringify({name:s.name,email:s.email}))}catch{}}Ft("[data-edit]").addEventListener("click",()=>{wl.hidden=!0,Si.hidden=!1,Ft("[data-submit-label]").textContent="Update my registration",Si.name.focus()});try{let s=JSON.parse(localStorage.getItem("tron3-registered")||"null");s&&Tl&&!hM&&(Si.name.value=s.name,Si.email.value=s.email,Si.fde.checked=!0,AM(s))}catch{}du||gi("[data-magnetic]").forEach(s=>{let e=Un.quickTo(s,"x",{duration:.6,ease:"power3.out"}),t=Un.quickTo(s,"y",{duration:.6,ease:"power3.out"});s.addEventListener("pointermove",i=>{let n=s.getBoundingClientRect();e((i.clientX-n.left-n.width/2)*.2),t((i.clientY-n.top-n.height/2)*.28)}),s.addEventListener("pointerleave",()=>{e(0),t(0)})});uM();Mu&&iT();window.TRON={get director(){return bn},get lenis(){return mi},jump:fM}});cT();})();
