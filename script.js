function showTab(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('section-' + id).classList.add('active');
  btn.classList.add('active');
}

function checkPalindromo() {
  const raw = document.getElementById('palindromo-input').value;
  const box = document.getElementById('palindromo-result');
  if (!raw.trim()) { box.className = 'result-box'; box.textContent = 'Esperando entrada…'; return; }
  const clean = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
  const rev = clean.split('').reverse().join('');
  const es = clean === rev;
  box.className = 'result-box ' + (es ? 'ok' : 'err');
  box.textContent = es
    ? `✓  "${raw.trim()}" ES un palíndromo  (normalizado: "${clean}")`
    : `✗  "${raw.trim()}" NO es un palíndromo  ("${clean}" ≠ "${rev}")`;
}

function comparar() {
  const a = parseFloat(document.getElementById('num1').value);
  const b = parseFloat(document.getElementById('num2').value);
  const div = document.getElementById('comparar-result');
  const box = document.getElementById('mayor-result');
  if (isNaN(a) || isNaN(b)) {
    box.className = 'result-box err'; box.textContent = '✗  Introduce dos números válidos.';
    div.style.display = 'block'; return;
  }
  document.getElementById('val1').textContent = a;
  document.getElementById('val2').textContent = b;
  document.getElementById('box1').classList.remove('winner');
  document.getElementById('box2').classList.remove('winner');
  div.style.display = 'block';
  if (a > b) {
    document.getElementById('box1').classList.add('winner');
    box.className = 'result-box ok'; box.textContent = `✓  El mayor es A = ${a}`;
  } else if (b > a) {
    document.getElementById('box2').classList.add('winner');
    box.className = 'result-box ok'; box.textContent = `✓  El mayor es B = ${b}`;
  } else {
    box.className = 'result-box ok'; box.textContent = `=  Ambos son iguales: ${a}`;
  }
}

function mostrarVocales() {
  const frase = document.getElementById('frase3').value;
  const rb = document.getElementById('vocales-result');
  const chips = document.getElementById('vocales-chips');
  const vocales = ['a','e','i','o','u'];
  if (!frase.trim()) { rb.style.display='none'; chips.innerHTML=''; return; }
  const fl = frase.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const enc = vocales.filter(v => fl.includes(v));
  rb.style.display = 'block';
  if (!enc.length) {
    rb.className = 'result-box err'; rb.textContent = '✗  No se encontraron vocales.'; chips.innerHTML='';
  } else {
    rb.className = 'result-box ok'; rb.textContent = `✓  Vocales encontradas: ${enc.join(', ').toUpperCase()}`;
    chips.innerHTML = enc.map(v => `<div class="vowel-chip">${v.toUpperCase()}</div>`).join('');
  }
}

function contarVocales() {
  const frase = document.getElementById('frase4').value;
  const chips = document.getElementById('frecuencia-chips');
  const box = document.getElementById('frecuencia-result');
  const vocales = ['a','e','i','o','u'];
  if (!frase.trim()) { chips.innerHTML=''; box.className='result-box'; box.textContent='Esperando texto…'; return; }
  const fl = frase.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  let total = 0;
  const conteo = {};
  vocales.forEach(v => { conteo[v] = fl.split('').filter(c=>c===v).length; total+=conteo[v]; });
  chips.innerHTML = vocales.map(v =>
    `<div class="vowel-chip">${v.toUpperCase()} <span class="count">×${conteo[v]}</span></div>`
  ).join('');
  const res = vocales.map(v=>`${v.toUpperCase()}: ${conteo[v]}`).join('  |  ');
  box.className = total>0 ? 'result-box ok' : 'result-box';
  box.textContent = res + `  →  Total: ${total}`;
}

function setStatus(estado) {
  const badge = document.getElementById('status-badge');
  const text = document.getElementById('status-text');
  const map = {
    idle:    { cls:'s-idle', txt:'No iniciada' },
    loading: { cls:'s-load', txt:'Cargando…'  },
    done:    { cls:'s-done', txt:'Completada'  },
    error:   { cls:'s-err',  txt:'Error'       }
  };
  const e = map[estado]||map.idle;
  badge.className = 'status-pill ' + e.cls;
  text.textContent = e.txt;
}

