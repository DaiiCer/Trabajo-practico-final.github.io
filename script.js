// script.js - Lógica para likes, agregar definiciones, login y búsqueda
document.addEventListener('DOMContentLoaded', function(){
  const cardsContainer = document.getElementById('cards');
  const loginBtn = document.getElementById('loginBtn');
  const addDefBtn = document.getElementById('addDef');
  const addMemberBtn = document.getElementById('addMemberBtn');
  const membersContainer = document.getElementById('members');
  const searchInput = document.getElementById('search');
  const userGreeting = document.getElementById('userGreeting');

  // Delegación global para botones Me gusta (funciona para cards y members)
  document.addEventListener('click', function(e){
    if(e.target.classList.contains('like')){
      const parent = e.target.closest('.card, .member');
      if(!parent) return;
      const likesEl = parent.querySelector('.likes');
      let count = parseInt(likesEl.getAttribute('data-count') || '0', 10);
      count += 1;
      likesEl.setAttribute('data-count', String(count));
      likesEl.textContent = String(count);
      parent.classList.add('liked');
      // Mostrar alerta con el nombre del item
      const nameEl = parent.querySelector('.term, .member-name');
      const name = nameEl ? nameEl.innerText.split('\n')[0] : 'item';
      alert('This page says "' + name + '" was liked');
    }
  });

  // Add Definition
  addDefBtn.addEventListener('click', function(){
    const term = prompt('Ingrese el término (p.ej. ninja):');
    if(!term) return;
    const def = prompt('Ingrese la definición:');
    if(!def) return;

    const article = document.createElement('article');
    article.className = 'card';
    article.setAttribute('data-term', term.toLowerCase());
    article.innerHTML = `\n      <h2 class="term">${escapeHtml(term)} <small class="pos">noun</small></h2>\n      <p class="definition">${escapeHtml(def)}</p>\n      <div class="card-footer">\n        <button class="btn like">Me gusta</button>\n        <div class="likes" data-count="0">0</div>\n      </div>`;
    cardsContainer.appendChild(article);
  });

  // Add Member (solo si está logueado)
  addMemberBtn.addEventListener('click', function(){
    if(!logged){
      alert('Debes iniciar sesión para agregar miembros');
      return;
    }
    const name = prompt('Nombre del nuevo miembro:');
    if(!name) return;
    const div = document.createElement('div');
    div.className = 'member';
    div.innerHTML = `\n      <img class="member-avatar" src="images/user-icon.png" alt="avatar" onerror="this.style.display='none'"/>\n      <div class="member-name">${escapeHtml(name)}</div>\n      <div class="member-footer">\n        <button class="btn like">Me gusta</button>\n        <div class="likes" data-count="0">0</div>\n      </div>`;
    membersContainer.appendChild(div);
  });

  // Login toggle (pide nombre y habilita agregar miembros)
  let logged = false;
  let loggedUser = null;
  loginBtn.addEventListener('click', function(){
    if(!logged){
      const name = prompt('Ingrese su nombre para iniciar sesión:');
      if(!name){
        return; // no iniciamos sesión si no hay nombre
      }
      logged = true;
      loggedUser = name;
      loginBtn.textContent = 'Logout';
      userGreeting.textContent = 'Hola, ' + name;
      addMemberBtn.disabled = false;
      alert('Has iniciado sesión como ' + name);
    } else {
      // logout
      logged = false;
      loggedUser = null;
      loginBtn.textContent = 'Login';
      userGreeting.textContent = '';
      addMemberBtn.disabled = true;
      alert('Has cerrado sesión (simulado)');
    }
  });

  // Búsqueda simple por término o contenido
  
  searchInput.addEventListener('input', function(){
    const q = this.value.trim().toLowerCase();
    const cards = Array.from(cardsContainer.querySelectorAll('.card'));
    cards.forEach(card => {
      const term = (card.getAttribute('data-term')||'') + ' ' + (card.textContent||'');
      if(q === '' || term.toLowerCase().includes(q)){
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });

  // Pequeña función para evitar inyección en las inserciones simples
  function escapeHtml(text){
    const map = { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;" };
    return text.replace(/[&<>"']/g, function(m){ return map[m]; });
  }
});