/* PocketVonk hulpchat: vaste knoppen en vaste antwoorden. Geen AI, er wordt niets opgeslagen of verstuurd. */
(function(){
  'use strict';
  if(document.querySelector('.pvh'))return;
  var TEL='<a href="https://wa.me/31625269222" target="_blank" rel="noopener">06 25 26 92 22</a>';
  var MAIL='<a href="mailto:info@pocketvonk.nl">info@pocketvonk.nl</a>';
  function a(u,t){return '<a href="'+u+'">'+t+'</a>'}
  function p(){return Array.prototype.map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
  var T={
    start:{t:p('Hoi! Ik ben de automatische hulp van PocketVonk. Ik ben geen mens: ik geef vaste antwoorden.','Waar kan ik mee helpen?'),o:[['Ik huur een powerbank','gast'],['Ik heb een zaak','zaak'],['Ik organiseer een feest of evenement','event'],['Ik wil meeverdienen','verdien'],['Iets anders','contact']]},
    gast:{t:p('Wat wil je weten?'),o:[['Hoe werkt het?','g_hoe'],['Wat kost het?','g_kost'],['Waarom is er €50 gereserveerd?','g_50'],['Ik heb betaald maar kreeg niets','g_niets'],['Ik kan hem niet terugzetten','g_vol'],['De powerbank laadt niet','g_laadt'],['De powerbank is heet, bol of nat','g_heet']]},
    g_hoe:{t:p('Tik op het scherm van het station, betaal met je pas of telefoon en pak de powerbank. De kabels zitten eraan.','Klaar? Zet hem terug in een vrij vak van een PocketVonk-station.'),o:'gast'},
    g_kost:{t:p('€3 per begonnen half uur, met een maximum van €20 per 24 uur. Dat is inclusief btw.'),o:'gast'},
    g_50:{t:p('Dat is een reservering, geen betaling. Je betaalt alleen de huur. De rest komt vrij als je de powerbank terugzet.','Breng je hem niet binnen 24 uur terug, dan betaal je €50 in totaal en is de powerbank van jou.'),o:'gast'},
    g_niets:{t:p('Vervelend. Is er betaald zonder dat je een powerbank kreeg, dan krijg je je geld terug.','Sta je nog bij het station? '+a('/hulp','Stuur ons je probleem')+' of app '+TEL+'. Mailen kan ook: '+MAIL+'. Zet erbij waar het station staat, de datum, de tijd en het bedrag.'),o:'gast'},
    g_vol:{t:p('Lever hem in bij een ander PocketVonk-station, of neem contact op via '+a('/hulp','de hulppagina')+' of '+TEL+'. Vanaf dat moment zetten we je huur stil.','Maak als het kan een foto van het volle station.'),o:'gast'},
    g_laadt:{t:p('Zet hem terug en pak een andere. Mail waar het station staat en de tijd naar '+MAIL+', dan kijken we of je geld terugkrijgt.'),o:'gast'},
    g_heet:{t:p('<b>Gebruik hem niet meer</b> en zet hem niet terug in het station.','Leg hem op een veilige plek, weg van brandbare spullen, en bel direct <a href="tel:+31625269222">06 25 26 92 22</a>.','Zie je rook of vuur? Houd afstand en bel 112.'),o:'gast',w:1},
    zaak:{t:p('Goed dat je kijkt. Wat wil je weten?'),o:[['Wat kost een station?','z_kost'],['Hoe werkt gratis plaatsing?','z_gratis'],['Wat moet ik zelf doen?','z_zelf'],['Wat als het station stuk gaat?','z_stuk'],['Ik wil een station in mijn zaak','z_wil']]},
    z_kost:{t:p('Er zijn twee manieren:','<b>Gratis geplaatst.</b> Op geschikte locaties kost het je niets en krijg je 25% van de opbrengst.','<b>Kopen.</b> Vanaf €949 exclusief btw. De opbrengst is dan van jou.',a('/#prijzen','Bekijk alle prijzen')),o:'zaak'},
    z_gratis:{t:p('PocketVonk plaatst het station en regelt het onderhoud. Jij krijgt 25% van de huuropbrengst, en 40% over alles boven 60 verhuringen per maand.','De looptijd is minimaal 12 maanden. Dit kan op geschikte locaties; PocketVonk beoordeelt elke aanvraag.'),o:'zaak'},
    z_zelf:{t:p('Bij gratis plaatsing zorg jij alleen voor een stopcontact en een plek binnen, met personeel in de buurt. De betalingen en het onderhoud regelt PocketVonk.'),o:'zaak'},
    z_stuk:{t:p('Meld het via '+MAIL+' of '+TEL+'. Het streven is om een storing binnen 7 dagen op te lossen.'),o:'zaak'},
    z_wil:{t:p('Mooi! Laat je gegevens achter via het '+a('/#contact','contactformulier')+' of mail naar '+MAIL+'.','Zet erbij: de naam van je zaak, de plaats en of je wilt kopen of gratis plaatsing. Je hoort binnen twee werkdagen van ons.'),o:'zaak'},
    event:{t:p('Voor een feest of evenement kun je een station per dag huren. Wat wil je weten?'),o:[['Wat kost dagverhuur?','e_kost'],['Kan het ook buiten?','e_buiten'],['Ik wil een station boeken','e_boek']]},
    e_kost:{t:p('Vanaf €149 voor de eerste dag en €75 voor elke dag erbij, exclusief btw. De gasten betalen dan zelf per half uur.','Wil je dat gasten gratis laden? Dan is het vanaf €249 voor de eerste dag en €125 per extra dag. Vraag eerst of deze vorm beschikbaar is.',a('/dagverhuur','Alles over dagverhuur')),o:'event'},
    e_buiten:{t:p('Ja. Voor buiten zijn er stations die beschermd zijn tegen stof en opspattend water (IP54). Zet bij je aanvraag dat het buiten is.'),o:'event'},
    e_boek:{t:p('Vraag de beschikbaarheid aan op de pagina '+a('/dagverhuur','dagverhuur')+'.','Zet erbij: de datum, de plaats, hoeveel gasten je verwacht en of het binnen of buiten is.'),o:'event'},
    verdien:{t:p('Dat kan op twee manieren. Welke past bij jou?'),o:[['Ik wil alleen een tip geven','v_tip'],['Ik wil zelf stations verkopen en plaatsen','v_partner']]},
    v_tip:{t:p('Dan ben je <b>tipgever</b>. Je praat met een eigenaar en geeft de zaak door. PocketVonk doet de rest.','Komt er een station, dan krijg je €50 bij verkoop of €25 bij een gratis geplaatst station. Je krijgt dat binnen 14 dagen na plaatsing; bij koop moet de klant eerst alles betaald hebben. Exclusief btw, vanaf 18 jaar.',a('/startblad','Open het startblad')+' of '+a('/tipgever','tip een zaak')),o:'verdien'},
    v_partner:{t:p('Dan ben je <b>partner</b>. Je regelt het zelf, tot en met de plaatsing.','Je krijgt €150 tot €250 per verkocht station en €50 per gratis geplaatst station. Exclusief btw, vanaf 18 jaar. Je hebt een KvK-nummer nodig.',a('/startblad','Open het startblad')+' of '+a('/partner','word partner')),o:'verdien'},
    contact:{t:p('Staat je vraag er niet bij? Mail naar '+MAIL+'. Je krijgt binnen twee werkdagen antwoord.','Is er iets dringends met een station? App '+TEL+' of bel <a href="tel:+31625269222">hetzelfde nummer</a>.'),o:'start'}
  };
  var st=document.createElement('style');
  st.textContent='.pvh{position:relative;z-index:55;font:400 16px/1.5 Inter,system-ui,sans-serif}.pvh *{box-sizing:border-box}.pvh p{margin:0;max-width:none}.pvh button{font-family:inherit;cursor:pointer}'
  +'.pvh-k{position:fixed;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));min-height:52px;padding:0 20px 0 16px;border:2px solid #0a0d0b;border-radius:999px;background:#8dff1c;color:#0a0d0b;font-weight:700;font-size:16px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 24px rgba(0,0,0,.35)}.pvh-k svg{width:22px;height:22px}.pvh.open .pvh-k{display:none}body:has(.pv-langbar) .pvh-k{bottom:96px}'
  +'.pvh-v{position:fixed;right:16px;bottom:16px;width:380px;max-width:calc(100vw - 24px);height:min(620px,calc(100vh - 32px));height:min(620px,calc(100dvh - 32px));display:none;flex-direction:column;background:#111612;color:#f1f5ef;border:1px solid #38453a;border-radius:20px;overflow:hidden;box-shadow:0 16px 50px rgba(0,0,0,.5)}.pvh.open .pvh-v{display:flex}'
  +'.pvh-h{display:flex;align-items:center;gap:10px;padding:12px 8px 12px 16px;background:#182019;border-bottom:1px solid #263027}.pvh-h i{width:10px;height:10px;border-radius:50%;background:#8dff1c;flex:none}.pvh-h div{flex:1;line-height:1.3}.pvh-h b{display:block}.pvh-h span{font-size:13px;color:#a3b0a4}.pvh-x{width:44px;height:44px;border:0;background:transparent;color:#f1f5ef;font-size:26px;line-height:1}'
  +'.pvh-l{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px;display:flex;flex-direction:column;gap:10px}.pvh-m{max-width:90%;padding:10px 14px;border-radius:16px;font-size:15.5px;overflow-wrap:anywhere;align-self:flex-start;background:#182019;border:1px solid #263027}.pvh-m p+p{margin-top:8px}.pvh-m a{color:#8dff1c;font-weight:600;text-decoration:underline}.pvh-m.ik{align-self:flex-end;background:#8dff1c;color:#0a0d0b;font-weight:600}.pvh-m.let{border-color:#ffc531}'
  +'.pvh-o{display:flex;flex-direction:column;gap:8px;margin-top:4px}.pvh-o button{min-height:46px;padding:10px 16px;text-align:left;font-weight:600;font-size:15px;line-height:1.3;color:#f1f5ef;background:transparent;border:1px solid #8dff1c;border-radius:24px}.pvh-o button:hover{background:rgba(141,255,28,.14)}.pvh-o .t{border-color:#4a584c;color:#c3cec4}'
  +'.pvh button:focus-visible,.pvh a:focus-visible{outline:3px solid #2b6bff;outline-offset:2px}@media(max-width:480px){.pvh-v{right:12px;bottom:12px}}@media print{.pvh{display:none!important}}';
  document.head.appendChild(st);
  var w=document.createElement('div');w.className='pvh';
  w.innerHTML='<button type="button" class="pvh-k" aria-expanded="false" aria-controls="pvh-v"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4z"/></svg>Hulp</button><section class="pvh-v" id="pvh-v" role="dialog" aria-label="Hulpchat PocketVonk"><div class="pvh-h"><i></i><div><b>PocketVonk hulp</b><span>Automatische hulp, dag en nacht</span></div><button type="button" class="pvh-x" aria-label="Sluit de hulpchat">&times;</button></div><div class="pvh-l" aria-live="polite" tabindex="-1"></div></section>';
  document.body.appendChild(w);
  var k=w.querySelector('.pvh-k'),l=w.querySelector('.pvh-l'),x=w.querySelector('.pvh-x'),o=document.createElement('div'),gestart=false;
  o.className='pvh-o';
  function zeg(h,c){var d=document.createElement('div');d.className='pvh-m '+c;d.innerHTML=h;l.insertBefore(d,o);return d}
  function knop(t,n,terug){var b=document.createElement('button');b.type='button';b.textContent=t;if(terug)b.className='t';b.addEventListener('click',function(){var v=zeg('','ik');v.textContent=t;toon(n,v)});o.appendChild(b)}
  function toon(id,v){
    var s=T[id];zeg(s.t,s.w?'let':'');o.innerHTML='';
    if(typeof s.o==='string'){if(s.o!=='start')knop('Nog een vraag hierover',s.o,1);knop('Terug naar het begin','start',1)}
    else{s.o.forEach(function(q){knop(q[0],q[1])});if(id!=='start')knop('Terug naar het begin','start',1)}
    if(v){l.scrollTop=v.offsetTop-l.offsetTop-12;l.focus({preventScroll:true})}
  }
  function open(){if(!gestart){gestart=true;l.appendChild(o);toon('start')}w.classList.add('open');k.setAttribute('aria-expanded','true');x.focus({preventScroll:true})}
  function dicht(){w.classList.remove('open');k.setAttribute('aria-expanded','false');k.focus({preventScroll:true})}
  k.addEventListener('click',open);x.addEventListener('click',dicht);
  w.addEventListener('keydown',function(e){if(e.key==='Escape')dicht()});
  l.addEventListener('click',function(e){var h=e.target.closest('a');if(h&&h.getAttribute('href').indexOf('/')===0)dicht()});
})();
