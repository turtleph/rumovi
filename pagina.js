/* GERADO por rumovi-marca/site-rascunhos/monta-unica.py: nao editar aqui */
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
// Barras de voz: alturas fixas por indice, para nao mudar a cada carregamento
const barras=n=>Array.from({length:n},(_,i)=>{const a=.22+.78*Math.abs(Math.sin(i*1.7)*Math.cos(i*.43));return `<i style="--a:${a.toFixed(2)};--t:${(.28+(i*37%23)/60).toFixed(2)}s"></i>`}).join("");
const quando=(el,entra,sai,t=.45)=>new IntersectionObserver(([e])=>e.isIntersecting?entra():sai?.(),{threshold:t}).observe(el);
const mm=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`,pe=n=>n.split(" ").slice(0,2).map(x=>x[0]).join("");

/* ---- barra de leitura, luz dos cartoes e entrada das pecas ---- */
const raiz=document.documentElement,visto=(e,t=.25)=>{const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){e.classList.add("visto");o.disconnect()}},{threshold:t});o.observe(e)};
$$(".sobe").forEach(e=>visto(e,.12));$$(".ve").forEach(e=>visto(e,.7));
$$(".cartao").forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px")});
const aoRolar=[()=>$(".barra-topo").style.setProperty("--lido",Math.min(1,scrollY/Math.max(1,raiz.scrollHeight-innerHeight)).toFixed(4))];
let marcado=false;const rola=()=>{if(!marcado){marcado=true;requestAnimationFrame(()=>{marcado=false;aoRolar.forEach(f=>f())})}};addEventListener("scroll",rola,{passive:true});addEventListener("resize",rola);
// menu do celular fecha ao escolher, ao clicar fora e no Esc
const menu=$(".menu");document.addEventListener("click",e=>{if(menu.open&&!e.target.closest(".menu summary"))menu.open=false});addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.open){menu.open=false;$("summary",menu).focus()}});

if($("#viva")){
/* ---- palavra que troca: para sozinha depois de duas voltas ---- */
const pal=$("#palavra"),ps=[...pal.children],largo=i=>pal.style.width=ps[i].offsetWidth+parseFloat(getComputedStyle(pal).fontSize)*.1+"px";let pk=0,voltas=0;
document.fonts.ready.then(()=>{largo(pk);addEventListener("resize",()=>largo(pk))});
if(!calmo){const tp=setInterval(()=>{if(document.hidden)return;ps[pk].className="sai";const a=ps[pk];setTimeout(()=>{if(a.className==="sai")a.className=""},450);pk=(pk+1)%4;ps[pk].className="on";largo(pk);if(pk===3&&++voltas===3)clearInterval(tp)},2400)}

/* ---- demonstracao (crm.js), na mesma moldura da venda encenada ---- */
const demo=demoCRM($("#janela"),$$("#modos button"),{calmo}),modos=$("#modos"),quadro=$("#quadro");
/* ---- abertura: a mesma moldura do CRM, com a venda andando sozinha ---- */
const viva=$("#viva"),CLIENTE='<div class="q"><img src="marca/cliente-foto.webp" alt=""><div><b>Camila Duarte</b><small>Cozinha planejada</small></div></div><span>R$ 18.400<em>agora</em></span>';
viva.innerHTML=`<div class="tela" inert><div class="barra falando" hidden><div class="l"></div><div><span class="desl">${$("#janela .fim, #janela .desl")?.innerHTML||""}</span><span class="selo zap">WhatsApp</span><span class="txt2">Falando<span class="so"> com Camila Duarte</span> (<span class="rel">00:00</span>)</span></div><div class="r"><span class="grav"><i></i>Gravando</span></div></div><div class="casca"><div class="lat">${$("#janela .lat").innerHTML}</div><div class="miolo"><div class="topo2">${$("#janela .topo2").innerHTML}</div><div class="qua"><div class="nums"><div>Meta do mês<b class="mt">R$ 71.200</b><div class="br"><i></i></div></div><div>Ligações hoje<b class="lh">38</b>27 atendidas</div><div>Esperando resposta<b>4</b>a mais antiga há 12 min</div><div>Retornos de hoje<b>6</b>próximo às 10:00</div></div>
<div class="trilho">${[["Novo","#1890FF",[["Bianca Moura","Guarda-roupa","R$ 9.200","há 12 min"],["Obra Jardim Sul","Três cozinhas","R$ 54.000","há 1 h"],["Rafael Dias","Painel de TV","R$ 4.100","ontem"]]],["Em contato","#B8903F",[["Paulo Ribas","Sala","R$ 11.300","há 1 h"],["Transportes Lima","Escritório","R$ 22.000","ontem"]]],["Em negociação","#722ED1",[["Marcos Teixeira","Escritório","R$ 30.900","hoje"],["Clínica Vida Nova","Recepção","R$ 26.500","hoje"]]],["Ganho","#15803D",[["Sandra Melo","Sala","R$ 12.700","ontem"],["Padaria Aurora","Balcão","R$ 16.800","segunda"]]]].map(([n,c,l])=>`<div class="coluna" style="--c:${c}"><b>${n}<small>${l.length}</small></b>${l.map(([a,b,v,h])=>`<div class="ca"><b>${a}</b><small>${b}</small><span>${v}<em>${h}</em></span></div>`).join("")}</div>`).join("")}</div></div></div></div></div>`;
$$("[data-id]",viva).forEach(e=>e.removeAttribute("data-id"));$$(".lat-i",viva).forEach((e,i)=>e.classList.toggle("on",i===0));
const tv=$(".tela",viva),cart=document.createElement("div"),cols=$$(".coluna",viva),et=$$("#etapas button"),bv=$(".barra",viva);cart.className="ca dela";cart.innerHTML=CLIENTE;
const cabeViva=()=>{const w=viva.clientWidth,c=innerWidth<=900,r=Math.max(1100,w);tv.style.width=c?"":r+"px";tv.style.zoom=c?"":w/r};new ResizeObserver(cabeViva).observe(viva);cabeViva();
const SALTA=['<div class="salta avs"><img src="marca/cliente-foto.webp" alt=""><span><b>Cliente novo do anúncio</b><small>Camila Duarte, cozinha planejada</small></span></div>',
 '<div class="salta papo"><div class="pt"><img src="marca/cliente-foto.webp" alt=""><span><b>Camila Duarte</b><small>online</small></span></div><div class="ms"><p style="--d:.3s">Oi! Queria um orçamento de cozinha.</p><p class="eu3" style="--d:1s">Oi, Camila! Já preparei um para você.</p><p style="--d:1.900s">Pode me ligar por vídeo?</p></div></div>',
 '<div class="salta lig"><div class="vd"><img class="cli" src="marca/cliente.webp" alt=""><div class="vd-t"><div><b>Camila Duarte</b><span class="h"><span class="rel">00:00</span></span></div></div><div class="vd-p"><img src="marca/julia.webp" alt=""></div><div class="vd-b"></div></div></div>',
 '<div class="salta avs"><span class="ok2">✓</span><span><b>Venda fechada: R$ 18.400</b><small>Gravação e resumo salvos na ficha</small></span></div>'];
let cenaN=-1,tC,tR,segundos=0;
function etapa(n,solta){clearTimeout(tC);clearInterval(tR);const z=parseFloat(tv.style.zoom)||1,antes=cart.isConnected&&cart.getBoundingClientRect();cenaN=n;
 et.forEach((b,i)=>{b.setAttribute("aria-pressed",i===n);b.className=i<n?"foi":"";if(i===n){void b.offsetWidth;b.className=calmo||solta?"foi":"corre"}});
 $(".trilho",viva).style.setProperty("--col",n);cols[n].children[0].after(cart);cart.classList.toggle("ganhou",n===3);cols.forEach(c=>$("small",c).textContent=c.children.length-1);
 if(!calmo){if(antes&&n){const d=cart.getBoundingClientRect();cart.animate([{translate:`${(antes.left-d.left)/z}px ${(antes.top-d.top)/z}px`,rotate:"0deg"},{rotate:"3deg",offset:.5},{translate:"0 0",rotate:"0deg"}],{duration:800,easing:"cubic-bezier(.4,0,.1,1)"})}else cart.animate([{opacity:0,translate:"0 -26px"},{opacity:1,translate:"0 0"}],{duration:600,easing:"ease-out"})}
 $(".salta",viva)?.remove();tv.insertAdjacentHTML("beforeend",SALTA[n]);bv.hidden=n!==2;$(".mt",viva).textContent=n===3?"R$ 89.600":"R$ 71.200";$(".nums .br i",viva).style.width=n===3?"90%":"71%";$(".lh",viva).textContent=n>1?39:38;
 if(n===2){$(".lig .vd-b",viva).innerHTML=`<div>${["cam","mic","fim"].map(k=>`<button type="button" tabindex="-1" class="${k}">${BOT[k]}</button>`).join("")}</div>`;segundos=0;tR=setInterval(()=>{segundos++;$$(".rel",viva).forEach(e=>e.textContent="00:"+String(segundos).padStart(2,"0"))},1000)}
 if(!calmo)tC=setTimeout(()=>etapa((n+1)%4),solta?9000:4600)}
const svgB=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`,BOT={cam:svgB('<rect x="2.500" y="6" width="13" height="12" rx="2"/><path d="m15.500 10.500 6-3.500v10l-6-3.500"/>'),mic:svgB('<rect x="9" y="2.500" width="6" height="11.500" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3.500"/>'),fim:svgB('<path d="M3 14.500c0-1.600 4-4.500 9-4.500s9 2.900 9 4.500v2h-5v-2.700a14 14 0 0 0-8 0v2.700H3z"/>')};
$(".desl",viva).innerHTML=BOT.fim;$(".desl svg",viva).style.transform="none";$(".desl svg",viva).style.fill="none";
et.forEach((b,i)=>b.onclick=()=>etapa(i,true));
// para fora da tela nao precisa rodar
new IntersectionObserver(([e])=>{if(e.isIntersecting)etapa(Math.max(0,cenaN));else{clearTimeout(tC);clearInterval(tR)}},{threshold:.05}).observe(viva);



