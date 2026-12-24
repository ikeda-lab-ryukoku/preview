// 文章ファイル（.md）の一覧を，日付・題名・詳細に分けて見やすく組み直す．JavaScript が動かなくても一覧はそのまま読める．
{const m=document.getElementById('m'),n=document.getElementById('n');const s=o=>{n.classList.toggle('on',o);m.setAttribute('aria-expanded',o);m.firstChild.textContent=document.documentElement.lang==='en'?(o?'Close':'Menu'):(o?'閉じる':'目次')};m.onclick=()=>s(!n.classList.contains('on'));n.onclick=()=>s(false)}
{ // 開くたびに写真を選ぶ．前回と同じ写真，同じページ内の重複は避ける
const alt={hess:"壁に映した赤い格子で，両眼の動きを調べる実験",goggles:"研究に使うゴーグル型の装置",reach:"ゴーグル型の装置をつけ，壁の突起に手を伸ばすところ",climb:"ゴーグル型の装置をつけて壁を登る後ろ姿",touch:"ゴーグル型の装置をつけ，次の突起を探るところ",eyes:"両眼の向きを調べる眼科の検査機器",chart:"両眼の動きを調べる検査の図",chart2:"両眼の動きを調べる検査の図と指し棒",plates:"両眼の動きの検査に使う赤と緑の図形",hero:"岩場でスマートフォンをかざし，ARアプリを試しているところ",route:"岩壁に重ねて表示したルート"};
let last=[];try{last=JSON.parse(localStorage.getItem("photos"))||[]}catch{}
const used=[];document.querySelectorAll("img[data-p]").forEach((e,i)=>{const free=e.dataset.p.split(" ").filter(x=>!used.includes(x)),fresh=free.filter(x=>x!==last[i]),c=fresh.length?fresh:free,x=c[Math.floor(Math.random()*c.length)];used.push(x);e.src="img/"+x+".webp";e.alt=alt[x]});
try{localStorage.setItem("photos",JSON.stringify(used))}catch{}
}
{ // 学生作品の短い動画：画面に入ったときだけ，音なしで繰り返し流す．動きを減らす設定の人には操作ボタンを出す
const v=[...document.querySelectorAll("video.ef")];
if(v.length){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)v.forEach(x=>x.controls=true);
else{const o=new IntersectionObserver(r=>r.forEach(e=>{const x=e.target;if(e.isIntersecting)x.play().catch(e=>{if(e.name==="NotAllowedError")x.controls=true});else x.pause()}),{threshold:.35});v.forEach(x=>o.observe(x))}}
}
{
const el=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e};
const RANGE=/^\s*(\d{4})\/(\d+(?:\/\d+)?(?:(?:\s?[-〜~]\s?|\s?[,，]\s?)\d+(?:\/\d+)?)*)[\s　]*/;
const jp=(y,rest)=>y+"年"+rest.split(/\s*([-〜~,，])\s*/).map(x=>/^[-〜~]$/.test(x)?"–":/^[,，]$/.test(x)?"，":x.includes("/")?(+x.split("/")[0])+"月"+(+x.split("/")[1])+"日":(+x)+"日").join("");
const md=s=>/\//.test(s)?jp(s.slice(0,4),s.slice(5)).replace(/年(\d+)日$/,"年$1月"):s+(/年/.test(s)?"":"年");
const inner=li=>{const p=li.querySelector(":scope>p");if(p)p.replaceWith(...p.childNodes)};
const texts=n=>{const w=document.createTreeWalker(n,4),a=[];while(w.nextNode())a.push(w.currentNode);return a};
const KIND=[["懇親",/懇親|飲み会|旅行|競馬|クリスマス/],["取材・動画",/収録|撮影|取材|Radio|動画/i],["実験",/実験|クライミング体験/],["学会・研究会",/学会|研究会|Conference|Workshop|シンポジウム|講演会/i],["高大連携・公開行事",/高校|高等学校|中学|キャンパス|模擬|公開|講座|理工展|クラス会|新入生|説明会|訪問|見学/]];
const activity=li=>{inner(li);const f=texts(li)[0],m=f&&f.data.match(RANGE);if(!m)return;f.data=f.data.slice(m[0].length);
  const sub=li.querySelector(":scope>ul"),t=el("strong");sub&&sub.remove();t.append(...li.childNodes);
  const kind=(KIND.find(k=>k[1].test(t.textContent))||["その他"])[0],time=el("time","",jp(m[1],m[2])),box=el("div","",t),dl=el("dl");
  if(sub){time.append(el("span","kind",kind));for(const d of [...sub.children]){inner(d);const n=texts(d)[0],q=n&&n.data.match(/^\s*([^：:]{1,12})[：:]\s*/);if(q){n.data=n.data.slice(q[0].length)}
    const nest=!q&&n&&n.parentNode===d&&d.querySelector("ul")?n.data.trim():"";if(nest)n.remove();
    if(q&&/^内容/.test(q[1])&&!d.querySelector("ul")){const p=el("p","meta");p.append(...d.childNodes);t.parentNode.insertBefore(p,dl.parentNode?dl:null)}
    else{const dd=el("dd");dd.append(...d.childNodes);dl.append(el("div","",el("dt","",q?q[1]:nest),dd))}}
    if(dl.children.length)box.append(dl)}
  li.classList.add("entry");li.dataset.k=kind;li.append(time,box)};
