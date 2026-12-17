/* The demo window's portal words (js/l4-live-2211.js, the block between PORTAL-WORDS:BEGIN and PORTAL-WORDS:END).
 * Copies, word for word, what the portal's own files hold, so nobody retypes a line:
 *   lib/tools-concepts.ts (the 36 concepts), lib/tools-words.ts (the tools menu and home), lib/community-boards-words.ts,
 *   and, line by line, the words of business, your day's sends and follow-ups, the room, home and guides ("more" below).
 * Run:   node test/demo-portal-words.cjs /path/to/the/portal            writes the block
 *        node test/demo-portal-words.cjs /path/to/the/portal --check    exits 1 if the block differs from the portal's files
 * It only reads the portal's folder. This folder (test/) is not served (.vercelignore). */
const fs = require('node:fs');
const path = require('node:path');
const portal = process.argv[2];
const check = process.argv.includes('--check');
if (!portal || !fs.existsSync(path.join(portal, 'lib/tools-concepts.ts'))) { console.error('give the portal folder'); process.exit(2); }
const read = (p) => fs.readFileSync(path.join(portal, p), 'utf8');

const concepts = read('lib/tools-concepts.ts');
const groups = JSON.parse(concepts.slice(concepts.indexOf('export const CONCEPT_GROUPS = ') + 'export const CONCEPT_GROUPS = '.length, concepts.lastIndexOf('] as const') + 1));

// the words files are plain object literals with type notes: take the notes off and read the objects
const plain = (ts) => ts
  .replace(/^import .*$/gm, '')
  .replace(/^export type .*$/gm, '')
  .replace(/export const (\w+)(: [^=]+)? =/g, 'const $1 =')
  .replace(/export function [\s\S]*$/m, '')
  .replace(/ satisfies Record<[^>]+>/g, '')
  .replace(/\] as const/g, ']')
  .replace(/\} as const/g, '}')
  .replace(/\((\w+): (?:string|number)(?:, (\w+): (?:string|number))?\) =>/g, (_, a, b) => '(' + a + (b ? ', ' + b : '') + ') =>')
  .replace(/const PROBLEM[\s\S]*$/m, '');
const tw = new Function(plain(read('lib/tools-words.ts')) + '; return { TOOLS_WORDS, TOOL_WORDS, DAY_WORDS, JOB_WORDS };')();
const label = /COMMUNITY_BOARDS_NAV_LABEL\s*=\s*"([^"]+)"/.exec(read('lib/community-boards-switch.ts'))[1];
const cbAll = new Function('COMMUNITY_BOARDS_NAV_LABEL', plain(read('lib/community-boards-words.ts')) + '; return { WORDS, MESSAGES };')(label);
// strings only (the three counting lines are functions: the script file ports them, and they are compared below)
const strings = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === 'string' || (v && typeof v === 'object' && !Array.isArray(v))).map(([k, v]) => [k, typeof v === 'string' ? v : strings(v)]));
const cb = strings(cbAll.WORDS);
cb.noun = cbAll.WORDS.noun;
cb.messages = cbAll.MESSAGES;
cb.samples = { chasing2: cbAll.WORDS.chasing(2), genre11: cbAll.WORDS.genreCount(1, 1), genre32: cbAll.WORDS.genreCount(3, 2), board1: cbAll.WORDS.boardCount(1), board4: cbAll.WORDS.boardCount(4), memberTitle: cbAll.WORDS.memberTitle('{name}'), onBoard: cbAll.WORDS.onBoard('{name}') };

// ---- 6 Dec, the rest of the demo (business, your day's sends, the room, home, guides) ----
// Each line below is looked up in the portal file named beside it and must be there word for word, or this script stops.
const missing = [];
const cache = {};
const src = (f) => cache[f] || (cache[f] = read(f));
const t = (f, text, keep) => { if (!src(f).includes(text)) missing.push(f + ' · ' + text); return keep === undefined ? text : keep; };
const q = (f, text) => t(f, '"' + text + '"', text);
const SH = 'components/assembly/shell.tsx', BZ = 'components/lifetime/business/', RM = 'components/room/member-tools.tsx', SD = 'components/room/split-drafts.tsx',
  OC = 'lib/outreach-copy.ts', SL = 'lib/send-log.ts', CP = 'app/(portal)/community/page.tsx', CT = 'app/(portal)/contacts/page.tsx', BK = 'components/contacts/book.tsx',
  LI = BZ + 'lists.tsx', PL = BZ + 'placements.tsx', SP = BZ + 'splits.tsx', ST = BZ + 'settings.tsx', PC = BZ + 'pieces.tsx';