function troca(mexe,como="whats",foco){$("#ver").hidden=mexe;$("#janela").hidden=!mexe;modos.hidden=!mexe;$("#assiste").hidden=mexe;$("#etapas").style.visibility=mexe?"hidden":"";$("#alterna").textContent=mexe?"Assistir":"Mexer na tela";quadro.classList.toggle("mexe",mexe);if(mexe)demo.liga(como);aoRolar.forEach(f=>f());if(foco)$("#alterna").focus({preventScroll:true})}
const vai=c=>{troca(true,c);$("#demo").scrollIntoView({behavior:calmo?"auto":"smooth",block:"start"})};
$("#mexer").onclick=()=>vai("whats");$("#alterna").onclick=()=>troca($("#janela").hidden);$("#dica").onclick=viva.onclick=()=>troca(true,"whats",true);$$("[data-mexe]").forEach(a=>a.onclick=e=>{e.preventDefault();vai(a.dataset.mexe)});
// a moldura chega inclinada e endireita conforme a pagina rola
if(!calmo)aoRolar.push(()=>{const t=$("#demo").getBoundingClientRect().top/innerHeight;quadro.style.setProperty("--inc",quadro.classList.contains("mexe")||innerWidth<901?0:(Math.max(0,Math.min(1,(t-.12)/.55))*9).toFixed(2))});