function hacerPeticion() {
  const url = document.getElementById('ajax-url').value.trim();
  if (!url) { setStatus('error'); document.getElementById('ajax-content').textContent='✗ Introduce una URL válida.'; return; }
  setStatus('loading');
  document.getElementById('ajax-headers').textContent='Esperando cabeceras…';
  document.getElementById('ajax-content').textContent='Descargando contenido…';
  document.getElementById('code-num').textContent='…';
  document.getElementById('code-txt').textContent='En curso';
  const xhr = new XMLHttpRequest();
  const estados = {0:'No iniciada',1:'Conexión abierta',2:'Enviada',3:'Recibiendo datos',4:'Completada'};
  xhr.onreadystatechange = function() {
    if (xhr.readyState < 4) document.getElementById('status-text').textContent=`[${xhr.readyState}] ${estados[xhr.readyState]||''}`;
  };
  xhr.onload = function() {
    setStatus('done');
    document.getElementById('code-num').textContent = xhr.status;
    document.getElementById('code-txt').textContent = xhr.statusText||'OK';
    document.getElementById('ajax-headers').textContent = xhr.getAllResponseHeaders()||'(sin cabeceras accesibles por CORS)';
    document.getElementById('ajax-content').textContent = xhr.responseText.substring(0,3000)+(xhr.responseText.length>3000?'\n\n[contenido truncado…]':'');
  };
  xhr.onerror = function() {
    setStatus('error');
    document.getElementById('code-num').textContent='0';
    document.getElementById('code-txt').textContent='Error de red / CORS';
    document.getElementById('ajax-headers').textContent='(no disponibles)';
    document.getElementById('ajax-content').textContent='✗ Error de red. Puede estar bloqueado por CORS.\n\nPrueba con: https://jsonplaceholder.typicode.com/todos/1';
  };
  xhr.open('GET', url, true);
  xhr.send();
}

function limpiarAjax() {
  setStatus('idle');
  document.getElementById('ajax-headers').textContent='Las cabeceras aparecerán aquí…';
  document.getElementById('ajax-content').textContent='El contenido descargado aparecerá aquí…';
  document.getElementById('code-num').textContent='—';
  document.getElementById('code-txt').textContent='Sin petición';
}

function saveNotes() {
  const note1Title = document.getElementById('note-1-title').innerText;
  const note1Body = document.getElementById('note-1-body').innerText;
  
  localStorage.setItem('lab-note-1-title', note1Title);
  localStorage.setItem('lab-note-1-body', note1Body);
}

function loadNotes() {
  const note1Title = localStorage.getItem('lab-note-1-title');
  const note1Body = localStorage.getItem('lab-note-1-body');

  if (note1Title !== null) {
    document.getElementById('note-1-title').innerText = note1Title;
  } else {
    document.getElementById('note-1-title').innerText = 'Notas';
  }
  if (note1Body !== null) {
    document.getElementById('note-1-body').innerText = note1Body;
  }
}

function initTimeTracker() {
  updateTimeAndDate();
  setInterval(updateTimeAndDate, 1000);
}

function updateTimeAndDate() {
  const clockEl = document.getElementById('current-clock');
  const dateEl = document.getElementById('current-date');
  if (!clockEl) return;
  
  const now = new Date();
  const pad = (num) => String(num).padStart(2, '0');
  clockEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  
  if (dateEl) {
    const meses = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    const diaMes = now.getDate();
    const mes = meses[now.getMonth()];
    dateEl.textContent = `${diaMes} de ${mes}`;
  }
}

function saveTodos() {
  const jsTodos = [];
  const ajaxTodos = [];
  
  for (let i = 1; i <= 4; i++) {
    const chk = document.getElementById(`todo-js-${i}`);
    const txt = document.getElementById(`todo-js-txt-${i}`);
    if (chk && txt) {
      jsTodos.push({ checked: chk.checked, text: txt.innerText });
    }
  }
  
  for (let i = 1; i <= 4; i++) {
    const chk = document.getElementById(`todo-ajax-${i}`);
    const txt = document.getElementById(`todo-ajax-txt-${i}`);
    if (chk && txt) {
      ajaxTodos.push({ checked: chk.checked, text: txt.innerText });
    }
  }
  
  localStorage.setItem('lab-js-todos', JSON.stringify(jsTodos));
  localStorage.setItem('lab-ajax-todos', JSON.stringify(ajaxTodos));
}

function loadTodos() {
  const savedJS = localStorage.getItem('lab-js-todos');
  if (savedJS) {
    try {
      const todos = JSON.parse(savedJS);
      todos.forEach((todo, idx) => {
        const i = idx + 1;
        const chk = document.getElementById(`todo-js-${i}`);
        const txt = document.getElementById(`todo-js-txt-${i}`);
        if (chk && txt) {
          chk.checked = todo.checked;
          txt.innerText = todo.text;
        }
      });
    } catch (e) {
      console.error("Error loading JS todos from localStorage", e);
    }
  }
  
  const savedAJAX = localStorage.getItem('lab-ajax-todos');
  if (savedAJAX) {
    try {
      const todos = JSON.parse(savedAJAX);
      todos.forEach((todo, idx) => {
        const i = idx + 1;
        const chk = document.getElementById(`todo-ajax-${i}`);
        const txt = document.getElementById(`todo-ajax-txt-${i}`);
        if (chk && txt) {
          chk.checked = todo.checked;
          txt.innerText = todo.text;
        }
      });
    } catch (e) {
      console.error("Error loading AJAX todos from localStorage", e);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('ajax-url').value = window.location.href;
  
  loadNotes();
  const noteIds = ['note-1-title', 'note-1-body'];
  noteIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', saveNotes);
    }
  });

  initTimeTracker();

  loadTodos();
});
