/* GERADO por rumovi-marca/site-rascunhos/monta-site.py: nao editar aqui.
   Cada bloco so roda na pagina que tem a peca dele. */
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
// Barras de voz: alturas fixas por indice, para nao mudar a cada carregamento
const barras=n=>Array.from({length:n},(_,i)=>{const a=.22+.78*Math.abs(Math.sin(i*1.7)*Math.cos(i*.43));return `<i style="--a:${a.toFixed(2)};--t:${(.28+(i*37%23)/60).toFixed(2)}s"></i>`}).join("");
const quando=(el,entra,sai,t=.45)=>new IntersectionObserver(([e])=>e.isIntersecting?entra():sai?.(),{threshold:t}).observe(el);
const mm=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`,pe=n=>n.split(" ").slice(0,2).map(x=>x[0]).join("");
const SOBRE="Abreu Aguiar Almeida Alves Amaral Andrade Antunes Araújo Assis Avelar Ávila *Azevedo Azevedo Bacelar Baptista Barbosa Barreto Barros Bastos Batista Bento Bezerra Borges Braga Brandão Brito Bueno Cabral Caldas Camargo Campos Cardoso Carneiro Carvalho Castro Cavalcante Chaves Coelho Cordeiro Corrêa Costa Coutinho Cruz Cunha Dantas Dias Diniz Domingues Duarte Dutra Esteves Evangelista Fagundes Falcão Farias Fernandes Ferraz Ferreira Figueiredo Fonseca Franco Freitas Furtado Galvão Garcia Gomes Gonçalves Guedes Guerra Guimarães".split(" "),
 NOME="Marcos Lúcia Paulo Sandra Rafael Bianca Otávio Célia Jorge Vera Tiago Ivone".split(" ");

const telDe=(i,ela)=>`90000-0${String(ela?11:(i*37+120)%880+100).padStart(3,"0")}`;
// menu do celular: fecha ao tocar fora ou com Esc
const menu=$(".menu");addEventListener("click",e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.open){menu.open=false;$("summary",menu).focus()}});

if($("#nomes")){let letra="";$("#nomes").innerHTML=SOBRE.map((s,i)=>{const ela=s[0]==="*",n=ela?"Azevedo":s,a=n[0].normalize("NFD")[0],tel=`90000-0${String(ela?11:(i*37+120)%880+100).padStart(3,"0")}`;let h="";if(a!==letra){letra=a;h=`<b>${a}</b>`}
 return h+`<span class="${ela?"ela":""}" data-t="${tel}">${n} ${ela?"Camila":NOME[i*5%12]}<i></i>${ela?'<svg viewBox="0 0 260 43" preserveAspectRatio="none"><path pathLength="1" d="M226 9C170-1 60 0 22 9-8 17 0 33 40 38c62 7 168 5 202-6 26-9 14-22-34-27"/></svg>':""}</span>`}).join("");
// a pagina da lista desce ate o comeco da tela do CRM
const altura=()=>$("#nomes").style.setProperty("--alto",$("#palco").offsetTop+"px");new ResizeObserver(altura).observe($(".diz"));addEventListener("resize",altura);altura();

}
if($("#modos")){/* ---- demonstracao (crm.js) ---- */
const demo=demoCRM($("#janela"),$$("#modos button"),{calmo});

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


let estreou=false;quando($("#janela"),()=>{if(!estreou&&!demo.modo())demo.liga("whats");estreou=true},null,.5);}
if($("#janela[data-so]"))demoCRM($("#janela"),[],{calmo}).liga("texto");
$$(".passo").forEach(p=>quando(p,()=>p.classList.add("visto"),null,.4));
if($("#meta2"))quando($("#meta2"),()=>$("#meta2").classList.add("visto"),null,.5);
if($("#app")){let pronto=false;new IntersectionObserver(([e],o)=>{if(!e.isIntersecting||pronto)return;pronto=true;o.disconnect();demoCRM($("#ap1"),[],{calmo,cel:true}).liga("video");demoCRM($("#ap2"),[],{calmo,cel:true}).liga("texto")},{rootMargin:"600px"}).observe($("#app"));}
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

/* ---- ligacoes: teclado antigo, cada numero vale tres letras ---- */
if($("#tecla")){
 const T={2:"ABC",3:"DEF",4:"GHI",5:"JKL",6:"MNO",7:"PQRS",8:"TUV",9:"WXYZ"},semAcento=s=>s.normalize("NFD").replace(/[^A-Za-z]/g,"").toUpperCase(),emNumero=s=>[...semAcento(s)].map(c=>Object.keys(T).find(k=>T[k].includes(c))).join("");
 const gente=SOBRE.map((s,i)=>{const ela=s[0]==="*",n=ela?"Azevedo":s;return{n:`${n} ${ela?"Camila":NOME[i*5%12]}`,t:telDe(i,ela),k:emNumero(n+(ela?"Camila":NOME[i*5%12]))}});
 let d="",rel=0,auto=[];const acha=$("#acha"),visor=$("#visor"),tecla=$("#tecla");
 tecla.innerHTML=[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-d="${n}" aria-label="${n}${T[n]?", letras "+T[n]:""}">${n}<small>${T[n]||""}</small></button>`).join("")+'<button type="button" class="apaga" data-d="x">Apagar</button><button type="button" data-d="0" aria-label="0">0<small></small></button><button type="button" class="apaga" data-d="z">Limpar</button>';
 const mostra=()=>{clearInterval(rel);const r=gente.filter(p=>p.k.startsWith(d)||p.t.replace("-","").includes(d)&&d.length>3).slice(0,5);visor.innerHTML=d?d:"<small>Toque nos números para procurar um nome</small>";
  acha.innerHTML=r.length?r.map((p,i)=>`<li><b>${p.n}</b><span>${p.t}</span><i></i><button type="button" data-i="${i}" aria-label="Ligar para ${p.n}, encenação">Ligar</button></li>`).join(""):"<li>Nenhum nome com esses números.</li>";
  $$("button",acha).forEach(b=>b.onclick=()=>{para();clearInterval(rel);const li=b.closest("li");mostraLinha(li,r[b.dataset.i])})};
 const mostraLinha=(li,p)=>{let s=0;const ja=$(".on",acha);if(ja)mostra();const alvo=li.isConnected?li:[...acha.children].find(x=>x.textContent.startsWith(p.n));alvo.className="on";alvo.innerHTML=`<b>${p.n}</b><em>Chamando</em><i></i><button type="button">Desligar</button>`;$("button",alvo).onclick=()=>{mostra();$("button",acha).focus({preventScroll:true})};$("button",alvo).focus({preventScroll:true});rel=setInterval(()=>{s++;if(s>1)$("em",alvo).textContent="Falando "+mm(s-2)},1000)};
 const bate=k=>{const b=$(`[data-d="${k}"]`,tecla);b.classList.add("bate");setTimeout(()=>b.classList.remove("bate"),180);d=k==="x"?d.slice(0,-1):k==="z"?"":(d+k).slice(0,11);mostra()},para=()=>{auto.forEach(clearTimeout);auto=[]};
 $$("button",tecla).forEach(b=>b.onclick=()=>{if(auto.length){para();d=""}bate(b.dataset.d)});mostra();
 // apresentacao: digita A, Z, E sozinho uma vez
 if(calmo){d="293";mostra()}else["2","9","3"].forEach((k,i)=>auto.push(setTimeout(()=>bate(k),900+i*480)));
}