/* ---- semana da Camila: no computador as cenas vao para o lado; no celular ficam em cada passo ---- */
const li=$$("#passos>li"),us=li.map(l=>$(".ui",l)),cenas=$("#cenas"),largo2=matchMedia("(min-width:901px)");let atual=-1;
const arruma=()=>{us.forEach((u,i)=>{u.classList.remove("visto");largo2.matches?cenas.append(u):li[i].append(u)});atual=-1;if(!largo2.matches)us.forEach(u=>visto(u,.4));rola()};largo2.onchange=arruma;arruma();
const enche=(ol,itens,f)=>{const r=ol.getBoundingClientRect(),m=innerHeight*.56;ol.style.setProperty("--anda",Math.max(0,Math.min(1,(m-r.top)/r.height)).toFixed(3));let k=0;itens.forEach((l,i)=>{if(l.getBoundingClientRect().top<m)k=i});f(k,r.top<m)};
aoRolar.push(()=>enche($("#passos"),li,k=>{if(k===atual)return;atual=k;li.forEach((l,i)=>l.classList.toggle("on",i===k));if(largo2.matches)us.forEach((u,i)=>u.classList.toggle("visto",i===k))}),
 ()=>enche($("#inicio"),$$("#inicio li"),(k,ja)=>$$("#inicio li").forEach((l,i)=>l.classList.toggle("on",ja&&i<=k))));
