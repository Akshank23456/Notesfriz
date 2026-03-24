// ── Auth ──────────────────────────────────────────────────────
function showTab(tab) {
    document.getElementById('form-login').style.display  = tab === 'login'  ? '' : 'none';
    document.getElementById('form-signup').style.display = tab === 'signup' ? '' : 'none';
    document.getElementById('tab-login').classList.toggle('active',  tab === 'login');
    document.getElementById('tab-signup').classList.toggle('active', tab === 'signup');
}

async function doLogin() {
    const email    = document.getElementById('login-email').value;
    const password = document.getElementById('login-pass').value;
    try {
        const res = await api.login({ email, password });
        localStorage.setItem('nf_token', res.token);
        localStorage.setItem('nf_role',  res.role);
        localStorage.setItem('nf_email', res.email);
        bootApp();
    } catch(e) {
        document.getElementById('login-err').textContent = e.message;
    }
}

async function doSignup() {
    const name     = document.getElementById('su-name').value;
    const email    = document.getElementById('su-email').value;
    const password = document.getElementById('su-pass').value;
    try {
        const res = await api.signup({ name, email, password });
        localStorage.setItem('nf_token', res.token);
        localStorage.setItem('nf_role',  res.role);
        localStorage.setItem('nf_email', res.email);
        bootApp();
    } catch(e) {
        document.getElementById('signup-err').textContent = e.message;
    }
}

function doLogout() {
    localStorage.clear();
    document.getElementById('auth-screen').style.display = '';
    document.getElementById('app-screen').style.display  = 'none';
}

// ── Boot ──────────────────────────────────────────────────────
function bootApp() {
    const role  = localStorage.getItem('nf_role');
    const email = localStorage.getItem('nf_email');
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('app-screen').style.display  = 'flex';
    document.getElementById('user-email').textContent    = email;

    const nav = document.getElementById('nav-links');
    nav.innerHTML = '';
    if (role === 'USER') {
        nav.innerHTML += `<button class="nav-btn" onclick="showPage('page-create')">✏️  Create Note</button>`;
        nav.innerHTML += `<button class="nav-btn" onclick="showPage('page-notes')">📋  My Notes</button>`;
        showPage('page-create');
    } else {
        nav.innerHTML += `<button class="nav-btn" onclick="showPage('page-admin-users')">👥  All Users</button>`;
        nav.innerHTML += `<button class="nav-btn" onclick="showPage('page-admin-notes')">📝  All Notes</button>`;
        showPage('page-admin-users');
    }
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(pageId).style.display = '';
    if (pageId === 'page-notes')        loadMyNotes();
    if (pageId === 'page-admin-users')  loadAdminUsers();
    if (pageId === 'page-admin-notes')  loadAdminNotes();
}

// ── Notes ─────────────────────────────────────────────────────
async function doCreateNote() {
    const title   = document.getElementById('note-title').value.trim();
    const content = document.getElementById('note-content').value.trim();
    const msg     = document.getElementById('create-msg');
    if (!title || !content) {
        msg.innerHTML = '<p class="error-msg">Please fill in both title and content.</p>';
        return;
    }
    try {
        await api.createNote({ title, content });
        msg.innerHTML = '<p class="success-msg">✅ Note saved!</p>';
        document.getElementById('note-title').value   = '';
        document.getElementById('note-content').value = '';
        setTimeout(() => msg.innerHTML = '', 3000);
    } catch(e) {
        msg.innerHTML = `<p class="error-msg">${e.message}</p>`;
    }
}

async function loadMyNotes() {
    const grid = document.getElementById('notes-grid');
    grid.innerHTML = '<p style="color:#999">Loading...</p>';
    try {
        const notes = await api.myNotes();
        if (!notes.length) { grid.innerHTML = '<p style="color:#999">No notes yet. Create your first one!</p>'; return; }
        grid.innerHTML = notes.map(n => `
            <div class="note-card">
                <h3>${esc(n.title)}</h3>
                <p>${esc(n.content)}</p>
                <div class="meta">📅 ${fmt(n.createdAt)}</div>
                <button class="btn-delete" onclick="deleteNote('${n.id}')">🗑 Delete</button>
            </div>`).join('');
    } catch(e) { grid.innerHTML = `<p class="error-msg">${e.message}</p>`; }
}

async function deleteNote(id) {
    if (!confirm('Delete this note?')) return;
    try { await api.deleteNote(id); loadMyNotes(); }
    catch(e) { alert(e.message); }
}

// ── Admin ─────────────────────────────────────────────────────
async function loadAdminUsers() {
    const c = document.getElementById('admin-users-list');
    c.innerHTML = '<p style="color:#999">Loading...</p>';
    try {
        const users = await api.allUsers();
        c.innerHTML = `<table>
            <tr><th>Name</th><th>Email</th><th>Role</th></tr>
            ${users.map(u => `<tr><td>${esc(u.name||'—')}</td><td>${esc(u.email)}</td><td>${u.role}</td></tr>`).join('')}
        </table>`;
    } catch(e) { c.innerHTML = `<p class="error-msg">${e.message}</p>`; }
}

async function loadAdminNotes() {
    const c = document.getElementById('admin-notes-list');
    c.innerHTML = '<p style="color:#999">Loading...</p>';
    try {
        const notes = await api.allNotes();
        if (!notes.length) { c.innerHTML = '<p style="color:#999">No notes in the system yet.</p>'; return; }
        c.innerHTML = `<table>
            <tr><th>Title</th><th>Owner</th><th>Created</th></tr>
            ${notes.map(n => `<tr><td>${esc(n.title)}</td><td>${esc(n.createdBy)}</td><td>${fmt(n.createdAt)}</td></tr>`).join('')}
        </table>`;
    } catch(e) { c.innerHTML = `<p class="error-msg">${e.message}</p>`; }
}

// ── Helpers ───────────────────────────────────────────────────
function fmt(dt) {
    if (!dt) return '—';
    return new Date(dt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}
function esc(s) {
    if (!s) return '';
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Auto-login if token exists
if (localStorage.getItem('nf_token')) bootApp();
