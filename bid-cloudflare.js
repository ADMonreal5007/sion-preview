'use strict';
(async()=>{
 const form=document.querySelector('#bid-form');if(!form)return;
 const button=form.querySelector('button[type=submit]'),status=document.querySelector('#bid-status'),alertBox=document.querySelector('.preview-alert'),file=form.querySelector('input[type=file]'),success=document.querySelector('#bid-success');let config,mode,widget,token='',busy=false;
 const update=()=>{button.disabled=busy||!token;};
 const message=s=>{status.textContent=s;};
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(busy||!token||!config||!mode)return;
  const docs=[...file.files];if(docs.length>5||docs.reduce((n,f)=>n+f.size,0)>25*1024*1024||docs.some(f=>!f.name.toLowerCase().endsWith('.pdf'))){message('Choose up to five PDF files, with a combined size of 25 MiB or less.');return;}
  busy=true;update();message('Submitting your bid request…');
  try{
   const body=new FormData(form);body.set('cf-turnstile-response',token);
   const res=await fetch(config.apiOrigin+'/api/bid',{method:'POST',body,credentials:'omit',cache:'no-store'});const result=await res.json();if(!res.ok||!result.ok)throw new Error(result.message||'Submission could not be confirmed.');
   form.reset();token='';for(const f of form.querySelectorAll('fieldset'))f.disabled=true;document.querySelector('#bid-turnstile').hidden=true;button.hidden=true;message('Reference: '+result.reference);success.hidden=false;success.focus();return;
  }catch(error){message(error instanceof Error&&error.message!=='Failed to fetch'?error.message:'Submission could not be confirmed. Please contact Sion before trying again. Your form entries are preserved.');token='';if(widget!==undefined)window.turnstile.reset(widget);}
  finally{busy=false;update();}
 });
 try{
  const r=await fetch('cloudflare-config.json',{cache:'no-store'});config=await r.json();if(!/^https:\/\/[^/]+$/.test(config.apiOrigin)||!config.turnstileSiteKey)throw Error();
  const response=await fetch(config.apiOrigin+'/api/status',{credentials:'omit',cache:'no-store'});const info=await response.json();if(!response.ok||!['rehearsal','production'].includes(info.mode))throw Error();mode=info.mode;
  const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;await new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=reject;document.head.append(script);});
  widget=window.turnstile.render('#bid-turnstile',{sitekey:config.turnstileSiteKey,action:'bid',callback:t=>{token=t;update();},'expired-callback':()=>{token='';update();},'error-callback':()=>{token='';update();message('Security check unavailable. Please reload the page.');}});
  form.querySelectorAll('fieldset').forEach(f=>f.disabled=false);file.disabled=false;
  alertBox.textContent=mode==='rehearsal'?'Rehearsal only. Submit fictional information and test PDFs.':'Please submit only the documents needed for your bid request.';
  button.textContent='Submit Bid Request';update();
 }catch{message('The bid service is not configured yet. No data can be submitted.');}
})();
