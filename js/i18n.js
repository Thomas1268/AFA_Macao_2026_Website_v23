// Bilingual EN / 繁中 Switcher for 2026 AFA Asia-Pacific Drone Soccer Championship
(function () {
    const STORAGE_KEY = 'afa_macao_2026_lang';

    // Exact phrase dictionary for elements marked or matched
    const EXACT_MAP = {
        // Navigation
        "2026 AFA Asia-Pacific": "2026 AFA 亞太區",
        "Drone Soccer Championship": "無人機足球錦標賽",
        "Home": "主頁",
        "Schedule": "賽程",
        "Live Results": "即時賽果",
        "Teams": "參賽隊伍",
        "Venue": "場地交通",
        "Rules": "章程賽規",
        "Co-Organisers & Supporting Partners": "協辦及支持單位",
        "Registered Teams & Pilot Rosters": "已報名參賽隊伍及選手名單",

        // Index Hero & Directory
        "Macao, China • Official Sanctioned Event": "中國澳門 • 官方認可賽事",
        "View Live Leaderboard": "查看即時積分榜",
        "Read Bulletin & Regulations": "查閱公告及章程",
        "Directory": "網站目錄",
        "Tournament Directory 賽事目錄": "賽事目錄",
        "Explore the official schedule, real-time group standings, participating nations, event officials, Macao Science Center venue guide, and official competition regulations.": "瀏覽官方賽程時間表、即時小組積分榜、參賽國家及地區、賽事官員名單、澳門科學館場地指南及正式比賽章程。",
        "Event Schedule 賽程時間表": "賽程時間表",
        "Complete programme from 7–11 December 2026 including registration, Opening Ceremony, and 48 official championship matches.": "涵蓋 2026 年 12 月 7 至 11 日完整日程，包括報到檢錄、開幕典禮及 48 場正式錦標賽賽事。",
        "View Timeline →": "查看時間表 →",
        "Live Data": "即時數據",
        "Live Match Center 即時積分榜": "即時積分與賽果中心",
        "Groups A–D draw slots (19 registered teams), live group standings, match timetable, and knockout brackets (QF, SF, Bronze & Final).": "A–D 四組抽籤席位（共 19 支已報名隊伍）、即時小組積分榜、對賽時間表及淘汰賽對陣（八強、四強、季軍戰及決賽）。",
        "Open Live Center →": "進入即時賽果中心 →",
        "Delegations & Jury": "參賽代表隊與裁判團",
        "Teams 參賽隊伍": "參賽隊伍",
        "Participating countries and regions overview for the 19 registered teams across 7 countries and regions.": "來自 7 個國家及地區共 19 支已報名隊伍之參賽代表團概覽。",
        "View Delegations →": "查看參賽代表團 →",
        "Location": "比賽地點",
        "The Venue 場地及交通": "比賽場地及交通",
        "Macao Science Center Convention Centre location and public bus & taxi routes from Airport, HZMB, Border Gate & Hengqin.": "澳門科學館會議中心地址，以及由機場、港珠澳大橋口岸、關閘及橫琴口岸出發之巴士及的士路線。",
        "View Venue & Transport →": "查看場地及交通 →",
        "Official Docs": "官方文件",
        "Regulations & Bulletin 章程及賽規": "章程及技術賽規",
        "Direct access and download for the Official Competition Regulations & Participation Guide (V2), Bulletin 1 Revised, and Bulletin 2 (r1.2).": "直接線上瀏覽及下載《競賽規程及參賽指南（V2）》、《第 1 號公告（修訂版）》及《第 2 號公告（r1.2）》三份官方文件。",
        "Read Regulations →": "查閱章程及賽規 →",

        // Associated Programmes & Prizes (Index)
        "Associated Programmes & Awards": "延伸科普活動及獎項",
        "Beyond The Arena 延伸科學活動與獎金": "延伸科學活動與獎金",
        "Alongside the main F9A-B championship, participants and local youth can join interactive science activities, the Timed Goal Challenge, and BeiDou satellite workshops.": "除 F9A-B 主體錦標賽外，參賽選手及本地青少年亦可參與互動科學嘉年華、個人計時入球挑戰賽及北斗衛星科普工作坊。",
        "🎯 Individual Timed Goal Challenge": "🎯 個人計時入球挑戰賽",
        "Open individual open competition (60 places: 15 reserved for Macao local students, 45 open entries). Two 90-second official attempts on Field 2 (9–10 Dec). Results ranked jointly across both sessions.": "公開個人挑戰賽（名額 60 人：15 個預留予澳門本地學生，45 個公開報名）。於 12 月 9–10 日在 2 號場進行兩輪各 90 秒正式計時挑戰，兩場成績合併排名。",
        "🛰️ BeiDou Science Visit & Workshop": "🛰️ 北斗衛星科普參觀及工作坊",
        "Free 3-hour hands-on satellite model assembly, positioning simulation, and Macao Science Center Exhibition Center tour (9–11 Dec, 25 persons/session). Joint certificate issued upon completion.": "免費 3 小時衛星模型動手組裝、定位模擬實驗及澳門科學館展覽中心導賞（12 月 9–11 日，每場 25 人），完成後獲頒聯合結業證書。",
        "🔬 Science Carnival & Dome Film": "🔬 科學嘉年華及球幕電影體驗",
        "Interactive science displays in the Convention Centre corridor throughout competition days, plus one complimentary Exhibition Center admission and dome film ticket per registered player.": "比賽期間於會議中心走廊設有互動科學展區；每位註冊選手均可獲贈澳門科學館展覽中心及天文館球幕電影門票各一張。",
        "🏆 Dual Ranking & USD 9,100 Prize Pool": "🏆 雙軌排名及 9,100 美元總獎金",
        "Sanctioning & Implementing Bodies": "授權主辦及承辦單位",
        "2026 AFA Asia-Pacific Drone Soccer Championship — Macao, China": "2026 AFA 亞太區無人機足球錦標賽 — 中國澳門",
        "Authorizing & Organising Entity": "授權及主辦單位",
        "Host Implementers": "承辦單位",

        // Schedule Page
        "Schedule (Macao Time UTC+8)": "賽程時間表（澳門時間 UTC+8）",
        "7 December, 2026 (Monday) — Registration & Practice": "2026 年 12 月 7 日（星期一）— 報到檢錄及官方練習",
        "DAY 0 • ARRIVAL & TECHNICAL BRIEFING": "第 0 日 • 報到檢錄及技術會議",
        "7 December, 2026 (Monday)": "2026 年 12 月 7 日（星期一）",
        "Location / Notes": "地點 / 備註",
        "Team Registration & Verification of Documents": "參賽隊伍報到及文件核驗",
        "Team managers submit final team list, ID/travel documents, insurance proof, equipment & battery details.": "領隊提交最終隊員名單、身份/旅行證件、保險證明、器材及電池申報資料。",
        "Registration Desk, Convention Centre": "會議中心報到處",
        "Official Training & Flight Practice Sessions": "官方訓練及場地適應飛行",
        "Allocated time slots by advance booking; model processing & technical inspection.": "按預約時段分批進行場地適應練習、器材貼標及技術初檢。",
        "Competition Fields 1 & 2": "1 號及 2 號比賽場地",
        "Team Managers’ Technical Meeting & Official Group Draw": "領隊技術會議及官方分組抽籤儀式",
        "Mandatory attendance for team managers or approved representatives.": "所有參賽隊伍領隊或授權代表必須出席。",
        "Macao Science Center": "澳門科學館",

        "8 December, 2026 (Tuesday) — Opening & Group Stage (Rounds 1–3)": "2026 年 12 月 8 日（星期二）— 開幕典禮及小組賽（第 1–3 輪）",
        "DAY 1 • OPENING CEREMONY & GROUP STAGE": "第 1 日 • 開幕典禮及小組循環賽",
        "8 December, 2026 (Tuesday) • 24 Group Matches (G01–G24)": "2026 年 12 月 8 日（星期二）• 24 場小組賽（G01–G24）",
        "Field / Venue": "場地 / 地點",
        "Player Attendance Verification & Seating": "運動員檢錄及入場就座",
        "Main Competition Hall": "主賽場大廳",
        "Opening Ceremony of the 2026 AFA Asia-Pacific Drone Soccer Championship": "2026 AFA 亞太區無人機足球錦標賽開幕典禮",
        "Guest registration & equipment inspection (09:30–09:50), team presentation, AFA address, inauguration of AFA Drone Soccer Management Committee, AFA conferral ceremony, oaths & group photo.": "嘉賓簽到及器材安檢（09:30–09:50）、參賽隊伍進場亮相、AFA 致辭、AFA 無人機足球管理委員會成立儀式、授牌儀式、運動員及裁判員宣誓及大合照。",
        "Convention Centre": "澳門科學館會議中心",
        "Lunch Break & Arena Commissioning": "午休及賽場充氣籠架調試",
        "Staff clear area, erect and commission inflatable protective cages for Field 1 & Field 2.": "工作人員清場並架設、調試 1 號及 2 號場地充氣防護籠。",
        "Outdoor Dining Area": "科學館戶外用餐區",
        "Check-In, Equipment Inspection & Pre-Match Preparation (Round 1)": "檢錄、器材檢查及賽前準備（第 1 輪）",
        "Check-In & Inspection Area": "檢錄及器材檢查區",
        "Group Stage — Round 1 (Matches G01–G08)": "小組賽 — 第 1 輪（場次 G01–G08）",
        "30-min match slots • Field 1: Groups A & C | Field 2: Groups B & D": "每場 30 分鐘時段 • 1 號場：A 組及 C 組 | 2 號場：B 組及 D 組",
        "Field 1 & Field 2": "1 號場及 2 號場",
        "Group Stage — Round 2 (Matches G09–G16)": "小組賽 — 第 2 輪（場次 G09–G16）",
        "Field 1: Groups A & C | Field 2: Groups B & D": "1 號場：A 組及 C 組 | 2 號場：B 組及 D 組",
        "Group Stage — Round 3 (Matches G17–G24)": "小組賽 — 第 3 輪（場次 G17–G24）",

        "9 December, 2026 (Wednesday) — Group Stage (Rounds 4–5) & Quarter-Finals": "2026 年 12 月 9 日（星期三）— 小組賽（第 4–5 輪）及八強賽",
        "DAY 2 • GROUP FINALE & QUARTER-FINALS": "第 2 日 • 小組收官戰及八強淘汰賽",
        "9 December, 2026 (Wednesday) • Matches G25–G40 & QF1–QF4": "2026 年 12 月 9 日（星期三）• 場次 G25–G40 及 QF1–QF4",
        "Group Stage — Round 4 (Matches G25–G32)": "小組賽 — 第 4 輪（場次 G25–G32）",
        "Group Stage — Round 5 (Matches G33–G40)": "小組賽 — 第 5 輪（場次 G33–G40）",
        "Lunch Break, Confirmation of Group Rankings & QF Check-In": "午休、小組排名確認及八強賽檢錄",
        "Field 1": "1 號場",
        "Individual Timed Goal Challenge — Session 1 Registration & Briefing": "個人計時入球挑戰賽 — 第一場報到及規則講解",
        "Field 2": "2 號場",
        "Quarter-Finals (QF1: A1 v B2 • QF2: C1 v D2 • QF3: B1 v A2 • QF4: D1 v C2)": "八強賽（QF1: A1 對 B2 • QF2: C1 對 D2 • QF3: B1 對 A2 • QF4: D1 對 C2）",
        "Single elimination; drawn matches decided by golden-goal extra time.": "單敗淘汰制；若常規局打和則進行金球制加時賽。",
        "Individual Timed Goal Challenge — Session 1 (~30 Participants)": "個人計時入球挑戰賽 — 第一場（約 30 名選手）",
        "BeiDou Science Visit & Hands-On Experience (Mandarin + English)": "北斗衛星科普參觀及動手實踐課（普通話 + 英語）",
        "Designated Teaching Area": "指定科普教學區",
        "Buffer Period for Official Competition Delays": "正式賽事延誤緩衝時段",

        "10 December, 2026 (Thursday) — Semi-Finals, Finals & Award Ceremony": "2026 年 12 月 10 日（星期四）— 準決賽、決賽及頒獎典禮",
        "DAY 3 • CHAMPIONSHIP FINALS & CLOSING CEREMONY": "第 3 日 • 總決賽及閉幕頒獎典禮",
        "10 December, 2026 (Thursday)": "2026 年 12 月 10 日（星期四）",
        "Semi-Finals (SF1: Winner QF1 v Winner QF2 • SF2: Winner QF3 v Winner QF4)": "準決賽（SF1: QF1 勝方 對 QF2 勝方 • SF2: QF3 勝方 對 QF4 勝方）",
        "Individual Timed Goal Challenge — Session 2 Registration & Briefing": "個人計時入球挑戰賽 — 第二場報到及規則講解",
        "Individual Timed Goal Challenge — Session 2 (~30 Participants)": "個人計時入球挑戰賽 — 第二場（約 30 名選手）",
        "Technical Consolidation & Competition Buffer": "技術匯總及賽事緩衝時段",
        "Lunch Break (Timed Goal Challenge Concludes; Field 2 Closes)": "午休（個人計時挑戰賽結束；2 號場關閉）",
        "Third-Place Play-Off (Bronze Medal Match)": "季軍戰（銅牌賽）",
        "Preparation for the Championship Final": "冠軍總決賽賽前準備",
        "Championship Final (Gold Medal Match)": "冠軍總決賽（金牌賽）",
        "BeiDou Science Visit & Hands-On Experience (English Session)": "北斗衛星科普參觀及動手實踐課（英語專場）",
        "Confirmation of Results & Award Ceremony Preparation": "成績最終確認及頒獎典禮籌備",
        "Closing & Award Ceremony": "閉幕式暨頒獎典禮",
        "Individual Timed Goal Challenge awards, Official Championship 3rd/2nd/1st place awards, partner acknowledgements, closing addresses & group photo.": "頒發個人計時入球挑戰賽獎項、錦標賽冠亞季軍獎盃及獎牌、合作夥伴致謝、閉幕致辭及全體大合照。",

        "11 December, 2026 (Friday) — Extended Science Session & Departure": "2026 年 12 月 11 日（星期五）— 延伸科普課程及代表隊離澳",
        "DAY 4 • EXTENDED PROGRAMME & DEPARTURE": "第 4 日 • 延伸科普活動及返程",
        "11 December, 2026 (Friday)": "2026 年 12 月 11 日（星期五）",
        "Additional Extended BeiDou Science Session (Mandarin + English)": "加開北斗衛星科普延伸專場（普通話 + 英語）",
        "All Day": "全天",
        "Departure of International Delegations": "各國及地區代表團離澳返程",
        "Macao, China": "中國澳門",

        // Live Page
        "Live Leaderboard": "即時積分榜",
        "Live Match Center (19 Teams • 4 Groups)": "即時賽果中心（19 支隊伍 • 4 個小組）",
        "LIVE SYNC": "即時同步",
        "The committee is updating real-time data. If the below items are not syncing, please manually [Refresh] the webpage to fetch the latest results.": "委員會正在更新即時資料。若下方項目未同步，請手動「重新整理」網頁，以取得最新結果。",
        "▼ Participation Groups (Groups A–D • 19 Registered Teams)": "▼ 參賽組別（A–D 組 • 19 支報名隊伍）",
        "GROUP A (Field 1)": "A 組（1 號場）",
        "GROUP B (Field 2)": "B 組（2 號場）",
        "GROUP C (Field 1)": "C 組（1 號場）",
        "GROUP D (Field 2)": "D 組（2 號場）",
        "💡 Swipe horizontally on mobile to view full match schedule": "💡 手機用戶可左右滑動查看完整賽程表",
        "Date & Time": "日期及時間",
        "Round / Stage": "輪次 / 階段",
        "Field 1 (Groups A & C / Knockouts)": "1 號場（A、C 組 / 淘汰賽）",
        "Field 2 (Groups B & D)": "2 號場（B、D 組）",
        "LIVE MATCH SCHEDULE ": "即時賽程表",
        "Live schedule": "即時賽程",
        "LIVE GROUP STAGE STANDINGS & RANKING": "即時小組積分榜及排名",
        "Tie-breaking order: 1. Total Points → 2. Head-to-Head Points → 3. Goal Difference → 4. Fewer Drawn Sets → 5. Goals Scored → 6. Public Coin Toss / Draw.": "同分排名順序：1. 總積分 → 2. 對賽積分 → 3. 淨勝球 → 4. 較少和局數 → 5. 總入球數 → 6. 公開擲幣 / 抽籤。",
        "GROUP STAGE STANDING": "小組賽積分詳情",
        "Team Name": "隊伍名稱",
        "No.": "編號",
        "Points": "積分",
        "Goals": "入球",
        "GROUP STAGE RANKING": "小組即時排名",
        "Rank": "名次",
        "Awards & Prize Money": "獎項及獎金分配",
        "Overall International Ranking & Cash Prizes": "國際總排名及現金獎項",
        "Cash prizes are awarded based on the Overall International Ranking (Total USD 9,100). Regionally eligible AFA teams also receive Asia-Pacific Ranking titles, medals, and certificates.": "現金獎按「國際總排名」頒發（總獎金 9,100 美元）；符合亞太區資格之 AFA 隊伍同時獲頒「亞太區排名」頭銜、獎牌及證書。",
        "Overall International Placing": "國際總排名名次",
        "Cash Prize (USD)": "現金獎（美元）",
        "Qualification / Notes": "晉級資格 / 備註",

        // Teams Page
        "Delegations (19 Registered Teams • 4 Groups)": "參賽代表團（19 隊 • 4 組）",
        "Lunch Break": "午休",
        "Official Championship 3rd/2nd/1st place awards, partner acknowledgements, closing addresses & group photo.": "頒發錦標賽冠亞季軍獎盃及獎牌、合作夥伴致謝、閉幕致辭及全體大合照。",
        "Delegations (19 Registered Teams • 7 Countries / Regions)": "參賽代表團（19 支已報名隊伍 • 7 個國家 / 地區）",
        "19 registered teams across 7 countries and regions competing in Class F9A-B (3 to 5 registered players per team). Click any delegation card to view its registered teams, or scroll below for the full team and pilot roster.": "來自 7 個國家及地區共 19 支已報名隊伍參加 F9A-B 級別賽事（每隊 3 至 5 名註冊運動員）。點擊任何代表團卡片可查看參賽隊伍，或向下滑動瀏覽完整隊伍及選手名單。",
        "Official Entry List • Class F9A-B": "官方報名名單 • Class F9A-B",
        "Registered Teams & Pilot Rosters": "已報名參賽隊伍及選手名單",
        "Updated team managers and pilot rosters submitted by each participating delegation. Final match line-ups are locked 30 minutes prior to each team's opening match.": "各參賽代表團提交之最新領隊及選手報名名單；最終出賽陣容將於各隊首場比賽前 30 分鐘鎖定。",
        "Registered Teams": "已報名隊伍",
        "Registered Pilots": "註冊選手",
        "Roster Confirmed at Official Check-In": "名單將於報到檢錄時最終確認",
        "Participating Countries & Regions": "參賽國家及地區",
        "19 registered teams from across the Asia-Pacific region and invited delegations competing in Class F9A-B (3 to 5 registered players per team). Click any delegation card to view team entry details.": "來自亞太地區及特邀代表團共 19 支已報名隊伍參加 F9A-B 級別賽事（每隊 3 至 5 名註冊運動員）。點擊任何代表團卡片可查看參賽詳情。",
        "MACAO, CHINA": "中國澳門",
        "CHINA": "中國",
        "HONG KONG, CHINA": "中國香港",
        "CHINESE TAIPEI": "中華台北",
        "REPUBLIC OF KOREA": "韓國",
        "UZBEKISTAN": "烏茲別克斯坦",
        "AUSTRALIA": "澳洲",
        "Annex 1 • Official Appointments": "附件 1 • 官方委任名單",
        "Competition Management & Arbitration Committee": "賽事管理及仲裁委員會",
        "Director of the Championship": "賽事總監",
        "Chief Referee": "總裁判長",
        "Chairman of the Arbitration Committee": "仲裁委員會主席",
        "Arbitration Committee Member": "仲裁委員會委員",
        "Panel of Referees & Working Groups": "裁判團及賽事工作組",
        "⚖️ Panel of Referees": "⚖️ 裁判員名單",
        "🛠️ Competition Technical Officials": "🛠️ 競賽技術官員",
        "📋 Event Operations Working Group": "📋 賽事營運工作組",
        "Endorsing Body / Host": "認可機構 / 主辦方",
        "Delegation Notes": "代表團備註",

        // Venue Page
        "Venue & Travel (Annex 4 & 5)": "場地及交通指南（附件 4 及 5）",
        "Convention Centre, Macao Science Center": "澳門科學館會議中心",
        "Avenida Dr. Sun Yat-sen, Macao, China (澳門孫逸仙大馬路 • 澳門科學館會議中心)": "中國澳門孫逸仙大馬路 • 澳門科學館會議中心",
        "Google Map": "Google 地圖導航",
        "MSC Traffic Guide": "科學館交通指南",
        "MSC Floor Plan": "科學館平面圖",
        "Macao DSAT Bus Info": "澳門交通事務局巴士資訊",
        "Transportation Directions (Annex 4)": "交通前往路線（附件 4）",
        "✈️ From Macau International Airport": "✈️ 由澳門國際機場出發",
        "🌉 From HZMB Macao Port": "🌉 由港珠澳大橋澳門口岸出發",
        "🛂 From Portas do Cerco (Border Gate)": "🛂 由關閘邊檢大樓出發",
        "🚆 From Hengqin Port": "🚆 由橫琴口岸出發",
        "Venue Functional Areas & Safety Rules": "場館功能分區及安全守則",
        "🏟️ Competition Fields 1 & 2": "🏟️ 1 號及 2 號比賽場地",
        "Indoor inflatable protective cages (6m L × 3m W × 3m H external; ~30 cm inflatable posts). Field 1 hosts Groups A & C plus all Knockout/Final rounds. Field 2 hosts Groups B & D and the Timed Goal Challenge.": "室內充氣防護籠（外圍尺寸 6 米長 × 3 米闊 × 3 米高；氣柱直徑約 30 厘米）。1 號場進行 A、C 組及所有淘汰賽/決賽；2 號場進行 B、D 組及個人計時入球挑戰賽。",
        "🔋 Battery Charging & Technical Areas": "🔋 電池充電及技術維修區",
        "🍱 Catering & Dining Policy": "🍱 餐飲及用餐規定",
        "Official Accommodation & Shuttle Bus": "官方推薦酒店及接駁巴士",
        "Standard twin rooms include two breakfasts and taxes. Bookings must be confirmed through the Organising Committee.": "標準雙人房均含兩份早餐及稅項，須經組委會統一確認預訂。",
        "Hotel": "酒店名稱",
        "Category": "星級類別",
        "Rate / Night": "每晚房價",
        "Transport & Location Notes": "交通及位置說明",

        // Rules Page
        "Regulations & Technical Rules (Effective 24 Nov 2026)": "競賽規程及技術規則（2026 年 11 月 24 日生效）",
        "COMPETITION REGULATIONS & CLASS F9A-B RULES": "競賽規程及 F9A-B 級別技術規則",
        "Conducted under FAI Sporting Code Section 4, Volume F9 (Drone Sport) 2026 Edition 2 and the 2026 AFA Asia-Pacific Drone Soccer Championship Competition Regulations (V2). Official languages: English and Chinese (English text prevails in case of discrepancy).": "依據國際航聯（FAI）運動典則第 4 編 F9 卷（無人機運動）2026 年第 2 版及《2026 AFA 亞太區無人機足球錦標賽競賽規程（V2）》執行。官方語言為英文及中文（如有歧義，以英文文本為準）。",
        "Class F9A-B Equipment & Match Format Summary": "F9A-B 級別器材規格及賽制摘要",
        "Item": "項目",
        "Official Specification / Regulation": "官方規格 / 規則條款",
        "Official Championship Documents (Direct View & Download)": "官方賽事文件（直接瀏覽及下載）",
        "Online Document Preview": "線上文件預覽",
        "View PDF ↗": "線上開啟 PDF ↗",
        "Download PDF ↓": "下載 PDF ↓",
        "Core Guide": "核心規程",
        "Competition Regulations & Participation Guide (2026 Ed. V2)": "競賽規程及參賽指南（2026 年第 2 版）",
        "Effective 24 Nov 2026 (21 pages). Covers event organisation, eligibility, schedule, dual ranking, USD 9,100 cash prizes, accommodation, transport & safety.": "2026 年 11 月 24 日生效（共 21 頁），涵蓋賽事組織、參賽資格、賽程、雙軌排名、9,100 美元獎金、住宿交通及安全守則。",
        "✓ Included in Official Event Package": "✓ 已收錄於官方賽事資料包",
        "Bulletin 1 & 2": "第 1 及第 2 號公告",
        "Official Bulletins 1 & 2 (r1.2)": "官方第 1 號及第 2 號公告（r1.2）",
        "Bulletin 1 (Sept 2026) & Bulletin 2 r1.2 (Nov 2026) detailing event overview, SAMS preliminary registration, participating delegations (19 registered teams), and operational updates.": "第 1 號公告（2026 年 9 月）及第 2 號公告 r1.2（2026 年 11 月），詳述賽事概況、SAMS 預報名、參賽代表團（19 支已報名隊伍）及最新安排。",
        "Annex 1 & 2": "附件 1 及 2",
        "Annex 1 (Officials) & Annex 2 (48-Match Schedule)": "附件 1（官員名單）及附件 2（48 場賽程表）",
        "Complete list of Organising Committee, Arbitration Committee, Chief Referee & Referees (Annex 1), plus Groups A–D draw slots and G01–G40 + Knockout timetable (Annex 2).": "完整組委會、仲裁委員會、總裁判長及裁判員名單（附件 1），以及 A–D 組抽籤席位與 G01–G40 及淘汰賽時間表（附件 2）。",
        "✓ Integrated on Teams & Live Pages": "✓ 已整合至「參賽隊伍」及「即時賽果」頁面",
        "Annex 3": "附件 3",
        "Competition Rules (Class F9A-B, V2)": "比賽規則（F9A-B 級別，V2 版）",
        "Full technical & sporting articles F9A.1–F9A.13 governing drone specs, LEDs, inflatable cages, penalty shots, yellow/red cards, protests, and TUE/anti-doping rules.": "完整技術及競賽條款 F9A.1–F9A.13，規範無人機規格、LED 燈光、充氣賽場、罰球、黃紅牌、申訴及反興奮劑/治療用藥豁免規定。",
        "✓ Effective 24 November 2026": "✓ 2026 年 11 月 24 日生效",
        "Annex 4 & 5": "附件 4 及 5",
        "Venue Guide Map & Evacuation Plan": "場館導覽圖及緊急疏散路線圖",
        "Macao Science Center transport routes (Airport, HZMB, Border Gate, Hengqin), functional areas, access control, and emergency evacuation layout.": "澳門科學館交通路線（機場、港珠澳大橋口岸、關閘、橫琴口岸）、場館功能分區、門禁管理及緊急疏散布局。",
        "✓ Integrated on Venue Page": "✓ 已整合至「場地交通」頁面",
        "Annex 6": "附件 6",
        "Individual Timed Goal Challenge Rules": "個人計時入球挑戰賽規則",
        "Rules for the 60-place individual challenge on Field 2 (9–10 Dec): 60s familiarisation + two 90s official attempts, 3m return line, and tie-break run-off procedures.": "12 月 9–10 日於 2 號場舉行之 60 人個人挑戰賽規則：60 秒適應飛行 + 兩輪 90 秒正式計時、3 米回防線及同分加賽程序。",
        "✓ Effective 13 November 2026": "✓ 2026 年 11 月 13 日生效",

        // Footer
        "2026 AFA Asia-Pacific Drone Soccer Championship": "2026 AFA 亞太區無人機足球錦標賽",
        "Sanctioned and organised by the Airsport Federation of Asia (AFA), and implemented by the Macao Drone Soccer Association (MDSSA), Hong Kong China Drone Sports Association (HKDSA), Macao Science Center, and Macao Unmanned Aircraft Systems Education and Research Association (Associação de Educação e Pesquisa de Sistema UAV de Macau). Bringing together top Asia-Pacific and invited international teams under FAI Class F9A-B regulations.": "本賽事由亞洲航空運動聯合會（AFA）授權及主辦，澳門無人機足球運動協會（MDSSA）、中國香港無人機運動總會（HKDSA）、澳門科學館及澳門無人駕駛飛機系統教育與研究會聯合承辦，匯聚亞太區及特邀國際頂尖隊伍，按國際航聯（FAI）F9A-B 級別賽例競技。",
        "Explore": "快速導覽",
        "Event Schedule": "賽程時間表",
        "Teams": "參賽隊伍",
        "The Venue": "比賽場地",
        "Regulations & Bulletin": "章程及賽規",
        "Secretariat Contact": "秘書處聯絡",
        "Macao Drone Soccer Association": "澳門無人機足球運動協會",
        "Event": "賽事資訊",
        "© 2026 AFA Asia-Pacific Drone Soccer Championship Organising Committee. All rights reserved.": "© 2026 AFA 亞太區無人機足球錦標賽組委會 版權所有。",

        // Additional audit fixes (v19)
        "(Click for details)": "（點擊查看詳情）",
        "← All Countries": "← 全部國家及地區",
        "Delegation:": "代表團：",
        "Team Manager:": "領隊：",
        "Registered Pilots (3)": "註冊選手（3 名）",
        "Registered Pilots (4)": "註冊選手（4 名）",
        "Registered Pilots (5)": "註冊選手（5 名）",
        "AWAITING OFFICIAL DRAW ON 7 DEC 2026...": "待 2026 年 12 月 7 日官方抽籤後更新...",
        "AWAITING MATCH RESULTS...": "待比賽結果更新...",
        "Open Full Sheet ↗": "開啟完整試算表 ↗",
        "Live embedded schedule & scores from Google Sheet tab": "Google 試算表分頁即時同步賽程及比分",
        "10.2 km, approx. 15 minutes.": "約 10.2 公里，車程約 15 分鐘。",
        "4.8 km, approx. 12 minutes.": "約 4.8 公里，車程約 12 分鐘。",
        "6.8 km, approx. 16 minutes.": "約 6.8 公里，車程約 16 分鐘。",
        "9.6 km, approx. 15 minutes.": "約 9.6 公里，車程約 15 分鐘。",

        "Official Championship Documents (Direct View & Download)": "官方錦標賽文件（線上瀏覽及下載）",
        "Click to open in browser or download the three official championship PDF documents directly.": "點擊於瀏覽器開啟或直接下載三份官方錦標賽 PDF 文件。",
        "Document 01 • Core Regulations": "文件 01 • 核心競賽規程",
        "Document 02 • Bulletin 1": "文件 02 • 第 1 號公告",
        "Document 03 • Bulletin 2": "文件 03 • 第 2 號公告",
        "Competition Regulations and Participation Guide (2026 Edition V2)": "《競賽規程及參賽指南（2026 年第二版 V2）》",
        "2026 AFA Macao Bulletin 1 (Revised)": "《2026 AFA 澳門第 1 號公告（修訂版）》",
        "2026 AFA Bulletin 2 (r1.2)": "《2026 AFA 第 2 號公告（r1.2）》",
        "Effective 24 November 2026 (EN). Full official competition regulations, eligibility, team composition, match system, technical rules, and participation guide.": "2026 年 11 月 24 日生效（英文版）。完整官方競賽規程、參賽資格、隊伍編制、賽制安排、技術規則及參賽指南。",
        "September 2026. Event overview, sanctioning & host organisations, FAI Class F9A-B eligibility, SAMS preliminary entry, and general event framework.": "2026 年 9 月發布。賽事概覽、認可及主辦／承辦機構、FAI F9A-B 級別參賽資格、SAMS 初步報名及整體賽事框架。",
        "November 2026. Updated competition format, participating delegations (19 registered teams), provisional daily schedule, and operational notices.": "2026 年 11 月更新。涵蓋最新賽制安排、參賽代表團（共 19 支已報名隊伍）、暫定每日賽程及賽事運作公告。",
        "Online Document Preview": "線上文件預覽",
        "📄 1. Competition Regulations and Participation Guide (2026 Edition V2)": "📄 1. 《競賽規程及參賽指南（2026 年第二版 V2）》",
        "📄 2. 2026 AFA Macao Bulletin 1 (Revised)": "📄 2. 《2026 AFA 澳門第 1 號公告（修訂版）》",
        "📄 3. 2026 AFA Bulletin 2 (r1.2)": "📄 3. 《2026 AFA 第 2 號公告（r1.2）》",
        "Conducted under FAI Sporting Code Section 4, Volume F9 (Drone Sport) 2026 Edition 2 and the 2026 AFA Asia-Pacific Drone Soccer Championship Competition Regulations (V2).": "依據國際航聯（FAI）運動典則第 4 編 F9 卷（無人機運動）2026 年第 2 版及《2026 AFA 亞太區無人機足球錦標賽競賽規程（V2）》執行。",
        "Official Championship Documents (Direct View & Download)": "官方錦標賽文件（線上瀏覽及下載）",
        "Click to open in browser or download the three official championship PDF documents directly.": "點擊於瀏覽器開啟或直接下載三份官方錦標賽 PDF 文件。",
        "11 December, 2026 (Friday) — Departure": "2026 年 12 月 11 日（星期五）— 離澳返程",
        "11 DECEMBER, 2026 (FRIDAY) — DEPARTURE": "2026 年 12 月 11 日（星期五）— 離澳返程",
        "DAY 4 • DEPARTURE": "第 4 日 • 離澳返程"
    };

    // HTML-level replacements for elements containing rich markup (<strong>, <br>, etc.)
    const HTML_MAP = {
        "2026 AFA Asia-Pacific<br><span class=\"highlight-text\">Drone Soccer</span> Championship":
            "2026 AFA 亞太區<br><span class=\"highlight-text\">無人機足球</span>錦標賽",
        "Official Competition: 8–10 December, 2026 (Macao Time, UTC+8)<br>\n                Arrival, Registration &amp; Practice: 7 December, 2026 (09:00–20:00)<br>\n                Category: FAI Class F9A-B <br>\n                Scale: 19 Teams<br>\n                Venue: Convention Centre, Macao Science Center<br>\n                Address: Avenida Dr. Sun Yat-sen, Macao, China":
            "正式比賽日期：2026 年 12 月 8–10 日（澳門時間 UTC+8）<br>\n                報到、檢錄及官方練習：2026 年 12 月 7 日（09:00–20:00）<br>\n                比賽級別：FAI Class F9A-B<br>\n                賽事規模：19 支參賽隊伍（7 個國家及地區）<br>\n                比賽場地：澳門科學館會議中心<br>\n                場館地址：中國澳門孫逸仙大馬路",
        "Official Competition: 8–10 December, 2026 (Macao Time, UTC+8)<br>\n                Arrival, Registration &amp; Practice: 7 December, 2026 (09:00–20:00)<br>\n                Category: FAI Class F9A-B <br>\n                Scale: 19 Teams <br>\n                Venue: Convention Centre, Macao Science Center<br>\n                Address: Avenida Dr. Sun Yat-sen, Macao Science Center":
            "正式比賽日期：2026 年 12 月 8–10 日（澳門時間 UTC+8）<br>\n                報到、檢錄及官方練習：2026 年 12 月 7 日（09:00–20:00）<br>\n                比賽級別：FAI Class F9A-B<br>\n                賽事規模：19 支參賽隊伍（7 個國家及地區）<br>\n                比賽場地：澳門科學館會議中心<br>\n                場館地址：中國澳門孫逸仙大馬路",
        "Overall International Ranking cash prizes: Champion <strong>USD 2,400</strong>, Runner-up <strong>USD 1,800</strong>, 3rd <strong>USD 1,200</strong>, 4th <strong>USD 900</strong>, 5th–8th <strong>USD 700/team</strong>, plus AFA Asia-Pacific regional medals &amp; titles.":
            "國際總排名現金獎：冠軍 <strong>2,400 美元</strong>、亞軍 <strong>1,800 美元</strong>、季軍 <strong>1,200 美元</strong>、殿軍 <strong>900 美元</strong>、第 5–8 名 <strong>每隊 700 美元</strong>，並設 AFA 亞太區排名獎牌及榮譽頭銜。",
        "<strong>Airsport Federation of Asia (AFA)</strong><br>亞洲航空運動聯合會":
            "<strong>亞洲航空運動聯合會（AFA）</strong><br>Airsport Federation of Asia",
        "8–10 December, 2026<br><small style=\"color:#888;\">(Registration &amp; Practice: 7 Dec)</small>":
            "2026 年 12 月 8–10 日<br><small style=\"color:#888;\">（報到及練習：12 月 7 日）</small>",
        "Convention Centre, Macao Science Center<br><small style=\"color:#888;\">Avenida Dr. Sun Yat-sen, Macao, China</small>":
            "澳門科學館會議中心<br><small style=\"color:#888;\">澳門孫逸仙大馬路澳門科學館</small>"
    };

    // Substring / pattern translations for table cells & dynamic rows
    const REGEX_REPLACEMENTS = [
        [/Draw Slot ([A-D][1-5]) \(Confirmed 7 Dec\)/g, "抽籤席位 $1（12 月 7 日確認）"],
        [/Host Delegation • ([0-9]+) Teams <span([^>]*)>\(Click for details\)<\/span>/g, "東道主代表團 • $1 支隊伍 <span$2>（點擊查看詳情）<\/span>"],
        [/National Delegation • ([0-9]+) Teams? <span([^>]*)>\(Click for details\)<\/span>/g, "國家代表團 • $1 支隊伍 <span$2>（點擊查看詳情）<\/span>"],
        [/Regional Delegation • ([0-9]+) Teams? <span([^>]*)>\(Click for details\)<\/span>/g, "地區代表團 • $1 支隊伍 <span$2>（點擊查看詳情）<\/span>"],
        [/^([0-9]+) Teams?$/g, "$1 支隊伍"],
        [/Registered Pilots \(([0-9]+)\)/g, "註冊選手（$1 名）"],
        [/<strong>Team Manager:<\/strong>/g, "<strong>領隊：</strong>"],
        [/<strong>Delegation:<\/strong>/g, "<strong>所屬代表團：</strong>"],
        [/Host Delegation <span([^>]*)>\(Click for details\)<\/span>/g, "東道主代表團 <span$1>（點擊查看詳情）</span>"],
        [/National Delegation <span([^>]*)>\(Click for details\)<\/span>/g, "國家代表團 <span$1>（點擊查看詳情）</span>"],
        [/Regional Delegation <span([^>]*)>\(Click for details\)<\/span>/g, "地區代表團 <span$1>（點擊查看詳情）</span>"],
        [/8 Dec • /g, "12月8日 • "],
        [/9 Dec • /g, "12月9日 • "],
        [/10 Dec • /g, "12月10日 • "],
        [/Round ([1-5])/g, "第 $1 輪"],
        [/Quarter-Finals/g, "八強賽"],
        [/Semi-Finals/g, "準決賽"],
        [/Bronze Match/g, "季軍戰"],
        [/Final(?![a-zA-Z])/g, "決賽"],
        [/Timed Goal Challenge/g, "個人計時入球挑戰賽"],
        [/1st Grp ([A-D]) vs 2nd Grp ([A-D])/g, "$1組第1名 對 $2組第2名"],
        [/Winner QF([1-4]) vs Winner QF([1-4])/g, "QF$1 勝方 對 QF$2 勝方"],
        [/Loser SF1 vs Loser SF2/g, "SF1 負方 對 SF2 負方"],
        [/Winner SF1 vs Winner SF2/g, "SF1 勝方 對 SF2 勝方"],
        [/Third-Place Play-Off:/g, "季軍戰："],
        [/Championship Final:/g, "冠軍總決賽："],
        [/🥇 Champion \(1st Place\)/g, "🥇 冠軍（第 1 名）"],
        [/🥈 Runner-Up \(2nd Place\)/g, "🥈 亞軍（第 2 名）"],
        [/🥉 Third Place \(3rd Place\)/g, "🥉 季軍（第 3 名）"],
        [/4th Place/g, "殿軍（第 4 名）"],
        [/5th – 8th Places \(Joint 5th\)/g, "第 5 – 8 名（並列第 5）"],
        [/USD 700 per team/g, "每隊 700 美元"],
        [/Winner of Championship Final \+ AFA Medals &amp; Trophy/g, "冠軍總決賽勝方 + AFA 獎牌及獎盃"],
        [/Runner-Up of Championship Final \+ AFA Medals/g, "冠軍總決賽亞軍 + AFA 獎牌"],
        [/Winner of Third-Place Play-Off \+ AFA Medals/g, "季軍戰勝方 + AFA 獎牌"],
        [/Runner-Up of Third-Place Play-Off/g, "季軍戰負方"],
        [/Quarter-Finalists \(no 5th–8th play-offs held\)/g, "八強止步隊伍（不設 5–8 名排位賽）"]
    ];

    const trackedNodes = [];
    let initialized = false;

    function normalizeKey(str) {
        return (str || '').replace(/\s+/g, ' ').trim();
    }

    // Build normalized lookup maps (case-insensitive fallback too)
    const NORM_EXACT = {};
    const NORM_EXACT_LOWER = {};
    Object.keys(EXACT_MAP).forEach(k => {
        const nk = normalizeKey(k);
        NORM_EXACT[nk] = EXACT_MAP[k];
        NORM_EXACT_LOWER[nk.toLowerCase()] = EXACT_MAP[k];
    });

    const NORM_HTML = {};
    Object.keys(HTML_MAP).forEach(k => {
        NORM_HTML[normalizeKey(k)] = HTML_MAP[k];
    });

    function translatePlainString(raw) {
        const nk = normalizeKey(raw);
        if (!nk) return raw;
        if (NORM_EXACT[nk]) return raw.replace(nk, NORM_EXACT[nk]);
        if (NORM_EXACT_LOWER[nk.toLowerCase()]) return raw.replace(new RegExp(nk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), NORM_EXACT_LOWER[nk.toLowerCase()]);

        let out = raw;
        for (const [regex, replacement] of REGEX_REPLACEMENTS) {
            out = out.replace(regex, replacement);
        }
        return out;
    }

    function translateElementToZh(el, origHTML, origText) {
        const normHTML = normalizeKey(origHTML);
        if (NORM_HTML[normHTML]) {
            return NORM_HTML[normHTML];
        }

        const normText = normalizeKey(origText);
        if (NORM_EXACT[normText]) {
            return NORM_EXACT[normText];
        }
        if (NORM_EXACT_LOWER[normText.toLowerCase()]) {
            return NORM_EXACT_LOWER[normText.toLowerCase()];
        }

        // Try regex replacements on full origHTML first
        let updated = origHTML;
        let changed = false;
        for (const [regex, replacement] of REGEX_REPLACEMENTS) {
            const next = updated.replace(regex, replacement);
            if (next !== updated) {
                updated = next;
                changed = true;
            }
        }
        if (changed) return updated;

        // Walk text nodes inside origHTML via a temporary container so child markup/tags are preserved
        const temp = document.createElement('div');
        temp.innerHTML = origHTML;
        let nodeChanged = false;
        const walker = document.createTreeWalker(temp, NodeFilter.SHOW_TEXT, null);
        let textNode;
        while ((textNode = walker.nextNode())) {
            const val = textNode.nodeValue;
            const trimmed = normalizeKey(val);
            if (!trimmed) continue;
            if (NORM_EXACT[trimmed]) {
                textNode.nodeValue = val.replace(trimmed, NORM_EXACT[trimmed]);
                nodeChanged = true;
            } else if (NORM_EXACT_LOWER[trimmed.toLowerCase()]) {
                textNode.nodeValue = val.replace(new RegExp(trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), NORM_EXACT_LOWER[trimmed.toLowerCase()]);
                nodeChanged = true;
            } else {
                const rVal = translatePlainString(val);
                if (rVal !== val) {
                    textNode.nodeValue = rVal;
                    nodeChanged = true;
                }
            }
        }
        return nodeChanged ? temp.innerHTML : origHTML;
    }

    function collectTargets() {
        const selectors = [
            '.brand-text h3', '.brand-text p',
            '.desktop-nav a', '.sidebar a',
            '.hero-title', '.hero-header-box p', '.hero-desc', '.btn-group a',
            '.section-tag', '.section-title', '.section-desc',
            '.dir-tag', '.dir-card h3', '.dir-card p', '.dir-cta',
            '.info-box-card h4', '.info-box-card p', '.info-box-card li',
            '.day-header h3', '.day-header p', '.group-tag',
            '.row-time', '.row-body h4', '.row-body p', '.stage-tag',
            '.refresh-notice-bar strong', '.refresh-notice-bar span',
            '.group-title', '.tech-team-name', '.scroll-tip',
            '.prize-table th', '.prize-table td',
            '.card-header', '.cyber-table th', '.cyber-table td', '.leaderboard-section > p',
            '.team-info h3', '.team-info p',
            '.official-role', '.official-name', '.official-org',
            '.team-members-list h4',
            '.roster-region-header h3', '.roster-region-count',
            '.roster-manager', '.roster-pilots-title', '.roster-pilots-list li',
            '.doc-card h3', '.doc-card p', '.doc-card > span',
            'a.btn-register', 'a.btn-outline',
            'footer h2', 'footer h4', 'footer p', 'footer li a',
            'footer div', 'footer span','.pdf-accordion-header', '.pdf-accordion-body p', '.doc-card div', '.doc-card li', 'main p', 'main h2', 'main h3', 'main h4'
        ];

        const seen = new Set(trackedNodes.map(n => n.el));
        document.querySelectorAll(selectors.join(',')).forEach(el => {
            if (seen.has(el)) return;
            // Skip elements that contain other tracked elements so parent innerHTML doesn't clobber child translations
            const hasTrackedChild = trackedNodes.some(n => el.contains(n.el) && n.el !== el);
            const hasNestedSelectorChild = el.querySelector(selectors.join(','));
            if (hasTrackedChild || hasNestedSelectorChild) return;

            seen.add(el);
            trackedNodes.push({
                el: el,
                origHTML: el.innerHTML,
                origText: el.textContent
            });
        });
    }

    function applyLanguage(lang) {
        collectTargets();
        document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

        trackedNodes.forEach(item => {
            if (lang === 'zh') {
                item.el.innerHTML = translateElementToZh(item.el, item.origHTML, item.origText);
            } else {
                item.el.innerHTML = item.origHTML;
            }
        });

        // Update toggle buttons active state
        document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
            btn.setAttribute('data-active-lang', lang);
            const enSpan = btn.querySelector('[data-lang="en"]');
            const zhSpan = btn.querySelector('[data-lang="zh"]');
            if (enSpan && zhSpan) {
                enSpan.classList.toggle('active', lang === 'en');
                zhSpan.classList.toggle('active', lang === 'zh');
            }
        });

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {}
    }

    window.toggleSiteLanguage = function (targetLang) {
        const current = localStorage.getItem(STORAGE_KEY) || 'en';
        const next = targetLang || (current === 'en' ? 'zh' : 'en');
        applyLanguage(next);
    };

    document.addEventListener('DOMContentLoaded', () => {
        collectTargets();
        const saved = localStorage.getItem(STORAGE_KEY) || 'en';
        applyLanguage(saved);

        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.lang-toggle-btn');
            if (!btn) return;
            e.preventDefault();
            const opt = e.target.closest('[data-lang]');
            if (opt) {
                window.toggleSiteLanguage(opt.getAttribute('data-lang'));
            } else {
                window.toggleSiteLanguage();
            }
        });
    });
})();
document.addEventListener('click', function () {
    setTimeout(function () {
        var currentLang = 'en';
        try {
            currentLang = localStorage.getItem('afa_macao_2026_lang') || 'en';
        } catch (e) {}
        if (currentLang === 'zh' && typeof window.toggleSiteLanguage === 'function') {
            window.toggleSiteLanguage('zh');
        }
    }, 60);
});

