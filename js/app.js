(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.from((r||document).querySelectorAll(s))};
var cfg={t:100,hc:false};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('ce')||'{}'))}catch(e){}
function aplicar(){document.documentElement.style.fontSize=cfg.t+'%';document.body.classList.toggle('hc',cfg.hc);try{localStorage.setItem('ce',JSON.stringify(cfg))}catch(e){}}
aplicar();
var pg=document.body.dataset.pg;
if(pg==='est'){
 var fl=$$('input[name=int]');
 var filtrar=function(){var on=fl.filter(function(f){return f.checked}).map(function(f){return f.value});$$('.curso').forEach(function(c){c.classList.toggle('oculto',on.indexOf(c.dataset.tag)<0)})};
 fl.forEach(function(f){f.onchange=filtrar});filtrar();
 $$('.curso').forEach(function(c){var m=$('.msg',c),d=$('.deshacer',c);
  var set=function(h,t){d.hidden=!h;m.textContent=t};
  $('.agregar',c).onclick=function(){set(1,'Agregado a tu ruta.')};
  $('.descartar',c).onclick=function(){set(1,'Sugerencia descartada.')};
  d.onclick=function(){set(0,'Cambio deshecho.')}});
 $$('.rec').forEach(function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'Recordatorio activo ✓':'Recordarme'}});
 $('#formPost').onsubmit=function(e){e.preventDefault();var c=$('#correo'),ok=c.value&&c.checkValidity();
  $('#errCorreo').textContent=ok?'':'Escribe un correo válido, por ejemplo nombre@correo.com';
  if(!ok)return;$('#estado').textContent='Estado: Recibida. Ya registramos tu postulación.';$('#enviar').disabled=true};
}
if(pg==='pro'){
 var hs=$$('input[name=hab]');
 var calc=function(){var on=hs.filter(function(h){return h.checked}).map(function(h){return h.value});
  $$('.sector').forEach(function(s){var rq=s.dataset.h.split(','),t=rq.filter(function(r){return on.indexOf(r)>=0}),f=rq.filter(function(r){return on.indexOf(r)<0}),p=Math.round(t.length/rq.length*100);
   $('.pct',s).textContent=p+'%';$('.bar i',s).style.width=p+'%';
   $('.por',s).textContent='Coinciden: '+(t.join(', ')||'ninguna')+'. Faltan: '+(f.join(', ')||'ninguna')+'.'})};
 hs.forEach(function(h){h.onchange=calc});calc();
 var filas=$$('#tabla tbody tr');
 var filtra=function(){var m=$('#mod').value,s=+$('#sueldo').value||0,n=0;filas.forEach(function(r){var ok=(m==='todas'||r.dataset.m===m)&&+r.dataset.s>=s;r.classList.toggle('oculto',!ok);if(ok)n++});$('#cuenta').textContent=n+' oportunidades coinciden con tus filtros.'};
 $('#mod').onchange=filtra;$('#sueldo').oninput=filtra;filtra();
 var R={1:[['3 años de experiencia',1],['Inglés intermedio',1],['Certificación PMP',0],['Manejo de datos',1]],2:[['2 años en marketing',1],['Redes sociales',1],['Analítica web',0]],3:[['Experiencia en proyectos',1],['Liderazgo de equipos',1],['Planificación',1]]},sel=0,falta=0;
 $$('input[name=of]').forEach(function(r){r.onchange=function(){sel=r.value;var l=R[sel];falta=l.filter(function(x){return!x[1]}).length;
  $('#reqs').innerHTML=l.map(function(x){return'<li>'+(x[1]?'Cumples: ':'No cumples: ')+x[0]+'</li>'}).join('');
  $('#cumple').textContent='Cumples '+(l.length-falta)+' de '+l.length+' requisitos.';$('#aviso').hidden=true;$('#res').textContent=''}});
 $('#postular').onclick=function(){if(!sel){$('#res').textContent='Primero elige una oferta.';return}
  if(falta){$('#aviso').hidden=false}else{$('#res').textContent='Postulación enviada. Estado: Recibida.'}};
 $('#igual').onclick=function(){$('#aviso').hidden=true;$('#res').textContent='Postulación enviada. Estado: Recibida.'};
 $('#cancel').onclick=function(){$('#aviso').hidden=true};
}
if(pg==='acc'){
 $('#aMenos').onclick=function(){cfg.t=Math.max(90,cfg.t-10);aplicar()};
 $('#aMas').onclick=function(){cfg.t=Math.min(160,cfg.t+10);aplicar()};
 $('#hcb').onclick=function(){cfg.hc=!cfg.hc;aplicar()};
 $('#leer').onclick=function(){if(!('speechSynthesis' in window)){$('#msgAj').textContent='Tu navegador no tiene lectura en voz alta.';return}
  speechSynthesis.cancel();var u=new SpeechSynthesisUtterance($('main').innerText.slice(0,500));u.lang='es-PE';speechSynthesis.speak(u)};
 var ent=function(){$('#ent').textContent='Entendimos: '+($('#q').value||'(nada)')+'. Puedes corregirlo.'};
 $('#dictar').onclick=function(){$('#q').value='Asistente administrativo';ent()};
 $('#buscarBtn').onclick=function(){ent();$('#res').hidden=!$('#q').value.trim()};
 var cv=function(){$('#cvm').textContent=$('#cvv').checked?'Las empresas verificadas pueden ver tu CV.':'Nadie puede ver tu CV.'};
 $('#cvv').onchange=cv;cv();
}
})();