/* ---- whatsapp: transcrever e traduzir ---- */
$$(".voz[data-n]").forEach(v=>{for(let i=0;i<+v.dataset.n;i++){const b=document.createElement("i");b.style.setProperty("--a",(.18+.8*Math.abs(Math.sin(i*1.7)*Math.cos(i*.43))).toFixed(2));v.append(b)}});
$$("[data-vira]").forEach(b=>b.onclick=()=>{const p=document.createElement("p");p.textContent=b.dataset.vira;b.before(p);p.tabIndex=-1;p.focus({preventScroll:true});b.remove()});

/* ---- funcoes: procurar ---- */
if($("#busca")){const c=$("#busca"),limpo=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const filtra=()=>{const q=limpo(c.value.trim());let n=0;$$(".letras>div").forEach(g=>{let tem=false;$$("dl>div",g).forEach(x=>{const ok=limpo(x.textContent+" "+(x.dataset.p||"")).includes(q);x.hidden=!ok;tem=tem||ok;n+=ok});g.hidden=!tem});$("#nada").hidden=n>0;$("#quantas").textContent=q?`${n} ${n===1?"função encontrada":"funções encontradas"}`:""};c.oninput=filtra;c.form.onsubmit=e=>e.preventDefault()}

/* ---- demonstracao: monta o texto do e-mail; nada e enviado pela pagina ---- */
if($("#pedido")){const f=$("#pedido"),PARA="suporte@rumovi.com",AS="Quero uma demonstração do Rumovi",v=n=>f.elements[n].value.trim();
 const texto=()=>`Olá! Quero ver o Rumovi funcionando.\n\nNome: ${v("nome")}\nO que vendemos: ${v("vende")}\nPessoas no atendimento: ${v("equipe")}\nComo atendemos hoje: ${v("hoje")}\nMelhor horário: ${v("hora")}${v("mais")?"\n\n"+v("mais"):""}`;
 const pinta=()=>{$("#texto").textContent=texto();$("#abrir").href=`mailto:${PARA}?subject=${encodeURIComponent(AS)}&body=${encodeURIComponent(texto().replace(/\n/g,"\r\n"))}`};
 f.oninput=pinta;f.onsubmit=e=>e.preventDefault();pinta();$("#abrir").onclick=e=>{if(!f.reportValidity())e.preventDefault()};
 $("#copiar").onclick=async()=>{if(!f.reportValidity())return;const t=`Para: ${PARA}\nAssunto: ${AS}\n\n${texto()}`;let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement("textarea");a.value=t;document.body.append(a);a.select();ok=document.execCommand("copy");a.remove()}$("#copiou").textContent=ok?"Texto copiado.":"Não deu para copiar. Selecione o texto acima."}}
