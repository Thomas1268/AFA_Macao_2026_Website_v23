// Google Apps Script Web App Endpoint for 2026 AFA Macao Live Sync
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyRVbMpzIbg__X981jSek7YDaXVPLf8ZMJ2gFywV3pAl7tHLFygAsIO2e5jEgUEsSI2nw/exec';
const CACHE_KEY = 'afa_macao_2026_live_cache_v12';

async function fetchWithRetry(url, retries = 2, delay = 1000) {
  for (let i = 0; i <= retries; i++) {
    try {
      const response = await fetch(url, { method: 'GET', redirect: 'follow' });
      if (response.ok) return await response.json();
    } catch (err) {
      if (i === retries) throw err;
      await new Promise(res => setTimeout(res, delay));
    }
  }
}

function cleanValue(val) {
  if (val === undefined || val === null || val === '') return '0';
  const str = String(val).trim();
  if (str.includes('1899-') || str.includes('1900-') || str.includes('T') || str.includes('Z')) return '0';
  return str;
}

let currentArenaFilter = 'ALL';
let latestScheduleData = [];

function setArenaFilter(arena) {
  currentArenaFilter = arena;
  document.querySelectorAll('.arena-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.arena === arena);
  });
  renderLiveSchedule(latestScheduleData);
}

function renderLiveSchedule(matches) {
  latestScheduleData = Array.isArray(matches) ? matches : [];
  const tbody = document.getElementById('live-schedule-tbody');
  if (!tbody) return;

  const filtered = currentArenaFilter === 'ALL'
    ? latestScheduleData
    : latestScheduleData.filter(m => String(m.arena || '').toUpperCase() === currentArenaFilter);

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="loading-text">AWAITING MATCH SCHEDULE SYNC...</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map(m => {
    const sideUpper = String(m.side || '').toUpperCase();
    const sideColor = sideUpper === 'RED' ? '#ff4d4d' : (sideUpper === 'BLUE' ? '#38bdf8' : '#aaa');
    const slotText = m.slot ? ` <small style="color:#888;">(${m.slot})</small>` : '';
    return `
    <tr>
      <td>${m.startTime || '-'} – ${m.endTime || '-'}</td>
      <td><strong>${m.matchCode || '-'}</strong></td>
      <td>${m.arena || '-'}</td>
      <td style="text-align:left; padding-left:10px;">${m.team || '-'}${slotText}</td>
      <td style="font-weight:700; color:${sideColor};">${m.side || '-'}</td>
      <td class="highlight-pts">${m.score ?? '-'}</td>
    </tr>
  `;
  }).join('');
}

function renderStandingsFromObjects(standings) {
  const tbody = document.getElementById('standing-tbody');
  if (!tbody) return;
  if (!Array.isArray(standings) || standings.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="loading-text">AWAITING STANDINGS DATA...</td></tr>';
    return;
  }
  let html = '';
  let lastGroup = '';
  standings.forEach(item => {
    const grp = (item.no || '').charAt(0).toUpperCase();
    if (lastGroup && grp && grp !== lastGroup) {
      html += '<tr class="group-divider"><td colspan="8"></td></tr>';
    }
    if (grp) lastGroup = grp;
    html += `
      <tr>
        <td style="text-align:left; padding-left:10px; font-weight:bold;">${item.team || '-'}</td>
        <td>${item.no || '-'}</td>
        <td>${cleanValue(item.w)}</td>
        <td>${cleanValue(item.d)}</td>
        <td>${cleanValue(item.l)}</td>
        <td class="highlight-pts">${cleanValue(item.pts)}</td>
        <td>${cleanValue(item.gd)}</td>
        <td>${cleanValue(item.goals)}</td>
      </tr>
    `;
  });
  tbody.innerHTML = html;
}

function renderRankingsFromObjects(rankings) {
  const tbody = document.getElementById('ranking-tbody');
  if (!tbody) return;
  if (!Array.isArray(rankings) || rankings.length === 0) {
    tbody.innerHTML = '<tr><td colspan="2" class="loading-text">AWAITING RANKING DATA...</td></tr>';
    return;
  }
  let html = '';
  let currentGroup = '';
  rankings.forEach(r => {
    const rankLabel = String(r.rank || '').trim();
    const teamName = String(r.team || '').trim() || '~等待賽果~';
    const grpMatch = rankLabel.match(/Group\s+[A-D]/i);
    const grpName = grpMatch ? grpMatch[0].toUpperCase() : '';
    if (grpName && grpName !== currentGroup) {
      currentGroup = grpName;
      html += `<tr class="rank-group-header"><td colspan="2">${currentGroup}</td></tr>`;
    }
    const shortRank = rankLabel.replace(/Group\s+[A-D]\s*-\s*/i, '');
    const badgeClass = /1st/i.test(shortRank) ? 'badge-1st' : (/2nd/i.test(shortRank) ? 'badge-2nd' : 'badge-normal');
    html += `
      <tr>
        <td style="text-align:left; padding-left:10px;"><span class="rank-badge ${badgeClass}">${shortRank}</span></td>
        <td style="font-weight:600;">${teamName}</td>
      </tr>
    `;
  });
  tbody.innerHTML = html;
}

function renderPayload(data) {
  if (!data) return;
  if (Array.isArray(data)) {
    // Legacy sheet row-array compatibility
    renderStandingsFromObjects([]);
    renderRankingsFromObjects([]);
    return;
  }
  renderLiveSchedule(data.schedule || []);
  renderStandingsFromObjects(data.standings || []);
  renderRankingsFromObjects(data.rankings || []);
}

async function fetchGoogleSheetData() {
  const scheduleObj = document.getElementById('live-schedule-tbody');
  const standingObj = document.getElementById('standing-tbody');
  const rankingObj = document.getElementById('ranking-tbody');
  if (!scheduleObj && !standingObj && !rankingObj) return;

  if (!SCRIPT_URL) {
    if (scheduleObj) scheduleObj.innerHTML = '<tr><td colspan="6" class="loading-text">CONFIGURE SCRIPT_URL IN js/standings.js TO SYNC GOOGLE SHEET</td></tr>';
    if (standingObj) standingObj.innerHTML = '<tr><td colspan="8" class="loading-text">OFFICIAL DRAW ON 7 DEC 2026 (19:00) • LIVE SCORING STARTS 8 DEC 13:00</td></tr>';
    if (rankingObj) rankingObj.innerHTML = '<tr><td colspan="2" class="loading-text">GROUP RANKINGS SYNC LIVE DURING COMPETITION</td></tr>';
    return;
  }

  const cachedData = localStorage.getItem(CACHE_KEY);
  if (cachedData) {
    try {
      renderPayload(JSON.parse(cachedData));
    } catch (e) {
      console.warn('Cache parse error', e);
    }
  }

  try {
    const data = await fetchWithRetry(`${SCRIPT_URL}?type=all&t=${Date.now()}`, 2, 1000);
    if (data && !data.error) {
      renderPayload(data);
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    }
  } catch (err) {
    console.error('Google Sheet sync failed:', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  fetchGoogleSheetData();
  setInterval(fetchGoogleSheetData, 30000);
});

window.setArenaFilter = setArenaFilter;
