(function(){
 const key=(owner,day)=>'fc-daily-notice191:'+owner+':'+day;
 const date=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 function get(){try{return activeAccount&&localStorage.getItem(key(activeAccount,date()))==='new';}catch{return false;}}
 function paint(){for(const n of [$('hubEvents'),$('wallet')])n?.classList.toggle('fcUnread191',!!get());}
 function acknowledge(){if(!get())return;try{localStorage.setItem(key(activeAccount,date()),'read')}catch{}paint();}
 window.FCDaily191={confirm(owner,day,fresh){try{const k=key(owner,day);if(fresh)localStorage.setItem(k,'new');else if(!localStorage.getItem(k))localStorage.setItem(k,'read');}catch{}paint();}};
 const old=eventsHub;eventsHub=function(...args){const earned=get();const ret=old(...args);const section=$('dailyGift')?.closest('.hub-feature');if(section){let claimed=false;try{claimed=!!localStorage.getItem(key(activeAccount,date()))}catch{}section.innerHTML='<strong>每日登入獎勵</strong><p>'+(!window.FCOnlineDB?.()?'使用 Google 帳號登入，即可每日自動取得 100 絨幣。':claimed?'今日的 100 絨幣已自動入帳。':'每日登入自動取得 100 絨幣，正在等待伺服器同步。')+'</p>';}if(earned){const n=document.createElement('div');n.className='fcDaily191';n.textContent='今日登入獎勵：100 絨幣已自動入帳';$('dialog')?.prepend(n);acknowledge();}return ret;};
 if($('hubEvents'))$('hubEvents').onclick=()=>eventsHub();$('wallet')?.addEventListener('click',()=>{if(get()){toast('今日登入獎勵：100 絨幣已入帳');acknowledge();}});
 setInterval(paint,1500);paint();
})();
