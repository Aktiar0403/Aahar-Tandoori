// Simple auth flow (requires firebase-config.js)
document.addEventListener('DOMContentLoaded', ()=> {
  const loginBtn = document.getElementById('loginBtn');
  if(loginBtn){
    loginBtn.addEventListener('click', async ()=>{
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      try{
        await auth.signInWithEmailAndPassword(email, password);
        window.location.href = 'dashboard.html';
      }catch(e){
        document.getElementById('login-msg').innerText = e.message;
      }
    });
  }

  // Protect pages: redirect to login if not logged in
  auth.onAuthStateChanged(user=>{
    const protectedPaths = ['dashboard.html','pages/products.html','pages/orders.html','pages/kitchen-stock.html','pages/reports.html','pages/settings.html'];
    const path = location.pathname.split('/').pop();
    if(!user && protectedPaths.includes(path)){
      location.href = 'index.html';
    }
  });
});

function logout(){
  auth.signOut().then(()=> location.href = 'index.html');
}