/* ---- precos: total para o tamanho da equipe, no mensal ou no anual (10 mensalidades) ---- */
{const faixa=$("#pessoas"),modo=$$(".modo2 button"),brl=(v,c=0)=>v.toLocaleString("pt-BR",{minimumFractionDigits:c,maximumFractionDigits:c});let anual=false;
 const conta=()=>{const n=+faixa.value;$("#quantas").textContent=n;faixa.style.setProperty("--q",(n-1)/29*100+"%");$$(".plano").forEach(p=>{const d=p.dataset,extra=Math.max(0,n-d.n),mes=+d.m+extra*d.x,ano=mes*10,v=anual?ano/12:mes,b=$(".valor b",p),novo=anual?brl(v,2):brl(v);
  if(b.textContent!==novo){b.textContent=novo;if(!calmo)b.animate([{translate:"0 10px",opacity:.2},{translate:"0 0",opacity:1}],{duration:220,easing:"ease-out"})}
  $(".conta2",p).innerHTML=`${extra?`${d.n} pessoas incluídas e ${extra} a mais, por R$&nbsp;${d.x} cada`:`Até ${d.n} pessoas. Cada uma a mais, R$&nbsp;${d.x}`}<br>${anual?`R$&nbsp;${brl(ano)} por ano. Você economiza R$&nbsp;${brl(mes*2)}`:"Cancele quando quiser"}`})};
 faixa.oninput=conta;modo.forEach((b,i)=>b.onclick=()=>{anual=i===1;modo.forEach((x,k)=>x.setAttribute("aria-pressed",k===i));conta()});conta();
 $$("[data-plano]").forEach(a=>a.addEventListener("click",()=>{const f=$("#pedido"),n=+faixa.value;f.elements.plano.value=a.dataset.plano;f.elements.equipe.selectedIndex=n<2?0:n<6?1:n<16?2:n<41?3:4;f.oninput()}))}
