// 1. Reset scroll position on reload
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('load', function () {
    setTimeout(function () {
        window.scrollTo(0, 0);
    }, 50);
});

// 2. Sidebar & Active Navigation Link Highlighting
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('closeBtn');
    const sidebar = document.getElementById('sidebar');

    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('open');
            sidebar.classList.toggle('active');
        });
    }

    if (closeBtn && sidebar) {
        closeBtn.addEventListener('click', () => {
            if (menuBtn) menuBtn.classList.remove('open');
            sidebar.classList.remove('active');
        });
    }

    document.querySelectorAll('.sidebar a').forEach(link => {
        link.addEventListener('click', () => {
            if (menuBtn) menuBtn.classList.remove('open');
            if (sidebar) sidebar.classList.remove('active');
        });
    });

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.desktop-nav a, .sidebar a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
});

// 3. Team Delegation Modal
function openTeamModal(country, teamName, flagUrl, leader, members) {
    const modal = document.getElementById('teamModal');
    if (!modal) return;
    document.getElementById('modalFlag').src = flagUrl;
    document.getElementById('modalTeamTitle').innerText = country + ' — ' + teamName;
    document.getElementById('modalLeader').innerText = leader;

    const membersUl = document.getElementById('modalMembersList');
    membersUl.innerHTML = '';
    members.forEach(function (member) {
        const li = document.createElement('li');
        li.innerText = member;
        membersUl.appendChild(li);
    });

    modal.style.display = 'flex';
}

function closeTeamModal() {
    const modal = document.getElementById('teamModal');
    if (modal) modal.style.display = 'none';
}

window.addEventListener('click', function (event) {
    const modal = document.getElementById('teamModal');
    if (modal && event.target === modal) {
        modal.style.display = 'none';
    }
});
