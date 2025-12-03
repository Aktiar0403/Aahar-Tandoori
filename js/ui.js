// inject components
async function loadComponent(path, targetId){
  const res = await fetch(path);
  const txt = await res.text();
  document.getElementById(targetId).innerHTML = txt;
}
document.addEventListener('DOMContentLoaded', ()=>{
  if(document.getElementById('sidebar-root')) loadComponent('components/sidebar.html','sidebar-root');
  if(document.getElementById('topbar-root')) loadComponent('components/topbar.html','topbar-root');
});