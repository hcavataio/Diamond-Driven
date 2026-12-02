/* Diamond Driven — interactive prototype
   Rebuilt from the Figma file "Wireframe workshop" › Wireframes - Mobile - High Fidelity - Final.
   Plain HTML/CSS/JS. All data is in-memory sample data; nothing is sent anywhere. */
{
  /* ================= Helpers ================= */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const TODAY = '2026-05-14'; // prototype "today" — a Thursday, mid-season
  const toDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const toIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = (iso, n) => { const d = toDate(iso); d.setDate(d.getDate() + n); return toIso(d); };
  const fmtLong = (iso) => { const d = toDate(iso); return `${MONTH[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`; };
  const fmtFull = (iso) => { const d = toDate(iso); return `${DAY[d.getDay()]}, ${fmtLong(iso)}`; };
  const fmtShort = (iso) => { const d = toDate(iso); return `${MON[d.getMonth()]} ${d.getDate()}`; };
  const initials = (n) => n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const uid = () => Math.random().toString(36).slice(2, 9);
  const to12 = (t) => { if (!t) return ''; const [h, m] = t.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; };

  /* ================= Icons (Lucide-style, 24px stroke) ================= */
  const P = {
    home: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6a2 2 0 0 1 .7 1.5v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    cal: 'M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01',
    dev: 'M3 3v16a2 2 0 0 0 2 2h16M7 17v-3M11 17v-6M15 17v-4M19 17V8M6 11l4-4 4 3 6-6',
    users: 'M18 21a8 8 0 0 0-16 0M10 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM22 20c0-3.4-2-6.5-4-8a5 5 0 0 0-.45-8.3',
    mega: 'M3 11l18-5v12L3 14zM11.6 16.8a3 3 0 1 1-5.8-1.6',
    clip: 'M8 2h8v4H8zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01',
    goal: 'M12 13V2l8 4-8 4M20.6 10.3A9 9 0 1 1 12 3M6.8 10.4a5 5 0 1 0 8.9 2.1',
    trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3',
    book: 'M2 6h4M2 10h4M2 14h4M2 18h4M8 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8zM15 2v20',
    shirt: 'M20.4 3.5L16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.1a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.3-2.2z',
    userplus: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6',
    menu: 'M4 6h16M4 12h16M4 18h16',
    bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10.3 21a1.9 1.9 0 0 0 3.4 0',
    back: 'M15 18l-6-6 6-6',
    chev: 'M9 18l6-6-6-6',
    down: 'M6 9l6 6 6-6',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    plus: 'M12 5v14M5 12h14',
    check: 'M5 12l5 5L20 7',
    x: 'M18 6L6 18M6 6l12 12',
    user: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM7 20.7V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.7',
    person: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 13a7.6 7.6 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-1.7-1L15 3.5h-4L10.7 6a7 7 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.3 2.5h4l.3-2.5a7 7 0 0 0 1.7-1l2.4 1 2-3.4z',
    help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01',
    out: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
    lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    play: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM10 8l6 4-6 4z',
    filter: 'M3 4h18l-7 8.5V19l-4 2v-8.5zM18 2v4M16 4h4',
    clip2: 'M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5',
    download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
    send: 'M22 2L11 13M22 2l-7 20-4-9-9-4z',
    star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z',
    heart: 'M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z',
    ball: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM6.2 4c2.4 2.6 2.4 13.4 0 16M17.8 4c-2.4 2.6-2.4 13.4 0 16',
    bat: 'M3.5 20.5l1.6-1.6M4 18.3l1.7 1.7M5.7 18.3L18.5 5.5a2.5 2.5 0 0 1 3.5 3.5L9.2 21.8z',
    glove: 'M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15',
    dumbbell: 'M6.5 6.5l11 11M21 21l-1-1M3 3l1 1M18 22l4-4M2 6l4-4M3 10l7-7M14 21l7-7',
    run: 'M13 4a1 1 0 1 0 2 0 1 1 0 0 0-2 0M4 17l5 1 .75-1.5M15 21v-4l-4-3 1-6M7 12V9l5-1 3 3 3 1',
    dots: 'M5 12h.01M12 12h.01M19 12h.01',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
    info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01',
    link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
  };
  const ic = (n, s = 24, sw = 1.6) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const seam = (style) => `<img class="seam" src="assets/seam.png" alt="" style="${style || ''}">`;

  /* ================= Roles ================= */
  const ROLES = {
    player: { name: 'Carter Williams', title: 'Player', img: 'assets/avatar-carter.png', email: 'carter@kmlasers.com', blurb: 'Carter, 12 · goals, practice & progress',
      tabs: [['dash', 'Dashboard', 'home'], ['practices', 'Practice', 'cal'], ['development', 'Development', 'dev'], ['shout', 'Team', 'users']] },
    coach: { name: 'Mike Reynolds', title: 'Head Coach', img: 'assets/avatar-mike.png', email: 'coach.mike@kmlasers.com', blurb: 'Mike, 42 · practices, drills & players',
      tabs: [['dash', 'Dashboard', 'home'], ['coachPractices', 'Practice', 'cal'], ['devOverview', 'Development', 'dev'], ['roster', 'Team', 'users']] },
    manager: { name: 'Lisa Marie', title: 'Team Manager', img: 'assets/avatar-lisa.png', email: 'lisa@kmlasers.com', blurb: 'Lisa · updates, calendar & roster',
      tabs: [['dash', 'Dashboard', 'home'], ['teamHome', 'Team', 'users'], ['calHome', 'Calendar', 'cal'], ['updates', 'Updates', 'mega']] },
    parent: { name: 'Jennifer Collins', title: 'Parent', img: 'assets/avatar-jennifer.png', email: 'jennifer@email.com', blurb: 'Jennifer · follow Carter & the team',
      tabs: [['dash', 'Dashboard', 'home'], ['calendar', 'Schedule', 'cal'], ['playerProgress', 'Development', 'dev'], ['parentTeam', 'Team', 'users']] },
  };
  const TEAM = 'KM Junior Lasers';
  const first = (r) => ROLES[r].name.split(' ')[0];
  const DEFAULT_NAMES = Object.fromEntries(Object.entries(ROLES).map(([k, r]) => [k, [r.name, r.email]]));

  /* ================= Sample data ================= */
  const seed = () => {
    const events = [
      { date: '2026-04-28', type: 'practice', title: 'Practice', plan: 'Hitting Practice', time: '5:30 PM - 7:00 PM', place: 'KMJL Fields - Field 2', notes: 'Tee work and live BP' },
      { date: '2026-05-05', type: 'practice', title: 'Practice', plan: 'Fielding Practice', time: '5:30 PM - 6:30 PM', place: 'Riverside Field', notes: 'Ground balls and footwork' },
      { date: '2026-05-09', type: 'game', title: 'Game vs. Brookfield', time: '11:00 AM', place: 'Brookfield Park', notes: 'Arrive 45 minutes early' },
      { date: '2026-05-12', type: 'practice', title: 'Practice', plan: 'Infield Focus', time: '5:30 PM - 7:00 PM', place: 'KMJL Fields - Field 2', notes: 'Double plays' },
      { date: '2026-05-14', type: 'practice', title: 'Practice', plan: 'Fielding Practice', time: '5:30 PM - 7:00 PM', place: 'KMJL Fields - Field 2', notes: 'Hitting & Base Running Focus' },
      { date: '2026-05-16', type: 'game', title: 'Game vs. Lakeview', time: '10:00 AM', place: 'Lakeview Fields', notes: 'Home whites · arrive 9:15 AM' },
      { date: '2026-05-19', type: 'practice', title: 'Practice', plan: 'Fielding Practice', time: '5:30 PM - 7:00 PM', place: 'Riverside Field', notes: 'Fly ball reads' },
      { date: '2026-05-21', type: 'practice', title: 'Practice', plan: 'Hitting Practice', time: '5:30 PM - 7:00 PM', place: 'KMJL Fields - Field 2', notes: 'Situational hitting' },
      { date: '2026-05-23', type: 'event', title: 'Team Meet & Greet', time: '4:00 PM', place: 'Rome Park Pavilion', notes: 'Families welcome — bring a dish to share' },
      { date: '2026-05-30', type: 'game', title: 'Game vs. Pewaukee', time: '1:00 PM', place: 'Pewaukee Community Field', notes: '' },
      { date: '2026-06-06', type: 'event', title: 'Team Picture Day', time: '4:45 PM', place: 'Rome Park Pavilion', notes: 'Full uniform, hats on' },
      { date: '2026-06-13', type: 'game', title: 'Game vs. Waukesha', time: '10:00 AM', place: 'Frame Park', notes: '' },
      { date: '2026-06-19', type: 'game', title: 'Summer Slam Tournament', time: '6:00 PM', place: 'Oconomowoc Sports Complex', notes: 'Runs June 19–21' },
    ];
    for (const d of ['2026-05-26', '2026-05-28', '2026-06-02', '2026-06-04', '2026-06-09', '2026-06-11', '2026-06-16', '2026-06-18', '2026-06-23', '2026-06-25', '2026-06-30'])
      events.push({ date: d, type: 'practice', title: 'Practice', plan: 'Team Practice', time: '5:30 PM - 7:00 PM', place: 'KMJL Fields - Field 2', notes: '' });
    events.forEach((e) => { e.id = uid(); });
    return {
      events,
      goals: [
        { id: 'g1', title: 'Increase Batting Average to .350', area: 'Hitting', target: '.350 average', due: '2026-05-31', pct: 75, notes: '' },
        { id: 'g2', title: 'Improve Fielding Percentage to .950', area: 'Fielding', target: '.950 fielding %', due: '2026-06-30', pct: 50, notes: '' },
        { id: 'g3', title: 'Increase Exit Velocity to 75 mph', area: 'Strength', target: '75 mph', due: '2026-06-30', pct: 50, notes: '' },
        ...['Hit 100 tee swings in one week', 'Catch 20 fly balls in a row', 'Run home to first under 4.5 sec', 'Throw 50 accurate long tosses', 'Attend 10 team practices']
          .map((t, i) => ({ id: 'c' + i, title: t, area: ['Hitting', 'Fielding', 'Conditioning', 'Pitching', 'Other'][i], target: 'Done', due: `2026-0${3 + (i % 2)}-${10 + i * 3}`, pct: 100, notes: '' })),
      ],
      logs: [
        { id: uid(), date: '2026-05-12', mins: 90, area: 'Fielding', notes: 'Double plays at practice' },
        { id: uid(), date: '2026-05-10', mins: 45, area: 'Hitting', notes: 'Batting cage, 6 rounds' },
        { id: uid(), date: '2026-05-07', mins: 30, area: 'Pitching', notes: 'Mirror drills' },
      ],
      practicesLogged: 14,
      stats: {
        Batting: { label: 'Hitting Progress', fmt: (v) => v.toFixed(3).replace(/^0/, ''), goal: 0.3, goalTxt: '.300', pts: [0.285, 0.294, 0.301, 0.316, 0.318, 0.33, 0.345], min: 0.25, max: 0.35 },
        Fielding: { label: 'Fielding Progress', fmt: (v) => v.toFixed(3).replace(/^0/, ''), goal: 0.95, goalTxt: '.950', pts: [0.9, 0.905, 0.912, 0.918, 0.925, 0.93, 0.935], min: 0.88, max: 0.96 },
        Pitching: { label: 'Pitching Velocity', fmt: (v) => `${v}`, goal: 55, goalTxt: '55 mph', pts: [46, 47, 48, 50, 51, 52, 53], min: 44, max: 56 },
        Strength: { label: 'Exit Velocity', fmt: (v) => `${v}`, goal: 75, goalTxt: '75 mph', pts: [62, 63, 65, 66, 68, 69, 71], min: 60, max: 76 },
      },
      awards: [
        { id: 'a1', kind: 'Awards', title: 'Hustle Award', sub: 'From Coach Mike · May 10', note: 'Ran out every ball at Saturday’s game.' },
        { id: 'a2', kind: 'Awards', title: 'Gold Glove of the Week', sub: 'From Coach Mike · May 3', note: 'Three diving catches in the outfield.' },
        { id: 'a3', kind: 'Milestones', title: 'Practice Streak', sub: '3 weeks of practice in a row', note: 'Keep the streak going!' },
        { id: 'a4', kind: 'Milestones', title: 'Goal Crusher', sub: '5 goals completed this season', note: 'Five goals finished since March.' },
      ],
      shouts: [
        { id: 's1', from: 'Coach Mike', to: 'Carter W.', kind: 'Shout-Out', msg: 'Great effort at practice today! Your focus and energy really showed.' },
        { id: 's2', from: 'Coach Mike', to: 'Carter W.', kind: 'Award', msg: 'Hustle Award — you ran out every ball at Saturday’s game. Way to lead by example!' },
        { id: 's3', from: 'Lisa M.', to: 'Team', kind: 'Shout-Out', msg: 'Thank you families for a great turnout at the fundraiser!' },
      ],
      drills: [
        { id: 'd1', name: 'Ground Ball Fundamentals', cat: 'Fielding', mins: 10, desc: 'Ready position, funnel the ball and crow-hop into a strong throw.' },
        { id: 'd2', name: 'Throwing Accuracy', cat: 'Fielding', mins: 8, desc: 'Partner throws to a chest-high target from 60 feet.' },
        { id: 'd3', name: 'Infield Agility', cat: 'Fielding', mins: 12, desc: 'Ladder footwork into lateral ground balls.' },
        { id: 'd5', name: 'Game Situations', cat: 'Team', mins: 30, desc: 'Live scenarios with runners: cutoffs, relays and force plays.' },
        { id: 'd4', name: 'Pitching Mechanics', cat: 'Pitching', mins: 15, desc: 'Balance point and stride drills at half speed.' },
      ],
      players: [
        ['Carter Williams', 26, 'Outfielder', 75], ['Emma Rodriguez', 7, '3rd Base', 82], ['Noah Perez', 12, 'Shortstop', 64], ['Luke Bennett', 4, 'Pitcher', 38],
        ['Avery Collins', 9, 'Catcher', 100], ['Samantha Jones', 15, '2nd Base', 71], ['Jake Thompson', 3, '1st Base', 45], ['Olivia Parker', 21, 'Outfielder', 88],
        ['Mason Kowalski', 18, 'Pitcher', 57], ['Eli Novak', 5, 'Outfielder', 29],
      ].map(([name, num, pos, pct], i) => ({ id: uid(), name, num, pos, pct, me: i === 0 })),
      coaches: [['Mike Reynolds', 'Head Coach'], ['David Mitchell', 'Assistant Coach'], ['Lisa Marie', 'Team Manager']],
      families: [['Jennifer Collins', 'Parent of Carter W.'], ['Maria Rodriguez', 'Parent of Emma R.'], ['Dan Perez', 'Parent of Noah P.'], ['Kim Bennett', 'Parent of Luke B.'], ['Tom Collins', 'Parent of Avery C.'], ['Rachel Jones', 'Parent of Samantha J.']],
      updates: [
        { id: 'u1', status: 'Sent', title: 'Tournament Information', sent: '2026-05-10', time: '10:24 AM', to: ['All Users'], msg: 'A quick reminder that tournament registration is due Friday, May 22. Please let me know if you have any questions.', file: { name: 'Tournament_Info.pdf', size: '1.1 MB' }, read: false },
        { id: 'u2', status: 'Draft', title: 'Jersey Numbers Needed', sent: '2026-05-08', time: '3:10 PM', to: ['Parents/Guardians'], msg: 'Please send me your player’s top three jersey number choices by May 20.', file: null, read: false },
        { id: 'u3', status: 'Scheduled', title: 'Practice Reminder', sent: '2026-05-17', time: '5:00 PM', to: ['Players', 'Parents/Guardians'], msg: 'Practice Tuesday at 5:30 PM on Riverside Field. Bring water and both gloves.', file: null, read: false },
        { id: 'u4', status: 'Sent', title: 'Team Meet & Greet Details', sent: '2026-05-03', time: '9:00 AM', to: ['All Users'], msg: 'Join us May 23 at 4:00 PM at the Rome Park Pavilion. Families welcome!', file: null, read: true },
      ],
      notes: [
        { id: 'n1', title: 'Tournament Information', sub: 'Team update · May 10', read: false, go: 'u1' },
        { id: 'n2', title: 'Practice Reminder', sub: 'Tonight 5:30 PM · Field 2', read: false },
        { id: 'n3', title: 'New Shout-Out for Carter', sub: 'From Coach Mike · May 13', read: true },
        { id: 'n4', title: 'Team Meet & Greet Details', sub: 'Team update · May 3', read: true, go: 'u4' },
      ],
      activity: [['Jake Thompson', 'logged a 50 min hitting practice', '1h'], ['Olivia Parker', 'reached 88% on Fielding Accuracy', '5h'], ['Carter Williams', 'logged a 90 min fielding practice', '2d']],
      prefs: { reminders: true, updates: true, awards: true, email: false },
    };
  };
  let D = seed();

  /* ================= View state ================= */
  const V = { role: null, screen: 'home', params: {}, stack: [], menu: false, open: null, modal: null,
    seg: {}, cal: { y: 2026, m: 4 }, day: null, draft: null, evDraft: null, plan: null };

  /* ================= Derived ================= */
  const active = () => D.goals.filter((g) => g.pct < 100);
  const done = () => D.goals.filter((g) => g.pct >= 100);
  const eventsOn = (iso) => D.events.filter((e) => e.date === iso);
  const upcoming = (n = 4, type) => D.events.filter((e) => e.date >= TODAY && (!type || e.type === type)).sort((a, b) => a.date.localeCompare(b.date)).slice(0, n);
  const player = (id) => D.players.find((p) => p.id === id) || D.players[0];
  const status = (pct) => (pct >= 100 ? ['Completed', 'n'] : pct < 50 ? ['Needs Attention', ''] : ['On Track', 't']);
  const avgPct = () => Math.round(D.players.reduce((a, p) => a + p.pct, 0) / D.players.length);
  const carter = () => D.players[0];
  const shortName = (n) => `${n.split(' ')[0]} ${(n.split(' ')[1] || '')[0] || ''}.`;
  const goalIcon = (area) => ({ Hitting: 'bat', Fielding: 'glove', Pitching: 'ball', Strength: 'dumbbell', Conditioning: 'run' }[area] || 'goal');

  /* ================= Reusable pieces ================= */
  const avatarImg = (src, cls = '') => (src ? `<img class="avatar ${cls}" src="${src}" alt="">` : `<span class="avatar ${cls}">${ic('person', 28, 1.4)}</span>`);
  const head = (title, more) => `<div class="card-head"><h3>${title}</h3>${more ? `<button class="viewall" type="button" ${more}>View All ${ic('arrow', 18)}</button>` : ''}</div>`;
  const ring = (p, label, cls = '') => `<div><div class="ring ${cls}" style="--p:${p}"><span>${p}%</span></div>${label ? `<small>${label}</small>` : ''}</div>`;
  const barRow = (label, p, dark) => `<div class="barrow"><span class="lbl">${esc(label)}</span><div class="bar ${dark ? 'dark' : ''}"><i style="width:${Math.min(p, 100)}%"></i></div><b>${Math.min(p, 100)}%</b></div>`;
  const pills = (key, opts, def, yellow) => { const cur = V.seg[key] ?? def; return `<div class="pills" role="tablist">${opts.map((o) => `<button type="button" role="tab" aria-selected="${o === cur}" class="pill ${o === cur ? 'on' : ''} ${yellow ? 'y' : ''}" data-act="seg" data-k="${key}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`; };
  const segVal = (key, def) => V.seg[key] ?? def;
  const dateLead = (iso, acc) => { const d = toDate(iso); return `<span class="lead ${acc ? 'y' : ''}"><small>${DOW[d.getDay()]}</small><b>${MON[d.getMonth()]} ${d.getDate()}</b></span>`; };
  const iconLead = (i, acc) => `<span class="lead ${acc ? 'y' : ''}" style="place-items:center;padding:0">${ic(i, 26)}</span>`;
  const eventRow = (e, i = 1) => `<button type="button" class="lrow" data-act="eventPop" data-id="${e.id}">${dateLead(e.date, e.type === 'game')}<span class="body"><b>${esc(e.title)}</b><span>${esc(e.type === 'game' || e.type === 'event' ? `${e.time} - ${e.place}` : e.time)}</span></span></button>`;
  const lrow = (lead, title, sub, attrs, acc) => `<button type="button" class="lrow" ${attrs}>${lead === null ? `<span class="lead ${acc ? 'y' : ''}"></span>` : lead}<span class="body"><b>${esc(title)}</b><span>${esc(sub)}</span></span><span class="chev">${ic('chev', 26, 2)}</span></button>`;
  const field = (label, input, req, err) => `<label class="field"><span>${label}${req ? ' <b class="req">*</b>' : ''}</span>${input}<span class="err" data-err="${err || ''}"></span></label>`;
  const fileField = (name, label = 'Attach Files') => `<label class="field"><span>${label}</span><span class="filebox"><span class="input"><span data-fname="${name}">No file chosen</span>${ic('clip2', 20)}</span><input type="file" name="${name}" data-act="fileName" aria-label="${label}"></span></label>`;
  const audience = (name, sel, label) => `<fieldset class="field"><legend>${label} <b class="req">*</b></legend>${['Players', 'Parents/Guardians', 'Coaches', 'All Users'].map((o) => `<label class="check"><input type="checkbox" name="${name}" value="${o}" ${sel.includes(o) ? 'checked' : ''}> ${o}</label>`).join('')}<span class="err" data-err="${name}"></span></fieldset>`;
  const success = ({ icon = 'check', title, msg, btn = 'Return to Dashboard', act = 'data-tab="dash"', extra = '' }) =>
    `<div class="success"><button type="button" class="icon-btn x" data-act="closeModal" aria-label="Close">${ic('x', 28, 1.6)}</button>${seam()}
      <div class="burst">${ic(icon, 56, 1.8)}</div><h2>${title}</h2><p>${msg}</p>
      <button class="btn teal" type="button" ${act} data-close="1">${btn}</button>${extra}</div>`;

  /* ================= Screens =================
     Each screen returns { tab, kind: 'banner'|'form'|'bare'|'dash', title, sub, icon, html } */
  const S = {};

  /* ----- Public & account access ----- */
  S.home = () => ({ kind: 'bare', html: `<div class="public">
      <img class="logo-full" src="assets/logo-full.png" alt="Diamond Driven — Player Development Tracker">
      <h1>Track. Improve.<br>Grow on and off<br>the diamond.</h1>
      <p class="lede">A player development platform<br>for baseball and softball teams.</p>
      <ul class="features">${[['goal', 'Set Goals'], ['clip', 'Log Practice'], ['dev', 'Track Progress'], ['trophy', 'Earn Achievements']].map(([i, t]) => `<li>${ic(i, 22)}${t}</li>`).join('')}</ul>
      <div class="actions"><button class="btn" type="button" data-go="login">Log In</button><button class="btn white" type="button" data-act="learnMore">Learn More</button></div>
    </div>` });

  S.login = () => ({ kind: 'bare', html: `<div class="public">
      <img class="logo-full" src="assets/logo-full.png" alt="Diamond Driven">
      <h1 style="margin-top:18px">Log In</h1>
      <form class="form" data-form="login" novalidate>
        <div class="ifield">${ic('mail', 20)}<input class="input" name="email" type="email" placeholder="Email" aria-label="Email" autocomplete="email"></div><span class="err" data-err="email"></span>
        <div class="ifield pw">${ic('lock', 20)}<input class="input" name="password" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password"><button type="button" data-act="peek" aria-label="Show password">${ic('eye', 22)}</button></div><span class="err" data-err="password"></span>
        <button class="btn" type="submit" style="margin-top:16px">Log In</button>
        <div class="btn-row" style="margin-top:16px"><button class="btn soft" type="button" data-act="enterAs" data-role="manager">Admin Log In</button><button class="btn soft" type="button" data-act="enterAs" data-role="coach">Coach Log In</button></div>
        <button class="btn soft" type="button" data-act="enterAs" data-role="parent" style="margin-top:16px">Parent Log In</button>
        <button class="btn teal" type="button" data-go="create" style="height:64px;font-size:18px;line-height:1.15;margin-top:16px">Activate Account<br>(Invitation Only)</button>
        <button class="linkbtn" type="button" data-go="forgot">Forgot Password?</button>
      </form>
      <p class="center" style="text-align:center;font-size:13px;margin-top:6px;opacity:.85">Demo: any email logs in as Player Carter</p>
    </div>` });

  S.forgot = (p) => ({ kind: 'bare', html: `<div class="public">
      <button class="icon-btn" type="button" data-act="back" aria-label="Back" style="color:#fff;margin:-16px 0 0 -10px">${ic('back', 28, 2)}</button>
      <img class="logo-full" src="assets/logo-full.png" alt="Diamond Driven">
      <h1 style="margin-top:18px">Reset Password</h1>
      ${p.sent ? `<p class="lede">If an account exists for ${esc(p.sent)}, a reset link is on its way.</p><div class="actions"><button class="btn" type="button" data-act="back">Back to Log In</button></div>`
        : `<p class="lede" style="font-weight:400">Enter your email and we’ll send you a reset link.</p>
      <form class="form" data-form="forgot" novalidate><div class="ifield">${ic('mail', 20)}<input class="input" name="email" type="email" placeholder="Email" aria-label="Email"></div><span class="err" data-err="email"></span><button class="btn" type="submit" style="margin-top:12px">Send Reset Link</button></form>`}
    </div>` });

  S.create = () => ({ kind: 'bare', html: `<div class="plain">${seam('right:-150px;bottom:-60px;width:330px;opacity:.5;transform:rotate(-20deg)')}
      <button class="icon-btn" type="button" data-act="back" aria-label="Back" style="position:absolute;left:10px;top:52px">${ic('back', 28, 2)}</button>
      <h1>Create Your Account</h1>
      <p class="sub">Complete your account to<br>join ${TEAM}</p>
      <form class="form" data-form="create" novalidate>
        ${field('Full Name', '<input class="input" name="name" value="Carter Miller" autocomplete="name">', false, 'name')}
        ${field('Email', '<input class="input" name="email" type="email" value="carter.miller@gmail.com" autocomplete="email">', false, 'email')}
        ${field('Create Password', `<span class="pw"><input class="input" name="pw" type="password" placeholder="At least 8 characters" autocomplete="new-password" data-act="createCheck"><button type="button" data-act="peek" aria-label="Show password">${ic('eye', 22)}</button></span>`, false, 'pw')}
        ${field('Confirm Password', `<span class="pw"><input class="input" name="pw2" type="password" autocomplete="new-password" data-act="createCheck"><button type="button" data-act="peek" aria-label="Show password">${ic('eye', 22)}</button></span>`, false, 'pw2')}
        <button class="btn teal" type="submit" id="createBtn" disabled style="margin-top:14px">Create Account</button>
      </form></div>` });

  S.youreIn = () => ({ kind: 'bare', html: `<div class="full-confirm">${seam('right:-120px;bottom:40px;width:400px;opacity:.6')}
      <div class="success" style="min-height:0;padding:0"><div class="burst" style="width:138px;height:138px">${ic('check', 76, 1.8)}</div></div>
      <h1>You’re In!</h1><p>Your account has been created and you’re now part of ${TEAM} on Diamond Driven.</p>
      <button class="btn teal" type="button" data-act="enterAs" data-role="player">Go to My Dashboard</button></div>` });

  /* ----- Dashboards ----- */
  const hero = () => `<section class="hero">${avatarImg(ROLES[V.role].img)}<div><h1>Welcome back, ${esc(first(V.role))}!</h1><p>${ROLES[V.role].title} | ${TEAM}</p></div></section>`;
  const tiles = (list) => `<div class="tiles">${list.map(([i, t, a]) => `<button type="button" class="tile" ${a}>${ic(i, 30, 1.4)}<span>${t}</span></button>`).join('')}</div>`;
  S.dash = () => ({ tab: 'dash', kind: 'dash', html: hero() + ({ player: dashPlayer, coach: dashCoach, manager: dashManager, parent: dashParent })[V.role]() });

  const dashPlayer = () => tiles([['clip', 'Log<br>Practice', 'data-go="logPractice"'], ['goal', 'Set a<br>Goal', 'data-go="goalNew"'], ['trophy', 'Achievements', 'data-go="achievements"'], ['dev', 'Development', 'data-tab="development"']])
    + `<div class="pad">
      <section class="card">${head('My Skills', 'data-go="progress"')}<div class="rings">${ring(75, 'Hitting')}${ring(68, 'Fielding')}${ring(80, 'Pitching')}${ring(70, 'Overall')}</div></section>
      <section class="card">${head('Current Goals', 'data-go="goals"')}${active().slice(0, 2).map((g, i) => barRow(g.title, g.pct, i % 2)).join('') || '<p class="empty">No active goals.</p>'}</section>
    </div>`;

  const dashCoach = () => {
    const ps = D.players; const avg = (k) => Math.round(ps.reduce((a, p) => a + Math.min(100, p.pct + k), 0) / ps.length);
    return tiles([['clip', 'Create<br>Practice', 'data-go="practiceNew"'], ['shirt', 'Team<br>Roster', 'data-tab="roster"'], ['dev', 'Player<br>Development', 'data-tab="devOverview"'], ['book', 'Drill<br>Library', 'data-go="drills"']])
      + `<div class="pad">
      <section class="card">${head('Team Overview', 'data-tab="devOverview"')}<div class="rings">${ring(avg(4), 'Hitting')}${ring(avg(-3), 'Fielding')}${ring(avg(9), 'Pitching')}${ring(avgPct(), 'Overall')}</div></section>
      <section class="card">${head('Recent Activity', 'data-tab="devOverview"')}<div class="list">${D.activity.map(([n, t, w]) => `<div class="prow" style="box-shadow:none;padding:4px 0;min-height:0">${n === carter().name ? avatarImg('assets/avatar-carter.png') : avatarImg(null)}<span class="grow"><b style="font-size:15px">${esc(n)}</b><span class="s">${esc(t)} · ${w} ago</span></span></div>`).join('')}</div></section>
    </div>`;
  };

  const dashManager = () => {
    const pend = D.updates.filter((u) => u.status === 'Draft');
    return tiles([['mega', 'Team<br>Update', 'data-go="updateNew"'], ['userplus', 'Invite<br>Members', 'data-go="invite"'], ['cal', 'Team<br>Schedule', 'data-tab="calHome"'], ['users', 'Roster', 'data-go="roster"']])
      + `<div class="pad">
      <section class="card">${head('Needs Attention', 'data-tab="updates"')}<div class="list">
        ${pend.map((u) => lrow(iconLead('file', true), u.title, `Draft - Updated ${fmtShort(u.sent)}`, `data-act="openUpdate" data-id="${u.id}"`)).join('')}
        ${lrow(iconLead('userplus'), '2 invitations pending', 'Olivia P. and Greg L. haven’t joined yet', 'data-go="invite"')}
        ${lrow(iconLead('shirt'), 'Jersey sizes missing', '3 families still need to reply', 'data-act="jersey"')}
      </div></section>
      <section class="card">${head('Recent Team Updates', 'data-tab="updates"')}<div class="list">${D.updates.filter((u) => u.status === 'Sent').slice(0, 2).map((u) => lrow(null, u.title, `Sent ${fmtShort(u.sent)} - ${u.to.join(', ')}`, `data-act="openUpdate" data-id="${u.id}"`, true)).join('')}</div></section>
    </div>`;
  };

  const dashParent = () => tiles([['cal', 'Team<br>Calendar', 'data-tab="calendar"'], ['mega', 'Team<br>Updates', 'data-go="teamUpdates"'], ['dev', 'Player<br>Development', 'data-tab="playerProgress"'], ['book', 'Drill<br>Library', 'data-go="drills"']])
    + `<div class="pad">
      <section><h3 class="h3" style="margin-bottom:12px">My Player(s)</h3><button type="button" class="prow" data-tab="playerProgress">${avatarImg('assets/avatar-carter.png')}<span class="grow"><b>${esc(carter().name)}</b><span class="s">#26 - Outfielder</span></span>${ic('chev', 24, 2)}</button></section>
      <section><h3 class="h3" style="margin-bottom:14px">Development Snapshot</h3>${[['Batting', 75], ['Fielding', 50], ['Pitching', 50]].map(([l, p]) => `<div class="snap"><span>${l}</span><div class="bar"><i style="width:${p}%"></i></div><b>${p}%</b></div>`).join('')}</section>
      <section>${head('Upcoming', 'data-tab="calendar"')}<div class="list">${upcoming(2).map(eventRow).join('')}</div></section>
    </div>`;

  /* ----- Player ----- */
  S.practices = () => ({ tab: 'practices', kind: 'banner', icon: 'cal', title: 'Practices', sub: 'Goals - Progress - Achievements', html: `<div class="pad">
      <div class="list">${upcoming(4).map(eventRow).join('')}</div>
      <button class="btn teal" type="button" data-go="calendar">Team Calendar</button>
      <div class="card-head" style="margin:8px 0 0"><h3>Practice History</h3><button class="viewall" type="button" data-go="logPractice">${ic('plus', 18)} Log Practice</button></div>
      <div class="list">${D.logs.map((l) => `<div class="lrow">${dateLead(l.date)}<span class="body"><b>${esc(l.area)} · ${l.mins} min</b><span>${esc(l.notes || 'Practice logged')}</span></span></div>`).join('')}</div>
    </div>` });

  S.logPractice = () => ({ tab: 'practices', kind: 'form', title: 'Log a Practice', html: `<form class="pad form" data-form="logPractice" novalidate>
      ${field('Date', `<input class="input" type="date" name="date" value="${TODAY}" max="${TODAY}">`, false, 'date')}
      ${field('Duration', `<select class="input" name="mins"><option value="">Select duration</option>${[30, 45, 60, 75, 90, 120].map((m) => `<option value="${m}">${m} minutes</option>`).join('')}</select>`, false, 'mins')}
      ${field('Focus Area', `<select class="input" name="area"><option value="">Select a focus area</option>${['Hitting', 'Fielding', 'Pitching', 'Base Running', 'Strength', 'Conditioning'].map((a) => `<option>${a}</option>`).join('')}</select>`, false, 'area')}
      ${field('Notes', '<textarea class="input" name="notes"></textarea>')}
      <button class="btn" type="submit" style="margin-top:10px">Save Practice</button>
    </form>` });

  S.development = () => ({ tab: 'development', kind: 'banner', icon: 'cal', title: 'Development', sub: 'Goals - Progress - Achievements', flushHtml: true, html: `<div class="devwrap"><div class="pad"><div class="list">
      ${lrow(null, 'My Goals', 'Set, view, and track your goals.', 'data-go="goals"', true)}
      ${lrow(null, 'My Progress', 'See your skill development over time.', 'data-go="progress"')}
      ${lrow(null, 'Achievements', 'Celebrate milestones and big wins.', 'data-go="achievements"')}
    </div></div><div class="photo-strip" role="img" aria-label="Infield base at sunset"></div></div>` });

  const goalCard = (g) => `<button type="button" class="goal" data-act="goalSheet" data-id="${g.id}"><span class="gi">${ic(goalIcon(g.area), 54, 1.7)}</span><h4>${esc(g.title)}</h4><span class="chev">${ic('chev', 26, 2)}</span>
      <span class="gb"><span class="bar"><i style="width:${Math.min(g.pct, 100)}%"></i></span><b>${Math.min(g.pct, 100)}%</b></span>
      <span class="gf"><span>${g.pct >= 100 ? 'Completed' : `Due ${fmtLong(g.due)}`}</span><span class="tagpill ${g.pct >= 100 ? 'g' : ''}">${g.pct >= 100 ? 'Completed' : 'In Progress'}</span></span></button>`;
  S.goals = () => {
    const tabsL = [`Active (${active().length})`, `Completed (${done().length})`, 'All Goals'];
    const cur = segVal('goals', 'Active'); const list = cur === 'Completed' ? done() : cur === 'All Goals' ? D.goals : active();
    return { tab: 'development', kind: 'banner', icon: 'goal', title: 'Goals', sub: 'Set, track, and achieve your goals.', html: `<div class="pad">
      <div class="pills" role="tablist">${tabsL.map((t) => { const k = t.split(' (')[0]; return `<button type="button" class="pill ${k === cur ? 'on' : ''}" data-act="seg" data-k="goals" data-v="${k}">${t}</button>`; }).join('')}</div>
      <div class="list">${list.map(goalCard).join('') || '<p class="empty">No goals here yet.</p>'}</div>
      <button class="btn teal" type="button" data-go="goalNew">+ Set a New Goal</button></div>` };
  };

  const AREAS = [['Hitting', 'bat'], ['Fielding', 'glove'], ['Pitching', 'ball'], ['Strength', 'dumbbell'], ['Conditioning', 'run'], ['Other', 'dots']];
  S.goalNew = () => ({ tab: 'development', kind: 'form', title: 'Set a Goal', html: `<form class="pad form" data-form="goalNew" novalidate>
      <fieldset class="field"><legend>Goal Area <b class="req">*</b></legend><div class="areas">${AREAS.map(([a, i], n) => `<label class="area"><input class="sr" type="radio" name="area" value="${a}" ${n === 0 ? 'checked' : ''}>${ic(i, 34, 1.5)}${a}</label>`).join('')}</div></fieldset>
      ${field('Goal Title', '<input class="input" name="title" placeholder="e.g. Increase Batting Average to .350">', true, 'title')}
      <div class="two">${field('Target Date', `<input class="input" type="date" name="due" min="${TODAY}">`, false, 'due')}${field('Target Value', '<input class="input" name="target" placeholder="e.g. .350">', true, 'target')}</div>
      ${field('Notes (Optional)', '<textarea class="input" name="notes"></textarea>')}
      <div class="btn-row" style="margin-top:6px"><button class="btn white" type="button" data-act="back">Cancel</button><button class="btn teal" type="submit">Save Goal</button></div>
    </form>` });

  S.progress = () => {
    const key = segVal('progress', 'Batting'); const st = D.stats[key];
    const W = 353, H = 170, L = 38, R = 8, T = 10, B = 26; const xs = (i) => L + (i * (W - L - R)) / 6; const ys = (v) => T + (1 - (v - st.min) / (st.max - st.min)) * (H - T - B);
    const ticks = [0, 1, 2, 3, 4].map((i) => st.min + ((st.max - st.min) * i) / 4);
    const last = st.pts[6]; const pct = Math.round((last / st.goal) * 100);
    const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(st.label)} from January to July">
      ${ticks.map((t) => `<text x="0" y="${ys(t) + 4}" font-size="10" fill="#3B4A68">${st.fmt(Math.round(t * 1000) / 1000)}</text>`).join('')}
      <line x1="${L - 6}" y1="${T}" x2="${L - 6}" y2="${H - B}" stroke="#3B4A68"/><line x1="${L - 6}" y1="${H - B}" x2="${W}" y2="${H - B}" stroke="#3B4A68"/>
      <line x1="${L}" y1="${ys(st.goal)}" x2="${W - R}" y2="${ys(st.goal)}" stroke="#1686AC" stroke-dasharray="4 4" opacity=".6"/>
      <polyline fill="none" stroke="#F1D43A" stroke-width="2" points="${st.pts.map((v, i) => `${xs(i)},${ys(v)}`).join(' ')}"/>
      ${st.pts.map((v, i) => `<circle cx="${xs(i)}" cy="${ys(v)}" r="4" fill="#3B4A68"/>`).join('')}
      ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map((m, i) => `<text x="${xs(i)}" y="${H - 6}" font-size="10" fill="#3B4A68" text-anchor="middle">${m}</text>`).join('')}
      <rect x="${W - 92}" y="${ys(last) + 14}" width="88" height="34" rx="6" fill="#1686AC"/><text x="${W - 48}" y="${ys(last) + 30}" font-size="10" fill="#F7F9FC" text-anchor="middle">Current</text><text x="${W - 48}" y="${ys(last) + 43}" font-size="11" font-weight="700" fill="#F7F9FC" text-anchor="middle">${st.fmt(last)}</text>
    </svg>`;
    return { tab: 'development', kind: 'banner', icon: 'goal', title: 'Progress', sub: 'Set, track, and achieve your goals.', html: `<div class="pad">
      ${pills('progress', ['Batting', 'Fielding', 'Pitching', 'Strength'], 'Batting')}
      <section><h3 style="font:600 18px var(--head);color:var(--navy);margin-bottom:8px">${esc(st.label)}</h3><div class="chart">${svg}</div>
      <div class="chart-foot"><span>Goal: ${st.goalTxt}</span><b>${pct}%</b></div></section>
      <section class="card">${head('Goals in this area')}${D.goals.filter((g) => g.pct < 100 && ({ Batting: 'Hitting', Fielding: 'Fielding', Pitching: 'Pitching', Strength: 'Strength' }[key] === g.area)).map((g) => barRow(g.title, g.pct)).join('') || '<p class="muted" style="font-size:14px">No active goal in this area. <button class="viewall" type="button" data-go="goalNew">Set one</button></p>'}</section>
    </div>` };
  };

  S.achievements = () => {
    const cur = segVal('ach', 'All'); const list = D.awards.filter((a) => cur === 'All' || a.kind === cur);
    return { tab: V.role === 'parent' ? 'playerProgress' : 'development', kind: 'banner', icon: 'goal', title: 'Achievements', sub: 'Set, track, and achieve your goals.', html: `<div class="pad">
      ${pills('ach', ['All', 'Awards', 'Milestones'], 'All')}
      <div class="list">${list.map((a, i) => lrow(iconLead(a.kind === 'Awards' ? 'trophy' : 'star', i === 0), a.title, a.sub, `data-act="awardSheet" data-id="${a.id}"`)).join('')}</div></div>` };
  };

  S.shout = () => {
    const cur = segVal('shout', 'All'); const list = D.shouts.filter((s) => cur === 'All' || s.kind === 'Award');
    return { tab: V.role === 'player' ? 'shout' : V.role === 'coach' ? 'roster' : 'teamHome', kind: 'banner', icon: 'goal', title: 'Team Shout-Outs', sub: 'Celebrate teammates and big wins.', html: `<div class="pad">
      ${pills('shout', ['All', 'Awards'], 'All')}
      <button class="btn" type="button" data-go="shoutNew">Send a Shout-Out</button>
      <div class="list">${list.map((s) => `<article class="shout"><h4>${esc(s.from)} - ${esc(s.to)}${s.kind === 'Award' ? '<span class="tagpill">Award</span>' : ''}</h4><p>${esc(s.msg)}</p></article>`).join('')}</div>
      ${seam('position:static;width:100%;opacity:.9;margin-top:10px')}</div>` };
  };

  S.shoutNew = (p) => ({ tab: V.role === 'player' ? 'shout' : V.role === 'coach' ? 'roster' : 'teamHome', kind: 'form', title: p.award ? 'Add an Award' : 'Send a Shout-Out', html: `<form class="pad form" data-form="shoutNew" novalidate>
      <input type="hidden" name="kind" value="${p.award ? 'Award' : 'Shout-Out'}">
      ${field('To', `<select class="input" name="to"><option value="Team">Whole team</option>${D.players.filter((x) => V.role !== 'player' || !x.me).map((x) => `<option value="${esc(shortName(x.name))}" ${x.me && V.role !== 'player' ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>`, true)}
      ${p.award ? field('Award', '<input class="input" name="award" placeholder="e.g. Hustle Award">', true, 'award') : ''}
      ${field('Message', '<textarea class="input" name="msg" placeholder="What did they do great?"></textarea>', true, 'msg')}
      <button class="btn" type="submit">${p.award ? 'Give Award' : 'Send Shout-Out'}</button></form>` });

  /* ----- Shared calendar ----- */
  const monthGrid = () => {
    const { y, m } = V.cal; const firstDow = new Date(y, m, 1).getDay(); const days = new Date(y, m + 1, 0).getDate(); const weeks = Math.ceil((firstDow + days) / 7);
    let cells = DOW.map((d) => `<span class="dow">${d}</span>`).join('');
    for (let i = 0; i < weeks * 7; i++) {
      const dt = new Date(y, m, i - firstDow + 1); const iso = toIso(dt); const out = dt.getMonth() !== m; const ev = eventsOn(iso);
      const types = [...new Set(ev.map((e) => e.type))];
      cells += `<button type="button" data-act="pickDay" data-v="${iso}" class="${out ? 'out' : ''} ${iso === TODAY ? 'today' : ''} ${iso === V.day ? 'sel' : ''}" aria-label="${fmtFull(iso)}${ev.length ? `, ${ev.length} event${ev.length > 1 ? 's' : ''}` : ''}">${dt.getDate()}${types.length ? `<i>${types.map((t) => `<em class="c-${t}"></em>`).join('')}</i>` : ''}</button>`;
    }
    return `<div class="cal-head"><button class="icon-btn" type="button" data-act="calMove" data-v="-1" aria-label="Previous month">${ic('back', 24, 2)}</button><span>${MONTH[m]} ${y}</span><button class="icon-btn" type="button" data-act="calMove" data-v="1" aria-label="Next month">${ic('chev', 24, 2)}</button></div>
      <div class="cal">${cells}</div><div class="legend"><span class="lp">Practice</span><span class="lg">Game</span><span class="le">Team Event</span></div>`;
  };
  const dayOrUpcoming = () => {
    if (V.day) { const ev = eventsOn(V.day); return `<div class="card-head" style="margin:0"><h3>${fmtFull(V.day).replace(/, \d{4}$/, '')}</h3><button class="viewall" type="button" data-act="clearDay">Upcoming ${ic('arrow', 18)}</button></div><div class="list">${ev.map(eventRow).join('') || `<p class="empty">Nothing scheduled.${V.role === 'manager' ? ' <button class="viewall" type="button" data-go="eventNew">Add an event</button>' : ''}</p>`}</div>`; }
    return `<h3 class="h3">Upcoming (Next 7 Days)</h3><div class="list">${D.events.filter((e) => e.date >= TODAY && e.date <= addDays(TODAY, 7)).sort((a, b) => a.date.localeCompare(b.date)).map(eventRow).join('')}</div>`;
  };
  S.calendar = () => ({ tab: { player: 'practices', coach: 'coachPractices', manager: 'calHome', parent: 'calendar' }[V.role], kind: 'banner', icon: 'cal', title: 'Team Calendar', sub: 'View practices, games, and events.', html: `<div class="pad"><section>${monthGrid()}</section>${dayOrUpcoming()}</div>` });

  /* ----- Coach ----- */
  S.coachPractices = () => {
    const cur = segVal('cp', 'Upcoming'); const all = D.events.filter((e) => e.type === 'practice').sort((a, b) => a.date.localeCompare(b.date));
    const list = cur === 'Upcoming' ? all.filter((e) => e.date >= TODAY).slice(0, 3) : cur === 'Past' ? all.filter((e) => e.date < TODAY).reverse() : all;
    return { tab: 'coachPractices', kind: 'banner', icon: 'cal', title: 'Practices', sub: 'Plans, drills, and schedule', html: `<div class="pad">
      ${pills('cp', ['Upcoming', 'Past', 'All'], 'Upcoming')}
      <div class="list">${list.map((e) => `<button type="button" class="lrow grey" data-act="eventPop" data-id="${e.id}"><span class="ic">${ic('cal', 40, 1.2)}</span><span class="body"><b>${esc(e.plan || 'Practice')}</b><span>${fmtShort(e.date)} · ${esc(e.time.replace(' - ', ' – '))}<br>${esc(e.place)}</span></span><span class="chev">${ic('chev', 26, 2)}</span></button>`).join('')}</div>
      <button class="btn" type="button" data-go="practiceNew">Add a Practice</button>
      <button class="btn teal" type="button" data-go="calendar">Team Calendar</button></div>` };
  };

  S.practiceNew = (p) => {
    const pl = V.plan || (V.plan = { title: p.title || '', date: p.date || '', drills: p.drills ? p.drills.split(',') : [], editId: p.editId || '' });
    const total = pl.drills.reduce((a, id) => a + (D.drills.find((d) => d.id === id)?.mins || 0), 0);
    return { tab: 'coachPractices', kind: 'form', title: pl.editId ? 'Edit Practice' : 'Create Practice', html: `<form class="pad form" data-form="practiceNew" novalidate>
      ${field('Practice Title', `<input class="input" name="title" value="${esc(pl.title)}" placeholder="e.g. Infield Focus" data-act="planField">`, false, 'title')}
      ${field('Select Date', `<input class="input" type="date" name="date" value="${pl.date}" min="${TODAY}" data-act="planField">`, false, 'date')}
      <fieldset class="field"><legend>Drills (Select Multiple)</legend>${D.drills.filter((d) => d.id !== 'd4' || pl.drills.includes('d4')).map((d) => `<label class="check" style="min-height:40px"><input type="checkbox" name="drills" value="${d.id}" ${pl.drills.includes(d.id) ? 'checked' : ''} data-act="planDrill"> ${esc(d.name)} <span class="muted" style="font-size:13px;margin-left:auto">${d.mins} min</span></label>`).join('')}<span class="err" data-err="drills"></span></fieldset>
      <p style="font:600 18px var(--head);padding-left:24px" id="planTotal">Total Time: ${total} minutes</p>
      <button class="btn" type="submit">Save Practice Plan</button></form>` };
  };

  S.drills = () => ({ tab: V.role === 'parent' ? 'dash' : 'coachPractices', kind: 'banner', icon: 'play', title: 'Drill Library', sub: 'Drills and skills for every position', html: `<div class="pad">
      <label class="search"><span class="sr">Search drills</span><input type="search" placeholder="Search" data-filter="#drillList">${ic('filter', 18)}</label>
      <div class="list" id="drillList">${D.drills.map((d) => `<button type="button" class="prow" style="border:1px solid #9AA0AA;min-height:62px" data-act="drillSheet" data-id="${d.id}" data-name="${esc(d.name.toLowerCase())}">${ic('play', 34, 1.4)}<span class="grow"><b>${esc(d.name)}</b><span class="s">${esc(d.cat)} - ${d.mins} min</span></span></button>`).join('')}</div></div>` });

  S.devOverview = () => {
    const cur = segVal('dev', 'Overview');
    const counts = { on: D.players.filter((p) => p.pct >= 50 && p.pct < 100).length, need: D.players.filter((p) => p.pct < 50).length, done: D.players.filter((p) => p.pct >= 100).length };
    const body = cur === 'Overview' ? `
      <section><h3 class="h3" style="margin-bottom:14px">Team Progress</h3><div style="display:grid;grid-template-columns:auto 1fr;gap:24px;align-items:center">${ring(avgPct(), '', 'lg')}
        <div class="legend-col"><span><i style="background:var(--teal)"></i>On Track<b>${counts.on}</b></span><span><i style="background:var(--yellow)"></i>Needs Attention<b>${counts.need}</b></span><span><i style="background:var(--navy)"></i>Completed<b>${counts.done}</b></span></div></div></section>
      <section><h3 class="h3" style="margin-bottom:14px">Quick Actions</h3><div class="tiles" style="margin:0">${[['clip', 'View<br>Players', 'data-act="seg" data-k="dev" data-v="Players"'], ['goal', 'Review<br>Goals', `data-go="playerProgress" data-id="${carter().id}"`], ['dev', 'Add<br>Award', 'data-go="shoutNew" data-award="1"'], ['book', 'Send<br>Shout-Out', 'data-go="shoutNew"']].map(([i, t, a]) => `<button type="button" class="tile" ${a}>${ic(i, 30, 1.4)}<span>${t}</span></button>`).join('')}</div></section>`
      : `<label class="search"><span class="sr">Search players</span><input type="search" placeholder="Search" data-filter="#devPlayers">${ic('filter', 18)}</label>
      <div class="list" id="devPlayers">${D.players.map((p) => { const [s, c] = status(p.pct); return `<button type="button" class="prow" data-go="playerProgress" data-id="${p.id}" data-name="${esc(p.name.toLowerCase())}">${avatarImg(p.me ? 'assets/avatar-carter.png' : null)}<span class="grow"><b>${esc(p.name)}</b></span><span class="pct-u">${p.pct}%</span><span class="tagpill ${c}">${s}</span>${ic('chev', 22, 2)}</button>`; }).join('')}</div>`;
    return { tab: 'devOverview', kind: 'banner', icon: 'goal', title: 'Player Development', sub: 'Set, track, and achieve your goals.', html: `<div class="pad">${pills('dev', ['Overview', 'Players'], 'Overview')}${body}</div>` };
  };

  S.playerProgress = (p) => {
    const pl = V.role === 'parent' ? carter() : player(p.id); const isC = !!pl.me;
    const cur = segVal('pp', 'Goals');
    const goals = isC ? active() : [{ title: `${pl.pos === 'Pitcher' ? 'Increase Pitching Velocity' : 'Fielding Accuracy'}`, pct: pl.pct }, { title: 'Batting Consistency', pct: Math.max(10, pl.pct - 20) }];
    return { tab: V.role === 'parent' ? 'playerProgress' : 'devOverview', kind: 'banner', icon: 'goal', title: 'Player Development', sub: 'Set, track, and achieve your goals.', html: `<div class="pad">
      ${V.role === 'parent' ? `<div class="input select" style="display:flex;align-items:center;font:600 16px var(--head)">${esc(carter().name)}</div>` : `<label class="select"><span class="sr">Player</span><select class="input" data-act="pickPlayer">${D.players.map((x) => `<option value="${x.id}" ${x.id === pl.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>${ic('down', 22, 2)}</label>`}
      <div class="pp-top"><div class="pp-photo ${isC ? '' : 'blank'}">${isC ? `<img src="assets/avatar-carter.png" alt="${esc(pl.name)}">` : ic('person', 60, 1.2)}</div>
        <div style="display:grid;gap:14px;justify-items:center">${pills('pp', ['Goals', 'Stats'], 'Goals')}${ring(pl.pct, 'Overall')}</div></div>
      ${cur === 'Goals' ? `<section><h3 style="font:600 24px var(--head);margin:6px 0 16px">Goal Progress</h3>${goals.map((g) => barRow(g.title, g.pct, true)).join('')}</section>`
        : `<section class="card">${head('Skills')}<div class="rings">${ring(Math.min(100, pl.pct + 4), 'Hitting')}${ring(Math.max(5, pl.pct - 7), 'Fielding')}${ring(Math.min(100, pl.pct + 9), 'Pitching')}${ring(pl.pct, 'Overall')}</div></section>
           <section class="card">${head('Season')}<div class="snap"><span>Practices</span><div class="bar"><i style="width:70%"></i></div><b>14</b></div><div class="snap"><span>Awards</span><div class="bar"><i style="width:40%"></i></div><b>2</b></div></section>`}
      ${V.role === 'coach' ? `<div class="btn-row"><button class="btn white" type="button" data-go="shoutNew" data-award="1">Add Award</button><button class="btn" type="button" data-go="shoutNew">Shout-Out</button></div>` : ''}
      ${V.role === 'parent' ? `<button class="btn white" type="button" data-go="achievements">View Achievements</button>` : ''}
    </div>` };
  };

  /* ----- Roster (coach & manager) ----- */
  S.roster = () => {
    const cur = segVal('roster', 'Players');
    const rows = cur === 'Players' ? D.players.map((p) => [p.name, `#${p.num} - ${p.pos}`, p.id, p.me]) : cur === 'Coaches' ? D.coaches.map(([n, r]) => [n, r]) : D.families;
    return { tab: V.role === 'coach' ? 'roster' : 'teamHome', kind: 'banner', icon: 'cal', title: 'Team Roster', sub: 'Players, coaches, and families.', html: `<div class="pad">
      <label class="search"><span class="sr">Search roster</span><input type="search" placeholder="Search" data-filter="#rosterList">${ic('filter', 18)}</label>
      ${pills('roster', ['Players', 'Coaches', 'Families'], 'Players', V.role === 'coach')}
      <div class="list" id="rosterList">${rows.map(([n, s, id, me]) => `<button type="button" class="prow" data-name="${esc(n.toLowerCase())}" ${id ? `data-go="playerProgress" data-id="${id}"` : `data-act="toast" data-msg="${esc(n)} · ${esc(s)}"`}>${avatarImg(me ? 'assets/avatar-carter.png' : n === 'Mike Reynolds' ? 'assets/avatar-mike.png' : n === 'Lisa Marie' ? 'assets/avatar-lisa.png' : n === 'Jennifer Collins' ? 'assets/avatar-jennifer.png' : null)}<span class="grow"><b>${esc(n)}</b><span class="s">${esc(s)}</span></span>${ic('chev', 26, 2)}</button>`).join('')}</div>
      <button class="fab" type="button" data-go="invite" aria-label="Invite a member">${ic('plus', 28, 2)}</button>
      ${V.role === 'coach' ? '<button class="btn white" type="button" data-go="shout">Team Shout-Outs</button>' : ''}</div>` };
  };

  /* ----- Manager ----- */
  S.teamHome = () => ({ tab: 'teamHome', kind: 'banner', icon: 'cal', title: 'Team Homepage', sub: 'Team info, roster, gear and files.', html: `<div class="pad"><div class="list">
      ${lrow(iconLead('info', true), 'Team Information', 'Team details, season info, and contacts', 'data-go="teamInfo"')}
      ${lrow(iconLead('users'), 'Roster', 'Manage players, coaches and families', 'data-go="roster"')}
      ${lrow(iconLead('shirt'), 'Jersey & Gear', 'Jersey numbers, sizes, and apparel', 'data-act="jersey"')}
      ${lrow(iconLead('file'), 'Documents', 'Forms, packets & other team files', 'data-go="teamInfo" data-tabv="Documents"')}
      ${lrow(iconLead('trophy'), 'Shout-Outs', 'Awards and team recognition', 'data-go="shout"')}
    </div></div>` });

  S.teamInfo = (p) => {
    if (p.tabv && V.seg.info == null) V.seg.info = p.tabv;
    const cur = segVal('info', 'Overview');
    const body = cur === 'Overview' ? `<div class="infocard"><h3>KMJL U12 Gold</h3><dl><dt>Season</dt><dd>Spring 2026</dd><dt>Division</dt><dd>U12 Travel</dd><dt>Head Coach</dt><dd>Mike Reynolds</dd><dt>Assistant Coach(s)</dt><dd>David Mitchell</dd><dt>Team Manager(s)</dt><dd>Lisa Marie</dd></dl></div>
        <div class="card"><h3 style="font:600 16px var(--head);margin-bottom:10px">Team Details</h3><p style="font-size:14px">KMJL U12 Gold is a competitive travel team focused on player development, teamwork, and a great baseball experience.</p></div>`
      : cur === 'Documents' ? `<div class="list">${[['Tournament_Info.pdf', '1.1 MB · May 10'], ['Medical Release Form.pdf', '240 KB · Mar 2'], ['Code of Conduct.pdf', '180 KB · Mar 2'], ['Season Schedule.pdf', '96 KB · Apr 1']].map(([n, s], i) => lrow(iconLead('file', i === 0), n, s, `data-act="toast" data-msg="${esc(n)} opened (prototype)"`)).join('')}</div>`
      : `<div class="list">${[['KMJL League Website', 'kmjl.org'], ['Summer Slam Tournament', 'Brackets and field maps'], ['Team Photo Gallery', 'Shared album']].map(([n, s], i) => lrow(iconLead('link', i === 0), n, s, `data-act="toast" data-msg="${esc(n)} would open in your browser"`)).join('')}</div>`;
    return { tab: 'teamHome', kind: 'banner', icon: 'cal', title: 'Team Information', sub: 'Season details, documents, and links.', html: `<div class="pad">${pills('info', ['Overview', 'Documents', 'Links'], 'Overview')}${body}</div>` };
  };

  S.calHome = () => {
    const cur = segVal('calh', 'Upcoming');
    const body = cur === 'Month' ? `<section>${monthGrid()}</section>${dayOrUpcoming()}`
      : `<div class="list">${(cur === 'Upcoming' ? upcoming(5) : [...D.events].sort((a, b) => a.date.localeCompare(b.date))).map(eventRow).join('')}</div>`;
    return { tab: 'calHome', kind: 'banner', icon: 'cal', title: 'Team Calendar', sub: 'View practices, games, and events.', html: `<div class="pad">${pills('calh', ['Upcoming', 'Month', 'All Events'], 'Upcoming')}${body}<button class="btn" type="button" data-go="eventNew">Add Event</button></div>` };
  };

  S.eventNew = () => {
    const d = V.evDraft || (V.evDraft = { title: '', type: 'practice', date: V.day || '', start: '17:30', place: '', msg: '', to: ['All Users'], file: '' });
    return { tab: 'calHome', kind: 'form', title: d.editId ? 'Edit Team Event' : 'Create Team Event', html: `<form class="pad form" data-form="eventNew" novalidate>
      ${field('Event Title', `<input class="input" name="title" value="${esc(d.title)}" placeholder="e.g. Game vs. Brookfield">`, true, 'title')}
      <div class="two">${field('Date', `<input class="input" type="date" name="date" value="${d.date}">`, true, 'date')}${field('Type', `<select class="input" name="type">${[['practice', 'Practice'], ['game', 'Game'], ['event', 'Team Event']].map(([v, l]) => `<option value="${v}" ${d.type === v ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}</div>
      <div class="two">${field('Start Time', `<input class="input" type="time" name="start" value="${d.start}">`)}${field('Location', `<input class="input" name="place" value="${esc(d.place)}">`)}</div>
      ${field('Message', `<textarea class="input" name="msg" placeholder="Details for families">${esc(d.msg)}</textarea>`, true, 'msg')}
      ${fileField('file')}
      ${audience('to', d.to, 'Post To')}
      <div class="btn-row"><button class="btn white" type="button" data-act="saveDraft" data-kind="event">Save Draft</button><button class="btn" type="submit">Preview</button></div></form>` };
  };
  S.eventPreview = () => { const d = V.evDraft; return { tab: 'calHome', kind: 'form', title: 'Preview Team Event', html: `<div class="pad">
      <article class="preview"><h3>${esc(d.title)}</h3><p class="from">${fmtFull(d.date)}</p><p class="when">${to12(d.start)}${d.place ? ' · ' + esc(d.place) : ''} · Posted to ${esc(d.to.join(', '))}</p><p class="msg">${esc(d.msg)}</p>${d.file ? `<div class="attach">${ic('file', 22)}<span class="grow">${esc(d.file)}<small>Attachment</small></span>${ic('download', 20)}</div>` : ''}</article>
      <div class="btn-row" style="margin-top:20px"><button class="btn white" type="button" data-act="back">Edit</button><button class="btn" type="button" data-act="postEvent">Post Event</button></div></div>` }; };

  S.updates = () => {
    const cur = segVal('upd', 'Updates'); const map = { Drafts: 'Draft', Scheduled: 'Scheduled', Sent: 'Sent' };
    const list = D.updates.filter((u) => cur === 'Updates' || u.status === map[cur]);
    const meta = (u) => (u.status === 'Draft' ? `Draft - Updated ${fmtShort(u.sent)}` : u.status === 'Scheduled' ? `Scheduled - ${fmtShort(u.sent)}, ${u.time}` : `Sent ${fmtShort(u.sent)} - ${u.to.join(', ')}`);
    return { tab: 'updates', kind: 'banner', icon: 'mega', title: 'Team Updates', sub: 'Announcements for players and families.', html: `<div class="pad">
      <button class="btn" type="button" data-go="updateNew">Create Update</button>
      ${pills('upd', ['Updates', 'Drafts', 'Scheduled', 'Sent'], 'Updates')}
      <div class="list">${list.map((u, i) => lrow(null, u.title, meta(u), `data-act="openUpdate" data-id="${u.id}"`, i === 0)).join('') || '<p class="empty">Nothing here.</p>'}</div></div>` };
  };

  S.updateNew = () => {
    const d = V.draft || (V.draft = { title: '', msg: '', to: [], file: '' });
    return { tab: 'updates', kind: 'form', title: 'Create Team Update', html: `<form class="pad form" data-form="updateNew" novalidate>
      ${field('Update Title', `<input class="input" name="title" value="${esc(d.title)}">`, true, 'title')}
      ${field('Message<b class="req">*</b>', `<textarea class="input" name="msg">${esc(d.msg)}</textarea>`, false, 'msg')}
      ${fileField('file')}
      ${audience('to', d.to, 'Send To')}
      <div class="btn-row"><button class="btn white" type="button" data-act="saveDraft" data-kind="update">Save Draft</button><button class="btn" type="submit">Preview</button></div></form>` };
  };
  const updateCard = (u) => `<article class="preview"><h3>${esc(u.title)}</h3><p class="from">From: Lisa (Team Manager)</p><p class="when">${fmtLong(u.sent)} - ${u.time} · To ${esc(u.to.join(', '))}</p><p class="msg">${esc(u.msg)}</p>
      ${u.file ? `<div class="attach">${ic('file', 22)}<span class="grow">${esc(u.file.name)}<small>${esc(u.file.size)}</small></span><button class="icon-btn" type="button" data-act="toast" data-msg="${esc(u.file.name)} downloaded (prototype)" aria-label="Download">${ic('download', 20)}</button></div>` : ''}</article>`;
  S.updatePreview = () => { const d = V.draft; const u = { title: d.title, msg: d.msg, to: d.to, sent: TODAY, time: 'Now', file: d.file ? { name: d.file, size: 'Attachment' } : null };
    return { tab: 'updates', kind: 'form', title: 'Preview Team Update', html: `<div class="pad">${updateCard(u)}<div class="btn-row" style="margin-top:24px"><button class="btn white" type="button" data-act="back">Edit</button><button class="btn" type="button" data-act="sendUpdate">Send Update</button></div></div>` }; };
  S.updateView = (p) => { const u = D.updates.find((x) => x.id === p.id); u.read = true; return { tab: V.role === 'manager' ? 'updates' : 'parentTeam', kind: 'form', title: 'Team Update', html: `<div class="pad">${updateCard(u)}</div>` }; };

  S.invite = () => ({ tab: V.role === 'manager' ? 'teamHome' : 'roster', kind: 'form', title: 'Invite Members', html: `<form class="pad form" data-form="invite" novalidate>
      <p style="font-size:14px">Diamond Driven is invitation-only. Each person gets a link to activate their account.</p>
      ${field('Email', '<input class="input" type="email" name="email" placeholder="name@email.com">', true, 'email')}
      ${field('Role', `<select class="input" name="role">${['Player', 'Parent/Guardian', 'Coach', 'Team Manager'].map((r) => `<option>${r}</option>`).join('')}</select>`, true)}
      <button class="btn" type="submit">Send Invitation</button></form>` });

  /* ----- Parent ----- */
  S.parentTeam = () => ({ tab: 'parentTeam', kind: 'banner', icon: 'cal', title: 'Team Homepage', sub: 'View practices, games, and events.', html: `<div class="pad"><div class="list">
      ${lrow(iconLead('cal', true), 'Team Calendar', 'Practices, games and team events', 'data-tab="calendar"')}
      ${lrow(iconLead('mega'), 'Team Updates', 'Announcements from the team manager', 'data-go="teamUpdates"')}
      ${lrow(iconLead('bell'), 'Notifications', 'Reminders and alerts', 'data-go="notes"')}
      ${lrow(iconLead('trophy'), 'Shout-Outs', 'Awards and team recognition', 'data-go="shout"')}
    </div></div>` });

  S.teamUpdates = () => {
    const cur = segVal('tu', 'All'); const list = D.updates.filter((u) => u.status === 'Sent' && (cur === 'All' || (cur === 'Unread' ? !u.read : u.read)));
    return { tab: V.role === 'parent' ? 'parentTeam' : V.role === 'player' ? 'shout' : V.role === 'coach' ? 'roster' : 'updates', kind: 'banner', icon: 'mega', title: 'Team Updates', sub: 'Announcements from your team.', html: `<div class="pad">
      ${pills('tu', ['All', 'Unread', 'Read'], 'All')}
      <div class="list">${list.map((u, i) => lrow(null, u.title, `Sent ${fmtShort(u.sent)} - ${u.to.join(', ')}${u.read ? '' : ' · New'}`, `data-go="updateView" data-id="${u.id}"`, i === 0)).join('') || '<p class="empty">You’re all caught up.</p>'}</div></div>` };
  };

  /* ----- Account (all users) ----- */
  S.notes = () => {
    const cur = segVal('nt', 'All'); const list = D.notes.filter((n) => cur === 'All' || (cur === 'Unread' ? !n.read : n.read));
    return { tab: V.role === 'parent' ? 'parentTeam' : 'dash', kind: 'banner', icon: 'bell', title: 'Notifications', sub: 'Reminders, updates, and alerts.', html: `<div class="pad">
      ${pills('nt', ['All', 'Unread', 'Read'], 'All')}
      <div class="list">${list.map((n, i) => lrow(null, n.title, n.sub + (n.read ? '' : ' · Unread'), `data-act="openNote" data-id="${n.id}"`, !n.read)).join('') || '<p class="empty">Nothing here.</p>'}</div>
      ${D.notes.some((n) => !n.read) ? '<button class="btn white" type="button" data-act="readAll">Mark all as read</button>' : ''}</div>` };
  };
  S.profile = () => { const r = ROLES[V.role]; return { tab: 'dash', kind: 'form', title: 'My Profile', html: `<form class="pad form" data-form="profile" novalidate>
      <div style="display:grid;justify-items:center;gap:6px">${avatarImg(r.img, '').replace('class="avatar ', 'style="width:96px;height:96px" class="avatar ')}<h3 style="font:700 26px var(--head)">${esc(r.name)}</h3><p style="font-size:14px">${r.title} | ${TEAM}</p></div>
      ${field('Full Name', `<input class="input" name="name" value="${esc(r.name)}">`, true, 'name')}
      ${field('Email', `<input class="input" type="email" name="email" value="${esc(r.email)}">`, true, 'email')}
      <button class="btn" type="submit">Save Changes</button></form>` }; };
  S.settings = () => ({ tab: 'dash', kind: 'form', title: 'Settings', html: `<div class="pad">
      <h3 class="h3">Notification Preferences</h3>
      <div class="card" style="display:grid;gap:4px">${[['reminders', 'Practice reminders'], ['updates', 'Team updates'], ['awards', 'Awards & shout-outs'], ['email', 'Weekly email summary']].map(([k, l]) => `<label class="check" style="justify-content:space-between;min-height:44px">${l}<input type="checkbox" data-act="pref" data-k="${k}" ${D.prefs[k] ? 'checked' : ''}></label>`).join('')}</div>
      <h3 class="h3">Account Settings</h3>
      <div class="list">${lrow(iconLead('lock', true), 'Change Password', 'Send a reset link to your email', 'data-act="toast" data-msg="Password reset link sent"')}${lrow(iconLead('user'), 'My Profile', 'Name and email', 'data-go="profile"')}</div></div>` });
  S.help = () => ({ tab: 'dash', kind: 'form', title: 'Help & Support', html: `<div class="pad">
      ${[['How do I join my team?', 'Your coach or team manager sends an invitation. Choose “Activate Account (Invitation Only)” on the log-in screen.'],
        ['How is goal progress tracked?', 'Open a goal from My Goals and update your progress. Completed goals move to the Completed tab.'],
        ['Who can see my progress?', 'Your coaches and your linked parents or guardians.'],
        ['How do I send a shout-out?', 'Go to Team › Shout-Outs and tap “Send a Shout-Out”.']]
        .map(([q, a]) => `<details class="card"><summary style="font:600 16px var(--head);cursor:pointer">${q}</summary><p style="margin-top:10px;font-size:14px">${a}</p></details>`).join('')}
      <div class="card" style="text-align:center"><b style="font-family:var(--head)">Still need help?</b><p style="font-size:14px;margin-top:4px">support@diamonddriven.app</p></div></div>` });

  /* ================= Chrome ================= */
  const topbar = () => `<header class="topbar"><button class="icon-btn" type="button" data-act="menu" aria-label="Open menu">${ic('menu', 36, 1.6)}</button><img class="logo" src="assets/logo-horizontal.png" alt="Diamond Driven"><button class="icon-btn" type="button" data-go="notes" aria-label="Notifications">${ic('bell', 30, 1.6)}${D.notes.some((n) => !n.read) ? '<span class="dot"></span>' : ''}</button></header>`;
  const tabbar = (active) => `<nav class="tabbar" aria-label="Main">${ROLES[V.role].tabs.map(([k, l, i]) => `<button type="button" class="tab ${k === active ? 'on' : ''}" data-tab="${k}" ${k === active ? 'aria-current="page"' : ''}>${ic(i, 30, 1.3)}<span>${l}</span></button>`).join('')}</nav>`;
  const MENU = {
    player: [['Dashboard', 'tab:dash'], ['Practice', [['Log Practice', 'go:logPractice'], ['Practice History', 'tab:practices'], ['Practice Schedule', 'go:calendar']]], ['My Development', [['My Goals', 'go:goals'], ['My Progress', 'go:progress'], ['Achievements', 'go:achievements']]], ['Team', [['Shout-Outs', 'tab:shout'], ['Announcements', 'go:teamUpdates'], ['Jersey & Gear', 'act:jersey']]]],
    coach: [['Dashboard', 'tab:dash'], ['Practice', [['Create Practice', 'go:practiceNew'], ['Practice Plans', 'tab:coachPractices'], ['Drills & Skills', 'go:drills']]], ['Development', [['Team Progress', 'tab:devOverview'], ['Player Progress', 'go:playerProgress'], ['Awards & Shout-Outs', 'go:shout']]], ['Team', [['Roster', 'tab:roster'], ['Calendar', 'go:calendar'], ['Announcements', 'go:teamUpdates']]]],
    manager: [['Dashboard', 'tab:dash'], ['Team', [['Announcements', 'tab:updates'], ['Roster', 'go:roster'], ['Jersey & Gear', 'act:jersey'], ['Shout-Outs', 'go:shout']]], ['Calendar', [['Events', 'tab:calHome'], ['Schedule', 'go:calendar'], ['Add an Event', 'go:eventNew']]]],
    parent: [['Dashboard', 'tab:dash'], ['Schedule', [['Team Calendar', 'tab:calendar'], ['Upcoming Games', 'tab:calendar']]], ['Development', [['Player Progress', 'tab:playerProgress'], ['Achievements', 'go:achievements']]], ['Team', [['Team Updates', 'go:teamUpdates'], ['Notifications', 'go:notes'], ['Shout-Outs', 'go:shout']]]],
  };
  const navAttr = (t) => { const [k, v] = t.split(':'); return k === 'act' ? `data-act="${v}"` : `data-${k}="${v}"`; };
  const drawer = () => { const r = ROLES[V.role];
    return `<div class="drawer-scrim" data-act="closeMenu"></div><aside class="drawer" aria-label="Menu">
      <div class="drawer-top"><img src="assets/logo-horizontal.png" alt="Diamond Driven"><button class="icon-btn" type="button" data-act="closeMenu" aria-label="Close menu">${ic('x', 32, 1.4)}</button></div>
      <div class="drawer-me">${avatarImg(r.img)}<div><strong>Welcome back, ${esc(first(V.role))}!</strong><span>${r.title} | ${TEAM}</span></div></div>
      <nav>${MENU[V.role].map(([l, t]) => Array.isArray(t)
        ? `<button type="button" class="acc-btn" data-act="acc" data-v="${l}" aria-expanded="${V.open === l}"><span class="ti">${ic('dev', 22, 1.6)}</span>${l}<span class="cv">${ic('down', 22, 1.8)}</span></button>${V.open === l ? `<div class="acc-panel">${t.map(([sl, st]) => `<button type="button" ${navAttr(st)}>${sl}</button>`).join('')}</div>` : ''}`
        : `<button type="button" class="acc-btn" ${navAttr(t)}><span class="ti">${ic('dev', 22, 1.6)}</span>${l}</button>`).join('')}
        <div class="acct"><button type="button" data-go="profile">${ic('user', 22)}My Profile</button><button type="button" data-go="settings">${ic('gear', 22)}Settings</button><button type="button" data-go="help">${ic('help', 22)}Help &amp; Support</button><button type="button" class="out" data-act="logout">${ic('out', 22)}Log Out</button></div>
      </nav>${seam()}</aside>`; };

  /* ================= Render & navigation ================= */
  const app = $('#app');
  const render = (keep = false) => {
    const prev = keep ? $('#main')?.scrollTop || 0 : 0;
    const scr = S[V.screen](V.params);
    let html;
    if (scr.kind === 'bare') html = scr.html;
    else {
      const sub = scr.kind === 'banner' ? `<div class="banner"><span class="b-icon">${ic(scr.icon || 'cal', 26, 1.6)}</span><div><h2>${esc(scr.title)}</h2><p>${esc(scr.sub || '')}</p></div></div>`
        : scr.kind === 'form' ? `<div class="formhead"><button class="icon-btn" type="button" data-act="back" aria-label="Back">${ic('back', 30, 1.8)}</button><h2>${esc(scr.title)}</h2></div>` : '';
      html = topbar() + sub + `<main class="main" id="main">${scr.html}</main>` + tabbar(scr.tab) + (V.menu ? drawer() : '');
    }
    if (V.modal) html += `<div class="scrim" data-act="scrim"><div class="modal ${V.modal.cls || ''}" role="dialog" aria-modal="true">${V.modal.html}</div></div>`;
    app.innerHTML = html;
    const m = $('#main'); if (m) m.scrollTop = prev;
    $$('.role-card').forEach((c) => c.classList.toggle('on', c.dataset.role === V.role));
    $('#screen').dataset.tone = ['create', 'youreIn', 'planSaved'].includes(V.screen) && !V.modal ? 'light' : 'dark';
    const focusEl = $('.modal button, .modal input'); if (V.modal && focusEl && !keep) focusEl.focus({ preventScroll: true });
  };
  const go = (screen, params = {}) => { V.stack.push({ screen: V.screen, params: V.params }); V.screen = screen; V.params = params; V.menu = false; V.modal = null; render(); };
  const back = () => { const p = V.stack.pop(); V.modal = null; if (!p) return V.role ? tab('dash') : (V.screen = 'home', render()); V.screen = p.screen; V.params = p.params; render(); };
  const tab = (s) => { V.stack = []; V.screen = s; V.params = {}; V.menu = false; V.modal = null; V.day = null; render(); };
  const enterAs = (role) => { V.role = role; V.open = null; V.seg = {}; V.draft = V.evDraft = V.plan = null; tab('dash'); };
  const modal = (html, cls = '') => { V.modal = { html, cls }; render(true); };
  const showSuccess = (opts) => { V.stack = []; if (opts.under) { V.screen = opts.under; V.params = {}; } modal(success(opts)); };

  let toastTimer;
  const toast = (msg, icon = 'check') => { const t = $('#toast'); t.innerHTML = `${ic(icon, 20, 2)}<span>${esc(msg)}</span>`; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); };

  /* ================= Validation ================= */
  const showErr = (form, errs) => {
    $$('[data-err]', form).forEach((e) => { e.textContent = ''; });
    $$('.input', form).forEach((i) => i.classList.remove('bad'));
    Object.entries(errs).forEach(([k, msg]) => { const e = $(`[data-err="${k}"]`, form); if (e) e.textContent = msg; const i = form.elements[k]; if (i && i.classList) i.classList.add('bad'); });
    const k = Object.keys(errs)[0]; if (k && form.elements[k]?.focus) form.elements[k].focus();
    return !Object.keys(errs).length;
  };
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const checked = (f, name) => $$(`input[name="${name}"]:checked`, f).map((i) => i.value);

  /* ================= Forms ================= */
  const FORMS = {
    login(f, v) {
      const errs = {}; if (!isEmail(v.email)) errs.email = 'Enter a valid email address.'; if (!v.password) errs.password = 'Enter your password.';
      if (!showErr(f, errs)) return;
      const role = Object.keys(ROLES).find((r) => ROLES[r].email === v.email.toLowerCase()) || 'player';
      enterAs(role); toast(`Logged in as ${ROLES[role].title}`);
    },
    forgot(f, v) { if (!showErr(f, isEmail(v.email) ? {} : { email: 'Enter a valid email address.' })) return; V.params = { sent: v.email }; render(); },
    create(f, v) {
      const errs = {}; if (v.name.trim().split(' ').length < 2) errs.name = 'Enter your first and last name.'; if (!isEmail(v.email)) errs.email = 'Enter a valid email address.';
      if (v.pw.length < 8) errs.pw = 'Use at least 8 characters.'; else if (v.pw !== v.pw2) errs.pw2 = 'Passwords don’t match.';
      if (!showErr(f, errs)) return;
      ROLES.player.name = v.name.trim(); ROLES.player.email = v.email; D.activity.forEach((a) => { if (a[0] === carter().name) a[0] = v.name.trim(); }); D.players[0].name = v.name.trim();
      V.stack = []; V.screen = 'youreIn'; render();
    },
    logPractice(f, v) {
      const errs = {}; if (!v.date) errs.date = 'Pick a date.'; if (!v.mins) errs.mins = 'Choose how long you practiced.'; if (!v.area) errs.area = 'Choose a focus area.';
      if (!showErr(f, errs)) return;
      D.logs.unshift({ id: uid(), date: v.date, mins: Number(v.mins), area: v.area, notes: v.notes.trim() }); D.practicesLogged++;
      D.logs.sort((a, b) => b.date.localeCompare(a.date));
      if (D.practicesLogged === 15) D.awards.unshift({ id: uid(), kind: 'Milestones', title: '15 Practices Logged', sub: `Earned ${fmtShort(TODAY)}`, note: 'Fifteen practices logged this season!' });
      showSuccess({ icon: 'check', title: 'Practice Saved!', msg: 'Your practice log has been saved.', extra: D.practicesLogged === 15 ? '<p style="font-size:14px"><b>New milestone:</b> 15 Practices Logged</p>' : '' });
    },
    goalNew(f, v) {
      const errs = {}; if (!v.title.trim()) errs.title = 'Give your goal a title.'; if (!v.target.trim()) errs.target = 'Add a target.';
      if (!showErr(f, errs)) return;
      D.goals.unshift({ id: uid(), title: v.title.trim(), area: v.area, target: v.target.trim(), due: v.due || addDays(TODAY, 45), pct: 0, notes: v.notes.trim() });
      V.seg.goals = 'Active';
      showSuccess({ icon: 'goal', title: 'Goal Saved!', msg: 'Your goal has been saved.<br>Keep up the good work!' });
    },
    goalProgress(f, v) { const g = D.goals.find((x) => x.id === f.dataset.id); g.pct = Number(v.pct); V.modal = null; toast(g.pct >= 100 ? 'Goal completed — nice work!' : 'Progress saved', g.pct >= 100 ? 'trophy' : 'check'); render(true); },
    shoutNew(f, v) {
      const errs = {}; if (!v.msg.trim()) errs.msg = 'Write a short message.'; if (v.kind === 'Award' && !v.award.trim()) errs.award = 'Name the award.';
      if (!showErr(f, errs)) return;
      const from = V.role === 'coach' ? `Coach ${first('coach')}` : shortName(ROLES[V.role].name);
      D.shouts.unshift({ id: uid(), from, to: v.to, kind: v.kind, msg: v.kind === 'Award' ? `${v.award.trim()} — ${v.msg.trim()}` : v.msg.trim() });
      if (v.kind === 'Award' && v.to === shortName(carter().name)) D.awards.unshift({ id: uid(), kind: 'Awards', title: v.award.trim(), sub: `From ${from} · ${fmtShort(TODAY)}`, note: v.msg.trim() });
      V.stack.pop(); V.screen = 'shout'; V.params = {}; render(); toast(v.kind === 'Award' ? 'Award given' : 'Shout-out sent', v.kind === 'Award' ? 'trophy' : 'send');
    },
    practiceNew(f, v) {
      const pl = V.plan; pl.title = v.title.trim(); pl.date = v.date; pl.drills = checked(f, 'drills');
      const errs = {}; if (!pl.title) errs.title = 'Name this practice.'; if (!pl.date) errs.date = 'Pick a date.'; if (!pl.drills.length) errs.drills = 'Select at least one drill.';
      if (!showErr(f, errs)) return;
      const mins = pl.drills.reduce((a, id) => a + D.drills.find((d) => d.id === id).mins, 0);
      if (pl.editId) { const e = D.events.find((x) => x.id === pl.editId); Object.assign(e, { plan: pl.title, date: pl.date, drills: pl.drills }); }
      else D.events.push({ id: uid(), date: pl.date, type: 'practice', title: 'Practice', plan: pl.title, time: '5:30 PM - 7:00 PM', place: 'KMJL Fields - Field 2', notes: `${mins} min plan`, drills: pl.drills });
      const title = pl.title; V.plan = null; V.stack = [];
      V.screen = 'planSaved'; V.params = { title }; render();
    },
    eventNew(f, v) {
      const d = V.evDraft; Object.assign(d, { title: v.title.trim(), date: v.date, type: v.type, start: v.start, place: v.place.trim(), msg: v.msg.trim(), to: checked(f, 'to'), file: f.elements.file.files[0]?.name || d.file });
      const errs = {}; if (!d.title) errs.title = 'Add an event title.'; if (!d.date) errs.date = 'Pick a date.'; if (!d.msg) errs.msg = 'Add a message.'; if (!d.to.length) errs.to = 'Choose who to post to.';
      if (!showErr(f, errs)) return; go('eventPreview');
    },
    updateNew(f, v) {
      const d = V.draft; Object.assign(d, { title: v.title.trim(), msg: v.msg.trim(), to: checked(f, 'to'), file: f.elements.file.files[0]?.name || d.file });
      const errs = {}; if (!d.title) errs.title = 'Add an update title.'; if (!d.msg) errs.msg = 'Write a message.'; if (!d.to.length) errs.to = 'Choose who receives this update.';
      if (!showErr(f, errs)) return; go('updatePreview');
    },
    invite(f, v) { if (!showErr(f, isEmail(v.email) ? {} : { email: 'Enter a valid email address.' })) return; showSuccess({ icon: 'send', title: 'Invite Sent!', msg: `${esc(v.email)} will get a link to join as a ${esc(v.role)}.` }); },
    profile(f, v) { const errs = {}; if (!v.name.trim()) errs.name = 'Required'; if (!isEmail(v.email)) errs.email = 'Enter a valid email address.'; if (!showErr(f, errs)) return; ROLES[V.role].name = v.name.trim(); ROLES[V.role].email = v.email; toast('Profile saved'); render(true); },
  };
  S.planSaved = (p) => ({ kind: 'bare', html: `<div class="full-confirm">${seam('right:-60px;bottom:-20px;width:420px')}
      <div class="success" style="min-height:0;padding:0"><div class="burst" style="width:138px;height:138px">${ic('check', 76, 1.8)}</div></div>
      <h1>Practice Plan<br>Saved!</h1><p>“${esc(p.title)}” has been saved to your practice plans.</p>
      <button class="btn teal" type="button" data-tab="dash">Return to Dashboard</button><button class="viewall" type="button" data-tab="coachPractices">View practices</button></div>` });

  /* ================= Click actions ================= */
  const ACTS = {
    back, restart: () => { V.role = null; V.stack = []; V.menu = false; V.modal = null; V.screen = 'home'; V.params = {}; render(); },
    reset: () => { D = seed(); Object.entries(DEFAULT_NAMES).forEach(([k, [n, e]]) => { ROLES[k].name = n; ROLES[k].email = e; }); V.seg = {}; V.draft = V.evDraft = V.plan = null; toast('Sample data reset'); V.role ? tab('dash') : render(); },
    enterAs: (el) => enterAs(el.dataset.role),
    menu: () => { V.menu = true; render(true); }, closeMenu: () => { V.menu = false; render(true); },
    acc: (el) => { V.open = V.open === el.dataset.v ? null : el.dataset.v; render(true); },
    logout: () => { ACTS.restart(); toast('You’ve been logged out'); },
    closeModal: () => { V.modal = null; render(true); },
    scrim: (el, e) => { if (e.target === el) ACTS.closeModal(); },
    peek: (el) => { const i = el.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; el.setAttribute('aria-label', i.type === 'password' ? 'Show password' : 'Hide password'); },
    seg: (el) => { V.seg[el.dataset.k] = el.dataset.v; render(true); },
    learnMore: () => modal(`<div class="pop-head"><span>${ic('ball', 24)}</span><h3>Diamond Driven</h3><button class="icon-btn" type="button" data-act="closeModal" aria-label="Close">${ic('x', 26)}</button></div>
      <div class="pop-body"><p>One place for youth baseball and softball teams to set goals, log practice, track progress and celebrate achievements.</p><ul style="padding-left:18px;margin:12px 0 0;display:grid;gap:6px"><li><b>Players</b> set goals and log practice</li><li><b>Coaches</b> plan practices and review progress</li><li><b>Team managers</b> share updates and events</li><li><b>Parents</b> follow progress and the schedule</li></ul><p style="margin-top:12px">Accounts are invitation-only — ask your coach or team manager.</p><button class="btn" type="button" data-go="login" style="margin-top:16px">Log In</button></div>`),
    eventPop: (el) => { const e = D.events.find((x) => x.id === el.dataset.id); const can = V.role === 'coach' || V.role === 'manager';
      modal(`<div class="pop-head"><span>${ic('cal', 26)}</span><h3>${e.type === 'practice' ? 'Practice' : e.type === 'game' ? 'Game' : 'Team Event'}</h3><button class="icon-btn" type="button" data-act="closeModal" aria-label="Close">${ic('x', 28, 1.4)}</button></div>
      <div class="pop-body"><b style="font-family:var(--head);font-size:16px">${esc(e.type === 'practice' ? e.plan || e.title : e.title)}</b><br>${fmtFull(e.date)}<br>${esc(e.time)}<br>${esc(e.place)}${e.notes ? `<br>${esc(e.notes)}` : ''}
      ${can ? `<div class="btn-row"><button class="btn white" type="button" data-act="editEvent" data-id="${e.id}">Edit</button><button class="btn red" type="button" data-act="deleteEvent" data-id="${e.id}">Delete</button></div>` : ''}</div>`); },
    editEvent: (el) => { const e = D.events.find((x) => x.id === el.dataset.id); V.modal = null;
      if (V.role === 'coach' && e.type === 'practice') { V.plan = { title: e.plan || '', date: e.date, drills: e.drills || [], editId: e.id }; go('practiceNew'); }
      else { V.evDraft = { title: e.title, type: e.type, date: e.date, start: '17:30', place: e.place, msg: e.notes || '', to: ['All Users'], file: '', editId: e.id }; go('eventNew'); } },
    deleteEvent: (el) => { if (el.dataset.sure) { D.events = D.events.filter((x) => x.id !== el.dataset.id); V.modal = null; render(true); toast('Removed from the calendar', 'x'); } else { el.dataset.sure = '1'; el.textContent = 'Tap to confirm'; } },
    pickDay: (el) => { V.day = V.day === el.dataset.v ? null : el.dataset.v; render(true); },
    clearDay: () => { V.day = null; render(true); },
    calMove: (el) => { let { y, m } = V.cal; m += Number(el.dataset.v); if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } V.cal = { y, m }; V.day = null; render(true); },
    goalSheet: (el) => { const g = D.goals.find((x) => x.id === el.dataset.id); if (V.role !== 'player') return;
      modal(`<div class="pop-head"><span>${ic(goalIcon(g.area), 26)}</span><h3>${esc(g.area)} Goal</h3><button class="icon-btn" type="button" data-act="closeModal" aria-label="Close">${ic('x', 28, 1.4)}</button></div>
      <form class="pop-body form" data-form="goalProgress" data-id="${g.id}"><b style="font:600 20px var(--head)">${esc(g.title)}</b><span>Target: ${esc(g.target)} · Due ${fmtLong(g.due)}</span>
      <label class="field"><span>Progress: <b id="pctOut">${g.pct}%</b></span><input type="range" name="pct" min="0" max="100" step="5" value="${g.pct}" data-act="pctSlide" style="accent-color:var(--teal)"></label>
      <div class="btn-row"><button class="btn white" type="button" data-act="completeGoal" data-id="${g.id}">Complete</button><button class="btn teal" type="submit">Save</button></div></form>`); },
    completeGoal: (el) => { const g = D.goals.find((x) => x.id === el.dataset.id); g.pct = 100; D.awards.unshift({ id: uid(), kind: 'Milestones', title: 'Goal Completed', sub: g.title, note: `Completed ${fmtLong(TODAY)}` }); showSuccess({ icon: 'trophy', title: 'Goal Complete!', msg: `You crushed “${esc(g.title)}”.`, btn: 'Back to My Goals', act: 'data-tab="development" data-then="goals"' }); },
    awardSheet: (el) => { const a = D.awards.find((x) => x.id === el.dataset.id); modal(success({ icon: a.kind === 'Awards' ? 'trophy' : 'star', title: esc(a.title), msg: `${esc(a.sub)}<br>${esc(a.note)}`, btn: 'Close', act: 'data-act="closeModal"' })); },
    drillSheet: (el) => { const d = D.drills.find((x) => x.id === el.dataset.id); modal(`<div class="pop-head"><span>${ic('play', 26)}</span><h3>${esc(d.cat)} Drill</h3><button class="icon-btn" type="button" data-act="closeModal" aria-label="Close">${ic('x', 28, 1.4)}</button></div>
      <div class="pop-body"><b style="font:600 20px var(--head)">${esc(d.name)}</b><br>${d.mins} minutes<p style="margin-top:8px">${esc(d.desc)}</p>${V.role === 'coach' ? `<button class="btn" type="button" data-act="addDrill" data-id="${d.id}" style="margin-top:16px">Add to a Practice</button>` : ''}</div>`); },
    addDrill: (el) => { V.modal = null; V.plan = V.plan || { title: '', date: '', drills: [], editId: '' }; if (!V.plan.drills.includes(el.dataset.id)) V.plan.drills.push(el.dataset.id); go('practiceNew'); },
    planDrill: () => {},
    jersey: () => modal(`<div class="pop-head"><span>${ic('shirt', 26)}</span><h3>Jersey &amp; Gear</h3><button class="icon-btn" type="button" data-act="closeModal" aria-label="Close">${ic('x', 28, 1.4)}</button></div>
      <div class="pop-body"><p>Home whites and away navy · numbers assigned by the team manager.</p><p style="margin-top:10px"><b>Still needed:</b> jersey sizes for Noah P., Luke B. and Eli N.</p>${V.role === 'manager' ? '<button class="btn" type="button" data-act="sizeReminder" style="margin-top:16px">Send Size Reminder</button>' : ''}</div>`),
    sizeReminder: () => { V.modal = null; render(true); toast('Reminder sent to 3 families', 'send'); },
    saveDraft: (el) => { const f = el.closest('form'); const v = Object.fromEntries(new FormData(f));
      if (el.dataset.kind === 'update') { if (!v.title.trim()) return showErr(f, { title: 'Add a title to save a draft.' }); const ex = V.draft?.id && D.updates.find((u) => u.id === V.draft.id); const u = { title: v.title.trim(), msg: v.msg.trim(), to: checked(f, 'to'), status: 'Draft', sent: TODAY, time: 'Now', file: null, read: true }; if (ex) Object.assign(ex, u); else D.updates.unshift({ id: uid(), ...u }); V.draft = null; V.seg.upd = 'Drafts'; tab('updates'); }
      else { V.evDraft = null; tab('calHome'); }
      toast('Draft saved'); },
    openUpdate: (el) => { const u = D.updates.find((x) => x.id === el.dataset.id); if (u.status === 'Draft' && V.role === 'manager') { V.draft = { id: u.id, title: u.title, msg: u.msg, to: [...u.to], file: '' }; go('updateNew'); } else go('updateView', { id: u.id }); },
    sendUpdate: () => { const d = V.draft; const ex = d.id && D.updates.find((u) => u.id === d.id);
      const u = { title: d.title, msg: d.msg, to: d.to, status: 'Sent', sent: TODAY, time: '10:24 AM', file: d.file ? { name: d.file, size: 'Attachment' } : null, read: false };
      if (ex) Object.assign(ex, u); else D.updates.unshift({ id: uid(), ...u });
      D.notes.unshift({ id: uid(), title: d.title, sub: `Team update · ${fmtShort(TODAY)}`, read: false });
      V.draft = null; showSuccess({ icon: 'send', title: 'Update Sent!', msg: 'Your update has been delivered.', under: 'updates' }); },
    postEvent: () => { const d = V.evDraft; const e = { date: d.date, type: d.type, title: d.title, plan: d.type === 'practice' ? d.title : undefined, time: to12(d.start), place: d.place || 'Location TBA', notes: d.msg };
      if (d.editId) Object.assign(D.events.find((x) => x.id === d.editId), e); else D.events.push({ id: uid(), ...e });
      const dt = toDate(d.date); V.cal = { y: dt.getFullYear(), m: dt.getMonth() }; V.evDraft = null;
      showSuccess({ icon: 'send', title: 'Event Created', msg: `${esc(d.title)} is on the team calendar for ${fmtShort(d.date)}.`, under: 'calHome' }); },
    openNote: (el) => { const n = D.notes.find((x) => x.id === el.dataset.id); n.read = true; if (n.go) go('updateView', { id: n.go }); else render(true); },
    readAll: () => { D.notes.forEach((n) => { n.read = true; }); render(true); },
    pref: (el) => { D.prefs[el.dataset.k] = el.checked; toast('Preference saved'); },
    fileName: () => {}, pctSlide: () => {}, planField: () => {}, createCheck: () => {}, pickPlayer: () => {},
    toast: (el) => toast(el.dataset.msg),
  };

  /* ================= Events ================= */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-go],[data-tab],[data-act]');
    if (!el || ['INPUT', 'SELECT', 'TEXTAREA', 'LABEL'].includes(el.tagName)) return;
    if (el.dataset.act && ACTS[el.dataset.act]) { e.preventDefault(); ACTS[el.dataset.act](el, e); return; }
    if (el.dataset.tab) { e.preventDefault(); tab(el.dataset.tab); if (el.dataset.then) go(el.dataset.then); return; }
    if (el.dataset.go) { e.preventDefault(); const { go: s, ...params } = el.dataset;
      if (s === 'updateNew' && V.screen !== 'updatePreview') V.draft = null;
      if (s === 'eventNew' && V.screen !== 'eventPreview') V.evDraft = null;
      if (s === 'practiceNew' && !['drills'].includes(V.screen) && !V.modal) V.plan = null;
      if (s === 'playerProgress' && !params.id && V.role !== 'parent') params.id = carter().id;
      go(s, params); }
  });
  document.addEventListener('submit', (e) => { const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); FORMS[f.dataset.form]?.(f, Object.fromEntries(new FormData(f))); });
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.filter) { const q = t.value.trim().toLowerCase(); $$(`${t.dataset.filter} [data-name]`).forEach((r) => { r.style.display = r.dataset.name.includes(q) ? '' : 'none'; }); }
    if (t.dataset.act === 'pctSlide') $('#pctOut').textContent = `${t.value}%`;
    if (t.dataset.act === 'planField' && V.plan) V.plan[t.name] = t.value;
    if (t.dataset.act === 'createCheck' || t.closest('form[data-form="create"]')) { const f = t.form; const b = $('#createBtn'); if (f && b) b.disabled = !(f.elements.pw.value.length >= 8 && f.elements.pw.value === f.elements.pw2.value && f.elements.name.value.trim() && isEmail(f.elements.email.value)); }
    if (t.classList.contains('bad')) { t.classList.remove('bad'); const er = t.closest('.field')?.querySelector('[data-err]'); if (er) er.textContent = ''; }
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.act === 'pref') ACTS.pref(t);
    if (t.dataset.act === 'fileName') { const s = $(`[data-fname="${t.name}"]`); if (s) s.textContent = t.files[0]?.name || 'No file chosen'; }
    if (t.dataset.act === 'planDrill' && V.plan) { V.plan.drills = checked(t.form, 'drills'); const total = V.plan.drills.reduce((a, id) => a + D.drills.find((d) => d.id === id).mins, 0); $('#planTotal').textContent = `Total Time: ${total} minutes`; }
    if (t.dataset.act === 'pickPlayer') { V.params = { id: t.value }; render(true); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (V.modal) ACTS.closeModal(); else if (V.menu) ACTS.closeMenu(); } });

  /* ================= Presenter panel ================= */
  $('#roleCards').innerHTML = Object.entries(ROLES).map(([k, r]) => `<button type="button" class="role-card" data-act="enterAs" data-role="${k}"><img src="${r.img}" alt=""><strong>${{ player: 'Player', coach: 'Coach', manager: 'Admin', parent: 'Parent' }[k]}</strong><span>${r.blurb}</span></button>`).join('');

  /* Scale the iPhone 16 frame to fit the window without changing its 393 × 852 screen */
  const fit = () => { const pres = window.innerWidth > 860 ? 340 + 64 : 0; const s = Math.min(1, (window.innerHeight - 64) / 880, (window.innerWidth - 32 - pres) / 421); document.documentElement.style.setProperty('--s', Math.max(0.5, s).toFixed(3)); };
  window.addEventListener('resize', fit); fit();

  render();
}