const nudgeSrc = plain(read('lib/nudge-queue-copy.ts'));
const NQ = new Function(nudgeSrc + '; return NUDGE_COPY;')();
const channels = [...read('components/community-channels.ts').matchAll(/\["([^"]+)", "(#[^"]+)"\]/g)].map((m) => [m[1], m[2]]);
const guideFiles = ['lib/content.ts', 'data/guides/member-editions.json'];
const guide = (title) => { if (!guideFiles.some((f) => src(f).toLowerCase().includes('"' + title + '"'))) missing.push('guides · ' + title); return title; };
const more = {
  home: { fresh: t('components/member-home.tsx', '<dt>new or updated this week</dt>', 'new or updated this week') },
  day: {
    open: q(OC, 'log a send'), sentToday: t(OC, '`· ${n} sent today`', 'sent today'), intro: q(OC, 'log it right after you send. your follow-up goes on the day you pick.'),
    who: q(OC, 'who'), whoPh: q(OC, '@handle or name'), what: q(OC, 'what you sent'), whatPh: q(OC, 'pack 03, 5 loops'), where: q(OC, 'where'),
    whereNote: q(OC, 'sends to a brief are already in your submissions.'), followUp: q(OC, 'follow up'),
    followUps: [q(OC, 'in 3 days'), q(OC, 'in 5 days'), q(OC, 'in a week'), q(OC, 'no follow-up')], followDays: t(SL, 'FOLLOW_UP_DAYS = [3, 5, 7, null]', [3, 5, 7, 0]),
    save: q(OC, 'save this send'), cancel: q(OC, 'cancel'), saved: t(OC, '`saved. your follow-up with ${who} is on ${day}.`', 'saved. your follow-up with {who} is on {day}.'), savedNone: q(OC, 'saved. no follow-up set.'),
    sendWhere: t(SL, 'SEND_WHERE = ["dm", "email", "text", "in person", "other"]', ['dm', 'email', 'text', 'in person', 'other']),
    task: t(SL, '`follow up with ${name} on ${part}${tail(w)}`', 'follow up with {who} on {what} ({where})'),
    due: { title: NQ.title, intro: NQ.intro, allDone: NQ.allDone, copy: NQ.copy, copied: NQ.copied, done: NQ.done, count1: NQ.count(1), count2: NQ.count(2), count3: NQ.count(3), today: NQ.dueToday, overdue2: NQ.overdue(2) },
  },
  room: {
    title: t(CP, '<h1 className="wr-h1">the room.</h1>', 'the room.'), blurb: q('lib/content.ts', 'producers in the same pipeline, sharing feedback, flips and wins. this is where the room talks.'),
    door: t(CP, 'open the discord'), doorLine: t(CP, 'members only. start in #start-here. i assign the member role manually when i see you.'), channels,
    wins: t('components/room/wins.tsx', '<h2>wins from the room</h2>', 'wins from the room'), winFirst: t('lib/room/model.ts', 'first_send: "first send"', 'first send'),
    share: t(RM, '>share a win</h2>', 'share a win'), shareLine: t(RM, 'tick a milestone to share it in the room and on home. members see the milestone and date.'),
    dir: t(RM, '>producer directory</h2>', 'producer directory'), find: t(RM, '<legend>find a collaborator</legend>', 'find a collaborator'),
    listings: t(RM, '" listing":" listings"', ['listing', 'listings']), openTo: t(RM, '"open to"', 'open to'), you: t(RM, 'youWord="you"', 'you'),
    start: t(RM, '>start a split draft with <span', 'start a split draft with'), drafts: t(RM, '>collab split drafts</h2>', 'collab split drafts'),
    choose: t(RM, 'choose a producer in the directory to start a private draft.'), project: t(RM, '<label>project name<input', 'project name'),
    withWord: t(RM, '<p>with <span', 'with'), priv: t(RM, 'your draft stays private until you share it yourself.'),
    shares: t(RM, 'your {key==="song_bps"?"song":"master"} share (%)', ['your song share (%)', 'your master share (%)']),
    save: t(RM, '>save split draft</button>', 'save split draft'), close: t(RM, '>close draft</button>', 'close draft'),
    tag: t(SD, '>private draft</span>', 'private draft'), open: t(SD, '>open</button>', 'open'), kinds: t(SD, '[["song", sharePair(d.song_bps)], ["master", sharePair(d.master_bps)]]', ['song', 'master']),
    hints: { role: t(RM, 'role:"producer, engineer"', 'producer, engineer'), genre: t(RM, 'genre:"r&b, afrobeats"', 'r&b, afrobeats'), openTo: t(RM, 'open_to:"vocal collaborators, co-writes"', 'vocal collaborators, co-writes') },
  },
  bz: {
    back: q(SH, 'all pages'), groups: { money: t(SH, 'group("money"', 'money'), people: t(SH, 'group("people"', 'people'), songs: t(SH, 'group("songs"', 'songs') },
    menu: { invoices: t(SH, 'label:"invoices"', 'invoices'), clients: t(SH, 'label:"clients"', 'clients'), contacts: t(CT, 'title="contacts"', 'contacts'), placements: t(SH, 'label:"placements"', 'placements'), splits: t(SH, 'label:"splits"', 'splits'), settings: t(SH, 'label:"your business"', 'your business') },
    invoices: { title: 'invoices', line: q(PC, 'bill a client in a minute. they pay you straight, the way you already take money.'),
      filters: t(LI, '["all", "draft", "unpaid", "late", "paid"]', ['all', 'draft', 'unpaid', 'late', 'paid']), hide: q(LI, 'hide amounts'), show: q(LI, 'show amounts'), add: t(LI, 'new invoice'),
      none: t(LI, 'no {filter} invoices.'), cols: t(LI, '["Client", "For", "Amount", "Payments", "Number", "Status"]', ['Client', 'For', 'Amount', 'Payments', 'Number', 'Status']), onePay: t(LI, '"1 payment · "', '1 payment'), due: t(LI, '"was due" : "due"', ['due', 'was due']), paid: t(LI, '`paid ${', 'paid') },
    clients: { title: 'clients', line: q(PC, 'everyone you bill, with their billing details saved once.'), add: q(LI, 'add a client'), recent: t(LI, '<span>recent first</span>', 'recent first'), count: t(LI, '"client" : "clients"', ['client', 'clients']), edit: t(LI, '>edit</Pill>', 'edit'), invoice: t(LI, 'new invoice') },
    contacts: { title: t(CT, '<h1 className="vs-h1">contacts.</h1>', 'contacts'), line: t(CT, 'the people you send music to. only you see this list. nothing is sent from here: you do the sending.'),
      add: q(BK, 'add someone'), bring: t(BK, '>import a list<', 'import a list'), list: q(BK, 'your list'), due: q(BK, 'due a nudge'), anyTag: t(BK, '>any tag<', 'any tag'), none: q(BK, 'no sends yet') },
    placements: { title: t(PL, 'title="placements"', 'placements'), line: t(PL, 'lede="every song you\'re on, from pitched to paid."', "every song you're on, from pitched to paid."),
      chips: t(PL, "[{key:'songs',label:'songs'},{key:'statements',label:'statements'}]", ['songs', 'statements']), addSong: t(PL, "'add a song'", 'add a song'), addStatement: t(PL, "'add a statement'", 'add a statement'),
      edit: t(PL, '>edit song</TextButton>', 'edit song'), noStatements: t(PL, 'No statements yet.'), stages: t(PL, 'pitched, agreed, released, registered, paid', ['pitched', 'agreed', 'released', 'registered', 'paid']) },
    splits: { title: t(SP, 'title="split sheets"', 'split sheets'), line: t(SP, 'lede="agree the writing shares for a song that lands."', 'agree the writing shares for a song that lands.'),
      lead: t(SP, 'Writing shares, version by version.'), add: t(SP, 'New split sheet'), edit: t(SP, '>Edit</TextButton>', 'Edit'), version: t(SP, '>version {row.version} · ', 'version'), draft: t(SP, "published?'published':'draft'", 'draft'),
      of: t(SP, '} of {row.data.people.length} accepted</p>', ['of', 'accepted']), notYet: t(SP, "'not accepted yet'", 'not accepted yet'), total: t(SP, 'Total: 100%'), publish: t(SP, 'Publish this version'), history: t(SP, 'See history'), role: t(SP, "role:'writer'", 'writer') },
    settings: { title: 'your business', line: q(PC, 'your details, set once. they head every invoice you send.'), chips: [t(ST, 'label: "details"', 'details'), t(ST, 'label: "ways to get paid"', 'ways to get paid')], heads: t(ST, 'how it heads every invoice.') },
  },
  // a brief's send card as a member has it tonight: uploads on, zip off (the manager's 21:52 word, from the live settings)
  brief: (() => {
    const BP = 'app/(portal)/briefs/[id]/page.tsx', SF = 'app/(portal)/briefs/[id]/submission-form.tsx', VA = 'lib/validation.ts', WV = 'components/lifetime/wave/wave-submit.tsx';
    const list = (name) => { const m = src(VA).match(new RegExp('export const ' + name + ' = \\[([\\s\\S]*?)\\] as const')); if (!m) { missing.push(VA + ' · ' + name); return []; } return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]); };
    const mx = src(VA).match(/export const MAX_SUBMISSION_FILES = (\d+);/); if (!mx) missing.push(VA + ' · MAX_SUBMISSION_FILES');
    const max = mx ? +mx[1] : 0;
    return {
      title: t(BP, '<h2 className="t-item text-ink">submit for this brief</h2>', 'submit for this brief'),
      line: t(BP, 'uploadsEnabled ? "send your file or a link. you’ll get a receipt by email."', 'send your file or a link. you’ll get a receipt by email.'),
      ig: t(SF, 'hop("instagram handle")', 'instagram handle'), igPh: t(SF, 'placeholder="@yourhandle"', '@yourhandle'),
      audio: t(SF, '<legend className="sr-only">send your audio</legend>', 'send your audio'),
      sources: [t(SF, '["upload", "upload a file"]', 'upload a file'), t(SF, '["link", "paste a link"]', 'paste a link')],
      drop: t(SF, ': "drop your mp3 here or tap to choose"}', 'drop your mp3 here or tap to choose'),
      // 17 Dec: the portal's line now has a zip-on branch (stems); the zip-off words are still its own, word for word
      kinds: t(SF, ': "mp3 or wav"}, ', 'mp3 or wav') + ', ' + t(SF, '`up to ${MAX_SUBMISSION_FILES} files, 100 mb each.`', 'up to ' + max + ' files, 100 mb each.'),
      max,
      // a v2 is one file: the portal leaves "up to 5 files" out
      revKinds: t(SF, ': "mp3 or wav"}, ', 'mp3 or wav') + ', ' + t(SF, '{revisionOf ? "up to 100 mb." :', 'up to 100 mb.'),
      wrongKind: t(SF, ': "choose an mp3 or wav file.";', 'choose an mp3 or wav file.'),
      ready: t(SF, '</span> ready to submit</p>', 'ready to submit'),
      another: t(SF, '>choose another file</button>', 'choose another file'),
      link: t(SF, 'hop("beat / pack link")', 'beat / pack link'),
      linkPh: t(SF, 'placeholder="https://drive.google.com/…  or dropbox, wetransfer…"', 'https://drive.google.com/…  or dropbox, wetransfer…'),
      linkHelp: t(SF, 'make sure the link is set to “anyone with the link can view.”'),
      // the portal writes these four labels with capitals and shows them in lower case; the demo shows them as the portal shows them
      type: t(SF, 'hop("Type")', 'type'), bpm: t(SF, 'hop("BPM")', 'bpm'), bpmPh: t(SF, 'placeholder="140"', '140'), key: t(SF, 'hop("Key")', 'key'),
      types: list('SUBMISSION_TYPES'), keys: list('SONG_KEYS'),
      notes: t(SF, 'hop("Notes (optional)")', 'notes (optional)'),
      notesPh: t(SF, 'placeholder="anything that helps place it: vibe, references, what’s flipped…"', 'anything that helps place it: vibe, references, what’s flipped…'),
      mine: t(SF, '>made by me.{" "}<', 'made by me.'), mineSub: t(SF, '>any sample or co-producer is named below.</span>', 'any sample or co-producer is named below.'),
      mineMissing: t(SF, 'tick that this is your own work to send it.'),
      credits: t(SF, 'hop("samples or co-producers (optional)")', 'samples or co-producers (optional)'), creditsPh: t(SF, 'placeholder="who or what else is in it"', 'who or what else is in it'),
      submit: t(WV, 'aria-hidden="true">submit for this brief</span>', 'submit for this brief'),
      foot: t(SF, 'i listen to every submission myself. sending one opens the door, it’s') + ' ' + t(SF, 'never a guaranteed placement.'),
      done: t(SF, '>submission #{done.submissionNo} is in</p>', 'submission #{n} is in'),
      doneLine: t(SF, 'your submission is saved. you can track its status here.'),
      track: t(SF, 'track it in my submissions'),
    };
  })(),
  guides: { title: q('app/(portal)/guides/page.tsx', 'the guides'), list: ['the 2026 producer guide', 'how to get placements as a music producer', 'the inner game of selling beats', 'artist selling guide', 'the shadow', 'the ladder', 'asleep', 'keep the valves open', 'the back end', 'the admin', 'presets', 'the retainer', 'the free kit', 'no mic', 'the plugin'].map(guide) },
};

