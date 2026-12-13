const $=q=>document.querySelector(q), r=window.minutesRelease
const size=f=>(f.bytes/1048576).toFixed(1)+' MB'
$('[data-version]').textContent='v'+r.version
$('#win').href=r.windows.path
$('#size').textContent='Windows x64　·　'+size(r.windows)+'　·　未签名测试包'
for(const [k,f] of Object.entries({windows:r.windows,arm:r.arm,intel:r.intel})){
 if(k!=='windows'){
   const link=document.createElement('a');link.href=f.path;link.download='';link.textContent=f.label+' · '+size(f);$('#macfiles').append(link)
 }
 const row=document.createElement('div'),code=document.createElement('code')
 row.textContent=f.label;code.textContent=f.sha256;row.append(code);$('#hash').append(row)
}
for(const item of r.history){
 const h=document.createElement('h3'),time=document.createElement('span'),desc=document.createElement('p')
 time.textContent=item.date;h.textContent='v'+item.version;h.append(time);desc.textContent=item.notes;$('#history').append(h,desc)
}
for(const btn of document.querySelectorAll('[data-img]'))btn.onclick=()=>{
 for(const b of document.querySelectorAll('[data-img]'))b.setAttribute('aria-pressed',b===btn)
 $('#shot').src=btn.dataset.img+'.png';$('#shot').alt=btn.textContent+'示例'
}
$('#zoom').onclick=()=>{$('dialog img').src=$('#shot').src;$('dialog').showModal()}
$('#close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog'))e.target.close()}