(function () {
    const RULES_FIX_MAP = {
        "Official Championship Documents (Direct View & Download)": "官方錦標賽文件（線上瀏覽及下載）",
        "Click to open in browser or download the three official championship PDF documents directly.": "點擊於瀏覽器開啟或直接下載三份官方錦標賽 PDF 文件。",
        "Explore the official schedule, real-time group standings, participating nations, Macao Science Center venue guide, and official competition regulations.":
    "瀏覽官方賽程時間表、即時小組積分榜、參賽國家及地區、澳門科學館場地指南及正式比賽章程。",
    "Taxi / Car: 9.6 km, approx. 15 minutes.": "的士／私家車：約 9.6 公里，車程約 15 分鐘。",
        "Public Bus: Take Bus AP1 to Outer Harbour Ferry Terminal stop (M239/1, Lane B), then transfer to Bus 3A (towards Ponte e Horta Terminal), 12, 17S, or 60 to Macau Science Center.": "公共交通巴士：乘搭 AP1 路線巴士至外港碼頭站（M239/1，B 車道），再轉乘 3A（往司打口總站方向）、12、17S 或 60 路線巴士前往澳門科學館。",
        "Taxi / Car: 6.8 km, approx. 16 minutes.": "的士／私家車：約 6.8 公里，車程約 16 分鐘。",
        "Public Bus: Take Bus 102 to Outer Harbour Ferry Terminal stop (M239/2, Lane B), then transfer to Bus 3A, 12, 17S, or 60 to Macau Science Center.": "公共交通巴士：乘搭 102 路線巴士至外港碼頭站（M239/2，B 車道），再轉乘 3A、12、17S 或 60 路線巴士前往澳門科學館。",
        "Taxi / Car: 4.8 km, approx. 12 minutes.": "的士／私家車：約 4.8 公里，車程約 12 分鐘。",
        "Direct Bus 3A: Board at Portas do Cerco Terminal (Lane E, M1/4) towards Ponte e Horta Terminal directly to Macau Science Center.": "直達巴士 3A：於關閘總站（E 車道，M1/4）乘搭往司打口總站方向路線，直達澳門科學館。",
        "Direct Bus 17S: Board at Portas do Cerco Terminal (Lane A, M1/18) directly to Macau Science Center.": "直達巴士 17S：於關閘總站（A 車道，M1/18）乘搭路線，直達澳門科學館。",
        "Taxi / Car: 10.2 km, approx. 15 minutes.": "的士／私家車：約 10.2 公里，車程約 15 分鐘。",
        "Public Bus Option 1: Take Bus 102 from Hengqin Port (T560/6) to Grand Lisboa Hotel (M69/2), transfer to Bus 3A or 8 to Avenida Dr. Sun Yat-sen / Sands (M259), walk ~458 m.": "公共交通巴士方案 1：由橫琴口岸站（T560/6）乘搭 102 路線巴士至葡京酒店站（M69/2），轉乘 3A 或 8 路線巴士至孫逸仙大馬路／金沙站（M259），步行約 458 公尺。",
        "Public Bus Option 2: Take Bus 102 to Hotel Presidente (M159), transfer to Bus 12 directly to Macau Science Center stop (M266).": "公共交通巴士方案 2：乘搭 102 路線巴士至總統酒店站（M159），轉乘 12 路線巴士直達澳門科學館站（M266）。",
        "Teams & Officials": "參賽隊伍及官員",
        "Regulations & Bulletin": "章程及公告"
    };

    function norm(s) {
        return (s || "").replace(/\s+/g, " ").trim();
    }

    function runRulesFix() {
        var lang = "en";
        try {
            lang = localStorage.getItem("afa_macao_2026_lang") || "en";
        } catch (e) {}
        if (lang !== "zh") return;

        document.querySelectorAll("h3, p").forEach(function (el) {
            if (el.children.length > 0) return;
            var t = norm(el.textContent);
            if (RULES_FIX_MAP[t]) {
                el.textContent = RULES_FIX_MAP[t];
            }
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        setTimeout(runRulesFix, 120);
    });

    document.addEventListener("click", function (e) {
        if (e.target.closest(".lang-toggle-btn")) {
            setTimeout(runRulesFix, 120);
        }
    });
})();

(function () {
    const VENUE_ROUTES_MAP = {
        "Public Bus: Take Bus AP1 to Outer Harbour Ferry Terminal stop (M239/1, Lane B), then transfer to Bus 3A (towards Ponte e Horta Terminal), 12, 17S, or 60 to Macau Science Center.":
            "公共交通巴士：乘搭 <strong>AP1</strong> 路線巴士至外港碼頭站（M239/1，B 車道），再轉乘 <strong>3A</strong>（往司打口總站方向）、<strong>12</strong>、<strong>17S</strong> 或 <strong>60</strong> 路線巴士前往澳門科學館。",
        "Public Bus: Take Bus 102 to Outer Harbour Ferry Terminal stop (M239/2, Lane B), then transfer to Bus 3A, 12, 17S, or 60 to Macau Science Center.":
            "公共交通巴士：乘搭 <strong>102</strong> 路線巴士至外港碼頭站（M239/2，B 車道），再轉乘 <strong>3A</strong>、<strong>12</strong>、<strong>17S</strong> 或 <strong>60</strong> 路線巴士前往澳門科學館。",
        "Direct Bus 3A: Board at Portas do Cerco Terminal (Lane E, M1/4) towards Ponte e Horta Terminal directly to Macau Science Center.":
            "直達巴士 <strong>3A</strong>：於關閘總站（E 車道，M1/4）乘搭往司打口總站方向路線，直達澳門科學館。",
        "Direct Bus 17S: Board at Portas do Cerco Terminal (Lane A, M1/18) directly to Macau Science Center.":
            "直達巴士 <strong>17S</strong>：於關閘總站（A 車道，M1/18）乘搭路線，直達澳門科學館。",
        "Public Bus Option 1: Take Bus 102 from Hengqin Port (T560/6) to Grand Lisboa Hotel (M69/2), transfer to Bus 3A or 8 to Avenida Dr. Sun Yat-sen / Sands (M259), walk ~458 m.":
            "公共交通巴士方案 1：由橫琴口岸站（T560/6）乘搭 <strong>102</strong> 路線巴士至葡京酒店站（M69/2），轉乘 <strong>3A</strong> 或 <strong>8</strong> 路線巴士至孫逸仙大馬路／金沙站（M259），步行約 458 公尺。",
        "Public Bus Option 2: Take Bus 102 to Hotel Presidente (M159), transfer to Bus 12 directly to Macau Science Center stop (M266).":
            "公共交通巴士方案 2：乘搭 <strong>102</strong> 路線巴士至總統酒店站（M159），轉乘 <strong>12</strong> 路線巴士直達澳門科學館站（M266）。"
    };

    function norm(s) {
        return (s || "").replace(/\s+/g, " ").trim();
    }

    function applyVenueRoutesZh() {
        var lang = "en";
        try {
            lang = localStorage.getItem("afa_macao_2026_lang") || "en";
        } catch (e) {}
        if (lang !== "zh") return;

        document.querySelectorAll("li").forEach(function (li) {
            var key = norm(li.textContent);
            if (VENUE_ROUTES_MAP[key]) {
                li.innerHTML = VENUE_ROUTES_MAP[key];
            }
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        setTimeout(applyVenueRoutesZh, 120);
    });

    document.addEventListener("click", function (e) {
        if (e.target.closest(".lang-toggle-btn")) {
            setTimeout(applyVenueRoutesZh, 120);
        }
    });
})();