// ---- 17 Dec: the portal as it is live tonight: the one menu, and the pages added since 10 Dec ----
// An object of words is read whole from its file (the braces matched, strings skipped), then only its strings are kept.
const lit = (f, name) => {
  const s = src(f), at = s.indexOf('export const ' + name);
  if (at < 0) { missing.push(f + ' · ' + name); return {}; }
  const i = s.indexOf('{', at); let depth = 0, quote = null, j = i;
  for (; j < s.length; j++) {
    const c = s[j];
    if (quote) { if (c === '\\') j++; else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'" || c === '`') { quote = c; continue; }
    if (c === '/' && s[j + 1] === '/') { j = s.indexOf('\n', j); continue; }
    if (c === '/' && s[j + 1] === '*') { j = s.indexOf('*/', j) + 1; continue; }
    if (c === '{') depth++; else if (c === '}' && --depth === 0) break;
  }
  const body = s.slice(i, j + 1).replace(/ satisfies [A-Za-z]+<[^>]*>/g, '').replace(/ as const/g, '')
    .replace(/\(([a-z]+): [A-Za-z]+(?:, ([a-z]+)(?:: [A-Za-z]+)?)*\) =>/g, '() =>');
  return strings(new Function('return (' + body + ');')());
};
// the one menu: its order from lib/one-menu.ts (the lines as the layout builds them), every name from lib/one-menu-switch.ts
const OM = 'lib/one-menu.ts', omWords = lit('lib/one-menu-switch.ts', 'ONE_MENU_WORDS');
const seg = (a, b) => { const s = src(OM), i = s.indexOf(a), j = s.indexOf(b, i + 1); if (i < 0 || j < 0 || s.indexOf(a, i + 1) >= 0) { missing.push(OM + ' · ' + a); return ''; } return s.slice(i, j); };
const linesOf = (s) => [...s.matchAll(/\{ id: "([^"]+)", href: [^,]+, label: W\.lines\.(\w+)/g)].map((m) => {
  if (typeof omWords.lines?.[m[2]] !== 'string') missing.push('lib/one-menu-switch.ts · lines.' + m[2]);
  return {id: m[1], label: omWords.lines?.[m[2]]};
});
const menu = {
  top: linesOf(seg('top: [{ id: "home"', 'groups: groups.map')),
  groups: seg('const groups: OneMenuGroup[] = [', '// the guide hold').split('{ title: W.groups.').slice(1)
    .map((part) => ({title: omWords.groups?.[/^\w+/.exec(part)[0]], lines: linesOf(part)})),
  foot: linesOf(seg('foot: held([', 'account:')),
  // the one card the tools home renames under the menu (lib/tools-menu.ts toolCards oneName: "your progress" is "your path")
  rename: { path: t('lib/tools-menu.ts', 'const oneName: Record<string, string> = one ? { path: ONE_MENU_WORDS.lines.path } : {};', omWords.lines?.path) },
};
if (menu.groups.some((g) => typeof g.title !== 'string' || !g.lines.length) || menu.top.length < 2 || menu.foot.length < 2) missing.push(OM + ' · the menu did not read whole');
const WC = 'lib/week-copy.ts', week = lit(WC, 'WEEK_COPY');
more.week = { title: week.heading, last: week.lastWeek, next: week.nextWeek, this: week.thisWeek, figures: week.figures, empty: week.empty,
  yes: week.checkinYes, saving: week.checkinSaving, confirmed: week.checkinConfirmed, confirmedTitle: week.confirmedTitle,
  // "you logged 3 sends and finished 2 steps: right?" (checkinSentence): its pieces, the parts above zero joined with "," and "and"
  you: t(WC, 'return `you ${list}: right?`', 'you'), right: ': right?', logged: t(WC, 'parts.push(`logged ${', 'logged'), submittedTo: t(WC, 'parts.push(`submitted to ${', 'submitted to'),
  finished: t(WC, 'parts.push(`finished ${', 'finished'), and: t(WC, '} and ${parts.at(-1)}', 'and'), to: t(WC, 'return `${dayWords(start)} to ${dayWords(end)}`;', 'to'),
  screens: [t('lib/week-links.ts', 'label: "the week’s work"', 'the week’s work'), t('lib/week-links.ts', 'label: "your path"', 'your path')] };
const MX = 'components/briefs/brief-matcher.tsx';
more.matcher = { title: t(MX, '>match to the brief.</h1>', 'match to the brief.'),
  line: t(MX, 'drop your beat or type what it is, and see which open briefs ask for it. it reads your file’s name and each brief’s details, never your audio.'),
  drop: q(MX, 'drop your beat here or tap to choose'), dropLine: t(MX, 'we read the bpm and key from its name. nothing is uploaded.'),
  fields: [['key', t(MX, 'hint: "c# min"', 'c# min')], ['bpm', t(MX, 'label: "bpm", value: bpm, set: setBpm, max: 6, hint: "140"', '140')], ['genre', t(MX, 'hint: "trap"', 'trap')], ['tags', t(MX, 'hint: "dark, piano"', 'dark, piano')]],
  find: t(MX, '>find briefs</button>', 'find briefs'), of: t(MX, '{results.length} of {', 'of'), open: t(MX, '} open briefs {results.length === 1 ? "matches" : "match"}.', ['open briefs', 'matches', 'match']),
  why: t(MX, '"matches your " + and(', 'matches your'), none: t(MX, 'no open brief asks for these. try fewer details.'), see: t(MX, '>see brief</a>', 'see brief'),
  read: t(MX, '? <>read <strong>', 'read'), from: t(MX, '</strong> from <span', 'from'), bpm: t(MX, '`${d.bpm} bpm and ${d.key}`', ['bpm', 'and']),
  // the board's own way in, under its line (app/(portal)/briefs/page.tsx)
  fromBoard: t('app/(portal)/briefs/page.tsx', '<a className="bmx-in" href="/briefs/matcher"><strong>match to the brief</strong><span aria-hidden="true"> →</span></a>', 'match to the brief') };
const MB = 'lib/member-board-words.ts', mb = lit(MB, 'WORDS');
more.mine = { title: mb.title, dek: mb.dek, add: mb.add, import: mb.import, addSave: mb.addSave, close: mb.close, emptyTitle: mb.emptyTitle, emptyLine: mb.emptyLine,
  emptyGo: mb.emptyGo, added: mb.added, addedAgo: mb.addedAgo, label: mb.label, status: mb.status, rows: t(MB, 'rowCount: (n: number) => `${n} of 500 rows`', 'of 500 rows') };
const PK = 'lib/community-picks-words.ts', pk = lit(PK, 'PICK_WORDS');
more.pick = { heading: pk.heading, line: pk.line, noPick: pk.noPick, tie: pk.tie, yourBeat: pk.yourBeat, back: pk.back, backed: pk.backed, takeBack: pk.takeBack,
  beatBy: t(PK, 'beatBy: (name: string) => `${name}’s beat`', '’s beat'), backers: t(PK, 'backers: (n: number) => `${n} backing it`', 'backing it') };
const OP = 'lib/own-projects.ts', op = lit(OP, 'OWN_PROJECT_WORDS');
more.own = { jump: t('app/(portal)/submissions/page.tsx', 'log your own projects too'), heading: op.heading, empty: op.empty, add: op.add, edit: op.edit, name: op.name, madeWith: op.madeWith,
  link: op.link, linkPh: t('app/(portal)/submissions/own-projects.tsx', 'placeholder="https://…"', 'https://…'), date: op.date, save: op.save, cancel: op.cancel, with: op.with, noName: op.noName, editTitle: op.editTitle };
const SW = 'app/(portal)/submissions/swap-file.tsx', RV = 'lib/answer-desk-revision.ts';
more.swap = { open: t(SW, '>swap in a better version</button>', 'swap in a better version'), sources: [t(SW, "['upload', 'upload a file']", 'upload a file'), t(SW, "['link', 'paste a link']", 'paste a link')],
  drop: t(SW, "'drop your file here or tap to choose'", 'drop your file here or tap to choose'), kinds: t(SW, "{allowZip ? 'wav, mp3 or zip' : 'wav or mp3'}, up to 100 mb.", 'wav, mp3 or zip, up to 100 mb.'),
  replace: t(SW, "onlyStems ? 'add stems' : 'replace file'", ['add stems', 'replace file']), cancel: t(SW, 'onClick={close}>cancel</button>', 'cancel'),
  replaced: t('app/(portal)/submissions/page.tsx', 'data-swap-replaced="">replaced {', 'replaced'), kept: t('app/(portal)/submissions/page.tsx', '}, the first one is kept</p>', 'the first one is kept'),
  stems: t('app/(portal)/submissions/page.tsx', '<span className="vs-meta vs-file-note">stems</span>', 'stems'),
  send: t(RV, 'sendVersion = (v: number) => `send v${v}`', 'send v'), sent: t(RV, '`v${v} sent${date ? ` ${date}` : ""}`', 'sent'), of: t(RV, 'versionLabel = (label: { v: number; of: number }) => `v${label.v} of #${label.of}`', 'of'),
  sending: t(RV, 'revisionLine = (no: number, v = 2, date: string | null = null) => `sending v${v} of #${no}${date ? `, ${date}` : ""}`', ['sending v', ' of #']),
  linkLabel: t(SW, "hop('file link')", 'file link'), typeZip: q('lib/submission-swap-sheet.ts', 'choose an mp3, wav or zip file.'),
  now: t('lib/answer-desk-after-send.ts', 'AFTER_NOW = "now"', 'now'), queue: t('lib/answer-desk-after-send.ts', 'New: { a: "it’s in the queue."', 'it’s in the queue.') };
const DK = 'app/admin/packs/desk.tsx';
more.packs = { title: t(DK, '<h1 className="display text-3xl">packs</h1>', 'packs'), line: q(DK, 'make a pack and give each recipient their own link.'),
  from: t(DK, 'text-ink-mid">from <span', 'from'), made: t(DK, '{"\\u00a0"}· made {day(p.createdAt)}', 'made'), who: t(DK, '<option value="">who is it for?</option>', 'who is it for?'),
  make: t(DK, '"link made. copy it below."))}>make their link</button>', 'make their link'), made2: q(DK, 'link made. copy it below.'), notCopied: q(DK, 'link made, not copied yet'), copiedOn: t(DK, '`link copied ${day(send.sentAt)}`', 'link copied'),
  copy: t(DK, 'onClick={onCopy}>copy link</button>', 'copy link'), look: t(DK, 'onClick={onLook}>look without counting</button>', 'look without counting'), off: t(DK, '"switch on" : "switch off"', ['switch on', 'switch off']),
  linkOff: q(DK, 'link off'), ways: t(DK, 'const CHANNELS = ["dm", "email", "text", "in person", "other"] as const;', ['dm', 'email', 'text', 'in person', 'other']), none: q(DK, 'none yet'), newPack: t(DK, '<h2 className="text-sm font-bold">new pack</h2>', 'new pack'), people: t(DK, '<h2 className="text-sm font-bold">people</h2>', 'people') };
more.page = { title: t(DK, '<h2 className="text-sm font-bold">my page</h2>', 'my page'), state: t(DK, '(my.page.isPublic ? "saved · public" : "saved · private") : "not made yet"', ['saved · public', 'saved · private', 'not made yet']),
  line: t(DK, 'your pinned beats and the month you joined.'), priv: t(DK, ' private until you tick public.', 'private until you tick public.'),
  slug: t(DK, '<span className="pk-label">name in the address</span>', 'name in the address'), slugPh: q(DK, 'letters, numbers, dashes'), shown: t(DK, '<span className="pk-label">name shown</span>', 'name shown'),
  what: t(DK, '<span className="pk-label">one line: what you make</span>', 'one line: what you make'), pinned: t(DK, '<span className="pk-label">pinned beats</span>', 'pinned beats'),
  since: t(DK, 'show “member since {since || "…"}”', 'show “member since {since}”'), pub: t(DK, 'public: anyone with the address can open it'),
  save: t(DK, 'save my page'), look: t(DK, 'look at my page') };
// contacts (/contacts, components/contacts/book.tsx) and ideas (/ideas, lib/ideas-copy.ts): the two pages' own words
const CTB = 'components/contacts/book.tsx', PPL = 'lib/business/people.ts';
more.contacts = { title: t('app/(portal)/contacts/page.tsx', '<h1 className="vs-h1">contacts.</h1>', 'contacts.'),
  lead: t('app/(portal)/contacts/page.tsx', 'the people you send music to. only you see this list. nothing is sent from here: you do the sending.'),
  everyone: t(CTB, 'label: "everyone"', 'everyone'), due: t(CTB, 'label: "due a nudge"', 'due a nudge'),
  stages: t(PPL, 'to_contact: "to contact", reached_out: "reached out", in_conversation: "in conversation", closed: "closed"', ['to contact', 'reached out', 'in conversation', 'closed']),
  tag: t(CTB, '<span>tag</span><b>{tag || "any"}</b>', ['tag', 'any']), anyTag: t(CTB, '<option value="">any tag</option>', 'any tag'),
  lastSent: t(CTB, '`last sent ${rowDay(sent.happened_at)}`', 'last sent'), noSends: t(CTB, ': "no sends yet"}', 'no sends yet'),
  add: t(CTB, 'setOpen("new"))}>add someone</button>', 'add someone'), import: t(CTB, 'setImportOpen(true))}>import a list</button>', 'import a list'),
  nobody: t(CTB, '"nobody here."', 'nobody here.'), nobodyDue: t(CTB, "\"nobody's due a nudge.\"", "nobody's due a nudge.") };
const IDC = 'lib/ideas-copy.ts', idc = lit(IDC, 'IDEAS_COPY');
more.ideas = { title: idc.title + '.', dek: idc.dek, cats: Object.values(idc.categories), idea: idc.form.title, post: idc.form.submit, all: idc.filterAll, own: idc.own,
  vote: idc.vote, voted: idc.voted, votes: t(IDC, '(n === 1 ? "1 vote" : `${n} votes`)', ['vote', 'votes']), status: idc.status };
const FP = 'components/weekly-flip/flip-room.tsx', WF = 'lib/weekly-flip.ts';
more.flip = { title: t('app/(flip)/vault/flip/page.tsx', '<h1 className="vhub-h1">the flip.</h1>', 'the flip.'), line: q('app/(flip)/vault/flip/page.tsx', 'a few sounds from the vault each week. flip any one and send it in.'),
  closes: t(WF, "`entries close ${flipIn(week.entries_close_at, now)}.`", 'entries close'), sounds: t(FP, '>this week’s sounds</h2>', 'this week’s sounds'), any: t(FP, '>flip any one of them.</p>', 'flip any one of them.'),
  where: t(FP, '>find it in the vault</a>', 'find it in the vault'), yours: t(FP, '{model.mine ? "your flip is in." : "your flip"}', ['your flip', 'your flip is in.']),
  which: t(FP, '<legend className="wf-label">the sound you flipped</legend>', 'the sound you flipped'), pickFirst: t(FP, 'pick the sound you flipped.'),
  name: t(FP, '<span className="wf-label">your name on it</span>', 'your name on it'), nameHint: t(FP, 'shown when the week closes. until then every flip is heard without a name.'),
  choose: t(FP, '{file ? file.name : "choose your flip"}', 'choose your flip'), kinds: t(FP, 'mp3 or wav, up to 100 mb.{again', 'mp3 or wav, up to 100 mb.'), send: t(FP, 'send your flip'),
  flips: t(FP, '>the flips</h2>', 'the flips'), flipN: t(FP, '<span className="wf-num">flip {entry.n}</span>', 'flip'), mine: t(FP, '<span className="wf-yours">yours</span>', 'yours'),
  link: t('app/(portal)/community/page.tsx', '<a className="wr-link" href="/vault/flip">weekly flip</a>', 'weekly flip'),
  moodHeld: t('components/vault/vault-browser.tsx', 'vft-held">mood <span className="chip b-closing polishing-tag">polishing</span></span>', ['mood', 'polishing']),
  vaultLink: t('components/vault/vault-browser.tsx', '<a className="vr-act" href="/vault/flip">weekly flip <span aria-hidden="true">›</span></a>', 'weekly flip'),
  again: t(FP, 'onClick={() => setOpen(true)}>send a different one</button>', 'send a different one'), badKind: t(FP, 'setError("choose an mp3 or wav file.")', 'choose an mp3 or wav file.'),
  noName: t(FP, 'setError("add the name you want on it, up to 40 characters.")', 'add the name you want on it, up to 40 characters.'), inDays: t(WF, 'return `in ${Math.round(ms / DAY)} days`;', ['in', 'days']) };
// a class video's chapters (data/mentorship/chapters.json, his module headings at the times he starts on them) and its length (the
// module's own captions file, its last line's end). The demo draws them; the caption lines themselves stay out (blur bars).
const PB = JSON.parse(src('data/mentorship/producer-blueprint.json')), CH = JSON.parse(src('data/mentorship/chapters.json'));
const mod2 = PB.modules.find((m) => m.n === 2), cap2 = JSON.parse(src('data/mentorship/captions.json'))['mentorship/producer-blueprint/02-build-your-network.mp4'] || '';
const ends = [...cap2.matchAll(/--> (\d\d):(\d\d):(\d\d)\./g)].map((m) => +m[1] * 3600 + +m[2] * 60 + +m[3]);
const MP = 'components/mentorship/module-player.tsx';
more.cls = { title: mod2.headline + '.', chapters: (CH['producer-blueprint'] && CH['producer-blueprint']['2'] || []).map((c) => ({at: c.at, title: (mod2.sections.find((s) => s.id === c.section) || {}).title})).filter((c) => c.title),
  length: ends.length ? ends[ends.length - 1] : 0, tabs: [t(MP, '["chapters"] as const', 'chapters'), t(MP, '["transcript"] as const', 'transcript')], captions: t(MP, 'aria-label="captions"', 'captions'),
  search: t('components/mentorship/caption-transcript.tsx', 'placeholder="search this module’s transcript"', 'search this module’s transcript') };
if (!more.cls.chapters.length || !more.cls.length) missing.push('data/mentorship · chapters or captions for producer-blueprint 2');
// class two, as the mentorship page lists it (app/(portal)/mentorship/page.tsx): its eyebrow, its title with the page's full stop, and
// its 16 module names from the syllabus in lib/content.ts, in the page's lower case (lib/mentorship.ts moduleName: none is an acronym)
const MPG = 'app/(portal)/mentorship/page.tsx', CTS = src('lib/content.ts'), psyAt = CTS.indexOf('title: "the psychology of the close"'),
  psySyl = psyAt < 0 ? -1 : CTS.indexOf('syllabus: [', psyAt);
more.psy = { kicker: t(MPG, 'class {c.index === 0 ? "one" : "two"}, {c.modules.length} modules', ['class two,', 'modules']),
  title: t('lib/content.ts', 'title: "the psychology of the close"', 'the psychology of the close') + t(MPG, '{c.title.toLowerCase()}.</h2>', '.'),
  modules: psySyl < 0 ? [] : [...CTS.slice(psySyl, CTS.indexOf(']', psySyl)).matchAll(/"([^"]+)"/g)].map((m) => m[1].toLowerCase()) };
if (more.psy.modules.length !== 16) missing.push('lib/content.ts · the 16 modules of the psychology of the close');
// the rest of your day: what the blocks, tomorrow and planning switches add to today
const YD = 'components/lifetime/your-day/';
more.rest = { left: t(YD + 'day-leftovers.tsx', '>left from earlier <span', 'left from earlier'), toToday: t(YD + 'day-leftovers.tsx', '}>move to today</button>', 'move to today'),
  done: t(YD + 'day-leftovers.tsx', 'onClick={() => onDone(t)}>done</button>', 'done'), drop: t(YD + 'day-leftovers.tsx', 'onClick={() => onDrop(t)}>drop</button>', 'drop'),
  tomorrow: t(YD + 'planner.tsx', '<Icon name="week" /></span>\n      plan tomorrow\n', 'plan tomorrow'), plan: t(YD + 'day-planner.tsx', 'title={`plan ${longDay(day)}`}', 'plan'),
  aims: t(YD + 'planning/tools.tsx', 'title="weekly aims"', 'weekly aims'), addAim: t(YD + 'planning/tools.tsx', '<AddRow text="add an aim"', 'add an aim'),
  min: t(YD + 'planning/tools.tsx', '<span className="ydb-mt">{r.minutes} min</span>', 'min'),
  weekOf: t(YD + 'planning/tools.tsx', 'yd-pt-week">week of {', 'week of'), addBlock: t(YD + 'planning/tools.tsx', 'text="add a block"', 'add a block'),
  movable: t(YD + 'planning/tools.tsx', '<Head title="movable habits" />', 'movable habits'),
  movableLine: t(YD + 'planning/tools.tsx', 'a movable habit is placed inside its window, around booked time.'),
  addMovable: t(YD + 'planning/tools.tsx', 'text="add movable habit"', 'add movable habit'),
  between: t(YD + 'planning/tools.tsx', '{h.minutes} min · between {h.start} and {h.end}', ['between', 'and']),
  booked: t(YD + 'planning/tools.tsx', '"plan around what’s booked"}', 'plan around what’s booked'),
  bookedLine: t(YD + 'planning/tools.tsx', 'connect your calendar from google, outlook or icloud and your day is') + ' ' +
    t(YD + 'planning/tools.tsx', 'planned around the time already booked. only event names and busy') + ' ' + t(YD + 'planning/tools.tsx', 'times are read.'),
  readBooked: t(YD + 'planning/tools.tsx', '<AddRow text="read booked times from a calendar"', 'read booked times from a calendar'),
  dayType: t(YD + 'planning/tools.tsx', '<Head title="my day type" />', 'my day type'), dayTypeLine: t(YD + 'planning/tools.tsx', 'the blocks your usual day runs in.') };
if (missing.length) { console.error('NOT IN THE PORTAL, word for word:\n' + missing.join('\n')); process.exit(2); }

const data = { source: 'the portal at ' + (process.env.PORTAL_HEAD || 'tonight\'s main'), groups, tools: tw.TOOLS_WORDS, tool: tw.TOOL_WORDS, days: tw.DAY_WORDS, jobs: tw.JOB_WORDS, boards: cb, menu, more };
const block = '/* PORTAL-WORDS:BEGIN · generated by test/demo-portal-words.cjs from the portal\'s own files. Not typed by hand: run the script again to refresh. */\n  var PORTAL = ' + JSON.stringify(data) + ';\n  /* PORTAL-WORDS:END */';
const file = path.join(__dirname, '..', 'js', 'l4-live-2211.js');
const js = fs.readFileSync(file, 'utf8');
const at = js.indexOf('/* PORTAL-WORDS:BEGIN'), end = js.indexOf('/* PORTAL-WORDS:END */');
if (at < 0 || end < 0) { console.error('no PORTAL-WORDS block in js/l4-live-2211.js'); process.exit(2); }
const now = js.slice(at, end + '/* PORTAL-WORDS:END */'.length);
if (check) {
  if (now === block) { console.log('same: ' + groups.reduce((n, g) => n + g.concepts.length, 0) + ' concepts in ' + groups.length + ' jobs, ' + Object.keys(tw.TOOL_WORDS).length + ' tool lines, ' + Object.keys(cb).length + ' community boards keys'); process.exit(0); }
  console.error('DIFFERENT: the block in js/l4-live-2211.js is not what the portal\'s files say'); process.exit(1);
}
fs.writeFileSync(file, js.slice(0, at) + block + js.slice(end + '/* PORTAL-WORDS:END */'.length));
console.log('written: ' + block.length + ' characters');
