'use strict';
(() => {
  const tracks = [
    {id:'pmjDuhIPUm0', title:'De Mí Enamórate', artist:'Juan Gabriel'},
    {id:'fYisEGn8etQ', title:'5-7', artist:'Tito Double P, Junior H'},
    {id:'h5N8wDy25F0', title:'Abrázame Muy Fuerte', artist:'Juan Gabriel'},
    {id:'tPaSYnNKMas', title:'RIKI', artist:'Neton Vega'},
    {id:'JYekRpqL4O8', title:'EoO', artist:'Bad Bunny'},
    {id:'gdZLi9oWNZg', title:'Dynamite', artist:'BTS'}
  ];
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const frame = $('#music-frame'), panel = $('#music-player'), status = $('#music-status'), source = $('#music-source');
  let player = null, ready = false, loading = false, playing = false, muted = false, current = -1, queue = [], timer;
  const audio=$('#local-audio'), files=$('#local-audio-files'), online=$('#online-mode');
  let localTracks=[], localMode=false, localIndex=-1, localQueue=[], localUrl='';
  function shuffle(items) {
    for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}
    return items;
  }
  function takeNext(){
    if(!queue.length){queue=shuffle(tracks.map((_,i)=>i));if(queue.length>1 && queue[0]===current) [queue[0],queue[1]]=[queue[1],queue[0]];}
    return queue.shift();
  }
  function update(){
    all('[data-music="play"]').forEach(b=>{b.disabled=loading; b.textContent=b.closest('.dock-controls')?(playing?'Ⅱ':'▶'):(playing?'Ⅱ Pausar':'▶ Reproducir');b.setAttribute('aria-label',playing?'Pausar música':'Reproducir música');});
    all('[data-music="mute"]').forEach(b=>{b.disabled=localMode?localIndex<0:!ready;b.setAttribute('aria-pressed',String(muted));b.setAttribute('aria-label',muted?'Activar sonido':'Silenciar');b.textContent=b.closest('.dock-controls')?(muted?'🔇':'🔊'):(muted?'Activar sonido':'Silenciar');});
    all('[data-music="next"]').forEach(b=>b.disabled=loading);
    all('.track').forEach((b,i)=>{b.disabled=loading;b.setAttribute('aria-pressed',String(!localMode&&i===current));});
    $('.music-console').classList.toggle('is-playing',playing);
  }
  function select(index){
    current=index;queue=queue.filter(i=>i!==index);const t=tracks[index];
    $('#now-title').textContent=`${t.title} — ${t.artist}`;$('#dock-title').textContent=t.title;
    source.href=`https://www.youtube.com/watch?v=${t.id}`;$('.dock-controls').hidden=false;panel.hidden=false;
    status.textContent='Cargando canción…';update();
  }
  function fail(message){clearTimeout(timer);loading=false;ready=false;playing=false;status.textContent=message;update();if(player){try{player.destroy();}catch{}}player=null;frame.replaceChildren();}
  function load(index){
    select(index);
    if(ready){try{player.loadVideoById(tracks[current].id);if(muted)player.mute();}catch{fail('No se pudo cargar. Intenta reproducir o abre YouTube.');}return;}
    if(loading)return;loading=true;update();
    if(location.protocol==='file:'){fail('Abre Abrir_portafolio.bat para usar YouTube, o selecciona tus archivos de audio.');return;}
    const init=()=>{
      if(!loading)return;
      const iframe=document.createElement('iframe');iframe.id='youtube-player';iframe.title='Reproductor oficial de YouTube';iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.src=`https://www.youtube.com/embed/${tracks[current].id}?enablejsapi=1&autoplay=1&playsinline=1&controls=1&rel=0&origin=${encodeURIComponent(location.origin)}`;frame.replaceChildren(iframe);
      try {player=new YT.Player(iframe,{events:{onReady:e=>{clearTimeout(timer);ready=true;loading=false;if(muted)e.target.mute();e.target.playVideo();if(!playing)status.textContent='Si no comienza, pulsa reproducir en el video.';update();},onStateChange:e=>{playing=e.data===1; if(ready){try{muted=e.target.isMuted();}catch{}} if(e.data===0&&ready){load(takeNext());return;}status.textContent=playing?'Reproduciendo · aleatorio':e.data===2?'En pausa':e.data===3?'Cargando…':'Lista para reproducir';update();},onAutoplayBlocked:()=>{playing=false;status.textContent='El navegador bloqueó el inicio. Pulsa reproducir de nuevo.';update();},onError:e=>{playing=false;loading=false;clearTimeout(timer);status.textContent=`YouTube bloqueó la pista (${e.data}). Prueba Siguiente, abre YouTube o usa tus archivos de audio.`;update();}}});}catch{fail('No se pudo iniciar YouTube. Intenta de nuevo.');}
    };
    timer=setTimeout(()=>fail('YouTube no respondió. Intenta de nuevo o abre la canción en YouTube.'),15000);
    if(window.YT&&typeof YT.Player==='function'){init();return;}
    window.onYouTubeIframeAPIReady=init;
    let script=document.querySelector('#youtube-api');if(script)script.remove();script=document.createElement('script');script.id='youtube-api';script.src='https://www.youtube.com/iframe_api';script.async=true;script.onerror=()=>fail('No se pudo conectar con YouTube. Comprueba tu conexión.');document.head.appendChild(script);
  }
  all('[data-music]').forEach(b=>b.addEventListener('click',()=>{
    switch(b.dataset.music){
      case 'play': if(loading)return;if(localMode){if(localIndex<0){playLocal(nextLocal());return;}if(audio.paused)audio.play().catch(()=>status.textContent='Pulsa reproducir de nuevo.');else audio.pause();return;}if(!ready){load(current<0?takeNext():current);return;}if(playing)player.pauseVideo();else player.playVideo();break;
      case 'mute':if(localMode){audio.muted=!audio.muted;muted=audio.muted;update();return;}if(!ready)return;muted=!player.isMuted();if(muted)player.mute();else player.unMute();update();break;
      case 'next':if(localMode){playLocal(nextLocal());return;}if(!loading)load(takeNext());break;
    }
  }));
  all('.track').forEach((b,i)=>b.addEventListener('click',()=>{if(!loading){if(localMode)exitLocal();queue=shuffle(tracks.map((_,j)=>j).filter(j=>j!==i));load(i);}}));
  function nextLocal(){if(!localTracks.length)return -1;if(!localQueue.length){localQueue=shuffle(localTracks.map((_,i)=>i));if(localQueue.length>1&&localQueue[0]===localIndex)[localQueue[0],localQueue[1]]=[localQueue[1],localQueue[0]];}return localQueue.shift();}
  function playLocal(i){if(i<0)return;localIndex=i;audio.pause();if(localUrl)URL.revokeObjectURL(localUrl);localUrl=URL.createObjectURL(localTracks[i]);audio.src=localUrl;audio.muted=muted;audio.hidden=false;const title=localTracks[i].name.replace(/\.[^.]+$/,'');$('#now-title').textContent=title;$('#dock-title').textContent=title;$('.dock-controls').hidden=false;status.textContent='Audio local · aleatorio';audio.play().catch(()=>{status.textContent='Pulsa reproducir para iniciar el audio.';update();});update();}
  function exitLocal(){localMode=false;audio.pause();audio.removeAttribute('src');audio.load();audio.hidden=true;if(localUrl)URL.revokeObjectURL(localUrl);localUrl='';localIndex=-1;localQueue=[];files.value='';online.hidden=true;playing=false;current=-1;queue=[];$('#now-title').textContent='Tu próxima canción, al azar.';$('#dock-title').textContent='Mi playlist';status.textContent='Pulsa reproducir para comenzar.';update();}
  files.addEventListener('change',()=>{if(!files.files.length)return;localTracks=[...files.files];clearTimeout(timer);loading=false;ready=false;if(player){try{player.destroy();}catch{}}player=null;frame.replaceChildren();panel.hidden=true;localMode=true;localIndex=-1;localQueue=[];online.hidden=false;playLocal(nextLocal());});
  online.addEventListener('click',exitLocal);
  audio.addEventListener('play',()=>{if(localMode){playing=true;status.textContent='Reproduciendo audio local';update();}});
  audio.addEventListener('pause',()=>{if(localMode){playing=false;status.textContent='En pausa';update();}});
  audio.addEventListener('ended',()=>{if(localMode)playLocal(nextLocal());});
  audio.addEventListener('volumechange',()=>{if(localMode){muted=audio.muted;update();}});
  audio.addEventListener('error',()=>{if(localMode){playing=false;status.textContent='No se pudo reproducir este archivo. Prueba Siguiente.';update();}});
  update();
})();