// os celulares so sao montados quando estao perto
[["#ap1","video"],["#ap2","texto"]].forEach(([s,m])=>new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();demoCRM($(s),[],{calmo,cel:true}).liga(m)}},{rootMargin:"600px"}).observe($(s)));
}
if($("#toque")){/* ---- gravacao: sem som, o marcador anda 12x mais rapido que a ligacao ---- */
const onda=$("#onda"),DUR=252,tq=$("#toque"),falas=$$("#fala2 button");onda.innerHTML=barras(130);
let pos=0,tocando=0;const vaiPara=s=>{pos=Math.min(DUR,s);$$("i",onda).forEach((e,i)=>e.classList.toggle("ja",pos>0&&i/130<=pos/DUR));$("#onde").textContent=mm(Math.round(pos));let k=-1;falas.forEach((f,i)=>{if(+f.dataset.s<=pos)k=i});falas.forEach((f,i)=>f.classList.toggle("ag2",i===k&&pos<DUR))};
const toca=on=>{clearInterval(tocando);tocando=0;if(on){if(pos>=DUR)pos=0;tocando=setInterval(()=>{vaiPara(pos+1.2);if(pos>=DUR)toca(false)},100)}$("button",tq).setAttribute("aria-label",on?"Pausar gravação de exemplo":"Tocar gravação de exemplo, sem som");$("svg",tq).innerHTML=on?'<path d="M4 2h4v16H4zM12 2h4v16h-4z"/>':'<path d="M5 2l13 8-13 8z"/>'};
$("button",tq).onclick=()=>toca(!tocando);onda.onclick=e=>{const r=onda.getBoundingClientRect();vaiPara((e.clientX-r.left)/r.width*DUR)};falas.forEach(f=>f.onclick=()=>vaiPara(+f.dataset.s));
}
if($("#disca")){/* ---- discador: quem foi tentado sai riscado, quem atende acende ---- */
const lista=[["Marcos Teixeira","Maringá, escritório","Tenta de novo às 15h"],["Clínica Vida Nova","Londrina, recepção","Caixa postal"],["Paulo Ribas","Cambé, sala","Júlia na linha"],["Sandra Melo","Londrina, cozinha",""],["Obra Jardim Sul","Ibiporã, três cozinhas",""]],disca=$("#disca"),soma=(id,v)=>$(id).textContent=v;let td=[];
const zera=()=>{td.forEach(clearTimeout);td=[];soma("#cD",128);soma("#cA",46);soma("#cC",37);disca.innerHTML=lista.map(([n,c])=>`<li><b>${n}</b><span>${c}</span><span>Na fila</span></li>`).join("")};zera();
function roda(){zera();const li=[...disca.children],fim=i=>{li[i].className=i===2?"atendeu":"foi";li[i].lastChild.textContent=lista[i][2];if(i===1)soma("#cC",38);if(i===2)soma("#cA",47)};if(calmo){soma("#cD",131);[0,1,2].forEach(fim);return}
 for(let i=0;i<3;i++){td.push(setTimeout(()=>{li[i].className="ligando";li[i].lastChild.textContent="Ligando…";soma("#cD",129+i)},500+i*2000),setTimeout(fim,1900+i*2000,i))}}
let rodou=false;quando(disca,()=>{if(!rodou){rodou=true;roda()}},null,.4);$("#denovo").onclick=roda;
}
if($("#time")){// gestor
const equipe=[["Júlia","Falando",134,38,"#DCF3E4"],["Caio","Falando",47,31,"#DCF3E4"],["Bruna","Esperando",22,27,"#F7ECD3"],["Rafael","Intervalo",310,19,"#FDF3C7"]],time=$("#time"),escuta=$("#escuta");let ouvindo=-1,modo=0;
const MOD=[["Só ouvir","Você escuta a ligação. Ninguém te ouve."],["Vendedor","Só o vendedor te ouve. O cliente não."],["Todos","Você entra na conversa com os dois."]];
time.innerHTML=equipe.map(([n,e,s,l,f],i)=>`<li><span class="av">${i?n[0]:'<img src="marca/julia-foto.webp" alt="">'}</span><b>${n}</b><span class="pil2" style="--f:${f}">${e}<span>${mm(s)}</span></span><span class="lg">${l}<small>ligações</small></span>${i<2?`<button type="button" aria-pressed="false" data-i="${i}" aria-label="Ouvir ${n}">Ouvir</button>`:'<span class="vz"></span>'}</li>`).join("");
function mostra(){$$("button",time).forEach(x=>{const on=+x.dataset.i===ouvindo;x.setAttribute("aria-pressed",on);x.textContent=on?"Sair":"Ouvir"});escuta.className="escuta"+(ouvindo<0?"":" fala");if(ouvindo<0)return escuta.innerHTML="<span>Clique em Ouvir para acompanhar uma ligação.</span>";
 escuta.innerHTML=`<div class="ln"><span>Modo Spy em <b>${equipe[ouvindo][0]}</b></span><div class="voz" aria-hidden="true">${barras(26)}</div></div><div class="ln"><div class="mds" role="group" aria-label="Com quem falar">${MOD.map(([n],i)=>`<button type="button" aria-pressed="${i===modo}">${n}</button>`).join("")}</div></div><small>${MOD[modo][1]}</small>`;
 $$(".mds button",escuta).forEach((b,i)=>b.onclick=()=>{modo=i;mostra();$$(".mds button",escuta)[i].focus({preventScroll:true})})}
$$("button",time).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;ouvindo=ouvindo===i?-1:i;modo=0;mostra()});
let tg;quando($("#time"),()=>{clearInterval(tg);tg=setInterval(()=>equipe.forEach((p,i)=>{p[2]++;$(".pil2 span",time.children[i]).textContent=mm(p[2])}),1000)},()=>clearInterval(tg),.3);

 // na pagina de gestao o painel ja abre com uma ligacao em andamento
 if($(".equipe2"))$("#time button").click()}
