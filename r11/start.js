(async()=>{
  const status=document.getElementById('loadStatus');
  const reload=document.querySelector('#startup a');
  let worlds;
  try{
    worlds=await import('./pack/worlds.mjs');
    const selected=worlds.activeWorld();
    if(!selected){worlds.showMenu();return}
    status.textContent='Opening '+selected.name+'…';
    await (await import('./pack/game.mjs')).started;
  }catch(error){
    status.textContent='The world could not finish loading. Reload to try again.';
    reload.hidden=false;
    if(worlds){
      const back=document.getElementById('startBack');
      back.hidden=false;back.onclick=worlds.exitWorld;
    }
    console.error(error);
  }
})();
