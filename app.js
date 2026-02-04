let DATA=[];
const rows=document.getElementById('rows');
const stats=document.getElementById('stats');

function num(r){if(!r)return null;return Number(String(r).replace('~',''));}

function render(list){
 rows.innerHTML='';
 list.forEach(d=>{
  rows.innerHTML+=`<tr>
  <td>${d.reviewNumber}</td>
  <td>${d.restaurant}</td>
  <td>${d.city}</td>
  <td>${d.rating||'—'}</td>
  <td>${d.videoDate||'—'}</td>
  <td>${d.platform}</td>
  <td>${d.verificationStatus}</td>
  <td>${d.notes||''}</td></tr>`;
 });
 stats.textContent=`Showing ${list.length} reviews`;
}

function apply(){
 let list=[...DATA];
 const q=document.getElementById('q').value.toLowerCase();
 const status=document.getElementById('status').value;
 const sort=document.getElementById('sort').value;

 if(q) list=list.filter(x=>(x.restaurant+x.city+x.notes).toLowerCase().includes(q));
 if(status) list=list.filter(x=>x.verificationStatus===status);

 if(sort==='rating_desc') list.sort((a,b)=>(num(b.rating)||0)-(num(a.rating)||0));
 if(sort==='name_asc') list.sort((a,b)=>a.restaurant.localeCompare(b.restaurant));
 if(sort==='date_desc') list.sort((a,b)=>(b.videoDate||'').localeCompare(a.videoDate||''));

 render(list);
}

document.getElementById('q').oninput=apply;
document.getElementById('status').onchange=apply;
document.getElementById('sort').onchange=apply;
document.getElementById('reset').onclick=()=>{location.reload();};

fetch('data.json').then(r=>r.json()).then(d=>{DATA=d;apply();});