if($("#espera")){// fila de espera
const gente=[["Transportes Lima","Pode mandar o contrato","2 dias"],["Camila Duarte","Pode me ligar para fechar?","5 h"],["Paulo Ribas","Ainda tem disponível?","1 h"],["Bianca Moura","Qual o prazo de entrega?","12 min"]],cx=$("#espera");
function espera(){cx.innerHTML=`<ul class="fila">${gente.map(([n,m,t])=>`<li><span class="av">${pe(n)}</span><span><b>${n}</b><time>há ${t}</time><small>${m}</small></span><button type="button" aria-label="Responder ${n}">Responder</button></li>`).join("")}</ul>`;cx.style.minHeight="";cx.style.minHeight=cx.offsetHeight+"px";
 $$("button",cx).forEach(b=>b.onclick=()=>{const li=b.closest("li"),ul=li.parentNode;li.classList.add("vai");setTimeout(()=>{li.remove();const p=$("button",ul);if(p)p.focus({preventScroll:true});else{ul.outerHTML='<div class="vazio">Ninguém esperando.<button type="button" class="botao">Ver de novo</button></div>';$("button",cx).onclick=espera}},calmo?0:250)})}
espera();}

/* ---- demonstracao: monta o texto do e-mail; nada e enviado pela pagina ---- */
if($("#pedido")){const f=$("#pedido"),PARA="suporte@rumovi.com",AS="Quero uma demonstração do Rumovi",v=n=>f.elements[n].value.trim();
 const texto=()=>`Olá! Quero ver o Rumovi funcionando.\n\nNome: ${v("nome")}\nO que vendemos: ${v("vende")}\nPessoas no atendimento: ${v("equipe")}\nPlano que interessa: ${v("plano")}\nComo atendemos hoje: ${v("hoje")}\nMelhor horário: ${v("hora")}${v("mais")?"\n\n"+v("mais"):""}`;
 const pinta=()=>{$("#texto").textContent=texto();$("#abrir").href=`mailto:${PARA}?subject=${encodeURIComponent(AS)}&body=${encodeURIComponent(texto().replace(/\n/g,"\r\n"))}`};
 f.oninput=pinta;f.onsubmit=e=>e.preventDefault();pinta();$("#abrir").onclick=e=>{if(!f.reportValidity())e.preventDefault()};
 $("#copiar").onclick=async()=>{if(!f.reportValidity())return;const t=`Para: ${PARA}\nAssunto: ${AS}\n\n${texto()}`;let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement("textarea");a.value=t;document.body.append(a);a.select();ok=document.execCommand("copy");a.remove()}$("#copiou").textContent=ok?"Texto copiado.":"Não deu para copiar. Selecione o texto acima."}}

aoRolar.forEach(f=>f());
