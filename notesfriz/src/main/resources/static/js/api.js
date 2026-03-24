async function request(path, options = {}) {
    const headers = { 'Content-Type': 'application/json' };
    const token = localStorage.getItem('nf_token');
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(path, { ...options, headers });

    if (res.status === 401) {
        localStorage.clear();
        location.href = '/';
        return;
    }

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
}

const api = {
    login:      body => request('/auth/login',       { method: 'POST', body: JSON.stringify(body) }),
    signup:     body => request('/auth/signup',      { method: 'POST', body: JSON.stringify(body) }),
    createNote: body => request('/user/notes',       { method: 'POST', body: JSON.stringify(body) }),
    myNotes:    ()   => request('/user/notes'),
    deleteNote: id   => request(`/user/notes/${id}`, { method: 'DELETE' }),
    allUsers:   ()   => request('/admin/users'),
    allNotes:   ()   => request('/admin/notes'),
};