const DATE=/(\d{4}(?:\/\d{1,2}){1,2}(?:-\d{1,2}(?:\/\d{1,2})?)?|\d{4}年度?(?:[-〜]\d{4}年度?)?|\d{4})(?=[\s.．，,]*$)/;
const entry=li=>{inner(li);
  let img=null;for(const a of li.querySelectorAll("a")){if(/\.jpe?g$/i.test(a.pathname)&&!img){img=el("img");img.src=a.href;img.alt="受賞の写真";img.loading="lazy"}}
  let date="";for(const n of texts(li).reverse()){if(n.parentNode.closest("a"))continue;const s=n.data.replace(/\s*\[\s*$/,""),m=s.match(DATE);if(m){date=m[1];n.data=s.slice(0,m.index).replace(/[\s,，]*$/,"")+n.data.slice(s.length);break}}
  let who="";const f=texts(li)[0];let m=f.data.match(/^([^"“:：]{2,}?)\s*[:：]\s*/)||f.data.match(/^([^"“:：]{2,20}?)\s*(?=["“])/);if(m){who=m[1];f.data=f.data.slice(m[0].length)}
  const t=el("strong"),meta=el("p","meta");const g=li.firstChild;let s=g.nodeType===3?g.data:"";
  let q=s.match(/^\s*["“](.+?)["”]+\s*[,，]?\s*/);const pre=s.match(/^\s*(Best [^,]+|[^,，]*賞[^,，]*)\s*[,，]\s*/),late=s.match(/^(.+?)[,，]\s*([^,，]*賞[^,，]*)[,，]\s*/);
  if(pre){t.append(pre[1]);s=s.slice(pre[0].length)}else if(late){t.append(late[2]);s=late[1]+"，"+s.slice(late[0].length)}else if(q){t.append(q[1]);s=s.slice(q[0].length)}
  else{q=s.match(/^(.+?)[,，]\s*((?:日本バーチャルリアリティ学会|特別研究報告書|修士論文|Proc\.).*)$/)||(g.nextSibling&&g.nextSibling.nodeName==="A"&&s.match(/^(.+?)[,，]?\s*()$/))||s.match(/^(.+?)[,，]\s*(.*)$/);if(q){t.append(q[1]);s=q[2]}}
  if(g.nodeType===3)g.data=s;meta.append(...li.childNodes);
  if(!t.textContent.trim()){const a=meta.querySelector("a");if(a)t.append(a);else{t.append(...meta.childNodes)}}
  texts(meta).forEach((n,i)=>{n.data=n.data.replace(/[\[\]]/g," ").replace(/^\s*[,，]\s*/,i?"，":"").replace(/^[\s.．，]+$/," ")});
  const head=texts(meta).find(n=>n.data.trim());if(head)head.data=head.data.replace(/^[\s,，]+/,"");
  const box=el("div","",t);if(who)box.append(el("p","who",who.replace(/\s*and\s*/," and ")));if(meta.textContent.trim())box.append(meta);if(img&&!li.closest(".latest"))box.append(el("figure","",img));
  li.classList.add("entry");li.append(el("time","",date?md(date):""),box)};
document.querySelectorAll("[data-kind]").forEach(b=>{const k=b.dataset.kind;
  if(b.classList.contains("latest")){const u=el("ul");u.append(...b.querySelectorAll(":scope>ul>li"));b.replaceChildren(u);u.childNodes.forEach(k==="activities"?activity:entry);return}
  if(k==="members"){b.querySelectorAll("h2").forEach(h=>{const u=h.nextElementSibling;if(!u||u.nodeName!=="UL")return;u.className="names";for(const li of u.children){const a=li.querySelector("a"),n=texts(li)[0].data.replace(/\s*[（(].*$/s,"").replace(/\s+/g," ").trim();if(a){a.textContent=n;li.replaceChildren(a)}else li.textContent=n}
    const r=el("div","row");h.before(r);h.textContent=h.textContent.replace(/\s*[（(]\d+名[)）]/,"");r.append(h,u)});return}
  if(k==="join"){b.querySelectorAll(":scope>h3").forEach(h=>{const r=el("div","row"),d=el("div");h.before(r);let n=r.nextSibling.nextSibling;while(n&&!/^H[23]$/.test(n.nodeName)){const x=n.nextSibling;d.append(n);n=x}r.append(h,d)});return}
  const lis=[...b.querySelectorAll(":scope>ul>li")];lis.forEach(k==="activities"?activity:entry);
  if(k==="grants"){let sum=0,n=0;for(const l of lis){const w=l.querySelector(".who"),y=l.querySelector(".meta")?.textContent.match(/([\d,]+)円/);if(w&&y&&!w.textContent.includes("池田")){sum+=+y[1].replace(/,/g,"");n+=+(l.textContent.match(/×(\d+)名/)?.[1]||1)}}
    if(n){const f=el("p","total",el("span","","学生が獲得した資金"),el("b","",(sum/10000).toLocaleString("ja-JP")),"万円",el("small","",n+"件の合計")),q=b.querySelector(":scope>.han");q?q.after(f):b.prepend(f)}
    if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches)b.querySelectorAll(".total b").forEach(x=>{const t=x.lastChild,e=+t.data.replace(/,/g,"");if(!e)return;
      const put=v=>t.data=Math.round(v).toLocaleString("ja-JP");x.style.display="inline-block";x.style.textAlign="right";x.style.minWidth=x.getBoundingClientRect().width+"px";document.fonts?.ready.then(()=>{const c=t.data;t.data=e.toLocaleString("ja-JP");x.style.minWidth="0";x.style.minWidth=x.getBoundingClientRect().width+"px";t.data=c});put(0);
      const o=new IntersectionObserver(r=>{if(!r[0].isIntersecting)return;o.disconnect();let s;const f=n=>{s??=n;const p=Math.min((n-s)/1800,1);put(e*(1-(1-p)**3));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.4});o.observe(x)})}
  const hs=[...b.querySelectorAll(":scope>h2")];
  if(k==="activities"){const f=el("div","filter"),names=["すべて","学会・研究会","実験","高大連携・公開行事","取材・動画","懇親","その他"].filter(n=>n==="すべて"||lis.some(l=>l.dataset.k===n));
    names.forEach((n,i)=>{const x=el("button","",n);x.type="button";x.setAttribute("aria-pressed",!i);x.onclick=()=>{f.querySelectorAll("button").forEach(y=>y.setAttribute("aria-pressed",y===x));lis.forEach(l=>l.hidden=n!=="すべて"&&l.dataset.k!==n);hs.forEach(h=>{const u=h.nextElementSibling,e=![...u.children].some(l=>!l.hidden);h.hidden=u.hidden=e})};f.append(x)});b.prepend(f)}
  else if(hs.length>3){const j=el("div","jump");hs.forEach((h,i)=>{h.id="s"+i;const a=el("a","",h.textContent);a.href="#s"+i;j.append(a)});b.prepend(j)}
})
}
