// ============================================================================
// Google Apps Script Web App for 2026 AFA Asia-Pacific Drone Soccer Championship
// Dynamic header/label scanner so merged cells or column shifts never misalign data
// ============================================================================

const SCHEDULE_SHEET_NAME = '比賽流程圖';
const STANDINGS_SHEET_NAME = '小組賽成績';

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const type = (e && e.parameter && e.parameter.type) ? String(e.parameter.type).toLowerCase() : 'all';

    if (type === 'debug') {
      const sheetsInfo = ss.getSheets().map(sh => ({
        name: sh.getName(),
        lastRow: sh.getLastRow(),
        lastCol: sh.getLastColumn(),
        rows: sh.getRange(1, 1, Math.min(40, sh.getLastRow()), Math.min(30, sh.getLastColumn())).getValues()
      }));
      return ContentService
        .createTextOutput(JSON.stringify({ updatedAt: new Date().toISOString(), sheets: sheetsInfo }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const payload = {
      updatedAt: new Date().toISOString(),
      schedule: [],
      standings: [],
      rankings: []
    };

    if (type === 'all' || type === 'schedule') {
      payload.schedule = getScheduleMatches(ss.getSheetByName(SCHEDULE_SHEET_NAME));
    }

    if (type === 'all' || type === 'standings' || type === 'rankings') {
      const sheet = ss.getSheetByName(STANDINGS_SHEET_NAME);
      payload.standings = getStandingsRows(sheet);
      payload.rankings = getRankingRows(sheet);
    }

    return ContentService
      .createTextOutput(JSON.stringify(payload))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function fmtCell(val) {
  if (val === null || val === undefined) return '';
  if (Object.prototype.toString.call(val) === '[object Date]' && !isNaN(val)) {
    return Utilities.formatDate(val, 'Asia/Macao', 'HH:mm');
  }
  return String(val).trim();
}

function isMatchCode(s) {
  return /^[A-D]\d{1,2}-\d{1,2}$/i.test(s);
}

function isTeamCode(s) {
  return /^[A-D][1-5]$/i.test(s);
}

function findTimeNear(values, r) {
  // Scan nearby rows (-2..+2) in first 6 columns for HH:mm
  for (let dr = 0; dr <= 2; dr++) {
    for (const sign of [0, -1, 1]) {
      const rr = r + dr * sign;
      if (rr < 0 || rr >= values.length) continue;
      let start = '';
      let end = '';
      for (let c = 0; c < Math.min(6, values[rr].length); c++) {
        const v = fmtCell(values[rr][c]);
        if (/^\d{1,2}:\d{2}$/.test(v)) {
          if (!start) start = v;
          else if (!end) end = v;
        }
      }
      if (start || end) return { start: start, end: end };
    }
  }
  return { start: '', end: '' };
}

function parseArenaAroundCode(values, r, codeCol, arenaName) {
  const row = values[r];
  const code = fmtCell(row[codeCol]);
  if (!isMatchCode(code)) return null;

  const times = findTimeNear(values, r);
  const results = [];

  // Look in rows [r-1, r, r+1] around codeCol for Red/Blue and team/score cells
  for (let rr = Math.max(0, r - 1); rr <= Math.min(values.length - 1, r + 1); rr++) {
    const curRow = values[rr];
    for (let c = codeCol + 1; c < Math.min(curRow.length, codeCol + 8); c++) {
      const cell = fmtCell(curRow[c]);
      if (/^(Red|Blue)$/i.test(cell)) {
        const side = cell;
        let team = '';
        let slot = '';
        let score = '';

        // Search rightwards on curRow for team name, slot (A1..D5), and score
        for (let k = c + 1; k < Math.min(curRow.length, c + 7); k++) {
          const val = fmtCell(curRow[k]);
          if (!val || /^(Red|Blue|Team|Score|GD|3 Set Points|Sign to Confirm|TBC)$/i.test(val)) continue;
          if (!team && isNaN(Number(val)) && !isTeamCode(val)) {
            team = val;
          } else if (isTeamCode(val) && !slot) {
            slot = val;
          } else if (/^-?\d+(\.\d+)?$/.test(val) && !score) {
            score = val;
          }
        }

        if (team) {
          results.push({
            arena: arenaName,
            matchCode: code,
            startTime: times.start,
            endTime: times.end,
            side: side,
            team: team,
            slot: slot,
            score: score === '' ? '-' : score
          });
        }
      }
    }
  }
  return results;
}

function getScheduleMatches(sheet) {
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  const matches = [];
  const seen = new Set();

  for (let r = 0; r < values.length; r++) {
    const row = values[r];
    for (let c = 0; c < row.length; c++) {
      const v = fmtCell(row[c]);
      if (isMatchCode(v)) {
        const arenaName = c < 13 ? 'Arena A' : 'Arena B';
        const items = parseArenaAroundCode(values, r, c, arenaName);
        for (const item of items) {
          const key = `${item.arena}|${item.matchCode}|${item.side}|${item.team}`;
          if (!seen.has(key)) {
            seen.add(key);
            matches.push(item);
          }
        }
      }
    }
  }
  return matches;
}

function getStandingsRows(sheet) {
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  const rows = [];
  const seen = new Set();

  for (let r = 0; r < values.length; r++) {
    const row = values[r];
    for (let c = 0; c < row.length - 1; c++) {
      const code = fmtCell(row[c]);
      if (isTeamCode(code)) {
        // Team name is usually 1 cell left of team code (A1..D5)
        const teamName = c > 0 ? fmtCell(row[c - 1]) : '';
        if (teamName && !/^team$/i.test(teamName) && !seen.has(code)) {
          seen.add(code);
          // Collect numeric/stat columns after team code
          const nums = [];
          for (let k = c + 1; k < Math.min(row.length, c + 10); k++) {
            const val = fmtCell(row[k]);
            if (/^-?\d+$/.test(val)) nums.push(val);
          }
          // Typical order after Team Number: Total(0), Finished(1), W(2), D(3), L(4), Pts(5), GD(6), Goals(7)
          const w = nums.length >= 3 ? nums[2] : '0';
          const d = nums.length >= 4 ? nums[3] : '0';
          const l = nums.length >= 5 ? nums[4] : '0';
          const pts = nums.length >= 6 ? nums[5] : '0';
          const gd = nums.length >= 7 ? nums[6] : '0';
          const goals = nums.length >= 8 ? nums[7] : '0';

          rows.push({
            team: teamName,
            no: code,
            w: w,
            d: d,
            l: l,
            pts: pts,
            gd: gd,
            goals: goals
          });
        }
      }
    }
  }
  return rows;
}

function getRankingRows(sheet) {
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  const rankings = [];
  const seen = new Set();

  for (let r = 0; r < values.length; r++) {
    const row = values[r];
    for (let c = 0; c < row.length; c++) {
      const label = fmtCell(row[c]);
      if (/^Group\s+[A-G]\s*-\s*(1st|2nd|3rd|4th|5th)$/i.test(label)) {
        const cleanRank = label.replace(/^Group\s+G\s*-/i, 'Group B -');
        let team = '';
        for (let k = c + 1; k < row.length; k++) {
          const v = fmtCell(row[k]);
          if (v && v !== label) {
            team = v;
            break;
          }
        }
        const key = `${cleanRank}|${r}`;
        if (!seen.has(key)) {
          seen.add(key);
          rankings.push({
            rank: cleanRank,
            team: team || '~等待賽果~'
          });
        }
      }
    }
  }
  return rankings;
}
