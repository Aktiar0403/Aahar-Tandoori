// simple dashboard counters using Firestore placeholders
document.addEventListener('DOMContentLoaded', ()=>{
  const id = document.getElementById('totalItems');
  if(id){
    // count products from firestore (if configured)
    db.collection('products').get().then(snap=>{
      id.innerText = snap.size;
    }).catch(()=>{ id.innerText = '0'; });
  }
});