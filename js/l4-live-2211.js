/* l4-live-2211.js · the interactive portal window on the sales page, rebuilt 22 Nov 2026.
   Live HTML, not screenshots. Opens on home (no sign-in frame), dates are worked out from today,
   the vault rows play the public kit previews already embedded on this page (SoundCloud),
   and a brief can be sent end to end without anything leaving the page.
   Every public word is in WORDS below so he can change any of them in one place.
   6 Dec 2026: brought up to the portal as it is that night. The side menu, the tools page with its own menu, community
   boards. 17 Dec 2026: the portal's one menu (home, your day, the week's work, then the jobs, all tools and the app at its
   foot) in place of the side menu and the tools' own menu, and each new page under its own line. The portal's own words for those sit in PORTAL below (copied from the portal's files by
   test/demo-portal-words.cjs, never retyped), and which tool is working and which is his card is the one list TOOLS.
   Nothing here talks to the portal: no request, no sign-in, nothing sent. Names are blur bars, never real ones. */
(function () {
  'use strict';
  var mount = document.querySelector('[data-ltw]');
  if (!mount) return;

  /* ---------- words (his to change; see WORDS-PROPOSED.md for which are new) ---------- */
  var W = {
    app: 'lifetime supply',
    menuApp: 'Lifetime Supply',
    tryDark: 'try dark mode.',
    search: 'search',
    help: 'help',
    helpTitle: 'this is a demo of the portal.',
    helpBody: 'in the real one, help sends me a message and i answer it myself.',
    memberHidden: 'member name hidden', hidden: 'name hidden', amountHidden: 'amount hidden',
    welcome: 'welcome back',
    welcomeSub: 'your workspace is ready. my whole workflow. yours forever.',
    statNew: 'new this week', statReview: 'in review', statKit: 'newest kit', statModule: 'next module',
    newestKit: 'members only kit, vol. 1', nextModule: 'build your network',
    dayCardSub: 'your day, planned around the briefs. today, habits, wins and the week.',
    today: 'today', theWeek: 'the week', everyDay: 'every day', toDo: 'to do', tasks: 'tasks', habits: 'habits',
    subsCardSub: 'every status moved by hand, and my feedback on each one.',
    stNew: 'new', stReview: 'in review', stSent: 'sent to artist', stPlaced: 'placed', stPassed: 'passed',
    briefsCardSub: "the briefs i'm working on with artists.",
    vaultTitle: 'the vault', vaultCardSub: 'samples with stems.', searchVault: 'search the vault',
    roomCardSub: 'my private members discord. feedback, flips, wins and drops. the team, pushing together.',
    kitsCardSub: 'members-only kits, as i make them. they never go public.',
    mentorCardSub: 'every module is written out.',
    blueprint: 'the producer blueprint', psychology: 'the psychology of the close', modules: 'modules',
    dayTitle: 'your day', toDoToday: 'to do today', habitsLeft: 'habits left', addTask: 'add task', planDay: 'plan this day',
    newTaskPh: 'what are you doing today?',
    allDone: 'all done. go make something.',
    workingOn: 'working on', closes: 'closes', daysLeft: 'days left', dayLeft: 'day left', noTime: 'no time planned',
    readBrief: 'read brief and submit', manage: 'manage', doneToday: 'done today',
    tasksDemo: ['pull three loops for the r&b brief', 'finish the hook and bounce it', 'send it before it closes'],
    habitsDemo: ['make one idea', 'listen back to yesterday'],
    planTitle: 'plan this day',
    planBlocks: [['10:00', '12:00', 'make it'], ['13:00', '14:00', 'mix it'], ['16:00', '16:30', 'send it']],
    planSaved: 'saved to your day.',
    daySub: ['today', 'the week', 'every day', 'wins', 'your plan', 'working on', 'find something useful', 'your week', 'overview'],
    getHelp: 'get help from ELAYE', addCal: 'add to your calendar',
    boardRow: 'the board', boardTitle: 'the board.', boardSub: 'new artist briefs, straight from my pipeline.',
    liveBriefs: 'live briefs', examples: 'example briefs. artist names hidden.', packDemo: 'loops for the r&b brief',
    lanes: ['urgent', 'hot', 'warm', 'cold'], allLanes: 'all lanes',
    posted: 'posted', hrsAgo: 'hrs ago', hrAgo: 'hr ago',
    tagDirect: 'direct', tagPlaced: 'placement confirmed', tagSound: 'your sound',
    allBriefs: 'all briefs', after: "what they're after", refs: 'references', nameHidden: 'artist name hidden',
    submit: 'submit',
    demoNote: "it's a demo, nothing is sent.",
    subsTitle: 'my submissions.', subsSub: 'every status moved by hand, and my feedback on each one. this page updates on its own.',
    yourSubs: 'your submissions', overWeeks: 'over the last 13 weeks', submission: 'submission', submissions: 'submissions',
    less: 'less', more: 'more', submitted: 'submitted', listened: 'listened', justNow: 'just now',
    passedSee: 'passed, see my feedback', myNoteBelow: 'my note is below, under “passed”.', myNote: 'my note',
    demoNoteText: 'the bounce is clean and the melody sits right. the drums fight the vocal in the hook. pull them back and send me the next one.',
    yourSendNote: "you'll see when i've listened, and my note lands here.",
    playerTitle: 'the player.', playerSub: 'one place to find any sound in the vault, hear it, and pull it.',
    kinds: ['all', 'loops', 'midi'], bpm: 'bpm', mood: 'mood', sortBy: 'sort by', newest: 'newest',
    yourTempo: 'your tempo', crate: 'crate', inCrate: 'in crate', newTag: 'new',
    play: 'play', pause: 'pause', loading: 'loading', noAudio: "this preview didn't load. try the next one.",
    pullMembers: 'pulling the file is for members.',
    previewsFrom: 'previews from the kits on this page.',
    kitsTitle: 'kits', kitPreviews: 'hear its previews', membersFirst: 'members first',
    roomTitle: 'the room', roomDiscord: 'members-only discord', roomChannels: ['feedback on your beats', 'flips and collabs', 'your wins', 'loop briefs and drops'],
    mentorTitle: 'mentorship', guidesTitle: 'guides', businessTitle: 'business',
    via: 'via', of: 'of', cbExamples: 'example artists. names hidden.',
    nothingFound: 'nothing matches that.',
    pages: 'pages', briefsLabel: 'briefs', soundsLabel: 'sounds', modulesLabel: 'modules'
  };

  /* PORTAL-WORDS:BEGIN · generated by test/demo-portal-words.cjs from the portal's own files. Not typed by hand: run the script again to refresh. */
  var PORTAL = {"source":"the portal at tonight's main","groups":[{"id":"sound","heading":"the right sound, without paying monthly for it","concepts":[{"id":"the-vault","name":"the vault","line":"every sound in my vault is yours. hear any loop at your tempo before you download it. no download credits, no monthly fee, it never runs out.","features":["play any sound right in the player","type your tempo once & everything plays at it","a crate to collect sounds for the session","sounds that go with the one you're on","jump from a brief straight to the sounds for it","see what's new since your last visit","turn your picks into a pack","try a loop flipped before you download it","find sounds by what they sound like","a quicker way into the vault","the whole vault indexed fresh every day"]},{"id":"hear-it-over-your-beat","name":"hear it over your beat","line":"play a sound over your own beat before it touches your session. know it fits, then download the ones that work together, in one go.","features":[]},{"id":"search-by-artist","name":"search by artist","line":"type the artist you're making for & get the sounds that fit. no more scrolling for the right loop.","features":["filter the vault by genre & mood"]},{"id":"loop-renamer","name":"loop renamer","line":"point it at your own folders & every loop that already has its tempo & key in its name gets renamed the same way, so you find any of them by tempo & key & stop digging.","features":[]},{"id":"kits","name":"kits","line":"my kits, each one whole, to download & keep, & every kit i make comes with it.","features":["the drum stash & the prototypes kit, plus the biggest multi kit, dropping exclusively for members"]}]},{"id":"post","heading":"the beat's done. it's ready to post the same night.","concepts":[{"id":"name-tag","name":"name & tag","line":"drop in a batch of beats & every one comes out named right with your voice tag on it, ready to post the same night. your beats never leave your computer.","features":["every beat's title, tempo, key & tags on one sheet, ready to copy into your store","your video title, description & tags filled in from your own pattern"]},{"id":"beat-to-video","name":"beat to video","line":"drop in a beat & your cover art & the video comes out, without you opening an editor.","features":[]},{"id":"your-channels-look","name":"your channel's look","line":"drop in your own folder of pictures once & every beat video comes out looking like your channel.","features":[]},{"id":"upload-scheduler","name":"upload scheduler","line":"line up your beats in one sitting & they keep going up to your channel, so it keeps moving on the days you're in the studio.","features":[]}]},{"id":"board","heading":"know what artists want right now, & send to it","concepts":[{"id":"the-board","name":"the board","line":"every opportunity i get, laid out as a brief: what the artist wants right now. pick one that fits your sound, make for something real & send it straight in.","features":["briefs straight from the artist, marked direct","briefs where a placement's confirmed, marked","see where every send is at: new, in review, sent to artist, placed","briefs that fit you, on your home page","send to a brief in one go","your own projects logged next to your sends","my pitch desk, where i work your sends from my side"]},{"id":"match-to-the-brief","name":"match to the brief","line":"right on the board: put in your beat's key, tempo & genre & see which briefs it fits, & why. no more guessing where a beat should go.","features":["briefs matched to the sound you type in"]},{"id":"your-own-board","name":"your own board","line":"a board set up exactly like mine: put in the artists you're chasing & what they want, all in one place.","features":[]},{"id":"community-boards","name":"community boards","line":"see every artist the other members are chasing, send beats to each other's opportunities & see where your boards overlap. more opportunities than mine alone.","features":[]},{"id":"the-community-tab","name":"the community tab","line":"members share their briefs in one tab & a&r them together: pick which beat goes to which artist. nobody a&rs alone.","features":[]}]},{"id":"send","heading":"send it properly & follow it through","concepts":[{"id":"pack-link","name":"pack link","line":"your whole pack goes out as one link with your name on it. they press play straight away: no zip, no download first.","features":[]},{"id":"pack-check","name":"pack check","line":"checks your pack before it goes out (too many files, too heavy, a name missing its tempo or key), writes the message & saves the pack, so every pack goes out right & you never build the same one twice.","features":["build a pack to send out","saved packs you can update","flags a beat that's already placed before you send it"]},{"id":"sends-follow-ups","name":"sends & follow-ups","line":"log who you sent what & it tells you who to follow up with today & stops you sending anyone the same thing twice. nobody goes cold.","features":["every pack you've sent, in one list","everyone you've sent to & where it's at with each","mark what came of each send","your follow-up email drafted, ready to send"]},{"id":"update-your-send","name":"update your send","line":"sent a beat to a brief too early? swap in the better version & add your stems on the same send, so you never lose the shot.","features":["send a revision","every step after you send, laid out"]},{"id":"timestamped-notes","name":"timestamped notes","line":"when a note comes back on your beat, it sits on the exact second it's about, so you know what to fix & where.","features":["the note sits right beside your send's status"]}]},{"id":"list","heading":"stay in front of your whole list, every week","concepts":[{"id":"sample-send-outs","name":"sample send-outs","line":"your new loops go out to your producer list every week from your own email, even the weeks you're deep in a session.","features":[]},{"id":"artist-send-outs","name":"artist send-outs","line":"your beats keep reaching the artists on your own list, week after week. you bring the list, it keeps you in front of them.","features":[]},{"id":"text-your-list","name":"text your list","line":"your whole list hears from you by text in one sitting.","features":[]},{"id":"send-out-tools","name":"send-out tools","line":"my weekly pack sender & my loop messages, as tools you install on your own computer that send from your own accounts. i'll run each one on my own send-outs before it reaches you.","features":[]}]},{"id":"day","heading":"sit down & know exactly what to make","concepts":[{"id":"your-day","name":"your day","line":"open it & you know what to make next, built off the briefs you're chasing. it's one of the most important parts of my own day.","features":["today built around what's due","your whole day on one board","add a task in seconds","your class steps drop straight onto it","open it & you're straight back to what you were on","see what changed since you were last here","do things straight from search"]},{"id":"the-rest-of-your-day","name":"the rest of your day","line":"what you didn't finish rolls into tomorrow, a timer runs your session & you look back over your week, so nothing you started gets dropped.","features":["set tomorrow up the night before","brief deadlines land on your day","who to get back to today, right on your day","it shows you what won't fit today","tell it what kind of day it is","habits you can move around","what's open & what to do right now","set what the week is for","count down to your release","a link people book sessions with","your day plans around what's booked"]},{"id":"the-app","name":"the app","line":"all of it in one app on your computer, mac or windows, open next to your daw from morning til night, the way i run mine.","features":["drag a sound straight into your daw","a player in your menu bar","your day one click away in the menu bar","drop files in from anywhere","stay signed in","works in your phone's browser too & sits on your home screen like an app","help for the first install"]},{"id":"the-phone-app","name":"the phone app","line":"all of it in its own app on your phone too.","features":[]}]},{"id":"business","heading":"the business side, without guessing","concepts":[{"id":"the-classes","name":"the classes","line":"my whole business side written out, step by step, & each step drops onto your day so you actually run it.","features":["every guide, one job each"]},{"id":"videos-workbooks","name":"videos & workbooks","line":"my videos & workbooks inside every class, so you watch it done & then do it yourself.","features":["chapters that jump to the step you're on","skip to any part, captions on","search everything said in both classes","the templates from each class","sheets you fill in as you go","where to start for your goal","one route through everything"]},{"id":"business","name":"business","line":"send the quote, send the invoice, agree the split, so you get paid what's yours.","features":["money & paperwork in one place","your rates, ready to share","a quote turns into an invoice","deposit now, the rest later","invoices set to repeat","paid invoices go straight into your books","a chase-up ready for every stage till you're paid","their files open once it's marked paid","mark a beat placed & its paperwork starts from there","everything with one client on one page","what to register after a placement","your points & letters of direction sorted","every licence you've sold, across your stores, in one list","your catalogue ready for sync","a nudge for every collaborator who hasn't signed","everyone on it agrees before it goes out","licences & split sheets for every deal"]},{"id":"the-artist-side","name":"the artist side","line":"the artists you make for get their own place with you.","features":["they ask for the sound they want","they put beats on hold","a page of packs for each artist","follow the project together","their songs in one place","the deal terms, kept simple","everything to do before release"]}]},{"id":"room","heading":"you're not doing this by yourself","concepts":[{"id":"the-room","name":"the room","line":"my private members' chat: producers who actually show up, kept small on purpose, so you're not doing this by yourself.","features":[]},{"id":"collabs-splits","name":"collabs & splits","line":"find someone in the room to make a beat with & agree the split before you start, so nobody argues after.","features":["a directory of producers to work with","go in on a brief together","who needs what, posted","share what's landing"]},{"id":"the-weekly-flip","name":"the weekly flip","line":"up to five of my sounds a week. flip one & it's heard with no names on it.","features":[]},{"id":"vote-on-whats-next","name":"vote on what's next","line":"ask for what you want built & vote on each other's. the most wanted goes first.","features":[]},{"id":"your-member-page","name":"your member page","line":"your own page in the portal.","features":["a simple profile, no fluff","see who you've brought in"]}]}],"tools":{"title":"the tools","lead":"every tool a producer pays monthly for, in one place. pick the job, open the tool.","soon":"POLISHING. COMING ASAP. BUG FIXES","soonMenu":"polishing","open":"open","back":"all pages","first":{"heading":"run your next beat through name & tag","line":"drop in a batch of beats & every one comes out named right with your voice tag on it, ready to post the same night.","small":"use it in chrome on your computer. that's where it saves your files.","button":"open name & tag"},"start":{"name":"start here","line":"pick the route that fits what you are doing today."},"groups":{"sound":"the right sound","post":"ready to post","board":"what artists want","send":"send it properly","list":"your whole list","day":"what to make","business":"the business side","room":"the room"},"steps":{"heading":"step-by-steps","line":"pick the job in front of you (a brief, a pack, a beat to finish) & get the steps for it, start to finish.","days":{"heading":"what's today for?","line":"nine kinds of day, each in a short, medium & full version. pick the shortest version that gets it done."},"jobs":{"heading":"one job, start to finish"},"notes":"reading and documentation notes","library":"guide library"}},"tool":{"follow-ups":{"name":"follow-ups due","line":"everyone you’re due to follow up with, oldest first."},"contacts":{"name":"contacts","line":"the people you send music to."},"send-credits":{"name":"send credits","line":"tick “made by me” on a send & name any sample or co-producer."},"loop-messages":{"name":"my loop messages","line":"fill every bracket, then make it sound like you."},"week":{"name":"the week’s work","line":"look at what you actually did over the week & set up the next one."},"path":{"name":"your progress","line":"everything you've done in here & the next thing to do."},"month":{"name":"your month","line":"your month of work, on one board."},"session":{"name":"what should i work on?","line":"say what you want to get done & how long you've got, & you get the exact steps for that session."},"first-session":{"name":"your first session","line":"first time in? one short session, step by step, start to finish."},"build-your-day":{"name":"set up today","line":"pick what today is for & get it laid out in order."},"day-sheets":{"name":"templates","line":"ready-made sheets for the job you're on. fill it in, copy it out."},"worked-examples":{"name":"see one done","line":"a real one, filled in, so you can see what done looks like."},"room-wins":{"name":"share a win","line":"tick a milestone to share it in the room and on home."},"profile":{"name":"profile","line":"what you make, what you need & your time zone."},"money-sheets":{"name":"rights and money sheets","line":"working sheets for the paperwork side."}},"days":{"selling-day":{"name":"replies & sends","line":"a day for answering people & getting beats out the door."},"making-day":{"name":"make & finish","line":"a day to finish a beat you can actually play someone."},"mixed-day":{"name":"music + one career move","line":"make music & move one career thing forward the same day."},"weekend-day":{"name":"light day","line":"keep it going on a day you've got less in you."},"producer-weekday":{"name":"full workday","line":"making, a brief or client job & the admin, in one day."},"brief-deadline-day":{"name":"brief due","line":"a brief is due: get the beat made, checked & sent in on time."},"pack-day":{"name":"pack day","line":"pick the beats, build the pack, send it, log who got it."},"weekly-review":{"name":"week check","line":"look at what you actually did over the week & set up the next one."},"mentorship-slot":{"name":"learn it, use it","line":"take one lesson & use it in a beat the same day."}},"jobs":{"brief-to-delivery":{"name":"brief to sent","line":"from reading the brief to a beat sent in, with everything saved so you can pick it back up."},"relationships-and-pack-records":{"name":"keep your sends moving","line":"who to send to & who to follow up with, so nobody goes cold."},"capture-to-library":{"name":"a small library you'll use","line":"cut your sounds down to the ones you actually reach for."},"figma-kit-art":{"name":"kit cover art","line":"make the cover for a kit from a reference you like."},"listening-decision":{"name":"feedback to a fix","line":"take the feedback you got & turn it into the one thing to change."},"kit-release-rehearsal":{"name":"test your kit drop","line":"run through your kit release before anyone sees it."},"backup-restore-drill":{"name":"back-up check","line":"make sure you can actually get your files back if a drive dies."},"commercial-handoff-record":{"name":"deal prep","line":"get the facts straight (who made what, the splits, the files) before a deal or a release."}},"boards":{"nav":"community boards","title":"community boards.","dek":"every artist the room is chasing. open one to send your a&r.","mineTitle":"my board.","mineDek":"the artists you’re chasing. everyone in the room sees them.","memberDek":"open an artist to send your a&r.","add":"add an artist","roomLink":"overlaps and most wanted","pick":"board","pickEveryone":"everyone","pickMine":"my board","age":"added","emptyTitle":"nothing on the boards yet.","emptyLine":"add the first artist you’re chasing.","mineEmptyTitle":"nothing on your board yet.","mineEmptyLine":"add an artist you’re chasing. everyone in the room will see it.","memberEmptyTitle":"nothing open on this board right now.","mineClosedTitle":"no open artists on your board.","mineClosedLine":"add one, or change a date below.","loadError":"the boards couldn’t load just now. try again.","closedHeading":"past their closing date","closedLine":"only you see these. change the date to put one back on your board, or take it off.","closed":"closed","ownerPreview":"only you see this. members don’t have it yet.","capturedMember":"a member","capturedText":"hidden while you’re recording.","back":"community boards","backArtist":"back to the artist","aboutArtist":"about this artist","addTitle":"add an artist.","changeTitle":"change this artist.","seen":"everyone in the room sees what you put on your board: the artist, the genre, the date, your notes and your name.","noContact":"no emails, phone numbers, @names or socials. the room never gets a way to reach an artist from here.","label":{"artist":"artist","genre":"genre","status":"how hot","deadline":"closes (optional)","notes":"what they’re after","link":"a reference link (optional)","name":"your name"},"linkLine":"a song or a video. not their socials.","nameLine":"the room sees this name on your board and on your a&r.","status":{"Urgent":"urgent","Hot":"hot","Warm":"warm","Cold":"cold"},"addSave":"add to my board","save":"save","cancel":"cancel","change":"change it","remove":"take it off my board","removeOwner":"take it off the board","removeAsk":"take this artist off the board, with the a&r under it? it can’t be brought back.","removeYes":"yes, take it off","keep":"keep it","onMine":"on your board","closes":"closes","reference":"reference link","alsoChasing":"also chasing this artist","arHeading":"a&r","arEmpty":"no a&r yet. send the first.","arUnavailable":"the a&r couldn’t load just now.","sendHeading":"send your a&r","sendLine":"a note and a beat. everyone in the room sees it under this artist.","noteLabel":"your note","beatLabel":"a beat link (optional)","send":"send my a&r","beat":"beat link","noteRemove":"remove","noteRemoveAsk":"remove this a&r? it can’t be brought back.","noteRemoveYes":"yes, remove it","gone":"this artist isn’t on the boards any more.","tryAgain":"try again","roomTitle":"overlaps and most wanted.","roomDek":"what the room is chasing together.","overlapsHeading":"overlaps","overlapsLine":"the same artist on more than one board.","overlapsEmpty":"no overlaps yet. they show here when two members add the same artist.","genresHeading":"most wanted genres","genresLine":"by how many artists the room is chasing in each.","genresEmpty":"no genres yet. they show here once artists have one.","boardsHeading":"every board","boardsLine":"open one to see who they’re chasing.","boardsEmpty":"no boards yet. yours can be the first.","you":"you","noun":["artist","artists"],"messages":{"added":"added to your board.","saved":"saved.","removed":"taken off the board.","sent":"a&r sent."},"samples":{"chasing2":"2 chasing","genre11":"1 artist · 1 member","genre32":"3 artists · 2 members","board1":"1 artist","board4":"4 artists","memberTitle":"{name}’s board.","onBoard":"on {name}’s board"}},"menu":{"top":[{"id":"home","label":"home"},{"id":"day","label":"your day"},{"id":"week","label":"the week’s work"}],"groups":[{"title":"make","lines":[{"id":"vault","label":"vault"},{"id":"kits","label":"kits"},{"id":"loop-renamer","label":"loop renamer"}]},{"title":"the board","lines":[{"id":"briefs","label":"briefs"},{"id":"match-brief","label":"match to the brief"},{"id":"your-own-board","label":"my board"},{"id":"community-boards","label":"community boards"}]},{"title":"send & follow up","lines":[{"id":"submissions","label":"submissions"},{"id":"pack-check","label":"pack check"},{"id":"follow-ups","label":"follow-ups due"},{"id":"contacts","label":"contacts"},{"id":"packs","label":"sends & packs"}]},{"title":"post","lines":[{"id":"name-tag","label":"name & tag"},{"id":"beat-to-video","label":"beat to video"}]},{"title":"get paid","lines":[{"id":"business","label":"business"}]},{"title":"learn","lines":[{"id":"mentorship","label":"mentorship"},{"id":"guides","label":"guides"}]},{"title":"the room","lines":[{"id":"room","label":"the room"},{"id":"weekly-flip","label":"weekly flip"},{"id":"ideas","label":"ideas"}]}],"foot":[{"id":"all-tools","label":"all tools"},{"id":"app","label":"the app"}],"rename":{"path":"your path"}},"more":{"home":{"fresh":"new or updated this week"},"day":{"open":"log a send","sentToday":"sent today","intro":"log it right after you send. your follow-up goes on the day you pick.","who":"who","whoPh":"@handle or name","what":"what you sent","whatPh":"pack 03, 5 loops","where":"where","whereNote":"sends to a brief are already in your submissions.","followUp":"follow up","followUps":["in 3 days","in 5 days","in a week","no follow-up"],"followDays":[3,5,7,0],"save":"save this send","cancel":"cancel","saved":"saved. your follow-up with {who} is on {day}.","savedNone":"saved. no follow-up set.","sendWhere":["dm","email","text","in person","other"],"task":"follow up with {who} on {what} ({where})","due":{"title":"follow-ups due","intro":"everyone you’re due to follow up with, oldest first. you send each one yourself, wherever they answer you. nothing goes out from here.","allDone":"that’s everyone for today.","copy":"copy message","copied":"copied","done":"done","count1":"1 to follow up","count2":"2 to follow up","count3":"3 to follow up","today":"today","overdue2":"overdue 2 days"}},"room":{"title":"the room.","blurb":"producers in the same pipeline, sharing feedback, flips and wins. this is where the room talks.","door":"open the discord","doorLine":"members only. start in #start-here. i assign the member role manually when i see you.","channels":[["feedback on your beats","#feedback"],["flips and collabs","#flips"],["your wins","#wins"],["loop briefs and drops","#vault-drops"],["board updates","#board-updates"],["the draw","#draws"]],"wins":"wins from the room","winFirst":"first send","share":"share a win","shareLine":"tick a milestone to share it in the room and on home. members see the milestone and date.","dir":"producer directory","find":"find a collaborator","listings":["listing","listings"],"openTo":"open to","you":"you","start":"start a split draft with","drafts":"collab split drafts","choose":"choose a producer in the directory to start a private draft.","project":"project name","withWord":"with","priv":"your draft stays private until you share it yourself.","shares":["your song share (%)","your master share (%)"],"save":"save split draft","close":"close draft","tag":"private draft","open":"open","kinds":["song","master"],"hints":{"role":"producer, engineer","genre":"r&b, afrobeats","openTo":"vocal collaborators, co-writes"}},"bz":{"back":"all pages","groups":{"money":"money","people":"people","songs":"songs"},"menu":{"invoices":"invoices","clients":"clients","contacts":"contacts","placements":"placements","splits":"splits","settings":"your business"},"invoices":{"title":"invoices","line":"bill a client in a minute. they pay you straight, the way you already take money.","filters":["all","draft","unpaid","late","paid"],"hide":"hide amounts","show":"show amounts","add":"new invoice","none":"no {filter} invoices.","cols":["Client","For","Amount","Payments","Number","Status"],"onePay":"1 payment","due":["due","was due"],"paid":"paid"},"clients":{"title":"clients","line":"everyone you bill, with their billing details saved once.","add":"add a client","recent":"recent first","count":["client","clients"],"edit":"edit","invoice":"new invoice"},"contacts":{"title":"contacts","line":"the people you send music to. only you see this list. nothing is sent from here: you do the sending.","add":"add someone","bring":"import a list","list":"your list","due":"due a nudge","anyTag":"any tag","none":"no sends yet"},"placements":{"title":"placements","line":"every song you're on, from pitched to paid.","chips":["songs","statements"],"addSong":"add a song","addStatement":"add a statement","edit":"edit song","noStatements":"No statements yet.","stages":["pitched","agreed","released","registered","paid"]},"splits":{"title":"split sheets","line":"agree the writing shares for a song that lands.","lead":"Writing shares, version by version.","add":"New split sheet","edit":"Edit","version":"version","draft":"draft","of":["of","accepted"],"notYet":"not accepted yet","total":"Total: 100%","publish":"Publish this version","history":"See history","role":"writer"},"settings":{"title":"your business","line":"your details, set once. they head every invoice you send.","chips":["details","ways to get paid"],"heads":"how it heads every invoice."}},"brief":{"title":"submit for this brief","line":"send your file or a link. you’ll get a receipt by email.","ig":"instagram handle","igPh":"@yourhandle","audio":"send your audio","sources":["upload a file","paste a link"],"drop":"drop your mp3 here or tap to choose","kinds":"mp3 or wav, up to 5 files, 100 mb each.","max":5,"revKinds":"mp3 or wav, up to 100 mb.","wrongKind":"choose an mp3 or wav file.","ready":"ready to submit","another":"choose another file","link":"beat / pack link","linkPh":"https://drive.google.com/…  or dropbox, wetransfer…","linkHelp":"make sure the link is set to “anyone with the link can view.”","type":"type","bpm":"bpm","bpmPh":"140","key":"key","types":["loop","beat","drums","pack","stems"],"keys":["C maj","C min","C# maj","C# min","D maj","D min","D# maj","D# min","E maj","E min","F maj","F min","F# maj","F# min","G maj","G min","G# maj","G# min","A maj","A min","A# maj","A# min","B maj","B min"],"notes":"notes (optional)","notesPh":"anything that helps place it: vibe, references, what’s flipped…","mine":"made by me.","mineSub":"any sample or co-producer is named below.","mineMissing":"tick that this is your own work to send it.","credits":"samples or co-producers (optional)","creditsPh":"who or what else is in it","submit":"submit for this brief","foot":"i listen to every submission myself. sending one opens the door, it’s never a guaranteed placement.","done":"submission #{n} is in","doneLine":"your submission is saved. you can track its status here.","track":"track it in my submissions"},"guides":{"title":"the guides","list":["the 2026 producer guide","how to get placements as a music producer","the inner game of selling beats","artist selling guide","the shadow","the ladder","asleep","keep the valves open","the back end","the admin","presets","the retainer","the free kit","no mic","the plugin"]},"week":{"title":"the week’s work.","last":"last week","next":"next week","this":"this week","figures":{"sends":{"label":"sends logged","one":"send logged","from":"from your day","href":"/today"},"briefs":{"label":"briefs submitted","one":"brief submitted","from":"from submissions","href":"/submissions"},"invoices":{"label":"invoices paid","one":"invoice paid","from":"from business","href":"/business/invoices"},"steps":{"label":"steps done","one":"step done","from":"from mentorship","href":"/mentorship"}},"empty":"nothing logged this week yet.","yes":"yes, that’s my week","saving":"saving","confirmed":"confirmed {date}.","confirmedTitle":"weeks you’ve confirmed","you":"you","right":": right?","logged":"logged","submittedTo":"submitted to","finished":"finished","and":"and","to":"to","screens":["the week’s work","your path"]},"matcher":{"title":"match to the brief.","line":"drop your beat or type what it is, and see which open briefs ask for it. it reads your file’s name and each brief’s details, never your audio.","drop":"drop your beat here or tap to choose","dropLine":"we read the bpm and key from its name. nothing is uploaded.","fields":[["key","c# min"],["bpm","140"],["genre","trap"],["tags","dark, piano"]],"find":"find briefs","of":"of","open":["open briefs","matches","match"],"why":"matches your","none":"no open brief asks for these. try fewer details.","see":"see brief","read":"read","from":"from","bpm":["bpm","and"],"fromBoard":"match to the brief"},"mine":{"title":"my board.","dek":"your own briefs, on the same board as mine. only you can see it.","add":"add a row","import":"import a list","addSave":"add to my board","close":"close","emptyTitle":"nothing on your board yet.","emptyLine":"add a row or import a list.","emptyGo":"see today’s briefs","added":"added.","addedAgo":"added","label":{"artist":"artist","status":"status","genre":"genre","notes":"notes","deadline":"deadline","link":"link","contact":"contact","noContact":"no contact"},"status":{"Hot":"hot","Warm":"warm","Cold":"cold","Urgent":"urgent"},"rows":"of 500 rows"},"pick":{"heading":"the room’s pick","line":"the beat the room backs most for this artist. one back each: backing another moves yours.","noPick":"no pick yet. back the beat you’d send them.","tie":"a tie. the room backs these the same.","yourBeat":"your beat","back":"back this beat","backed":"you back this","takeBack":"take it back","beatBy":"’s beat","backers":"backing it"},"own":{"jump":"log your own projects too","heading":"your own projects","empty":"nothing logged yet.","add":"add a project","edit":"edit","name":"project name","madeWith":"made with","link":"link (optional)","linkPh":"https://…","date":"date","save":"save project","cancel":"cancel","with":"with:","noName":"give it a name first.","editTitle":"edit project"},"swap":{"open":"swap in a better version","sources":["upload a file","paste a link"],"drop":"drop your file here or tap to choose","kinds":"wav, mp3 or zip, up to 100 mb.","replace":["add stems","replace file"],"cancel":"cancel","replaced":"replaced","kept":"the first one is kept","stems":"stems","send":"send v","sent":"sent","of":"of","sending":["sending v"," of #"],"linkLabel":"file link","typeZip":"choose an mp3, wav or zip file.","now":"now","queue":"it’s in the queue."},"packs":{"title":"packs","line":"make a pack and give each recipient their own link.","from":"from","made":"made","who":"who is it for?","make":"make their link","made2":"link made. copy it below.","notCopied":"link made, not copied yet","copiedOn":"link copied","copy":"copy link","look":"look without counting","off":["switch on","switch off"],"linkOff":"link off","ways":["dm","email","text","in person","other"],"none":"none yet","newPack":"new pack","people":"people"},"page":{"title":"my page","state":["saved · public","saved · private","not made yet"],"line":"your pinned beats and the month you joined.","priv":"private until you tick public.","slug":"name in the address","slugPh":"letters, numbers, dashes","shown":"name shown","what":"one line: what you make","pinned":"pinned beats","since":"show “member since {since}”","pub":"public: anyone with the address can open it","save":"save my page","look":"look at my page"},"contacts":{"title":"contacts.","lead":"the people you send music to. only you see this list. nothing is sent from here: you do the sending.","everyone":"everyone","due":"due a nudge","stages":["to contact","reached out","in conversation","closed"],"tag":["tag","any"],"anyTag":"any tag","lastSent":"last sent","noSends":"no sends yet","add":"add someone","import":"import a list","nobody":"nobody here.","nobodyDue":"nobody's due a nudge."},"ideas":{"title":"ideas.","dek":"giveaway ideas, vst ideas, kits, what the portal should do next. one place. i read everything.","cats":["giveaways","vsts & instruments","kits & sounds","the portal","other"],"idea":"the idea","post":"post it","all":"all","own":"yours","vote":"+1","voted":"you’re on it","votes":["vote","votes"],"status":{"planned":"planned","building":"building","done":"done","not_doing":"not doing"}},"flip":{"title":"the flip.","line":"a few sounds from the vault each week. flip any one and send it in.","closes":"entries close","sounds":"this week’s sounds","any":"flip any one of them.","where":"find it in the vault","yours":["your flip","your flip is in."],"which":"the sound you flipped","pickFirst":"pick the sound you flipped.","name":"your name on it","nameHint":"shown when the week closes. until then every flip is heard without a name.","choose":"choose your flip","kinds":"mp3 or wav, up to 100 mb.","send":"send your flip","flips":"the flips","flipN":"flip","mine":"yours","link":"weekly flip","moodHeld":["mood","polishing"],"vaultLink":"weekly flip","again":"send a different one","badKind":"choose an mp3 or wav file.","noName":"add the name you want on it, up to 40 characters.","inDays":["in","days"]},"cls":{"title":"networking is the oxygen of your career.","chapters":[{"at":2,"title":"bathe in your weakness"},{"at":61,"title":"don't put all your eggs in one basket"},{"at":183,"title":"hobbyists vs full-time PROs: it's the hours"},{"at":326,"title":"exercise: write out your day, hour by hour"},{"at":407,"title":"strategy 1: 100+ cold DMs every single day"},{"at":560,"title":"the invisible compounding rule"},{"at":634,"title":"build a supportive team and community"},{"at":784,"title":"collaborate, share loops daily, show up to everything"},{"at":818,"title":"scale beyond the DMs: imessage, calls, email"},{"at":1073,"title":"build your list properly"},{"at":1138,"title":"DM your followers, they're your warmest leads"},{"at":1169,"title":"Instagram is a marketplace: deals, scarcity, urgency"},{"at":1310,"title":"upsell with bundles and subscriptions"},{"at":1373,"title":"dming that actually converts: warm it up, give a gift"},{"at":1576,"title":"value first: why should they give you their time?"}],"length":1675,"tabs":["chapters","transcript"],"captions":"captions","search":"search this module’s transcript"},"psy":{"kicker":["class two,","modules"],"title":"the psychology of the close.","modules":["introduction","fundamentals","90 days","professionalism","outcome independence","eliminate chance","trust importance","unconscious tension","pains + gains","offer accumulation","transference","transference misuse","sales process","future self identification","identity dissonance amplification","negotiation + sales"]},"rest":{"left":"left from earlier","toToday":"move to today","done":"done","drop":"drop","tomorrow":"plan tomorrow","plan":"plan","aims":"weekly aims","addAim":"add an aim","min":"min","weekOf":"week of","addBlock":"add a block","movable":"movable habits","movableLine":"a movable habit is placed inside its window, around booked time.","addMovable":"add movable habit","between":["between","and"],"booked":"plan around what’s booked","bookedLine":"connect your calendar from google, outlook or icloud and your day is planned around the time already booked. only event names and busy times are read.","readBooked":"read booked times from a calendar","dayType":"my day type","dayTypeLine":"the blocks your usual day runs in."}}};
  /* PORTAL-WORDS:END */

  /* ---------- THE ONE LIST: which tool is working and which is his card ----------
     on: true  = the working tool, as every member has it tonight (a card with "open", and its line in the tools menu)
     on: false = his card ("POLISHING. COMING ASAP. BUG FIXES", the name, what it is, its feature list, no link)
     Flip one value and the card, the menu line and the quiet "polishing" line all follow.
     Tonight's values are what EVERY MEMBER sees on the live portal, Thu 17 Dec 2026 (main 47ff9bb0 with production's
     switches): pack link and the member page are on (#163, 14:51), the week's work is on (#161), and the community tab
     is the room's pick (#171), on since 02:55, so it opens community boards.
     Same ids, order, jobs and icons as the portal's own list (lib/tools-menu.ts).
     page: the demo page "open" goes to; with none, "open" shows a small page with the tool's name and line. */
  var TOOLS = [
    { id: 'vault', group: 'sound', kind: 'does', concept: 'the-vault', on: true, page: 'vault', icon: 'M4 5h16v14H4Z M4 10h16 M9 10v9' },
    { id: 'kits', group: 'sound', kind: 'does', concept: 'kits', on: true, page: 'kits', icon: 'M5 9h14l-1.2 11H6.2Z M8.5 9V7a3.5 3.5 0 0 1 7 0v2' },
    { id: 'hear-over-beat', group: 'sound', kind: 'does', concept: 'hear-it-over-your-beat', on: true, icon: 'M3 12h3l2-5 3 10 3-7 2 4h5' },
    { id: 'loop-renamer', group: 'sound', kind: 'does', concept: 'loop-renamer', on: true, icon: 'M4 7h8 M4 12h5 M4 17h8 M17 5v14 M14.5 5h5 M14.5 19h5' },
    { id: 'name-tag', group: 'post', kind: 'does', concept: 'name-tag', on: true, icon: 'M3 12V4h8l10 10-8 8Z M7.5 8.5h.01' },
    { id: 'beat-to-video', group: 'post', kind: 'does', concept: 'beat-to-video', on: true, icon: 'M3 6h18v12H3Z M10 9.5v5l4.5-2.5Z' },
    { id: 'board', group: 'board', kind: 'does', concept: 'the-board', on: true, page: 'briefs', icon: 'M6 3h12v18H6Z M9 8h6 M9 12h6 M9 16h4' },
    { id: 'match-brief', group: 'board', kind: 'does', concept: 'match-to-the-brief', on: true, page: 'matcher', icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M12 12h.01' },
    { id: 'your-own-board', group: 'board', kind: 'does', concept: 'your-own-board', on: true, page: 'mine', icon: 'M4 4h16v16H4Z M8 8h8 M8 12h8 M8 16h5' },
    { id: 'community-boards', group: 'board', kind: 'does', concept: 'community-boards', on: true, page: 'boards', icon: 'M4 5h7v6H4Z M13 5h7v6h-7Z M4 13h7v6H4Z M13 13h7v6h-7Z' },
    { id: 'the-community-tab', group: 'board', kind: 'does', concept: 'the-community-tab', on: true, page: 'boards', icon: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7Z' },
    { id: 'send-credits', group: 'board', kind: 'does', on: true, page: 'briefs', icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M8 12l3 3 5-6' },
    { id: 'send-log', group: 'send', kind: 'does', concept: 'sends-follow-ups', on: true, page: 'day:send', icon: 'M21 3 10.5 13.5 M21 3l-6.5 18-4-7.5L3 9.5Z' },
    { id: 'follow-ups', group: 'send', kind: 'does', on: true, page: 'day:due', icon: 'M4 12a8 8 0 1 0 2.6-5.9 M4 4v4h4 M12 8v4.5l3 1.8' },
    { id: 'contacts', group: 'send', kind: 'does', on: true, page: 'contacts', icon: 'M4 5h16v14H4Z M9.5 12.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M6.5 16q3-3.6 6 0 M15 10h3 M15 13.5h3' },
    { id: 'pack-link', group: 'send', kind: 'does', concept: 'pack-link', on: true, page: 'packs', icon: 'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1' },
    { id: 'pack-check', group: 'send', kind: 'does', concept: 'pack-check', on: true, icon: 'M3 7l9-4 9 4v10l-9 4-9-4Z M8.5 12l2.5 2.5 4.5-5' },
    { id: 'loop-messages', group: 'send', kind: 'steps', on: false, icon: 'M4 5h16v11H9.5L5 20v-4H4Z M8 9h8 M8 12h5' },
    { id: 'timestamped-notes', group: 'send', kind: 'does', concept: 'timestamped-notes', on: true, icon: 'M4 10v4 M8 7v10 M12 4v16 M16 8v8 M20 11v2' },
    { id: 'update-your-send', group: 'send', kind: 'does', concept: 'update-your-send', on: true, page: 'subs', icon: 'M4 12a8 8 0 0 1 13.7-5.6L20 8.5 M20 4v4.5h-4.5 M20 12a8 8 0 0 1-13.7 5.6L4 15.5 M4 20v-4.5h4.5' },
    { id: 'local-tools', group: 'list', kind: 'does', on: false, icon: 'M12 4v11 M7.5 10.5 12 15l4.5-4.5 M4 20h16' },
    { id: 'your-day', group: 'day', kind: 'does', concept: 'your-day', on: true, page: 'day', icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v5l3 2' },
    { id: 'rest-of-your-day', group: 'day', kind: 'does', concept: 'the-rest-of-your-day', on: true, page: 'day', icon: 'M5 4v5a3 3 0 0 0 3 3h11 M15.5 8.5 19 12l-3.5 3.5 M5 20h14' },
    { id: 'week', group: 'day', kind: 'does', on: true, page: 'week', icon: 'M4 6h16v14H4Z M4 10h16 M8 3v4 M16 3v4 M9 15l2 2 4-4' },
    { id: 'path', group: 'day', kind: 'does', on: true, icon: 'M5 21V4 M5 4.5h12l-2.5 4 2.5 4H5' },
    { id: 'month', group: 'day', kind: 'does', on: false, icon: 'M4 4h16v16H4Z M4 9.3h16 M4 14.6h16 M9.3 4v16 M14.6 4v16' },
    { id: 'app', group: 'day', kind: 'does', concept: 'the-app', on: true, page: 'app', icon: 'M3 5h18v11H3Z M8 20h8 M12 16v4' },
    { id: 'session', group: 'day', kind: 'steps', on: true, icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M15.5 8.5l-2 5-5 2 2-5Z' },
    { id: 'first-session', group: 'day', kind: 'steps', on: true, icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M10 8.5v7l6-3.5Z' },
    { id: 'build-your-day', group: 'day', kind: 'steps', on: true, icon: 'M5 6h14 M5 12h14 M5 18h9 M2.5 6h.01 M2.5 12h.01 M2.5 18h.01' },
    { id: 'day-sheets', group: 'day', kind: 'steps', on: true, icon: 'M6 3h9l4 4v14H6Z M15 3v4h4 M9 12h7 M9 16h7' },
    { id: 'worked-examples', group: 'day', kind: 'steps', on: true, icon: 'M6 3h12v18H6Z M9 8l1.5 1.5L13 7 M9 13l1.5 1.5L13 12 M15 9h.5 M15 14h.5 M9 18h6' },
    { id: 'classes', group: 'business', kind: 'does', concept: 'the-classes', on: true, page: 'mentor', icon: 'M12 5 3 9l9 4 9-4Z M7 11v5q5 3 10 0v-5' },
    { id: 'business', group: 'business', kind: 'does', concept: 'business', on: true, page: 'business', icon: 'M4 8h16v11H4Z M9 8V5h6v3 M4 13h16' },
    { id: 'money-sheets', group: 'business', kind: 'steps', on: true, icon: 'M5 4h14v16H5Z M5 9h14 M10 9v11 M7.5 6.5h9 M12.5 13h4 M12.5 16.5h4' },
    { id: 'room', group: 'room', kind: 'does', concept: 'the-room', on: true, page: 'room', icon: 'M4 5h16v11H9.5L5 20v-4H4Z' },
    { id: 'room-collabs', group: 'room', kind: 'does', concept: 'collabs-splits', on: true, page: 'room', icon: 'M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M16 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M2 21v-3q0-5 6-5t6 5v3 M16 13q6 0 6 5v3' },
    { id: 'room-wins', group: 'room', kind: 'does', on: true, page: 'room', icon: 'M7 4h10v5a5 5 0 0 1-10 0Z M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11 M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5 M12 14v4 M8.5 20h7' },
    { id: 'weekly-flip', group: 'room', kind: 'does', concept: 'the-weekly-flip', on: true, page: 'flip', icon: 'M4 9a8 8 0 0 1 14-3l2 2 M20 4v4h-4 M20 15a8 8 0 0 1-14 3l-2-2 M4 20v-4h4' },
    { id: 'vote-on-whats-next', group: 'room', kind: 'does', concept: 'vote-on-whats-next', on: true, page: 'ideas', icon: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5 M9 18h6 M10 22h4' },
    { id: 'member-page', group: 'room', kind: 'does', concept: 'your-member-page', on: true, page: 'packs', icon: 'M6 3h12v18H6Z M12 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5 M8.5 17q3.5-4 7 0' },
    { id: 'profile', group: 'room', kind: 'does', on: true, icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21q0-6 8-6t8 6' }
  ];
  var START_ROUTES_ON = true; /* the "start here" row in the step-by-steps */
  var SOON_ICON = 'M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.6 5.6l2.1 2.1 M16.3 16.3l2.1 2.1 M5.6 18.4l2.1-2.1 M16.3 7.7l2.1-2.1';
  function toolById(id) { for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].id === id) return TOOLS[i]; return null; }
  function firstSentence(line) { var end = line.indexOf('. '); return end < 0 ? line : line.slice(0, end + 1); }
  /* every card the tools home draws, job by job: first what is on, then his card for each concept of that job that is not (the portal's toolCards;
     under the one menu "your progress" is called "your path", as the menu and its page call it) */
  function toolCards() {
    var cards = [];
    PORTAL.groups.forEach(function (g) {
      var tools = TOOLS.filter(function (t) { return t.group === g.id; });
      tools.forEach(function (t) {
        if (!t.on) return;
        var c = t.concept ? g.concepts.filter(function (x) { return x.id === t.concept; })[0] : null;
        var w = c ? { name: c.name, line: firstSentence(c.line) } : PORTAL.tool[t.id];
        if (!w) return;
        cards.push({ id: t.id, group: g.id, kind: t.kind, name: PORTAL.menu.rename[t.id] || w.name, line: w.line, features: [], icon: t.icon, soon: false, tool: t });
      });
      g.concepts.forEach(function (c) {
        var t = tools.filter(function (x) { return x.concept === c.id; })[0];
        if (t && t.on) return;
        cards.push({ id: t ? t.id : c.id, group: g.id, kind: 'does', name: c.name, line: c.line, features: c.features, icon: t ? t.icon : SOON_ICON, soon: true, tool: null });
      });
    });
    return cards;
  }
  function cardById(id) { var c = toolCards(); for (var i = 0; i < c.length; i++) if (c[i].id === id) return c[i]; return null; }
  /* where "open" goes: the tool's demo page, or its small page */
  function openTarget(card) { return card.tool && card.tool.page ? card.tool.page : 'tool:' + card.id; }

  /* ---------- community boards: made-up rows. a: which artist (the same one on two boards is an overlap), m: whose board.
     No names anywhere: an artist and a member are blur bars; only what a visitor types themselves shows as text. ---------- */
  var CB_MEMBERS = { m1: 30, m2: 22, m3: 38, m4: 27 };
  var CB_ARTISTS = { a1: 46, a2: 58, a3: 34, a4: 50, a5: 40, a6: 62, a7: 54, a8: 44, a9: 48 };
  var CB_ROWS = [
    { id: 'c1', lane: 'urgent', genre: 'soul', close: 3, m: 'm1', a: 'a1' },
    { id: 'c2', lane: 'urgent', genre: 'r&b', close: 5, m: 'm2', a: 'a2' },
    { id: 'c3', lane: 'urgent', genre: 'soul', close: 8, m: 'me', a: 'a3' },
    { id: 'c4', lane: 'hot', genre: 'afrobeats', close: 12, m: 'm3', a: 'a4' },
    { id: 'c5', lane: 'hot', genre: 'r&b', close: 20, m: 'm2', a: 'a5' },
    { id: 'c6', lane: 'hot', genre: 'soul', ago: 2, m: 'm2', a: 'a3' },
    { id: 'c7', lane: 'hot', genre: 'r&b', close: 14, m: 'me', a: 'a6' },
    { id: 'c8', lane: 'warm', genre: 'house', ago: 1, m: 'm4', a: 'a7' },
    { id: 'c9', lane: 'warm', genre: 'soul', ago: 2, m: 'm2', a: 'a6' },
    { id: 'c10', lane: 'warm', genre: 'trap', ago: 3, m: 'me', a: 'a8' },
    { id: 'c11', lane: 'cold', genre: 'pop', ago: 5, m: 'me', a: 'a9' }
  ];

  /* ---------- dates, always from today ---------- */
  var DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  var MONS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  function day(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; }
  function longDate(d) { return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONS[d.getMonth()]; }
  function shortDate(d) { return DAYS[d.getDay()].slice(0, 3) + ' ' + d.getDate() + ' ' + MONS[d.getMonth()].slice(0, 3); }
  function closesLine(n) { return W.closes + ' ' + shortDate(day(n)) + ' · ' + n + ' ' + (n === 1 ? W.dayLeft : W.daysLeft); }
  function clock() {
    var d = new Date(), h = d.getHours(), m = d.getMinutes();
    var hh = ((h + 11) % 12) + 1;
    return DAYS[d.getDay()].slice(0, 3).replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + d.getDate() + ' ' +
      MONS[d.getMonth()].slice(0, 3).replace(/^./, function (c) { return c.toUpperCase(); }) + '  ' + hh + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? ' am' : ' pm');
  }

  /* ---------- demo data ---------- */
  var BRIEFS = [
    { id: 'b1', lane: 'urgent', genre: 'r&b', bpm: '90–100 bpm', key: 'a min', ago: 1, close: 2, tags: ['tagSound'], blur: [64, 38] },
    { id: 'b4', lane: 'urgent', genre: 'afro', bpm: '100–108 bpm', ago: 2, close: 1, tags: [], blur: [48, 50] },
    { id: 'b9', lane: 'urgent', genre: 'pop', bpm: '118–124 bpm', ago: 4, close: 2, tags: ['tagDirect'], blur: [57, 42] },
    { id: 'b2', lane: 'hot', genre: 'pop', bpm: '120–128 bpm', key: 'c maj', ago: 3, close: 3, tags: ['tagDirect'], blur: [52, 44] },
    { id: 'b3', lane: 'hot', genre: 'hip-hop', bpm: '140–150 bpm', key: 'c# min', ago: 5, close: 4, tags: ['tagPlaced'], blur: [70, 30] },
    { id: 'b10', lane: 'hot', genre: 'r&b', bpm: '85–95 bpm', key: 'd min', ago: 7, close: 5, tags: ['tagSound'], blur: [46, 36] },
    { id: 'b5', lane: 'warm', genre: 'r&b', bpm: '80–90 bpm', key: 'e min', ago: 9, close: 6, tags: ['tagSound'], blur: [58, 34] },
    { id: 'b6', lane: 'warm', genre: 'pop', bpm: '100–110 bpm', ago: 12, close: 8, tags: [], blur: [66, 40] },
    { id: 'b11', lane: 'warm', genre: 'afro', bpm: '105–112 bpm', ago: 15, close: 9, tags: [], blur: [50, 46] },
    { id: 'b7', lane: 'cold', genre: 'drill', bpm: '140–145 bpm', key: 'f# min', ago: 20, close: 11, tags: [], blur: [44, 52] },
    { id: 'b8', lane: 'cold', genre: 'hip-hop', bpm: '85–95 bpm', ago: 26, close: 13, tags: [], blur: [60, 36] },
    { id: 'b12', lane: 'cold', genre: 'pop', bpm: '96–104 bpm', ago: 31, close: 14, tags: [], blur: [54, 40] }
  ];
  var AFTER = { b1: 'melodic loops and drums. warm keys, room for a vocal.', b2: 'full beats. bright, big hook energy.', b3: 'loops and full beats. dark, bouncy.', b4: 'drums and percussion loops. dry, no reverb.', b5: 'loops. guitar or keys, slow and open.', b6: 'full beats. clean, radio-ready.', b7: 'drums and 808s. sliding, hard.', b8: 'loops. dusty samples, soul chops.', b9: 'full beats. bright synths, a big drop into the hook.', b10: 'loops. slow keys, space for a vocal.', b11: 'drums and percussion loops. bouncy, light.', b12: 'loops and full beats. clean, minimal.' };
  /* public kit previews already on this page (the "hear the kits" SoundCloud playlists) */
  var SOUNDS = [
    { id: 's1', title: 'garden', bpm: 85, kind: 'loops', kit: 'part two', pl: '2265357845', track: 2356146917, fresh: true },
    { id: 's2', title: 'bliss', bpm: 93, kind: 'loops', kit: 'analog alchemy', pl: '2265337055', track: 2356125536, fresh: true },
    { id: 's3', title: 'retry', bpm: 95, kind: 'loops', kit: 'part two', pl: '2265357845', track: 2356146908 },
    { id: 's4', title: 'nightsto', bpm: 82, kind: 'loops', kit: 'analog alchemy', pl: '2265337055', track: 2356125512 },
    { id: 's5', title: '2night', bpm: 80, kind: 'loops', kit: 'analog alchemy', pl: '2265337055', track: 2356125509 }
  ];
  var KITS = [
    { name: 'members only kit, vol. 1', meta: W.newTag, cover: 'assets/r2-1112/L4/cover-members-only-v1-sky.jpg' },
    { name: 'octaves creator suite', meta: '', cover: 'assets/r2-1112/L4/cover-octaves.jpg', pl: '2265272528' },
    { name: 'octaves creator suite: part two', meta: W.membersFirst, cover: 'assets/r2-1112/L4/cover-octaves-two.jpg', pl: '2265357845' },
    { name: 'analog alchemy', meta: 'one-shots', cover: 'assets/r2-1112/L4/cover-analog.jpg', pl: '2265337055' }
  ];

  /* ---------- state ---------- */
  var S = {
    page: 'home', brief: null, hist: ['home'], hi: 0, theme: 'light',
    tasks: W.tasksDemo.map(function (t, i) { return { t: t, done: i === 0 }; }),
    habits: W.habitsDemo.map(function (t) { return { t: t, done: false }; }),
    sent: [], send: newSend(), planSaved: false,
    lane: 'all', kind: 'all', q: '', tempo: '', crate: {}, playing: null, state: 'idle', pos: 0, dur: 0,
    drawer: false, tip: true,
    cb: CB_ROWS.slice(), cbLane: 'all', cbBy: 'all', cbArtist: null, cbMsg: '', cbNew: { lane: 'hot' }, cbNotes: {}, cbBack: {},
    bz: { filter: 'all', hidden: false, tab: 'songs', set: 0, due: false },
    room: { win: false, drafts: [], open: null, edit: null },
    mt: { key: '', bpm: '', genre: '', tags: '', res: null, read: null }, wk: { back: 0, yes: false }, mine: { rows: [], adding: false, msg: '', lane: 'hot' },
    pk: { links: [{ who: 1, way: 2, on: -2, off: false }], pick: 0, msg: '' }, pg: { saved: false, pub: true, since: true, slug: '', name: '', what: '' },
    fl: { s: null, name: '', file: '', err: '', noSound: false, sent: null, again: false },
    sw: { at: null, src: 'upload', file: '', zip: '', link: '', err: '' }, own: { rows: [], open: false, edit: null, err: '' }, cls: { at: 0, cap: false, tab: 'chapters', on: false, q: '' },
    left: { open: false, rows: [{ t: 'bounce the hook for the pop brief', d: -1 }, { t: 'pull loops for the r&b brief', d: -2 }, { t: 'tidy the drum folder', d: -3 }] }, tmr: false,
    aims: { rows: [], adding: false }, ct: { show: 'all', tag: '' }, idx: { cat: -1, rows: null, q: '' }, dtype: { rows: [{ t: 'beats', m: 90 }, { t: 'sends', m: 30 }], adding: false }, mv: { rows: [{ t: 'walk', m: 30, a: '12:00', b: '15:00' }], adding: false },
    sends: 0, sendOpen: false, sendMsg: '', pick: { where: 0, follow: 0 },
    due: [{ w: 82, what: true, where: 0, late: true }, { w: 64, what: false, where: 1, late: false }]
  };
  var briefCount = '230+';

  /* ---------- tiny helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(name) { return '<svg class="ltw-ic" viewBox="0 0 16 16" aria-hidden="true">' + (ICONS[name] || '') + '</svg>'; }
  var ICONS = {
    home: '<path d="M2.5 7.2 8 2.8l5.5 4.4V13a.5.5 0 0 1-.5.5H9.6V9.8H6.4v3.7H3a.5.5 0 0 1-.5-.5Z"/>',
    day: '<circle cx="8" cy="8" r="5.6"/><path d="M8 4.8V8l2.2 1.4"/>',
    briefs: '<rect x="3.2" y="2.2" width="9.6" height="11.6" rx="1.2"/><path d="M5.6 5.4h4.8M5.6 8h4.8M5.6 10.6h3"/>',
    subs: '<path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"/>',
    vault: '<rect x="2.5" y="2.5" width="11" height="11" rx="1.2"/><path d="M2.5 6h11M6 6v7.5"/>',
    kits: '<rect x="3" y="4.6" width="10" height="8.4" rx="1.2"/><path d="M5.6 4.6V3.4h4.8v1.2"/>',
    mentor: '<path d="M8 2.4 13 5.2v5.6L8 13.6 3 10.8V5.2Z"/><path d="M8 5.6 10.4 7v2.6L8 11 5.6 9.6V7Z"/>',
    guides: '<path d="M2.5 3.6c1.9-.5 3.7-.3 5.5.8v9c-1.8-1.1-3.6-1.3-5.5-.8ZM13.5 3.6c-1.9-.5-3.7-.3-5.5.8v9c1.8-1.1 3.6-1.3 5.5-.8Z"/>',
    room: '<circle cx="5.8" cy="5.6" r="2"/><circle cx="11" cy="6.2" r="1.6"/><path d="M2.2 12.6c.4-2.2 1.8-3.4 3.6-3.4s3.2 1.2 3.6 3.4M10 9.4c1.9-.2 3.3.9 3.8 3"/>',
    business: '<rect x="3.2" y="2.2" width="9.6" height="11.6" rx="1.2"/><path d="M5.6 5.4h4.8M5.6 8h4.8M5.6 10.6h2"/>',
    back: '<path d="M10 3.5 5.5 8l4.5 4.5"/>', fwd: '<path d="M6 3.5 10.5 8 6 12.5"/>',
    find: '<circle cx="7" cy="7" r="4.25"/><path d="M10.2 10.2 13 13"/>',
    moon: '<path d="M8 2.2a4.6 4.6 0 0 0 5.8 5.8A5.9 5.9 0 1 1 8 2.2Z"/>',
    sun: '<circle cx="8" cy="8" r="2.6"/><path d="M8 1.6v1.3M8 13.1v1.3M1.6 8h1.3M13.1 8h1.3M3.5 3.5l.9.9M11.6 11.6l.9.9M3.5 12.5l.9-.9M11.6 4.4l.9-.9"/>',
    arrow: '<path d="M5.5 10.5 10.5 5.5M6.5 5.5h4v4"/>',
    plus: '<path d="M8 3.2v9.6M3.2 8h9.6"/>', check: '<path d="M4 8.3 6.8 11 12 5.2"/>',
    play: '<path class="ltw-fill" d="M5.4 3.4v9.2c0 .4.4.6.7.4l6.9-4.6c.3-.2.3-.6 0-.8L6.1 3c-.3-.2-.7 0-.7.4Z"/>',
    pause: '<rect class="ltw-fill" x="4.2" y="3.2" width="2.6" height="9.6" rx=".8"/><rect class="ltw-fill" x="9.2" y="3.2" width="2.6" height="9.6" rx=".8"/>',
    prev: '<path class="ltw-fill" d="M12 3.6v8.8c0 .4-.4.6-.7.4L5.6 8.4c-.3-.2-.3-.6 0-.8l5.7-4.4c.3-.2.7 0 .7.4Z"/><rect class="ltw-fill" x="3.4" y="3.4" width="1.6" height="9.2" rx=".6"/>',
    next: '<path class="ltw-fill" d="M4 3.6v8.8c0 .4.4.6.7.4l5.7-4.4c.3-.2.3-.6 0-.8L4.7 3.2c-.3-.2-.7 0-.7.4Z"/><rect class="ltw-fill" x="11" y="3.4" width="1.6" height="9.2" rx=".6"/>',
    heart: '<path d="M8 13s-5.2-3-5.2-6.6A2.8 2.8 0 0 1 8 4.8a2.8 2.8 0 0 1 5.2 1.6C13.2 10 8 13 8 13Z"/>',
    down: '<path d="M8 2.8v7.4M4.8 7.2 8 10.4l3.2-3.2M3.4 13.2h9.2"/>',
    up: '<path d="M8 10.4V3M4.8 6.2 8 3l3.2 3.2M3.4 13.2h9.2"/>',
    menu: '<path d="M2.8 4.6h10.4M2.8 8h10.4M2.8 11.4h10.4"/>', close: '<path d="M4 4l8 8M12 4l-8 8"/>',
    wave: '<path d="M3 8h1M5 6v4M7 4.5v7M9 6v4M11 5v6M13 7.5v1"/>', midi: '<rect x="2.5" y="4" width="11" height="8" rx="1"/><path d="M5.5 4v4.5M8 4v4.5M10.5 4v4.5"/>',
    file: '<path d="M4 2.5h5l3 3v8H4Z"/><path d="M9 2.5v3h3"/>', link: '<path d="M7 9a2.6 2.6 0 0 0 3.7 0l2-2a2.6 2.6 0 0 0-3.7-3.7l-.6.6M9 7a2.6 2.6 0 0 0-3.7 0l-2 2a2.6 2.6 0 0 0 3.7 3.7l.6-.6"/>',
    flag: '<path d="M4 13.5V2.8M4 3.2h7.5l-1.6 2.4 1.6 2.4H4"/>', target: '<circle cx="8" cy="8" r="5.4"/><circle cx="8" cy="8" r="2.4"/>',
    cal: '<rect x="2.6" y="3.4" width="10.8" height="10" rx="1.2"/><path d="M2.6 6.4h10.8M5.4 2.2v2.2M10.6 2.2v2.2"/>',
    loop: '<path d="M3 7a4 4 0 0 1 7-2.6L12 6M13 9a4 4 0 0 1-7 2.6L4 10"/><path d="M12 3.4V6H9.4M4 12.6V10h2.6"/>',
    tools: '<path d="M2.6 4.6h10.8M2.6 8h10.8M2.6 11.4h10.8"/><circle cx="6" cy="4.6" r="1.3" class="ltw-knob"/><circle cx="10.4" cy="8" r="1.3" class="ltw-knob"/><circle cx="5" cy="11.4" r="1.3" class="ltw-knob"/>',
    app: '<rect x="2.2" y="3.2" width="11.6" height="7.6" rx="1"/><path d="M5.6 13.4h4.8M8 10.8v2.6"/>',
    boards: '<rect x="3.2" y="2.2" width="9.6" height="11.6" rx="1.2"/><path d="M5.6 5.4h4.8M5.6 8h4.8M5.6 10.6h4.8"/>',
    chev: '<path d="M6 4l4 4-4 4"/>'
  };
  var RINGS = '<svg viewBox="-456 -300 912 600" aria-hidden="true"><path d="M-57.732 283.449 A355.000 355.000 0 0 1 -148.880 181.861 A182.000 182.000 0 1 1 27.236 0.000 A127.000 127.000 0 0 0 118.383 121.301 A300.000 300.000 0 1 0 -57.732 283.449 Z"/><path d="M57.732 -283.449 A355.000 355.000 0 0 1 148.880 -181.861 A182.000 182.000 0 1 1 -27.236 0.000 A127.000 127.000 0 0 0 -118.383 -121.301 A300.000 300.000 0 1 0 57.732 -283.449 Z"/></svg>';
  function blurName(w, h) { return '<span class="ltw-blur" style="width:' + w + '%" role="img" aria-label="' + esc(W.nameHidden) + '"></span>' + (h ? '<span class="ltw-blur ltw-blur-2" style="width:' + h + '%" aria-hidden="true"></span>' : ''); }
  function ic24(d) { return '<svg class="ltw-ic ltw-ic24" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function blurPx(px, label) { return '<span class="ltw-blur ltw-blur-px" style="width:' + px + 'px" role="img" aria-label="' + esc(label || W.nameHidden) + '"></span>'; }
  function tag(k) { return '<span class="ltw-tag ltw-tag-' + k + '">' + esc(W[k] || k) + '</span>'; }
  function laneTag(l) { return '<span class="ltw-tag ltw-lane-' + l + '">' + esc(l) + '</span>'; }
  function hashBars(seed, n) { var h = 0, out = []; for (var i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0; for (var j = 0; j < n; j++) { h = (h * 1103515245 + 12345) >>> 0; out.push(28 + (h % 72)); } return out; }

  /* ---------- shell ---------- */
  /* the portal's one menu tonight (lib/one-menu.ts; its words, in its order, are PORTAL.menu): home, your day and the week's
     work stay at its top, the jobs under them, all tools and the app at its foot. Each line: the demo page it opens and its icon
     (a name in ICONS, or the portal's own glyph for that tool). */
  var LINES = {
    home: ['home', 'home'], day: ['day', 'day'], week: ['week', '@week'],
    vault: ['vault', 'vault'], kits: ['kits', 'kits'], 'loop-renamer': ['tool:loop-renamer', '@loop-renamer'],
    briefs: ['briefs', 'briefs'], 'match-brief': ['matcher', '@match-brief'], 'your-own-board': ['mine', '@your-own-board'], 'community-boards': ['boards', 'boards'],
    submissions: ['subs', 'subs'], 'pack-check': ['tool:pack-check', '@pack-check'], 'follow-ups': ['day:due', '@follow-ups'], contacts: ['contacts', '@contacts'], packs: ['packs', 'M3 7.5 12 3l9 4.5v9L12 21l-9-4.5Z M3 7.5 12 12l9-4.5 M12 12v9'],
    'name-tag': ['tool:name-tag', '@name-tag'], 'beat-to-video': ['tool:beat-to-video', '@beat-to-video'],
    business: ['business', 'business'], mentorship: ['mentor', 'mentor'], guides: ['guides', 'guides'],
    room: ['room', 'room'], 'weekly-flip': ['flip', '@weekly-flip'], ideas: ['ideas', '@vote-on-whats-next'],
    'all-tools': ['tools', 'tools'], app: ['app', 'app']
  };
  var LABEL = {};
  PORTAL.menu.top.concat(PORTAL.menu.foot).forEach(function (l) { LABEL[l.id] = l.label; });
  PORTAL.menu.groups.forEach(function (g) { g.lines.forEach(function (l) { LABEL[l.id] = l.label; }); });
  function lab(id) { return LABEL[id] || id; }
  /* a tool's own page lights the line its address sits under in the portal (the step-by-steps light guides, as GUIDES_ALSO) */
  var TOOL_LINE = { 'hear-over-beat': 'vault', 'timestamped-notes': 'submissions', session: 'guides', 'first-session': 'guides', 'build-your-day': 'guides', 'day-sheets': 'guides', 'worked-examples': 'guides', 'money-sheets': 'guides', start: 'all-tools' };
  function toolPage() { return S.page.indexOf('tool:') === 0 ? S.page.slice(5) : null; }
  function litLine() {
    var p = S.page;
    if (p === 'brief') return 'briefs';
    if (p === 'class' || p === 'psy') return 'mentorship';
    if (p.indexOf('boards') === 0) return 'community-boards';
    if (p === 'day' && S.daySub === 9) return 'follow-ups';
    for (var id in LINES) if (LINES[id][0] === p) return id;
    var t = toolPage(); return t && TOOL_LINE[t] || null;
  }
  function lineIcon(id) { var i = LINES[id][1]; return i.charAt(0) === '@' ? ic24(toolById(i.slice(1)).icon) : i.indexOf(' ') > 0 ? ic24(i) : ic(i); }
  function menuLine(l) {
    var on = litLine() === l.id;
    return '<button type="button" class="ltw-navi' + (on ? ' is-on' : '') + '" data-go="' + LINES[l.id][0] + '" data-line="' + l.id + '"' + (on ? ' aria-current="page"' : '') + '>' + lineIcon(l.id) + '<span>' + esc(l.label) + '</span></button>';
  }
  function sidebar() {
    var h = '<div class="ltw-brand"><span class="ltw-mark">' + RINGS + '</span><span>' + esc(W.app) + '</span></div>';
    if (bzKey()) return h + '<nav class="ltw-nav" aria-label="business">' + bzSidebar() + '</nav>';
    var m = PORTAL.menu;
    return h + '<nav class="ltw-nav ltw-one" aria-label="portal pages"><div class="ltw-one-top">' + m.top.map(menuLine).join('') + '</div>' +
      m.groups.map(function (g) { return '<p class="ltw-group">' + esc(g.title) + '</p>' + g.lines.map(menuLine).join(''); }).join('') +
      '<div class="ltw-one-foot">' + m.foot.map(menuLine).join('') + '</div></nav>';
  }
  /* the menu is longer than the window: a lit line not whole under the kept top lines is put in the middle of the space under
     them; a line already in view never moves (the portal's shell.tsx) */
  function showLit() {
    var box = mount.querySelector(S.drawer ? '.ltw-drawer .ltw-one' : '.ltw-side .ltw-one'), line = box && box.querySelector('.is-on');
    if (!line || line.closest('.ltw-one-top')) return;
    var b = box.getBoundingClientRect(), l = line.getBoundingClientRect(), top = box.querySelector('.ltw-one-top');
    var from = b.top + (top ? top.getBoundingClientRect().height : 0), to = b.bottom - 14;
    if (l.top < from || l.bottom > to) box.scrollTop += (l.top + l.bottom) / 2 - (from + to) / 2;
  }
  function pageName() {
    var id = toolPage();
    if (id) { var c = cardById(id); return c ? c.name : id === 'start' ? PORTAL.tools.start.name : lab('all-tools'); }
    if (bzKey()) return M.bz.menu[bzKey()];
    var l = litLine(); return l ? lab(l) : S.page;
  }
  function crumb() { return esc(pageName()); }
  function shell() {
    return '<div class="ltw-menubar"><span class="ltw-mb-rings">' + RINGS + '</span><b>' + esc(W.menuApp) + '</b><span class="ltw-mb-clock" data-ltw-clock>' + esc(clock()) + '</span></div>' +
      '<div class="ltw-app"><aside class="ltw-side" data-menu="' + (bzKey() ? 'business' : 'one') + '">' + sidebar() + '</aside>' +
      '<div class="ltw-main"><header class="ltw-top">' +
      '<button type="button" class="ltw-ib ltw-burger" data-act="drawer" aria-label="open the portal menu">' + ic('menu') + '</button>' +
      '<button type="button" class="ltw-ib ltw-hist" data-act="back" aria-label="back"' + (S.hi > 0 ? '' : ' disabled') + '>' + ic('back') + '</button>' +
      '<button type="button" class="ltw-ib ltw-hist" data-act="fwd" aria-label="forward"' + (S.hi < S.hist.length - 1 ? '' : ' disabled') + '>' + ic('fwd') + '</button>' +
      '<button type="button" class="ltw-ib ltw-homeb" data-go="home" aria-label="home">' + ic('home') + '</button><span class="ltw-crumb"><i>/</i>' + crumb() + '</span>' +
      '<button type="button" class="ltw-find" data-act="find" aria-label="search the portal">' + ic('find') + '<span>' + esc(W.search) + '</span><kbd>⌘K</kbd></button>' +
      '<button type="button" class="ltw-ib ltw-theme" data-act="theme" aria-label="switch the portal to ' + (S.theme === 'dark' ? 'light' : 'dark') + ' mode" aria-pressed="' + (S.theme === 'dark') + '">' + ic(S.theme === 'dark' ? 'sun' : 'moon') + '</button>' +
      (S.tip ? '<span class="ltw-tip" aria-hidden="true">' + esc(W.tryDark) + '</span>' : '') +
      '<button type="button" class="ltw-help" data-act="help">' + esc(W.help) + '</button></header>' +
      '<div class="ltw-scroll" tabindex="-1"><div class="ltw-page" data-page="' + S.page + '">' + page() + '</div></div>' + player() + '</div></div>' +
      '<div class="ltw-drawer"' + (S.drawer ? '' : ' hidden') + '><div class="ltw-drawer-in">' + '<button type="button" class="ltw-ib ltw-drawer-x" data-act="drawer" aria-label="close the menu">' + ic('close') + '</button>' + sidebar() + '</div></div>' +
      '<p class="ltw-sr" aria-live="polite" data-ltw-live></p>';
  }

  /* ---------- pages ---------- */
  function page() {
    switch (S.page) {
      case 'day': return pDay();
      case 'briefs': return pBoard();
      case 'brief': return pBrief();
      case 'subs': return pSubs();
      case 'vault': return pVault();
      case 'kits': return pKits();
      case 'mentor': return pMentor();
      case 'guides': return pGuides();
      case 'room': return pRoom();
      case 'business': return pBz();
      case 'app': return pSmall(concept('the-app').name, concept('the-app').line, null);
      case 'week': return pWeek();
      case 'matcher': return pMatcher();
      case 'mine': return pMine();
      case 'contacts': return pContacts();
      case 'packs': return pPacks();
      case 'flip': return pFlip();
      case 'class': return pClass();
      case 'psy': return pPsy();
      case 'ideas': return pIdeas();
      case 'tools': return pTools();
      case 'boards': return pBoards();
      case 'boards-room': return pBoardsRoom();
      case 'boards-add': return pBoardsAdd();
      case 'boards-artist': return pBoardsArtist();
      default:
        if (bzKey()) return pBz();
        if (S.page === 'tool:start') return pSmall(PORTAL.tools.start.name, PORTAL.tools.start.line, 'tools');
        if (toolPage()) { var tc = cardById(toolPage()); if (tc && !tc.soon) return pSmall(tc.name, tc.line, null); }
        return pHome();
    }
  }
  function todo() { return S.tasks.filter(function (t) { return !t.done; }).length; }
  function habitsLeft() { return S.habits.filter(function (t) { return !t.done; }).length; }
  function inReview() { return 0; } /* a new send sits under "new" until he moves it */
  function card(go, title, sub, body, cls) {
    return '<div class="ltw-card ' + (cls || '') + '"><button type="button" class="ltw-card-h" data-go="' + go + '"><h3>' + esc(title) + '</h3><span class="ltw-arr">' + ic('arrow') + '</span></button>' + (sub ? '<p class="ltw-sub">' + esc(sub) + '</p>' : '') + body + '</div>';
  }
  function row(l, r, go) { return '<button type="button" class="ltw-row" data-go="' + go + '"><span>' + esc(l) + '</span><span class="ltw-dim">' + esc(r) + '</span></button>'; }
  function pHome() {
    var stats = '<div class="ltw-stats"><div><p>' + esc(M.home.fresh) + '</p><b>' + BRIEFS.length + '</b></div><div><p>' + esc(W.statReview) + '</p><b>' + inReview() + '</b></div><div><p>' + esc(W.statKit) + '</p><b>' + esc(W.newestKit) + '</b></div><div><p>' + esc(W.statModule) + '</p><b>' + esc(W.nextModule) + '</b></div></div>';
    var hero = '<div class="ltw-card ltw-welcome"><span class="ltw-avatar" aria-hidden="true">' + RINGS + '</span><div><h2>' + esc(W.welcome) + '</h2><p>' + esc(W.welcomeSub) + '</p></div>' + stats + '</div>';
    var dayC = card('day', W.dayTitle, W.dayCardSub, '<button type="button" class="ltw-today" data-go="day">' + ic('check') + '<span>' + esc(W.today) + '</span><span class="ltw-dim">' + todo() + ' ' + esc(W.toDo) + '</span></button>' + row(W.theWeek, (S.planSaved ? 3 : 0) + ' ' + W.tasks, 'day') + row(W.everyDay, S.habits.length + ' ' + W.habits, 'day'));
    var subsC = card('subs', lab('submissions'), W.subsCardSub, row(W.stNew, S.sent.length, 'subs') + row(W.stReview, 0, 'subs') + row(W.stSent, 0, 'subs') + row(W.stPlaced, 0, 'subs'));
    var b = findBrief('b2');
    var briefsC = '<div class="ltw-skycard"><button type="button" class="ltw-sky" data-brief="' + b.id + '" aria-label="open a ' + b.lane + ' ' + b.genre + ' brief"><span class="ltw-sky-panel"><span class="ltw-sky-row"><span class="ltw-sky-name">' + blurName(55) + '<small>' + esc(b.genre) + '</small></span>' + laneTag(b.lane) + '<b>' + esc(W.submit) + ' ›</b></span><span class="ltw-sky-row ltw-sky-foot"><span>' + esc(W.boardRow) + '</span><span class="ltw-dim"><span data-ltw-count>' + esc(briefCount) + '</span> live</span></span></span></button><button type="button" class="ltw-sky-t" data-go="briefs"><h3>' + esc(W.briefsLabel) + '</h3><p>' + esc(W.briefsCardSub) + '</p></button></div>';
    var vaultC = '<div class="ltw-skycard ltw-sky-s"><button type="button" class="ltw-sky" data-go="vault" aria-label="open the vault"><span class="ltw-sky-panel"><span class="ltw-sky-search">' + ic('find') + esc(W.searchVault) + '</span><span class="ltw-sky-row"><span>garden</span><span class="ltw-dim">85 bpm</span></span><span class="ltw-sky-row ltw-sky-foot"><span>the kit vault</span></span></span></button><button type="button" class="ltw-sky-t" data-go="vault"><h3>' + esc(W.vaultTitle) + '</h3><p>' + esc(W.vaultCardSub) + '</p></button></div>';
    var roomC = '<div class="ltw-skycard ltw-sky-s"><button type="button" class="ltw-sky" data-go="room" aria-label="open the room"><span class="ltw-sky-panel"><span class="ltw-sky-pill">' + esc(W.roomDiscord) + ' ›</span>' + W.roomChannels.slice(0, 3).map(function (c) { return '<span class="ltw-sky-row"><span>' + esc(c) + '</span></span>'; }).join('') + '</span></button><button type="button" class="ltw-sky-t" data-go="room"><h3>' + esc(W.roomTitle) + '</h3><p>' + esc(W.roomCardSub) + '</p></button></div>';
    var kitsC = card('kits', W.kitsTitle, W.kitsCardSub, KITS.map(function (k) { return row(k.name, k.meta, 'kits'); }).join(''));
    var mentorC = card('mentor', W.mentorTitle, W.mentorCardSub, row(W.blueprint, '18 ' + W.modules, 'mentor') + row(W.psychology, '16 ' + W.modules, 'psy'));
    return hero + '<div class="ltw-grid"><div class="ltw-col">' + dayC + subsC + '</div><div class="ltw-col ltw-col-mid">' + briefsC + '<div class="ltw-pair">' + vaultC + roomC + '</div></div><div class="ltw-col">' + kitsC + mentorC + '</div></div>';
  }
  function pDay() {
    var cur = S.daySub || 0, Y = M.day;
    var sub = '<nav class="ltw-subnav" aria-label="your day"><button type="button" class="ltw-addtask" data-act="addtask">' + ic('plus') + esc(W.addTask) + '</button>' +
      [0, 9, 1, 2, 3, 4, 5, 6, 7, 'week', 8].map(function (i) { if (i === 'week') return '<button type="button" class="ltw-subi" data-go="week">' + esc(lab('week')) + '</button>'; var s = i === 9 ? M.day.due.title : W.daySub[i], n = i === 0 ? todo() : i === 9 ? (S.due.length || '') : i === 2 ? habitsLeft() : i === 5 ? 1 : ''; return '<button type="button" class="ltw-subi' + (i === cur ? ' is-on' : '') + '" data-daysub="' + i + '"' + (i === cur ? ' aria-current="page"' : '') + '>' + esc(s) + '<span class="ltw-dim">' + n + '</span></button>'; }).join('') +
      '<button type="button" class="ltw-pill-ghost" data-act="help">' + esc(W.getHelp) + '</button><div class="ltw-cal"><span class="ltw-cal-ic">' + ic('cal') + '</span><button type="button" class="ltw-pill-ghost" data-act="cal">' + esc(W.addCal) + '</button></div></nav>';
    var tasks = S.tasks.map(function (t, i) { return '<li><button type="button" class="ltw-tick' + (t.done ? ' is-done' : '') + '" data-task="' + i + '" aria-pressed="' + t.done + '">' + ic('check') + '</button><span' + (t.done ? ' class="is-done"' : '') + '>' + esc(t.t) + '</span></li>'; }).join('');
    var b = BRIEFS[0];
    function h3(t) { return '<h3 class="ltw-h3">' + esc(t) + '</h3>'; }
    function fact(l, r) { return '<p class="ltw-row"><span>' + esc(l) + '</span><span class="ltw-dim">' + esc(r) + '</span></p>'; }
    function jump(l, r, i) { return '<button type="button" class="ltw-row" data-daysub="' + i + '"><span>' + esc(l) + '</span><span class="ltw-dim">' + esc(r) + '</span></button>'; }
    var planOpen = S.planOpen || cur === 4;
    var plan = planOpen ? '<div class="ltw-plan"><p class="ltw-plan-h">' + esc(W.planTitle) + ' · ' + esc(longDate(day(0))) + '</p>' + W.planBlocks.map(function (p) { return '<p class="ltw-block"><b>' + p[0] + '–' + p[1] + '</b><span>' + esc(p[2]) + '</span></p>'; }).join('') + '<button type="button" class="ltw-pill" data-act="saveplan">' + esc(S.planSaved ? W.planSaved : 'save the plan') + '</button></div>' : '';
    var secToday = '<div class="ltw-todaybox"><p class="ltw-todaybox-h"><span>' + esc(W.today) + '</span><span>' + (S.tasks.length - todo()) + '/' + S.tasks.length + '</span></p><ul class="ltw-tasks">' + tasks + '</ul>' + (todo() === 0 ? '<p class="ltw-dim">' + esc(W.allDone) + '</p>' : '') + '</div>' +
      (S.adding ? '<form class="ltw-newtask" data-form="task"><input type="text" maxlength="60" placeholder="' + esc(W.newTaskPh) + '" aria-label="' + esc(W.newTaskPh) + '"><button type="submit" class="ltw-pill">' + esc(W.addTask) + '</button></form>' : '<button type="button" class="ltw-line" data-act="addtask">' + ic('plus') + esc(W.addTask) + '</button>') +
      '<button type="button" class="ltw-line" data-act="sendopen" aria-expanded="' + S.sendOpen + '">' + ic('subs') + '<span>' + esc(Y.open) + '</span>' + (S.sends ? '<span class="ltw-dim">· ' + S.sends + ' ' + esc(Y.sentToday) + '</span>' : '') + '</button>' +
      (S.sendMsg ? '<p class="ltw-cb-msg" role="status">' + ic('check') + '<span>' + esc(S.sendMsg) + '</span></p>' : '') +
      (S.sendOpen ? '<form class="ltw-send ltw-cb-form ltw-sendform" data-form="logsend"><p>' + esc(Y.intro) + '</p>' +
        '<label class="ltw-field"><span>' + esc(Y.who) + '</span><input type="text" maxlength="60" autocomplete="off" placeholder="' + esc(Y.whoPh) + '" data-sendwho></label>' +
        '<label class="ltw-field"><span>' + esc(Y.what) + '</span><input type="text" maxlength="80" autocomplete="off" placeholder="' + esc(Y.whatPh) + '" data-sendwhat></label>' +
        '<div class="ltw-field"><span>' + esc(Y.where) + '</span>' + pickChips('where', Y.sendWhere) + '</div><p class="ltw-demo">' + esc(Y.whereNote) + '</p>' +
        '<div class="ltw-field"><span>' + esc(Y.followUp) + '</span>' + pickChips('follow', Y.followUps) + '</div>' +
        '<p class="ltw-btns"><button type="submit" class="ltw-pill">' + esc(Y.save) + '</button><button type="button" class="ltw-pill-ghost" data-act="sendopen">' + esc(Y.cancel) + '</button><span class="ltw-demo">' + esc(W.demoNote) + '</span></p></form>' : '') +
      '<button type="button" class="ltw-line" data-act="plan">' + ic('target') + esc(W.planDay) + '</button>' + plan + tmrPart();
    var secWork = h3(W.workingOn) + '<div class="ltw-work">' + ic('flag') + '<div><p>' + laneTag(b.lane) + ' ' + esc(b.genre) + ' ' + blurName(30) + '</p><p class="ltw-dim">' + esc(closesLine(b.close)) + ' <b>' + esc(S.planSaved ? W.planBlocks[0][0] + '–' + W.planBlocks[0][1] : W.noTime) + '</b></p><p class="ltw-btns"><button type="button" class="ltw-pill-ghost" data-brief="' + b.id + '">' + esc(W.readBrief) + '</button><button type="button" class="ltw-pill-ghost" data-daysub="4">' + esc(W.planDay) + '</button></p></div></div>';
    var secSubs = h3(lab('submissions')) + subRows(true);
    var secHabits = '<h3 class="ltw-h3 ltw-h3-split"><span>' + esc(W.everyDay) + '</span>' + (cur === 2 ? '' : '<button type="button" class="ltw-link" data-daysub="2">' + esc(W.manage) + '</button>') + '</h3><ul class="ltw-tasks">' +
      S.habits.map(function (t, i) { return '<li><button type="button" class="ltw-tick' + (t.done ? ' is-done' : '') + '" data-habit="' + i + '" aria-pressed="' + t.done + '">' + ic('check') + '</button><span>' + esc(t.t) + '</span></li>'; }).join('') + '</ul>' +
      '<p class="ltw-split ltw-dim"><span>' + (S.habits.length - habitsLeft()) + ' ' + esc(W.doneToday) + '</span></p>';
    /* the rest of your day (blocks, tomorrow and planning switches): left from earlier above today, plan tomorrow in the today card,
       weekly aims above every day, my day type under it. The tasks are made up; nothing is saved */
    var R = M.rest, L = S.left;
    var secLeft = L.rows.length ? '<div class="ltw-left"><h3 class="ltw-h3 ltw-left-h"><button type="button" class="ltw-left-fold" data-act="leftfold" aria-expanded="' + L.open + '">' + esc(R.left) + ' <span class="ltw-dim">' + L.rows.length + '</span>' + ic('chev') + '</button></h3>' +
      (L.open ? '<ul class="ltw-left-list">' + L.rows.map(function (r, i) { return '<li><div><p>' + esc(r.t) + '</p><p class="ltw-dim">' + esc(shortDate(day(r.d))) + '</p></div><span class="ltw-left-acts"><button type="button" class="ltw-link" data-left="done:' + i + '">' + esc(R.done) + '</button><button type="button" class="ltw-link" data-left="today:' + i + '">' + esc(R.toToday) + '</button><button type="button" class="ltw-link" data-left="drop:' + i + '">' + esc(R.drop) + '</button></span></li>'; }).join('') + '</ul>' : '') + '</div>' : '';
    function tmrPart() { var R = M.rest; return '<button type="button" class="ltw-line" data-act="tmr" aria-expanded="' + S.tmr + '">' + ic('cal') + esc(R.tomorrow) + '</button>' + (S.tmr ? '<div class="ltw-plan"><p class="ltw-plan-h">' + esc(R.plan + ' ' + longDate(day(1))) + '</p>' +
      (todo() ? S.tasks.filter(function (t) { return !t.done; }).slice(0, W.planBlocks.length).map(function (t, i) { var p = W.planBlocks[i]; return '<p class="ltw-block"><b>' + p[0] + '–' + p[1] + '</b><span>' + esc(t.t) + '</span></p>'; }).join('') : '<p class="ltw-dim">' + esc(W.allDone) + '</p>') + '<p class="ltw-demo">' + esc(W.demoNote) + '</p></div>' : ''); }
    var monday = day(-((day(0).getDay() + 6) % 7));
    var secAims = '<h3 class="ltw-h3">' + esc(R.aims) + '</h3><p class="ltw-dim ltw-aims-week">' + esc(R.weekOf + ' ' + shortDate(monday)) + '</p>' + (S.aims.rows.length ? '<ul class="ltw-tasks ltw-aims">' + S.aims.rows.map(function (a) { return '<li><span class="ltw-cb-typed">' + esc(a) + '</span></li>'; }).join('') + '</ul>' : '') +
      (S.aims.adding ? '<form class="ltw-newtask" data-form="aim"><input type="text" maxlength="80" aria-label="' + esc(R.addAim) + '" data-aim><button type="submit" class="ltw-pill">' + esc(R.addAim) + '</button></form>' : '<button type="button" class="ltw-line" data-act="aimadd">' + ic('plus') + esc(R.addAim) + '</button>');
    var secType = '<h3 class="ltw-h3">' + esc(R.dayType) + '</h3><p class="ltw-dim">' + esc(R.dayTypeLine) + '</p><ul class="ltw-dtype">' + S.dtype.rows.map(function (b) { return '<li><span class="ltw-cb-typed">' + esc(b.t) + '</span><span class="ltw-dim">' + b.m + ' ' + esc(R.min) + '</span></li>'; }).join('') + '</ul>' +
      (S.dtype.adding ? '<form class="ltw-newtask" data-form="block"><input type="text" maxlength="40" aria-label="' + esc(R.addBlock) + '" data-block><button type="submit" class="ltw-pill">' + esc(R.addBlock) + '</button></form>' : '<button type="button" class="ltw-line" data-act="blockadd">' + ic('plus') + esc(R.addBlock) + '</button>');
    /* movable habits and plan around what's booked, as the portal has them under every day and my day type */
    var secMove = '<h3 class="ltw-h3">' + esc(R.movable) + '</h3><p class="ltw-dim">' + esc(R.movableLine) + '</p><ul class="ltw-dtype">' + S.mv.rows.map(function (h) { return '<li><span class="ltw-cb-typed">' + esc(h.t) + '</span><span class="ltw-dim">' + h.m + ' ' + esc(R.min) + ' · ' + esc(R.between[0]) + ' ' + h.a + ' ' + esc(R.between[1]) + ' ' + h.b + '</span></li>'; }).join('') + '</ul>' +
      (S.mv.adding ? '<form class="ltw-newtask" data-form="mv"><input type="text" maxlength="40" aria-label="' + esc(R.addMovable) + '" data-mv><button type="submit" class="ltw-pill">' + esc(R.addMovable) + '</button></form>' : '<button type="button" class="ltw-line" data-act="mvadd">' + ic('plus') + esc(R.addMovable) + '</button>');
    var secBooked = '<h3 class="ltw-h3">' + esc(R.booked) + '</h3><p class="ltw-dim">' + esc(R.bookedLine) + '</p><button type="button" class="ltw-line" data-act="demo">' + ic('plus') + esc(R.readBooked) + '</button>';
    var body;
    /* the inner menu: each line shows its own part of the day; "today" is the whole day */
    switch (cur) {
      case 1: body = h3(W.daySub[1]) + [0, 1, 2, 3, 4, 5, 6].map(function (n) { return fact(n === 0 ? W.today : longDate(day(n)), n === 0 ? todo() + ' ' + W.toDo : (S.planSaved && n === 1 ? 3 : 0) + ' ' + W.tasks); }).join(''); break;
      case 2: body = secAims + secHabits + secMove + secType + secBooked; break;
      case 3: var won = S.tasks.filter(function (t) { return t.done; }); body = h3(W.daySub[3]) + '<ul class="ltw-tasks">' + won.map(function (t) { return '<li><span class="ltw-tick is-done" aria-hidden="true">' + ic('check') + '</span><span>' + esc(t.t) + '</span></li>'; }).join('') + '</ul><p class="ltw-split ltw-dim"><span>' + won.length + ' ' + esc(W.doneToday) + '</span></p>'; break;
      case 4: body = h3(W.daySub[4]) + plan; break;
      case 5: body = secWork + secSubs; break;
      case 6: body = h3(W.daySub[6]) + ['vault', 'kits', 'mentorship', 'guides', 'all-tools', 'room'].map(function (l) { return row(lab(l), '', LINES[l][0]); }).join(''); break;
      case 7: body = h3(W.daySub[7]) + fact(W.statNew, BRIEFS.length) + fact(W.yourSubs, S.sent.length + 1) + fact(W.statReview, inReview()) + fact(W.everyDay, S.habits.length + ' ' + W.habits); break;
      case 8: body = h3(W.daySub[8]) + jump(W.today, todo() + ' ' + W.toDo, 0) + jump(W.everyDay, habitsLeft() + ' ' + W.habitsLeft, 2) + jump(W.workingOn, '1', 5) + jump(W.daySub[3], S.tasks.filter(function (t) { return t.done; }).length + ' ' + W.doneToday, 3); break;
      case 9:
        var Dq = Y.due;
        body = '<button type="button" class="ltw-back" data-daysub="0">' + ic('back') + esc(W.dayTitle) + '</button>' + h3(Dq.title) + '<p class="ltw-dim ltw-due-intro">' + esc(Dq.intro) + '</p>' + (S.due.length ? '<p class="ltw-due-n">' + esc(S.due.length === 1 ? Dq.count1 : S.due.length === 2 ? Dq.count2 : Dq.count3) + '</p>' + S.due.map(function (d, i) {
          var line = esc(Y.task).replace('{who}', blurPx(d.w, W.hidden)).replace('{what}', d.what ? esc(Y.whatPh) : blurPx(90, W.hidden)).replace('{where}', esc(Y.sendWhere[d.where]));
          return '<div class="ltw-due"><p>' + line + '</p><p class="ltw-dim">' + esc(d.late ? Dq.overdue2 : Dq.today) + '</p><p class="ltw-btns">' + demoBtn(Dq.copy) + '<button type="button" class="ltw-pill-ghost" data-due="' + i + '">' + esc(Dq.done) + '</button></p></div>';
        }).join('') : '<p class="ltw-due-n">' + esc(Dq.allDone) + '</p>');
        break;
      default: body = secLeft + secToday + secWork + secSubs + secAims + secHabits + secMove + secType + secBooked;
    }
    var main = '<div class="ltw-day"><h2>' + esc(W.dayTitle) + '</h2><p class="ltw-date">' + esc(longDate(day(0))) + '</p><p class="ltw-dim">' + todo() + ' ' + esc(W.toDoToday) + ' · ' + habitsLeft() + ' ' + esc(W.habitsLeft) + '</p>' + body + '</div>';
    return '<div class="ltw-daywrap">' + sub + main + '</div>';
  }
  function lanesBar() {
    return '<div class="ltw-lanes" role="group" aria-label="lanes">' + ['all'].concat(W.lanes).map(function (l) { return '<button type="button" class="ltw-chip' + (S.lane === l ? ' is-on ltw-chip-' + l : '') + '" data-lane="' + l + '" aria-pressed="' + (S.lane === l) + '">' + esc(l === 'all' ? W.allLanes : l) + '</button>'; }).join('') + '</div>';
  }
  function briefCard(b) {
    return '<button type="button" class="ltw-bcard" data-brief="' + b.id + '"><span class="ltw-bcard-t"><span>' + esc(b.genre) + '</span><span class="ltw-dim">' + esc(W.posted + ' ' + b.ago + ' ' + (b.ago === 1 ? W.hrAgo : W.hrsAgo)) + '</span></span><span class="ltw-bname">' + blurName(b.blur[0]) + '</span><span class="ltw-dim ltw-bclose">' + esc(closesLine(b.close)) + '</span><span class="ltw-btags">' + laneTag(b.lane) + b.tags.map(tag).join('') + '</span></button>';
  }
  function pBoard() {
    var list = BRIEFS.filter(function (b) { return S.lane === 'all' || b.lane === S.lane; });
    var groups = (S.lane === 'all' ? W.lanes : [S.lane]).map(function (l) {
      var items = list.filter(function (b) { return b.lane === l; });
      if (!items.length) return '';
      return '<div class="ltw-laneg"><h3>' + esc(l) + '</h3><div class="ltw-bgrid">' + items.map(briefCard).join('') + '</div></div>';
    }).join('');
    return '<div class="ltw-boardhead"><div><h2 class="ltw-big">' + esc(W.boardTitle) + '</h2><p>' + esc(W.boardSub) + '</p><button type="button" class="ltw-bmx-in" data-go="matcher"><b>' + esc(M.matcher.fromBoard) + '</b><span aria-hidden="true"> →</span></button></div><div class="ltw-boardstat"><p><b><span data-ltw-count>' + esc(briefCount) + '</span> ' + esc(W.liveBriefs) + '</b></p><p class="ltw-dim">' + esc(W.allLanes) + '</p></div></div>' + lanesBar() + '<p class="ltw-examples">' + esc(W.examples) + '</p>' + groups;
  }
  /* ---------- sends & packs (the portal's /packs, app/admin/packs/desk.tsx): a pack with its own link for each person, and
     the "my page" card. Made-up pack, files and blurred people; a link made here goes nowhere and nothing is copied or sent. ---------- */
  var PK_FILES = ['warm keys loop 90 bpm.mp3', 'drums 90 bpm.mp3'], PK_PEOPLE = [{ w: 58 }, { w: 44 }, { w: 66 }];
  function pPacks() {
    var K = M.packs, G = M.page, pk = S.pk, free = PK_PEOPLE.map(function (x, i) { return i; }).filter(function (i) { return !pk.links.some(function (l) { return l.who === i; }); });
    if (free.indexOf(pk.pick) < 0) pk.pick = free.length ? free[0] : -1;
    var links = pk.links.map(function (l, i) {
      return '<div class="ltw-pk-send"><p class="ltw-pk-who">' + blurPx(PK_PEOPLE[l.who].w + 30, W.nameHidden) + ' <span class="ltw-dim">' + esc(K.ways[l.way]) + ' · ' + esc(l.off ? K.linkOff : l.on !== null ? K.copiedOn + ' ' + shortDate(day(l.on)) : K.notCopied) + '</span></p>' +
        '<p class="ltw-btns">' + (l.off ? '' : '<button type="button" class="ltw-pill-ghost" data-act="demo">' + esc(K.copy) + '</button><button type="button" class="ltw-pill-ghost" data-act="demo">' + esc(K.look) + '</button>') + '<button type="button" class="ltw-pill-ghost" data-pkoff="' + i + '">' + esc(K.off[l.off ? 0 : 1]) + '</button></p></div>';
    }).join('');
    var make = free.length ? '<div class="ltw-field"><span>' + esc(K.who) + '</span><span class="ltw-cb-hot" role="group" aria-label="' + esc(K.who) + '">' + free.map(function (i) { var on = pk.pick === i; return '<button type="button" class="ltw-chip' + (on ? ' is-on' : '') + '" data-pkwho="' + i + '" aria-pressed="' + on + '">' + blurPx(PK_PEOPLE[i].w, W.nameHidden) + '</button>'; }).join('') + '</span></div>' +
      '<p class="ltw-btns"><button type="button" class="ltw-pill" data-act="pkmake">' + esc(K.make) + '</button>' + (pk.msg ? '<span class="ltw-dim" role="status">' + esc(pk.msg) + '</span>' : '') + '</p>' : '';
    var pack = '<div class="ltw-card ltw-pk"><h3 class="ltw-pk-h">' + esc(W.packDemo) + '</h3><p class="ltw-dim">' + esc(K.from) + ' ' + blurPx(56, W.memberHidden) + ' · ' + esc(K.made + ' ' + shortDate(day(-2))) + '</p>' +
      '<ul class="ltw-pk-files">' + PK_FILES.map(function (f) { return '<li>' + ic('file') + '<span>' + esc(f) + '</span></li>'; }).join('') + '</ul>' + make + links + '</div>';
    var pg = S.pg, since = MONS[new Date().getMonth()].slice(0, 3) + ' ' + new Date().getFullYear();
    var my = '<form class="ltw-send ltw-card ltw-pk ltw-pk-page" data-form="mypage"><p class="ltw-pk-top"><span class="ltw-pk-h">' + esc(G.title) + '</span><span class="ltw-tag">' + esc(pg.saved ? G.state[pg.pub ? 0 : 1] : G.state[2]) + '</span></p><p class="ltw-dim">' + esc(G.line) + (pg.pub ? '' : ' ' + esc(G.priv)) + '</p>' +
      '<label class="ltw-field"><span>' + esc(G.slug) + '</span><input type="text" maxlength="40" autocomplete="off" placeholder="' + esc(G.slugPh) + '" data-pgslug value="' + esc(pg.slug) + '"></label>' +
      '<label class="ltw-field"><span>' + esc(G.shown) + '</span><input type="text" maxlength="60" autocomplete="off" data-pgname value="' + esc(pg.name) + '"></label>' +
      '<label class="ltw-field"><span>' + esc(G.what) + '</span><input type="text" maxlength="120" autocomplete="off" data-pgwhat value="' + esc(pg.what) + '"></label>' +
      '<p class="ltw-field"><span>' + esc(G.pinned) + '</span><span class="ltw-ink">' + esc(K.none) + '</span></p>' +
      '<label class="ltw-check"><input type="checkbox" data-pgsince' + (pg.since ? ' checked' : '') + '><span>' + esc(G.since.replace('{since}', since)) + '</span></label>' +
      '<label class="ltw-check"><input type="checkbox" data-pgpub' + (pg.pub ? ' checked' : '') + '><span>' + esc(G.pub) + '</span></label>' +
      '<p class="ltw-btns"><button type="submit" class="ltw-pill">' + esc(G.save) + '</button><button type="button" class="ltw-pill-ghost" data-act="demo">' + esc(G.look) + '</button></p></form>';
    return '<h2 class="ltw-big">' + esc(K.title) + '</h2><p class="ltw-sub ltw-small-line">' + esc(K.line) + '</p><div class="ltw-pk-cols">' + pack + my + '</div>';
  }
  /* ---------- my board (the portal's /briefs/mine, words lib/member-board-words.ts): your own briefs laid out in the board's
     lanes, only for you. A new visitor's board starts empty; add a row puts it on the board in the page. ---------- */
  function pMine() {
    var Y = M.mine, rows = S.mine.rows, lanes = W.lanes.filter(function (l) { return rows.some(function (r) { return r.lane === l; }); });
    var head = '<div class="ltw-boardhead"><div><h2 class="ltw-big">' + esc(Y.title) + '</h2><p>' + esc(Y.dek) + '</p></div><div class="ltw-btns ltw-mine-acts">' +
      '<button type="button" class="ltw-pill" data-act="mineadd" aria-expanded="' + S.mine.adding + '">' + esc(Y.add) + '</button><button type="button" class="ltw-pill-ghost" data-act="demo">' + esc(Y.import) + '</button><span class="ltw-dim">' + rows.length + ' ' + esc(Y.rows) + '</span></div></div>';
    var form = S.mine.adding ? '<form class="ltw-send ltw-card ltw-cb-form ltw-mine-form" data-form="mineadd"><h3 class="ltw-mine-h">' + esc(Y.add) + '</h3><label class="ltw-field"><span>' + esc(Y.label.artist) + '</span><input type="text" maxlength="100" autocomplete="off" data-minartist></label>' +
      '<label class="ltw-field"><span>' + esc(Y.label.genre) + '</span><input type="text" maxlength="64" autocomplete="off" data-mingenre></label>' +
      '<div class="ltw-field"><span>' + esc(Y.label.status) + '</span><span class="ltw-cb-hot" role="group" aria-label="' + esc(Y.label.status) + '">' + W.lanes.map(function (l) { var on = S.mine.lane === l; return '<button type="button" class="ltw-chip' + (on ? ' is-on ltw-chip-' + l : '') + '" data-minelane="' + l + '" aria-pressed="' + on + '">' + esc(Y.status[l.charAt(0).toUpperCase() + l.slice(1)]) + '</button>'; }).join('') + '</span></div>' +
      '<label class="ltw-field"><span>' + esc(Y.label.notes) + '</span><textarea maxlength="300" rows="2" data-minnotes></textarea></label>' +
      '<p class="ltw-btns"><button type="submit" class="ltw-pill">' + esc(Y.addSave) + '</button><button type="button" class="ltw-pill-ghost" data-act="mineclose">' + esc(Y.close) + '</button><span class="ltw-demo">' + esc(W.demoNote) + '</span></p></form>' : '';
    var msg = S.mine.msg ? '<p class="ltw-cb-msg" role="status">' + ic('check') + '<span>' + esc(S.mine.msg) + '</span></p>' : '';
    var body = rows.length ? lanes.map(function (l) {
      return '<div class="ltw-laneg"><h3>' + esc(Y.status[l.charAt(0).toUpperCase() + l.slice(1)]) + '</h3><div class="ltw-bgrid">' + rows.filter(function (r) { return r.lane === l; }).map(function (r) {
        return '<div class="ltw-bcard ltw-mine-card"><span class="ltw-bcard-t"><span>' + esc(r.genre) + '</span><span class="ltw-dim">' + esc(Y.addedAgo + ' ' + W.justNow) + '</span></span><span class="ltw-bname ltw-cb-typed">' + esc(r.artist) + '</span>' + (r.notes ? '<span class="ltw-dim ltw-bclose">' + esc(r.notes) + '</span>' : '') + '<span class="ltw-btags">' + laneTag(l) + '</span></div>';
      }).join('') + '</div></div>';
    }).join('') : (S.mine.adding ? '' : '<div class="ltw-card ltw-mine-empty"><p><b>' + esc(Y.emptyTitle) + '</b> <span class="ltw-dim">' + esc(Y.emptyLine) + '</span></p><p class="ltw-btns"><button type="button" class="ltw-pill" data-go="briefs">' + esc(Y.emptyGo) + '</button></p></div>');
    return head + msg + form + body;
  }
  /* ---------- the week's work (the portal's app/(portal)/week, words lib/week-copy.ts): what you did this week, counted from
     your day, submissions, business and mentorship, and the one check-in tap. Last week shows its own numbers. ---------- */
  function pWeek() {
    var K = M.week, back = S.wk.back, m0 = -((new Date().getDay() + 6) % 7), mon = m0 - 7 * back;
    var n = back ? { sends: 5, briefs: 3, invoices: 0, steps: 4 } : { sends: 2 + S.sends, briefs: 1 + S.sent.length, invoices: 0, steps: 2 };
    var keys = ['sends', 'briefs', 'invoices', 'steps'], go = { sends: 'day', briefs: 'subs', invoices: 'business', steps: 'mentor' };
    function noun(k, c) { return (c === 1 ? K.figures[k].one : K.figures[k].label).split(' ')[0]; }
    var rows = '<ul class="ltw-wk-rows">' + keys.map(function (k) { var F = K.figures[k]; return '<li><button type="button" class="ltw-wk-row" data-go="' + go[k] + '"><b>' + n[k] + '</b><span>' + esc(n[k] === 1 ? F.one : F.label) + '</span><span class="ltw-dim">' + esc(F.from) + '</span></button></li>'; }).join('') + '</ul>';
    var parts = [];
    if (n.sends) parts.push(K.logged + ' ' + n.sends + ' ' + noun('sends', n.sends));
    if (n.briefs) parts.push(K.submittedTo + ' ' + n.briefs + ' ' + noun('briefs', n.briefs));
    if (n.steps) parts.push(K.finished + ' ' + n.steps + ' ' + noun('steps', n.steps));
    var said = K.you + ' ' + (parts.length > 1 ? parts.slice(0, -1).join(', ') + ' ' + K.and + ' ' + parts[parts.length - 1] : parts[0]) + K.right;
    function numbers(x) { return keys.filter(function (k) { return x[k] > 0; }).map(function (k) { return x[k] + ' ' + (x[k] === 1 ? K.figures[k].one : K.figures[k].label); }).join(', '); }
    var check = back ? '' : '<div class="ltw-wk-check"><h3 class="ltw-wk-ask">' + esc(said) + '</h3>' + (S.wk.yes ? '<p class="ltw-dim">' + esc(K.confirmed.replace('{date}', shortDate(day(0)))) + '</p>' : '<button type="button" class="ltw-pill" data-act="wkyes">' + esc(K.yes) + '</button>') + '</div>';
    var done = S.wk.yes ? '<div class="ltw-wk-done"><h3 class="ltw-wk-h2">' + esc(K.confirmedTitle) + '</h3><p class="ltw-wk-row ltw-wk-week"><span>' + esc(shortDate(day(m0)) + ' ' + K.to + ' ' + shortDate(day(m0 + 6))) + '</span><span class="ltw-dim">' + esc(numbers({ sends: 2 + S.sends, briefs: 1 + S.sent.length, invoices: 0, steps: 2 })) + '</span></p></div>' : '';
    return '<div class="ltw-wk"><h2 class="ltw-big">' + esc(K.title) + '</h2><p class="ltw-wk-range">' + esc(shortDate(day(mon)) + ' ' + K.to + ' ' + shortDate(day(mon + 6))) + '</p>' +
      '<div class="ltw-wk-bar"><span class="ltw-wk-switch" role="group"><button type="button" class="is-on" aria-current="page" data-act="wkthis">' + esc(K.screens[0]) + '</button><button type="button" data-go="tool:path">' + esc(K.screens[1]) + '</button></span>' +
      '<span class="ltw-wk-nav"><button type="button" class="ltw-wk-link" data-act="wkback">' + esc(K.last) + '</button>' + (back ? '<button type="button" class="ltw-wk-link" data-act="wknext">' + esc(K.next) + '</button>' : '') + '</span></div>' +
      rows + check + done + '</div>';
  }
  /* ---------- match to the brief (the portal's components/briefs/brief-matcher.tsx): drop a beat (only its name is read) or type
     what it is, and see which of the open example briefs ask for it, and why. Nothing is uploaded or sent. ---------- */
  function keyOf(k) { return String(k || '').toLowerCase().replace(/\s+/g, '').replace(/minor$/, 'min').replace(/major$/, 'maj').replace(/m$/, 'min').replace(/(min|maj)$/, ' $1'); }
  function beatFromName(name) {
    var n = name.replace(/\.[a-z0-9]+$/i, ''), bpm = /(?:^|[^0-9])(\d{2,3})\s*bpm/i.exec(n) || /(?:^|[^0-9a-z#])(\d{2,3})(?=$|[^0-9a-z])/i.exec(n);
    var key = /(?:^|[^a-z])([a-g](?:#|b)?)\s*(maj(?:or)?|min(?:or)?|m)(?=$|[^a-z])/i.exec(n);
    var b = bpm ? +bpm[1] : null;
    return { bpm: b && b >= 40 && b <= 240 ? b : null, key: key ? keyOf(key[1] + key[2]) : null };
  }
  function matchBriefs(q) {
    var tags = q.tags.toLowerCase().split(',').map(function (x) { return x.trim(); }).filter(Boolean), bpm = q.bpm ? +q.bpm : null, genre = q.genre.trim().toLowerCase(), key = q.key.trim() ? keyOf(q.key) : '';
    return BRIEFS.map(function (b) {
      var r = b.bpm.match(/\d+/g).map(Number), words = (b.genre + ' ' + (AFTER[b.id] || '')).toLowerCase().split(/[^a-z0-9&#]+/), hit = [], got = [];
      if (key && b.key && keyOf(b.key) === key) hit.push(['key', b.key]);
      if (bpm && bpm >= r[0] && bpm <= r[1]) hit.push(['bpm', r[0] + '–' + r[1]]);
      if (genre && (b.genre.indexOf(genre) > -1 || genre.indexOf(b.genre) > -1)) hit.push(['genre', b.genre]);
      tags.forEach(function (t) { if (words.indexOf(t) > -1 && got.length < 3) got.push(t); });
      if (got.length) hit.push(['tags', got.join(', ')]);
      return { b: b, hit: hit };
    }).filter(function (x) { return x.hit.length; }).sort(function (x, y) { return y.hit.length - x.hit.length || x.b.close - y.b.close; });
  }
  function pMatcher() {
    var X = M.matcher, q = S.mt, read = q.read;
    function and(xs) { return xs.length > 1 ? xs.slice(0, -1).join(', ') + ' ' + X.bpm[1] + ' ' + xs[xs.length - 1] : xs[0]; }
    var fields = X.fields.map(function (f) { return '<label class="ltw-field"><span>' + esc(f[0]) + '</span><input type="text" maxlength="' + (f[0] === 'bpm' ? 3 : f[0] === 'tags' ? 120 : 40) + '"' + (f[0] === 'bpm' ? ' inputmode="numeric"' : '') + ' autocomplete="off" placeholder="' + esc(f[1]) + '" value="' + esc(q[f[0]]) + '" data-mt="' + f[0] + '"></label>'; }).join('');
    var res = '';
    if (q.res) {
      res = q.res.length ? '<h3 class="ltw-bmx-count">' + q.res.length + ' ' + esc(X.of) + ' ' + BRIEFS.length + ' ' + esc(X.open[0]) + ' ' + esc(q.res.length === 1 ? X.open[1] : X.open[2]) + '.</h3><ul class="ltw-bmx-list">' + q.res.map(function (x) {
        var b = x.b, ks = x.hit.map(function (h) { return h[0]; });
        var rest = [closesLine(b.close)].concat(ks.indexOf('genre') < 0 ? [b.genre] : [], ks.indexOf('bpm') < 0 ? [b.bpm] : []).join(' · ');
        return '<li class="ltw-bmx-row"><span class="ltw-bmx-main"><span class="ltw-bmx-artist">' + blurPx(70 + b.blur[0], W.nameHidden) + '</span><span class="ltw-bmx-why">' + esc(X.why + ' ' + and(ks) + '.') + '</span><span class="ltw-bmx-line"><span class="ltw-dim">' + esc(rest) + '</span>' +
          x.hit.map(function (h) { return '<span class="ltw-bmx-chip"><i>' + esc(h[0]) + '</i><b>' + esc(h[1]) + '</b></span>'; }).join('') + '</span></span><button type="button" class="ltw-bmx-open" data-brief="' + b.id + '">' + esc(X.see) + '</button></li>';
      }).join('') + '</ul>' : '<p class="ltw-bmx-none" role="status">' + esc(X.none) + '</p>';
    }
    return '<h2 class="ltw-big">' + esc(X.title) + '</h2><p class="ltw-sub ltw-small-line">' + esc(X.line) + '</p>' +
      '<form class="ltw-send ltw-card ltw-bmx-form" data-form="match"><label class="ltw-dropz ltw-bmx-drop" data-drop="match"><input type="file" accept=".mp3,.wav,.aif,.aiff,.flac,audio/*" class="ltw-file" data-mfile>' +
      '<span>' + ic('up') + esc(X.drop) + '</span><small>' + esc(X.dropLine) + '</small></label>' +
      (read ? '<p class="ltw-bmx-read" role="status">' + esc(X.read) + ' <b>' + esc(read.bpm !== null && read.key ? read.bpm + ' ' + X.bpm[0] + ' ' + X.bpm[1] + ' ' + read.key : read.bpm !== null ? read.bpm + ' ' + X.bpm[0] : read.key || '') + '</b> ' + esc(X.from) + ' <span class="ltw-cb-typed">' + esc(read.name) + '</span>.</p>' : '') +
      '<div class="ltw-bmx-fields">' + fields + '</div><p class="ltw-btns"><button type="submit" class="ltw-pill">' + esc(X.find) + '</button></p></form>' +
      '<div class="ltw-bmx-res" aria-live="polite">' + res + '</div><p class="ltw-examples">' + esc(W.examples) + '</p>';
  }
  function takeBeat(file) {
    var r = beatFromName(file.name);
    S.mt.read = { name: file.name.slice(0, 80), bpm: r.bpm, key: r.key };
    S.mt.key = r.key || ''; S.mt.bpm = r.bpm === null ? '' : String(r.bpm);
    S.mt.res = r.bpm === null && !r.key ? null : matchBriefs(S.mt);
    paint(); say(S.mt.res ? S.mt.res.length + ' ' + M.matcher.of + ' ' + BRIEFS.length : M.matcher.read);
  }
  function findBrief(id) { for (var i = 0; i < BRIEFS.length; i++) if (BRIEFS[i].id === id) return BRIEFS[i]; return BRIEFS[0]; }
  /* a brief's send card: the portal's own, with uploads on and zip off. Nothing is read from a chosen file but its name, and nothing is sent. */
  function newSend() { return { file: '', link: '', stage: 'idle', src: 'upload', mine: false, miss: false, err: '', v: {} }; }
  function sendHas() { var s = S.send; return !!(s.src === 'link' ? s.link.trim() : s.file); }
  function sendNo(id) { var i = 0; while (i < S.sent.length && S.sent[i].brief !== id) i++; return 2 + S.sent.length - Math.min(i, S.sent.length - 1); }
  function takeFiles(fs) {
    if (S.send.stage !== 'idle') return;
    var ok = [], bad = false, i;
    for (i = 0; i < fs.length; i++) { if (/\.(mp3|wav)$/i.test(fs[i].name)) { if (ok.length < M.brief.max) ok.push(fs[i]); } else bad = true; }
    S.send.err = bad ? M.brief.wrongKind : '';
    if (ok.length) S.send.file = names(ok); else if (bad) S.send.file = '';
    paint();
  }
  function pBrief() {
    var b = findBrief(S.brief), s = S.send, already = !s.rev && S.sent.some(function (x) { return x.brief === b.id; });
    var send;
    var F = M.brief;
    if (s.stage === 'done' || already) {
      send = '<div class="ltw-receipt" role="status"><span class="ltw-receipt-ic">' + ic('check') + '</span><p class="ltw-receipt-h">' + esc(F.done.replace('{n}', sendNo(b.id))) + '</p><p class="ltw-dim">' + esc(F.doneLine) + '</p><p class="ltw-btns"><button type="button" class="ltw-pill" data-go="subs">' + esc(F.track) + '</button></p><p class="ltw-demo">' + esc(W.demoNote) + '</p></div>';
    } else {
      var has = sendHas(), v = function (k) { return esc(s.v[k] || ''); };
      var opts = function (k, list) { return '<option value=""></option>' + list.map(function (o) { return '<option' + (s.v[k] === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join(''); };
      send = '<form class="ltw-send" data-form="send" novalidate><p class="ltw-send-h">' + esc(F.title) + '</p><p class="ltw-dim ltw-send-line">' + esc(F.line) + '</p>' +
        '<label class="ltw-field"><span>' + esc(F.ig) + '</span><input type="text" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(F.igPh) + '" value="' + v('ig') + '" data-sv="ig"></label>' +
        '<div class="ltw-send-src" role="group" aria-label="' + esc(F.audio) + '">' + ['upload', 'link'].map(function (k, i) { return '<button type="button" class="ltw-chip' + (s.src === k ? ' is-on' : '') + '" data-sendsrc="' + k + '" aria-pressed="' + (s.src === k) + '">' + esc(F.sources[i]) + '</button>'; }).join('') + '</div>' +
        (s.src === 'link'
          ? '<label class="ltw-field"><span>' + esc(F.link) + '</span><input type="url" inputmode="url" maxlength="500" placeholder="' + esc(F.linkPh) + '" value="' + esc(s.link) + '" data-link></label><p class="ltw-send-help">' + esc(F.linkHelp) + '</p>'
          : '<label class="ltw-dropz' + (s.file ? ' has-file' : '') + '" data-drop><input type="file"' + (s.rev ? '' : ' multiple') + ' accept=".mp3,.wav,audio/mpeg,audio/wav" class="ltw-file" data-file>' +
            (s.file ? '<span class="ltw-chosen">' + ic('file') + '<b>' + esc(s.file) + '</b></span><small class="ltw-ready">' + ic('check') + esc(F.ready) + '</small><small class="ltw-another">' + esc(F.another) + '</small>' : '<span>' + ic('down') + esc(F.drop) + '</span><small>' + esc(s.rev ? F.revKinds : F.kinds) + '</small>') + '</label>' +
            (s.err ? '<p class="ltw-send-err" role="alert">' + esc(s.err) + '</p>' : '')) +
        '<div class="ltw-send-spec"><label class="ltw-field"><span>' + esc(F.type) + '</span><select data-sv="type">' + opts('type', F.types) + '</select></label>' +
        '<label class="ltw-field"><span>' + esc(F.bpm) + '</span><input type="text" inputmode="numeric" maxlength="3" placeholder="' + esc(F.bpmPh) + '" value="' + v('bpm') + '" data-sv="bpm"></label>' +
        '<label class="ltw-field"><span>' + esc(F.key) + '</span><select data-sv="key">' + opts('key', F.keys) + '</select></label></div>' +
        '<label class="ltw-field"><span>' + esc(F.notes) + '</span><textarea rows="2" maxlength="500" placeholder="' + esc(F.notesPh) + '" data-sv="notes">' + v('notes') + '</textarea></label>' +
        '<label class="ltw-mine"><input type="checkbox" data-mine' + (s.mine ? ' checked' : '') + (s.miss ? ' aria-invalid="true"' : '') + '><span>' + esc(F.mine) + ' <span class="ltw-dim">' + esc(F.mineSub) + '</span></span></label>' +
        (s.miss ? '<p class="ltw-send-err" role="alert" data-minemiss>' + esc(F.mineMissing) + '</p>' : '') +
        '<label class="ltw-field"><span>' + esc(F.credits) + '</span><input type="text" maxlength="300" autocomplete="off" placeholder="' + esc(F.creditsPh) + '" value="' + v('credits') + '" data-sv="credits"></label>' +
        '<p class="ltw-btns"><button type="submit" class="ltw-pill ltw-submit' + (s.stage === 'sending' ? ' is-sending' : '') + '"' + (s.stage === 'sending' ? ' aria-label="' + esc(F.submit) + '"' : '') + (has && s.stage !== 'sending' ? '' : ' disabled') + '>' + (s.stage === 'sending' ? '<span class="ltw-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>' : esc(F.submit)) + '</button><span class="ltw-demo">' + esc(W.demoNote) + '</span></p>' +
        '<p class="ltw-dim ltw-send-foot">' + esc(F.foot) + '</p></form>';
    }
    return '<button type="button" class="ltw-back" data-go="briefs">' + ic('back') + esc(W.allBriefs) + '</button>' +
      '<div class="ltw-bdetail"><div class="ltw-bmain"><p class="ltw-btags">' + laneTag(b.lane) + b.tags.map(tag).join('') + '</p><h2 class="ltw-bh">' + blurName(b.blur[0], b.blur[1]) + '</h2><p class="ltw-dim">' + esc(b.genre + ' · ' + b.bpm + ' · ' + closesLine(b.close)) + '</p>' +
      (S.send.rev && b.id === EX.brief && S.send.stage !== 'done' ? '<p class="ltw-rev" data-revision>' + esc(M.swap.sending[0] + S.send.rev + M.swap.sending[1] + '2, ' + shortDate(day(-5))) + '</p>' : '') +
      '<h3 class="ltw-h3">' + esc(W.after) + '</h3><p>' + esc(AFTER[b.id]) + '</p><h3 class="ltw-h3 ltw-refs-h">' + esc(W.refs) + '</h3><ul class="ltw-refs">' +
      [0, 1, 2].map(function (i) { return '<li><span class="ltw-refart" aria-hidden="true"></span>' + blurName(40 + i * 12) + '<span class="ltw-dim">' + ['3:12', '2:48', '3:31'][i] + '</span></li>'; }).join('') + '</ul></div><div class="ltw-bside">' + send + '</div></div>';
  }
  function subRows(compact) {
    var rows = S.sent.map(function (x, i) { return '<button type="button" class="ltw-subrow' + (S.subOpen === 'n' + i ? ' is-on' : '') + '" data-sub="n' + i + '"><span><b>' + esc(x.title) + '</b><span class="ltw-dim">' + esc(W.stNew) + ' · ' + esc(W.justNow) + '</span></span></button>'; }).join('');
    rows += '<button type="button" class="ltw-subrow' + (S.subOpen === 'ex' ? ' is-on' : '') + '" data-sub="ex"><span><b>' + esc(EX.title) + '</b><span class="ltw-dim">' + esc(W.passedSee) + '</span></span>' + (compact ? '' : '<span class="ltw-dim">' + esc(W.listened + ' ' + shortDate(day(-4))) + '</span>') + '</button>';
    return '<div class="ltw-subrows">' + rows + '</div>';
  }
  var EX = { title: 'hot · pop · 124 bpm', file: 'press.wav', brief: 'b2' };
  function heat() {
    var cells = '';
    for (var c = 0; c < 13; c++) for (var r = 0; r < 7; r++) {
      var v = 0; if (c === 12 && r === (day(-5).getDay() + 6) % 7) v = 1; if (c === 12 && r === (day(0).getDay() + 6) % 7 && S.sent.length) v = 2;
      cells += '<i class="ltw-h' + v + '" style="grid-column:' + (c + 1) + ';grid-row:' + (r + 1) + '"></i>';
    }
    return '<div class="ltw-heat" aria-hidden="true">' + cells + '</div><p class="ltw-heat-k ltw-dim">' + esc(W.less) + ' <i class="ltw-h0"></i><i class="ltw-h1"></i><i class="ltw-h2"></i> ' + esc(W.more) + '</p>';
  }
  /* the weekly flip (the portal's /vault/flip while the week is open): the week's sounds, then your flip. The sounds are made up,
     whoever made them is a blur bar, and the file a visitor picks is never read, played or shown: it only lights the send */
  var FL = [{ t: 'slow tide', k: 'Cmi', b: 128, a: 70, c: 52 }, { t: 'low sun', k: 'Gmi', b: 94, a: 62, c: 52 }, { t: 'paper rain', k: 'Emi', b: 120, a: 78, c: 52 },
    { t: 'late bus', k: 'Bbmi', b: 150, a: 66, c: 52 }, { t: 'glass room', k: 'D', b: 100, a: 74, c: 48 }];
  function pFlip() {
    var F = M.flip, f = S.fl, form = !f.sent || f.again;
    var h = '<div class="ltw-fl"><div class="ltw-fl-head"><h2 class="ltw-big">' + esc(F.title) + '</h2><p class="ltw-sub">' + esc(F.line) + '</p><p class="ltw-fl-close">' + esc(F.closes + ' ' + F.inDays[0] + ' 3 ' + F.inDays[1] + '.') + '</p></div><div class="ltw-fl-cols">' +
      '<div class="ltw-fl-col"><h3 class="ltw-fl-h">' + esc(F.sounds) + '</h3><p class="ltw-dim">' + esc(F.any) + '</p><ol class="ltw-fl-sounds">' + FL.map(function (x) {
        return '<li><b>' + esc(x.t.toUpperCase()) + '</b><span class="ltw-dim ltw-fl-by">' + esc(x.k + ' ' + x.b + 'bpm') + ' ' + blurPx(x.a, W.hidden) + ' x ' + blurPx(x.c, W.hidden) + '</span>' +
          '<button type="button" class="ltw-link ltw-fl-where" data-go="vault" aria-label="' + esc('find ' + x.t + ' in the vault') + '">' + esc(F.where) + '</button></li>';
      }).join('') + '</ol></div><div class="ltw-fl-col"><h3 class="ltw-fl-h">' + esc(F.yours[f.sent ? 1 : 0]) + '</h3>';
    if (f.sent) h += '<p class="ltw-fl-mine"><b>' + esc(F.yours[0]) + '</b><span class="ltw-dim">' + esc(FL[f.sent.s].t) + '</span></p>';
    if (!form) h += '<p><button type="button" class="ltw-pill-ghost" data-act="flagain">' + esc(F.again) + '</button></p><p class="ltw-demo">' + esc(W.demoNote) + '</p>';
    else {
      h += '<form class="ltw-fl-form" data-form="flip"><div class="ltw-field"><span>' + esc(F.which) + '</span><span class="ltw-cb-hot" role="group" aria-label="' + esc(F.which) + '">' +
        FL.map(function (x, i) { var on = f.s === i; return '<button type="button" class="ltw-chip' + (on ? ' is-on' : '') + '" data-flsound="' + i + '" aria-pressed="' + on + '">' + esc(x.t) + '</button>'; }).join('') + '</span>' +
        (f.noSound ? '<p class="ltw-send-err" role="alert">' + esc(F.pickFirst) + '</p>' : '') + '</div>' +
        '<label class="ltw-field"><span>' + esc(F.name) + '</span><input type="text" maxlength="40" autocomplete="off" value="' + esc(f.name) + '" data-flname></label><p class="ltw-dim ltw-fl-hint">' + esc(F.nameHint) + '</p>' +
        '<label class="ltw-fl-file"><input type="file" accept=".mp3,.wav,audio/mpeg,audio/wav" class="ltw-file" data-flfile><span class="ltw-fl-face">' + (f.file ? blurPx(Math.min(180, 40 + f.file.length * 5), W.hidden) : esc(F.choose)) + '</span></label>' +
        '<p class="ltw-dim ltw-fl-hint">' + esc(F.kinds) + '</p>' + (f.err ? '<p class="ltw-send-err" role="alert">' + esc(f.err) + '</p>' : '') +
        '<p class="ltw-fl-go"><button type="submit" class="ltw-pill"' + (f.file ? '' : ' disabled') + '>' + esc(F.send) + '</button></p></form>';
    }
    return h + '</div></div></div>';
  }
  /* update your send (the portal's swap-file.tsx and send v2): an open new send takes a better version, the first one kept;
     a passed one is sent again as v2 from its brief. The file a visitor picks is only named, never read or sent. */
  function swapPanel() {
    var X = M.swap, w = S.sw, F = M.brief, can = !!(w.src === 'link' ? w.link.trim() : (w.file || w.zip));
    return '<div class="ltw-swap" data-swap><div class="ltw-send-src" role="group" aria-label="' + esc(F.audio) + '">' + ['upload', 'link'].map(function (k, i) { return '<button type="button" class="ltw-chip' + (w.src === k ? ' is-on' : '') + '" data-swapsrc="' + k + '" aria-pressed="' + (w.src === k) + '">' + esc(X.sources[i]) + '</button>'; }).join('') + '</div>' +
      (w.src === 'link' ? '<label class="ltw-field"><span>' + esc(X.linkLabel) + '</span><input type="url" inputmode="url" maxlength="500" placeholder="' + esc(F.linkPh) + '" value="' + esc(w.link) + '" data-swaplink></label>'
        : '<label class="ltw-dropz' + (w.file || w.zip ? ' has-file' : '') + '" data-drop="swap"><input type="file" multiple accept=".wav,.mp3,.zip" class="ltw-file" data-swapfile>' +
          (w.file || w.zip ? [w.file, w.zip].filter(Boolean).map(function (f) { return '<span class="ltw-chosen">' + ic('file') + '<b>' + esc(f) + '</b></span>'; }).join('') + '<small class="ltw-another">' + esc(F.another) + '</small>' : '<span>' + ic('down') + esc(X.drop) + '</span><small>' + esc(X.kinds) + '</small>') + '</label>') +
      (w.err ? '<p class="ltw-send-err" role="alert">' + esc(w.err) + '</p>' : '') +
      '<p class="ltw-btns"><button type="button" class="ltw-pill" data-act="swapdo"' + (can ? '' : ' disabled') + '>' + esc(w.src !== 'link' && w.zip && !w.file ? X.replace[0] : X.replace[1]) + '</button><button type="button" class="ltw-pill-ghost" data-act="swapclose">' + esc(X.cancel) + '</button></p></div>';
  }
  function takeSwap(fs) {
    var w = S.sw, bad = false, i, f;
    for (i = 0; i < fs.length; i++) { f = fs[i].name; if (/\.zip$/i.test(f)) w.zip = f; else if (/\.(mp3|wav)$/i.test(f)) w.file = f; else bad = true; }
    w.err = bad ? M.swap.typeZip : ''; paint();
  }
  function ownPart() {
    var O = M.own, o = S.own, ed = o.edit !== null ? o.rows[o.edit] : null;
    var h = '<div class="ltw-card ltw-own' + (o.jumped ? ' is-jumped' : '') + '" data-own><h3 class="ltw-own-h">' + esc(O.heading) + '</h3>' + (o.rows.length ? '<ol class="ltw-own-list">' + o.rows.map(function (r, i) {
      var d = r.date ? new Date(r.date + 'T12:00:00') : null, when = d && !isNaN(d) ? shortDate(d) : '';
      return '<li><div><p><span class="ltw-cb-typed">' + esc(r.name) + '</span></p><p class="ltw-dim">' + esc(when + (r.with ? (when ? ', ' : '') + O.with + ' ' + r.with : '')) + '</p>' +
        (r.link ? '<p class="ltw-dim ltw-own-link">' + esc(r.link.replace(/^https?:\/\//, '').slice(0, 40)) + ' ›</p>' : '') + '</div><button type="button" class="ltw-link" data-ownedit="' + i + '">' + esc(O.edit) + '</button></li>';
    }).join('') + '</ol>' : '<p class="ltw-dim">' + esc(O.empty) + '</p>');
    if (!o.open) return h + '<p class="ltw-own-add"><button type="button" class="ltw-pill-ghost" data-act="ownadd">' + esc(O.add) + '</button></p></div>';
    var today = new Date(), iso = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
    return h + '<form class="ltw-send ltw-own-form" data-form="own" novalidate><p class="ltw-send-h">' + esc(ed ? O.editTitle : O.add) + '</p>' +
      '<label class="ltw-field"><span>' + esc(O.name) + '</span><input type="text" maxlength="100" autocomplete="off" value="' + esc(ed ? ed.name : '') + '" data-ownname></label>' +
      '<label class="ltw-field"><span>' + esc(O.madeWith) + '</span><input type="text" maxlength="100" autocomplete="off" value="' + esc(ed ? ed.with : '') + '" data-ownwith></label>' +
      '<label class="ltw-field"><span>' + esc(O.link) + '</span><input type="url" inputmode="url" maxlength="500" placeholder="' + esc(O.linkPh) + '" value="' + esc(ed ? ed.link : '') + '" data-ownlink></label>' +
      '<label class="ltw-field"><span>' + esc(O.date) + '</span><input type="date" value="' + esc(ed ? ed.date : iso) + '" data-owndate></label>' +
      (o.err ? '<p class="ltw-send-err" role="alert">' + esc(o.err) + '</p>' : '') +
      '<p class="ltw-btns"><button type="submit" class="ltw-pill">' + esc(O.save) + '</button><button type="button" class="ltw-pill-ghost" data-act="ownclose">' + esc(O.cancel) + '</button><span class="ltw-demo">' + esc(W.demoNote) + '</span></p></form></div>';
  }
  /* contacts (the portal's /contacts): the stage chips with their counts, a tag pick, then the people, every name a blur bar */
  var CT_PEOPLE = [{ w: 96, st: 1, tags: ['a&r', 'r&b'], sent: -12, due: true }, { w: 74, st: 0, tags: ['pop'], sent: null }, { w: 110, st: 2, tags: ['a&r'], sent: -5, due: true }, { w: 64, st: 1, tags: [], sent: -9 }, { w: 88, st: 3, tags: ['r&b'], sent: -30 }];
  function pContacts() {
    var C = M.contacts, c = S.ct, tags = [];
    CT_PEOPLE.forEach(function (p) { p.tags.forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });
    var chips = [{ v: 'all', l: C.everyone, n: CT_PEOPLE.length }].concat(C.stages.map(function (l, i) { return { v: String(i), l: l, n: CT_PEOPLE.filter(function (p) { return p.st === i; }).length }; }), [{ v: 'due', l: C.due, n: CT_PEOPLE.filter(function (p) { return p.due; }).length }]);
    var list = CT_PEOPLE.filter(function (p) { return (c.show === 'all' || (c.show === 'due' ? p.due : String(p.st) === c.show)) && (!c.tag || p.tags.indexOf(c.tag) > -1); });
    return '<h2 class="ltw-big">' + esc(C.title) + '</h2><p class="ltw-sub">' + esc(C.lead) + '</p><div class="ltw-card ltw-ct">' +
      '<div class="ltw-ct-bar"><span class="ltw-cb-hot" role="group" aria-label="contact stage">' + chips.map(function (x) { var on = c.show === x.v; return '<button type="button" class="ltw-chip' + (on ? ' is-on' : '') + '" data-ctshow="' + x.v + '" aria-pressed="' + on + '">' + esc(x.l) + (x.n ? ' <i>' + x.n + '</i>' : '') + '</button>'; }).join('') + '</span>' +
      '<label class="ltw-ct-tag"><span>' + esc(C.tag[0]) + '</span><select data-cttag aria-label="' + esc(C.tag[0]) + '"><option value="">' + esc(C.anyTag) + '</option>' + tags.map(function (t) { return '<option' + (c.tag === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></label></div>' +
      (list.length ? '<div class="ltw-ct-list" role="list">' + list.map(function (p) {
        return '<div class="ltw-ct-row" role="listitem"><span class="ltw-ct-name">' + blurPx(p.w, W.hidden) + '</span><span class="ltw-tag ltw-ct-st' + (p.st === 3 ? ' is-closed' : '') + '">' + esc(C.stages[p.st]) + '</span>' + (p.tags.length ? '<span class="ltw-ct-chips">' + p.tags.map(function (t) { return '<span class="ltw-tag">' + esc(t) + '</span>'; }).join('') + '</span>' : '') +
          '<span class="ltw-dim ltw-ct-when">' + esc(p.sent === null ? C.noSends : C.lastSent + ' ' + shortDate(day(p.sent))) + '</span></div>';
      }).join('') + '</div>' : '<p class="ltw-dim ltw-ct-none">' + esc(c.show === 'due' ? C.nobodyDue : C.nobody) + '</p>') +
      '<p class="ltw-btns ltw-ct-acts">' + demoBtn(C.add, true) + demoBtn(C.import) + '</p></div>';
  }
  /* ideas (the portal's /ideas): post an idea, filter by kind, +1 someone else's. Made-up ideas from blurred members; nothing is posted */
  var IDEAS = [{ t: 'a pack of soft rhodes loops', c: 2, st: 'planned', v: 4, w: 62 }, { t: 'a monthly flip challenge', c: 0, st: 'building', v: 3, w: 70 }, { t: 'loop packs sorted by key', c: 3, v: 2, w: 58 },
    { t: 'a free drum kit for the room', c: 0, v: 1, w: 66 }, { t: 'one-shots from old records', c: 2, v: 1, w: 54 }];
  function pIdeas() {
    var I = M.ideas, x = S.idx; if (!x.rows) x.rows = IDEAS.map(function (r) { return { t: r.t, c: r.c, st: r.st, v: r.v, w: r.w, me: false, mine: false }; });
    var counts = I.cats.map(function (k, i) { return x.rows.filter(function (r) { return r.c === i; }).length; }), list = x.rows.filter(function (r) { return x.cat < 0 || r.c === x.cat; });
    return '<h2 class="ltw-big">' + esc(I.title) + '</h2><p class="ltw-sub">' + esc(I.dek) + '</p>' +
      '<form class="ltw-card ltw-ix-form" data-form="idea"><label class="ltw-field"><span>' + esc(I.idea) + '</span><span class="ltw-ix-row"><input type="text" maxlength="120" autocomplete="off" value="' + esc(x.q) + '" data-idea><button type="submit" class="ltw-pill">' + esc(I.post) + '</button></span></label></form>' +
      '<div class="ltw-card ltw-ix"><span class="ltw-cb-hot" role="group" aria-label="filter">' + [-1].concat(I.cats.map(function (k, i) { return i; })).map(function (i) { var on = x.cat === i; return '<button type="button" class="ltw-chip' + (on ? ' is-on' : '') + '" data-ixcat="' + i + '" aria-pressed="' + on + '">' + esc(i < 0 ? I.all : I.cats[i]) + ' <i>' + (i < 0 ? x.rows.length : counts[i]) + '</i></button>'; }).join('') + '</span>' +
      '<ul class="ltw-ix-list">' + list.map(function (r) {
        var j = x.rows.indexOf(r);
        return '<li><div><p class="ltw-ix-t">' + (r.mine ? '<span class="ltw-cb-typed">' + esc(r.t) + '</span>' : esc(r.t)) + '</p><p class="ltw-dim ltw-ix-meta">' + (r.st ? '<span class="ltw-tag ltw-ix-st">' + esc(I.status[r.st]) + '</span>' : '') + '<span>' + esc(I.cats[r.c]) + '</span><span>·</span>' + (r.mine ? '<span>' + esc(I.own) + '</span>' : blurPx(r.w, W.memberHidden)) +
          (r.v ? '<span>·</span><span>' + esc(r.v + ' ' + (r.v === 1 ? I.votes[0] : I.votes[1])) + '</span>' : '') + '</p></div>' +
          (r.mine ? '' : '<button type="button" class="ltw-pill-ghost ltw-ix-vote" data-ixvote="' + j + '" aria-pressed="' + r.me + '">' + esc(r.me ? I.voted : I.vote) + '</button>') + '</li>';
      }).join('') + '</ul></div>';
  }
  function pSubs() {
    var n = S.sent.length + 1;
    if (!S.subOpen) S.subOpen = S.sent.length ? 'n0' : 'ex';
    var open = S.subOpen, det;
    if (open !== 'ex') {
      var x = S.sent[+open.slice(1)] || S.sent[0];
      var X = M.swap, xi = Math.max(0, S.sent.indexOf(x));
      det = '<p class="ltw-dim">#' + (2 + S.sent.length - xi) + ', ' + esc(W.submitted) + ' ' + esc(shortDate(day(0))) + '</p>' + (x.rev ? '<p class="ltw-dim">' + esc('v' + x.rev + ' ' + X.of + ' #2') + '</p>' : '') + '<p class="ltw-dt">' + esc(x.title) + '</p><p class="ltw-fname">' + esc(x.file) + ' ›' + (x.stems ? ' <span class="ltw-dim">' + esc(X.stems) + '</span>' : '') + '</p>' +
        (x.replaced ? '<p class="ltw-dim ltw-swap-done">' + esc(X.replaced + ' ' + dm(0).toLowerCase() + ', ' + X.kept) + '</p>' : '') +
        (S.sw.at === xi ? swapPanel() : '<p class="ltw-swap-open"><button type="button" class="ltw-pill-ghost" data-swapopen="' + xi + '">' + esc(X.open) + '</button></p>') +
        '<ol class="ltw-tl"><li class="is-on"><b>' + esc(W.stNew) + '</b><span>' + esc(W.justNow) + '</span></li><li><b>' + esc(W.listened) + '</b><span class="ltw-dim">' + esc(W.yourSendNote) + '</span></li></ol>' +
        '<p class="ltw-dim ltw-after"><span class="ltw-ink">' + esc(X.now) + ': </span>' + esc(X.queue) + '</p><p class="ltw-demo">' + esc(W.demoNote) + '</p>';
    } else {
      det = '<p class="ltw-dim">#2, ' + esc(W.submitted) + ' ' + esc(shortDate(day(-5))) + '</p><p class="ltw-dt">' + esc(EX.title) + '</p><p class="ltw-fname">' + esc(EX.file) + ' ›</p><p>' + esc(W.myNoteBelow) + '</p>' +
        '<ol class="ltw-tl"><li class="is-on"><b>' + esc(W.stNew) + '</b><span>' + esc(shortDate(day(-5))) + '</span><span>' + esc(W.listened + ' ' + shortDate(day(-4))) + '</span></li><li class="is-on"><b>' + esc(W.stPassed) + '</b><span>' + esc(shortDate(day(-3))) + '</span><div class="ltw-note"><b>' + esc(W.myNote) + '</b><p>' + esc(W.demoNoteText) + '</p></div></li></ol>';
      var v2 = -1; S.sent.forEach(function (y, i) { if (y.rev && v2 < 0) v2 = i; });
      det += v2 > -1 ? '<p class="ltw-after"><button type="button" class="ltw-link" data-sub="n' + v2 + '">' + esc('v2 ' + M.swap.sent + ' ' + shortDate(day(0))) + ' <span aria-hidden="true">›</span></button></p>'
        : '<p class="ltw-after"><button type="button" class="ltw-pill-ghost" data-act="sendv2">' + esc(M.swap.send + '2') + '</button></p>';
    }
    return '<div class="ltw-subshead"><div><h2 class="ltw-big">' + esc(W.subsTitle) + '</h2><p>' + esc(W.subsSub) + '</p><p class="ltw-own-jump"><button type="button" class="ltw-link" data-act="ownjump">' + esc(M.own.jump) + ' <span aria-hidden="true">↓</span></button></p></div><div class="ltw-heatcard"><p><b>' + esc(W.yourSubs) + '</b></p><p class="ltw-dim"><b>' + n + ' ' + esc(n === 1 ? W.submission : W.submissions) + '</b> ' + esc(W.overWeeks) + '</p>' + heat() + '</div></div>' +
      '<div class="ltw-subsbody">' + subRows(false) + '<div class="ltw-subdet">' + det + '</div></div>' + ownPart();
  }
  function soundRows() {
    var q = S.q.trim().toLowerCase(), t = parseInt(S.tempo, 10);
    var list = SOUNDS.filter(function (s) { return (S.kind === 'all' || s.kind === S.kind) && (!q || (s.title + ' ' + s.kit + ' ' + s.bpm).indexOf(q) > -1); });
    if (t > 40 && t < 220) list = list.slice().sort(function (a, b) { return Math.abs(a.bpm - t) - Math.abs(b.bpm - t); });
    if (!list.length) return '<p class="ltw-dim ltw-empty">' + esc(W.nothingFound) + '</p>';
    return '<ul class="ltw-sounds">' + list.map(function (s) {
      var on = S.playing === s.id, near = t > 40 && Math.abs(s.bpm - t) <= 5;
      return '<li class="ltw-sound' + (on ? ' is-on' : '') + (near ? ' is-near' : '') + '"><button type="button" class="ltw-sp" data-play="' + s.id + '" aria-label="' + esc((on && S.state === 'playing' ? W.pause : W.play) + ' ' + s.title) + '">' + (on && S.state === 'loading' ? '<span class="ltw-spin"></span>' : ic(on && S.state === 'playing' ? 'pause' : 'play')) + '</button>' +
        '<span class="ltw-sname"><b>' + esc(s.title) + '</b>' + (s.fresh ? '<sup>' + esc(W.newTag) + '</sup>' : '') + '<small class="ltw-dim">' + esc(s.kit) + '</small></span><span class="ltw-sbpm">' + s.bpm + ' ' + esc(W.bpm) + '</span><span class="ltw-dim ltw-skind">' + esc(s.kind) + '</span><span class="ltw-dim ltw-skit">' + esc(s.kit) + '</span>' +
        '<button type="button" class="ltw-ib" data-like="' + s.id + '" aria-label="like ' + esc(s.title) + '" aria-pressed="' + !!S.crate['l' + s.id] + '">' + ic('heart') + '</button><button type="button" class="ltw-crate" data-crate="' + s.id + '" aria-pressed="' + !!S.crate[s.id] + '">' + (S.crate[s.id] ? esc(W.inCrate) : '+ ' + esc(W.crate)) + '</button><button type="button" class="ltw-ib" data-pull aria-label="pull ' + esc(s.title) + '">' + ic('down') + '</button></li>';
    }).join('') + '</ul>';
  }
  function pVault() {
    return '<div class="ltw-vault"><h2 class="ltw-player-h">' + esc(W.playerTitle) + '</h2><p class="ltw-player-sub">' + esc(W.playerSub) + '</p>' +
      '<div class="ltw-vsearch"><label class="ltw-vq">' + ic('find') + '<input type="search" placeholder="' + esc(W.searchVault) + '" aria-label="' + esc(W.searchVault) + '" value="' + esc(S.q) + '" data-vq></label><span class="ltw-kinds" role="group">' +
      W.kinds.map(function (k) { return '<button type="button" class="ltw-chip' + (S.kind === k ? ' is-on' : '') + '" data-kind="' + k + '" aria-pressed="' + (S.kind === k) + '">' + esc(k) + '</button>'; }).join('') + '</span></div>' +
      '<p class="ltw-vfilters ltw-dim"><span>' + esc(W.bpm) + ' ⌄</span><span>' + esc(M.flip.moodHeld[0]) + ' <span class="ltw-soon">' + esc(M.flip.moodHeld[1]) + '</span></span><span>' + esc(W.sortBy) + ' <b>' + esc(W.newest) + '</b> ⌄</span></p>' +
      '<div class="ltw-vtempo"><label class="ltw-tempo"><span class="ltw-dim">' + esc(W.yourTempo) + '</span><input type="text" inputmode="numeric" maxlength="3" value="' + esc(S.tempo) + '" data-tempo aria-label="' + esc(W.yourTempo) + '"><span class="ltw-dim">' + esc(W.bpm) + '</span></label>' +
      '<button type="button" class="ltw-link ltw-vflip" data-go="flip">' + esc(M.flip.vaultLink) + ' <span aria-hidden="true">›</span></button></div>' +
      '<div data-ltw-rows>' + soundRows() + '</div><p class="ltw-dim ltw-vnote">' + esc(W.previewsFrom) + '</p></div>';
  }
  function pKits() {
    return '<h2 class="ltw-big">' + esc(W.kitsTitle) + '</h2><p class="ltw-sub">' + esc(W.kitsCardSub) + '</p><div class="ltw-kits">' + KITS.map(function (k) {
      return '<div class="ltw-kit"><img src="' + k.cover + '" alt="' + esc(k.name) + ' cover" loading="lazy" decoding="async" width="160" height="160"><p><b>' + esc(k.name) + '</b><span class="ltw-dim">' + esc(k.meta) + '</span></p>' + (k.pl ? '<button type="button" class="ltw-pill-ghost" data-go="vault">' + esc(W.kitPreviews) + '</button>' : '') + '</div>';
    }).join('') + '</div>';
  }
  function pMentor() {
    return '<h2 class="ltw-big">' + esc(W.mentorTitle) + '</h2><p class="ltw-sub">' + esc(W.mentorCardSub) + '</p><div class="ltw-list">' + row(W.blueprint, '18 ' + W.modules, 'class') + row(W.psychology, '16 ' + W.modules, 'psy') + '</div>';
  }
  /* class two (17 Dec: its row opened nothing). The mentorship page's own list of its 16 modules, numbered the portal's way.
     They are read in the portal, so here they are a list to read, not buttons */
  function pPsy() {
    var Y = M.psy;
    return '<button type="button" class="ltw-back" data-go="mentor">' + ic('back') + esc(lab('mentorship')) + '</button><p class="ltw-dim ltw-cls-kick">' + esc(Y.kicker[0] + ' ' + Y.modules.length + ' ' + Y.kicker[1]) + '</p><h2 class="ltw-big">' + esc(Y.title) + '</h2>' +
      '<ol class="ltw-list ltw-psy">' + Y.modules.map(function (m, i) { return '<li class="ltw-row"><span><span class="ltw-dim ltw-psy-n">' + ('0' + (i + 1)).slice(-2) + '</span>' + esc(m) + '</span></li>'; }).join('') + '</ol>';
  }
  /* a class video (the portal's module-player.tsx with its chapters and captions): his module's chapter titles at their times and
     its length, from the portal's own files. There is no video here and no caption words: the frame is a still, a caption is a
     blur bar, and play only runs the clock so the chapters light as it passes them */
  var clsTimer = null;
  function clsClock(n) { n = Math.max(0, Math.floor(n)); var h = Math.floor(n / 3600), m = Math.floor(n / 60) % 60, x = ('0' + n % 60).slice(-2); return h ? h + ':' + ('0' + m).slice(-2) + ':' + x : m + ':' + x; }
  function clsNow() { var C = M.cls.chapters, i = 0; for (var k = 0; k < C.length; k++) if (C[k].at <= S.cls.at) i = k; return i; }
  function clsStop() { if (clsTimer) { clearInterval(clsTimer); clsTimer = null; } S.cls.on = false; }
  function clsTick() {
    var C = M.cls, c = S.cls; c.at += 1; if (c.at >= C.length) { c.at = C.length; clsStop(); return paint(); }
    var tm = mount.querySelector('[data-cls-time]'), fl = mount.querySelector('[data-cls-fill]'), now = clsNow();
    if (tm) tm.textContent = clsClock(c.at) + ' / ' + clsClock(C.length);
    if (fl) fl.style.width = (c.at / C.length * 100).toFixed(2) + '%';
    var rows = mount.querySelectorAll('[data-clsch]'); for (var i = 0; i < rows.length; i++) { if (+rows[i].getAttribute('data-clsch') === now) rows[i].setAttribute('aria-current', 'true'); else rows[i].removeAttribute('aria-current'); }
  }
  function pClass() {
    var C = M.cls, c = S.cls, now = clsNow(), pct = (c.at / C.length * 100).toFixed(2), q = c.q.trim().toLowerCase();
    var h = '<button type="button" class="ltw-back" data-go="mentor">' + ic('back') + esc(lab('mentorship')) + '</button><p class="ltw-dim ltw-cls-kick">' + esc(W.blueprint) + '</p><h2 class="ltw-big">' + esc(C.title) + '</h2>' +
      '<div class="ltw-cls-player"><div class="ltw-cls-frame">' + (c.on ? '' : '<button type="button" class="ltw-cls-big" data-act="clsplay" aria-label="' + esc(W.play) + '">' + ic('play') + '</button>') +
      (c.cap && c.at > 0 ? '<p class="ltw-cls-cap">' + blurPx(230, W.hidden) + '</p>' : '') + '</div>' +
      '<div class="ltw-cls-bar"><button type="button" class="ltw-ib ltw-cls-ctl" data-act="clsplay" aria-label="' + esc(c.on ? W.pause : W.play) + '">' + ic(c.on ? 'pause' : 'play') + '</button>' +
      '<span class="ltw-cls-scrub" aria-hidden="true"><span class="ltw-cls-fill" style="width:' + pct + '%" data-cls-fill></span>' + C.chapters.map(function (x) { return x.at > 0 ? '<i style="left:' + (x.at / C.length * 100).toFixed(2) + '%"></i>' : ''; }).join('') + '</span>' +
      '<span class="ltw-cls-time" data-cls-time>' + esc(clsClock(c.at) + ' / ' + clsClock(C.length)) + '</span>' +
      '<button type="button" class="ltw-cls-cc' + (c.cap ? ' is-on' : '') + '" data-act="clscap" aria-label="' + esc(C.captions) + '" aria-pressed="' + c.cap + '"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M10.6 10.3a2.1 2.1 0 1 0 0 3.4M16.6 10.3a2.1 2.1 0 1 0 0 3.4"/></svg></button></div></div>' +
      '<div class="ltw-cls-tabs" role="tablist" aria-label="this video">' + C.tabs.map(function (t) { var on = c.tab === t; return '<button type="button" role="tab" class="ltw-chip' + (on ? ' is-on' : '') + '" data-clstab="' + t + '" aria-selected="' + on + '">' + esc(t) + '</button>'; }).join('') + '</div>';
    if (c.tab === C.tabs[0]) {
      h += '<ol class="ltw-cls-ch" role="tabpanel">' + C.chapters.map(function (x, i) {
        return '<li><button type="button" class="ltw-cls-row" data-clsch="' + i + '"' + (i === now ? ' aria-current="true"' : '') + '><span class="ltw-dim">' + esc(clsClock(x.at)) + '</span><span>' + esc(x.title) + '</span></button></li>';
      }).join('') + '</ol>';
    } else {
      var list = C.chapters.filter(function (x) { return !q || x.title.toLowerCase().indexOf(q) > -1; });
      h += '<div class="ltw-cls-tr" role="tabpanel"><label class="ltw-vq">' + ic('find') + '<input type="search" placeholder="' + esc(C.search) + '" aria-label="' + esc(C.search) + '" value="' + esc(c.q) + '" data-clsq></label>' +
        '<div data-cls-lines>' + clsLines(list) + '</div></div>';
    }
    return h;
  }
  function clsLines(list) {
    return list.length ? list.map(function (x) { return '<div class="ltw-cls-line"><button type="button" class="ltw-link" data-clsch="' + M.cls.chapters.indexOf(x) + '">' + esc(clsClock(x.at)) + '</button><p><b>' + esc(x.title) + '</b>' + blurPx(200 + (x.at % 7) * 12, W.hidden) + blurPx(150 + (x.at % 5) * 14, W.hidden) + '</p></div>'; }).join('')
      : '<p class="ltw-dim ltw-empty">' + esc(W.nothingFound) + '</p>';
  }
  /* ---------- 6 Dec, all of it: business with its own side menu, the room's member tools, sends and follow-ups on your day, guides.
     Every word here is the portal's own (PORTAL.more, copied by test/demo-portal-words.cjs). The rows are made up: names are blur
     bars, the amounts are round made-up numbers, nothing is his and nothing is a member's. ---------- */
  var M = PORTAL.more;
  function dm(n) { var d = day(n); return d.getDate() + ' ' + MONS[d.getMonth()].slice(0, 3); }
  function dmy(n) { return dm(n) + ' ' + day(n).getFullYear(); }
  function demoBtn(label, ink) { return '<button type="button" class="' + (ink ? 'ltw-pill' : 'ltw-pill-ghost') + '" data-act="demo">' + esc(label) + '</button>'; }
  function demoLink(label) { return '<button type="button" class="ltw-link" data-act="demo">' + esc(label) + '</button>'; }
  function pickChips(key, list) { return '<span class="ltw-cb-hot" role="group">' + list.map(function (k, i) { var on = String(S.pick[key]) === String(i); return '<button type="button" class="ltw-chip' + (on ? ' is-on' : '') + '" data-pick="' + key + ':' + i + '" aria-pressed="' + on + '">' + esc(k) + '</button>'; }).join('') + '</span>'; }
  function bzKey() { return S.page === 'business' ? 'invoices' : S.page.indexOf('bz-') === 0 ? S.page.slice(3) : null; }
  function bzSidebar() {
    var Z = M.bz, cur = bzKey();
    function item(k) { var on = cur === k; return '<button type="button" class="ltw-navi' + (on ? ' is-on' : '') + '" data-go="bz-' + k + '"' + (on ? ' aria-current="page"' : '') + '><i class="ltw-noic" aria-hidden="true"></i><span>' + esc(Z.menu[k]) + '</span></button>'; }
    function grp(k) { return '<p class="ltw-group">' + esc(Z.groups[k]) + '</p>'; }
    return '<button type="button" class="ltw-navi ltw-navi-back" data-go="home">' + ic('home') + '<span>' + esc(Z.back) + '</span></button>' +
      grp('money') + item('invoices') + grp('people') + item('clients') + item('contacts') + grp('songs') + item('placements') + item('splits') + '<span class="ltw-navgap" aria-hidden="true"></span>' + item('settings');
  }
  function bzHead(z, right) { return '<div class="ltw-bz-head"><div><h2 class="ltw-big">' + esc(z.title) + '.</h2><p class="ltw-sub">' + esc(z.line) + '</p></div>' + (right ? '<div class="ltw-bz-acts">' + right + '</div>' : '') + '</div>'; }
  function bzChips(list, cur, attr, counts) { return '<span class="ltw-bz-chips" role="group">' + list.map(function (k, i) { return '<button type="button" class="ltw-chip' + (cur === k ? ' is-on' : '') + '" ' + attr + '="' + esc(k) + '" aria-pressed="' + (cur === k) + '">' + esc(k) + (counts ? ' <i>' + counts[i] + '</i>' : '') + '</button>'; }).join('') + '</span>'; }
  var BZ_INV = [
    { c: 92, f: 'two beats', amt: '$300.00', st: 'unpaid', due: 6, no: '0003' },
    { c: 70, f: 'custom beat', amt: '$900.00', st: 'paid', due: -4, no: '0002' },
    { c: 108, f: 'mix', amt: '$150.00', st: 'draft', due: 0, no: '' }
  ];
  function pBz() {
    var Z = M.bz, k = bzKey(), B = S.bz, z = Z[k], h;
    function name(w) { return '<span class="ltw-bz-name">' + blurPx(w, W.hidden) + '</span>'; }
    if (k === 'clients') {
      return bzHead(z, demoBtn(z.add, true)) + '<p class="ltw-bz-meta ltw-dim"><span>3 ' + esc(z.count[1]) + '</span><span>' + esc(z.recent) + '</span></p><div class="ltw-bz-list">' +
        [84, 112, 66].map(function (w) { return '<div class="ltw-bz-row">' + name(w) + '<span class="ltw-btns">' + demoBtn(z.invoice) + demoBtn(z.edit) + '</span></div>'; }).join('') + '</div>';
    }
    if (k === 'contacts') {
      return bzHead(z, demoBtn(z.add, true) + demoBtn(z.bring)) + '<h3 class="ltw-h3">' + esc(z.list) + '</h3><div class="ltw-bz-bar"><span class="ltw-bz-chips"><button type="button" class="ltw-chip' + (B.due ? ' is-on' : '') + '" data-act="bzdue" aria-pressed="' + B.due + '">' + esc(z.due) + '</button><span class="ltw-chip ltw-bz-static">' + esc(z.anyTag) + '</span></span></div><div class="ltw-bz-list">' +
        (B.due ? [96] : [96, 70, 118]).map(function (w) { return '<div class="ltw-bz-row">' + name(w) + '<span class="ltw-dim">' + esc(z.none) + '</span></div>'; }).join('') + '</div>';
    }
    if (k === 'placements') {
      var st = B.tab === z.chips[1];
      return bzHead(z) + '<div class="ltw-bz-bar">' + bzChips(z.chips, B.tab, 'data-bzt') + '<span class="ltw-bz-acts">' + demoBtn(st ? z.addStatement : z.addSong, true) + '</span></div>' +
        (st ? '<p class="ltw-bz-lead">' + esc(z.noStatements) + '</p>' : '<div class="ltw-card ltw-bz-card"><div class="ltw-bz-cardh">' + name(132) + demoLink(z.edit) + '</div><p class="ltw-bz-under">' + blurPx(86, W.nameHidden) + '</p><p class="ltw-bz-stages">' +
          z.stages.map(function (s, i) { return '<span class="ltw-tag' + (i < 2 ? ' is-on' : '') + '">' + esc(s) + '</span>'; }).join('') + '</p></div>');
    }
    if (k === 'splits') {
      var person = function (who) { return '<div class="ltw-bz-person"><p><b>' + who + '</b> · 50%</p><p class="ltw-dim">' + esc(z.role) + '</p><p class="ltw-dim">' + esc(z.notYet) + '</p></div>'; };
      return bzHead(z) + '<div class="ltw-bz-bar"><p>' + esc(z.lead) + '</p><span class="ltw-bz-acts">' + demoBtn(z.add, true) + '</span></div><div class="ltw-card ltw-bz-card"><div class="ltw-bz-cardh">' + name(132) + demoLink(z.edit) + '</div>' +
        '<p class="ltw-dim ltw-bz-under">' + esc(z.version + ' 1 · ' + z.draft + ' · 0 ' + z.of[0] + ' 2 ' + z.of[1]) + '</p>' + person(esc(PORTAL.boards.you)) + person(blurPx(74, W.hidden)) +
        '<p class="ltw-bz-total"><b>' + esc(z.total) + '</b></p><p class="ltw-btns">' + demoBtn(z.publish, true) + demoLink(z.history) + '</p></div>';
    }
    if (k === 'settings') {
      var widths = B.set === 1 ? [120, 90, 160] : [150, 110, 190, 90, 130, 170];
      return bzHead(z) + '<div class="ltw-bz-bar">' + bzChips(z.chips, z.chips[B.set], 'data-bzs') + '</div><div class="ltw-bz-set"><div class="ltw-bz-fields">' +
        widths.map(function (w) { return '<p class="ltw-bz-field"><span>' + blurPx(46, W.hidden) + '</span><span class="ltw-bz-in">' + blurPx(w, W.hidden) + '</span></p>'; }).join('') +
        '</div><div class="ltw-bz-preview"><div class="ltw-card"><p>' + blurPx(60, W.hidden) + '</p><p>' + blurPx(150, W.hidden) + '</p><p>' + blurPx(104, W.hidden) + '</p></div><p class="ltw-dim">' + esc(z.heads) + '</p></div></div>';
    }
    z = Z.invoices;
    var rows = BZ_INV.filter(function (r) { return B.filter === 'all' || r.st === B.filter; });
    var counts = z.filters.map(function (f) { return BZ_INV.filter(function (r) { return f === 'all' || r.st === f; }).length; });
    h = bzHead(z) + '<div class="ltw-bz-bar">' + bzChips(z.filters, B.filter, 'data-bzf', counts) + '<span class="ltw-bz-acts"><button type="button" class="ltw-pill-ghost" data-act="bzhide" aria-pressed="' + B.hidden + '">' + esc(B.hidden ? z.show : z.hide) + '</button>' + demoBtn(z.add, true) + '</span></div>';
    if (!rows.length) return h + '<p class="ltw-dim ltw-bz-lead">' + esc(z.none.replace('{filter}', B.filter)) + '</p>';
    return h + '<div class="ltw-bz-table" role="table"><div class="ltw-bz-tr ltw-bz-th" role="row">' + z.cols.map(function (c) { return '<span role="columnheader">' + esc(c) + '</span>'; }).join('') + '</div>' +
      rows.map(function (r) {
        var pay = r.st === 'paid' ? z.paid + ' ' + dm(r.due) : r.st === 'draft' ? '' : z.onePay + ' · ' + z.due[0] + ' ' + dm(r.due);
        return '<div class="ltw-bz-tr" role="row"><span role="cell">' + blurPx(r.c, W.hidden) + '</span><span role="cell">' + esc(r.f) + '</span><span role="cell" class="ltw-bz-amt">' + (B.hidden ? blurPx(48, W.amountHidden) : esc(r.amt)) + '</span><span role="cell" class="ltw-dim">' + esc(pay) + '</span><span role="cell" class="ltw-dim">' + esc(r.no) + '</span><span role="cell"><span class="ltw-tag ltw-bz-st ltw-bz-st-' + r.st + '">' + esc(r.st) + '</span></span></div>';
      }).join('') + '</div>';
  }
  /* the room: the door, the channels, then the member tools: wins from the room, share a win, the producer directory, collab split drafts */
  var RM_DIR = [{ w: 78, r: 0, g: 0, o: 0 }, { w: 96, r: 0, g: 1, o: 1 }, { w: 64, r: 1, g: 0, o: 1 }, { w: 88, r: 0, g: 1, o: 0 }];
  function pRoom() {
    var Rm = M.room, H = Rm.hints, R = S.room, you = esc(PORTAL.boards.you);
    function term(s, i) { return esc(s.split(', ')[i]); }
    function cardH(t) { return '<p class="ltw-rm-h">' + esc(t) + '</p>'; }
    var h = '<h2 class="ltw-big">' + esc(Rm.title) + '</h2><p class="ltw-sub">' + esc(Rm.blurb) + '</p>' +
      '<div class="ltw-card ltw-rm-card"><p class="ltw-btns ltw-rm-door">' + demoBtn(Rm.door, true) + '</p><p class="ltw-dim ltw-rm-line">' + esc(Rm.doorLine) + '</p>' +
      Rm.channels.map(function (c) { return '<p class="ltw-row ltw-plain"><span>' + esc(c[0]) + '</span><span class="ltw-dim">' + esc(c[1]) + '</span></p>'; }).join('') + '</div>' +
      '<p class="ltw-rm-flip"><button type="button" class="ltw-link" data-go="flip">' + esc(M.flip.link) + '</button></p>';
    h += '<div class="ltw-card ltw-rm-card">' + cardH(Rm.wins) + (R.win ? '<p class="ltw-row ltw-plain"><span>' + esc(Rm.winFirst) + '</span><span class="ltw-dim">' + esc(dmy(0)) + '</span></p>' : '') + '<p class="ltw-row ltw-plain"><span>' + esc(Rm.winFirst) + '</span><span class="ltw-dim">' + esc(dmy(-2)) + '</span></p></div>';
    h += '<div class="ltw-card ltw-rm-card">' + cardH(Rm.share) + '<p class="ltw-rm-line">' + esc(Rm.shareLine) + '</p><button type="button" class="ltw-rm-tickrow" data-act="win" aria-pressed="' + R.win + '"><span class="ltw-tick' + (R.win ? ' is-done' : '') + '">' + ic('check') + '</span><span>' + esc(Rm.winFirst) + '</span></button></div>';
    h += '<div class="ltw-card ltw-rm-card">' + cardH(Rm.dir) + '<p class="ltw-rm-find"><b>' + esc(Rm.find) + '</b><span class="ltw-dim">' + RM_DIR.length + ' ' + esc(Rm.listings[1]) + '</span></p>' +
      RM_DIR.map(function (p, i) {
        return '<div class="ltw-rm-row"><span class="ltw-rm-who">' + blurPx(p.w, W.memberHidden) + '</span><span class="ltw-rm-tags"><span class="ltw-tag ltw-rm-tint">' + term(H.role, p.r) + '</span><span class="ltw-tag">' + term(H.genre, p.g) + '</span><span class="ltw-dim">' + esc(Rm.openTo) + '</span><span class="ltw-tag">' + term(H.openTo, p.o) + '</span></span>' +
          '<button type="button" class="ltw-link ltw-rm-act" data-draft="' + i + '">' + esc(Rm.start) + ' ' + blurPx(Math.round(p.w * .6), W.memberHidden) + '</button></div>';
      }).join('') + '</div>';
    h += '<div class="ltw-card ltw-rm-card" data-rm-drafts>' + cardH(Rm.drafts);
    if (!R.drafts.length && R.open === null) h += '<p class="ltw-rm-line">' + esc(Rm.choose) + '</p>';
    h += R.drafts.map(function (d, j) {
      return '<div class="ltw-rm-draft"><div><p><span class="ltw-cb-typed">' + esc(d.title) + '</span> <span class="ltw-tag">' + esc(Rm.tag) + '</span></p><p class="ltw-dim ltw-rm-names">' + you + ' + ' + blurPx(RM_DIR[d.p].w, W.memberHidden) + '</p>' +
        '<p class="ltw-dim">' + esc(Rm.kinds[0]) + ' ' + d.song + '% / ' + (100 - d.song) + '% · ' + esc(Rm.kinds[1]) + ' ' + d.master + '% / ' + (100 - d.master) + '%</p></div><span class="ltw-dim ltw-rm-day">' + esc(dmy(0)) + '</span><button type="button" class="ltw-pill-ghost" data-draftedit="' + j + '">' + esc(Rm.open) + '</button></div>';
    }).join('');
    if (R.open !== null) {
      var ed = R.edit !== null ? R.drafts[R.edit] : null;
      h += '<form class="ltw-send ltw-cb-form" data-form="draft"><label class="ltw-field"><span>' + esc(Rm.project) + '</span><input type="text" maxlength="100" autocomplete="off" value="' + esc(ed ? ed.title : '') + '" data-drafttitle></label>' +
        '<p class="ltw-rm-with">' + esc(Rm.withWord) + ' ' + blurPx(RM_DIR[R.open].w, W.memberHidden) + '. ' + esc(Rm.priv) + '</p>' +
        Rm.shares.map(function (lab, i) { return '<label class="ltw-field"><span>' + esc(lab) + '</span><input type="number" min="0" max="100" step="1" value="' + (ed ? (i ? ed.master : ed.song) : 50) + '" data-draftshare="' + i + '"></label>'; }).join('') +
        '<p class="ltw-btns"><button type="submit" class="ltw-pill">' + esc(Rm.save) + '</button><button type="button" class="ltw-pill-ghost" data-act="draftclose">' + esc(Rm.close) + '</button><span class="ltw-demo">' + esc(W.demoNote) + '</span></p></form>';
    }
    return h + '</div>';
  }
  function pGuides() {
    var G = M.guides;
    return '<h2 class="ltw-big">' + esc(G.title) + '</h2><div class="ltw-guides">' + G.list.map(function (g) { return '<p class="ltw-row ltw-plain ltw-guide"><span>' + esc(g) + '</span></p>'; }).join('') + '</div>';
  }
  /* a small demo page: the name and its line, and the way back to the tools when it lives there */
  function pSmall(name, line, back) {
    return (back === 'tools' ? '<button type="button" class="ltw-back" data-go="tools">' + ic('back') + esc(lab('all-tools')) + '</button>' : '') +
      '<h2 class="ltw-big">' + esc(name) + '</h2><p class="ltw-sub ltw-small-line">' + esc(line) + '</p><p class="ltw-demo">' + esc(W.demoNote) + '</p>';
  }
  function concept(id) { for (var i = 0; i < PORTAL.groups.length; i++) for (var j = 0; j < PORTAL.groups[i].concepts.length; j++) if (PORTAL.groups[i].concepts[j].id === id) return PORTAL.groups[i].concepts[j]; return { name: id, line: '', features: [] }; }

  /* ---------- the tools home (the portal's components/tools/tools-home.tsx) ---------- */
  function toolCell(c) {
    var T = PORTAL.tools;
    if (c.soon) return '<li class="ltw-tm-cell is-soon' + (c.features.length >= 6 ? ' is-wide' : '') + '" data-cardbox="' + c.id + '"><div class="ltw-tm-top"><span class="ltw-tm-tile" aria-hidden="true">' + ic24(c.icon) + '</span><span class="ltw-tm-soon">' + esc(T.soon) + '</span></div><p class="ltw-tm-name">' + esc(c.name) + '</p><p class="ltw-tm-line">' + esc(c.line) + '</p>' +
      (c.features.length ? '<ul class="ltw-tm-feats">' + c.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : '') + '</li>';
    return '<li class="ltw-tm-cell"><button type="button" class="ltw-tm-go" data-go="' + openTarget(c) + '" aria-label="' + esc(T.open + ' ' + c.name) + '"><span class="ltw-tm-tile" aria-hidden="true">' + ic24(c.icon) + '</span><b class="ltw-tm-name">' + esc(c.name) + '</b><span class="ltw-tm-line">' + esc(c.line) + '</span><span class="ltw-tm-open">' + esc(T.open) + ic('chev') + '</span></button></li>';
  }
  function stepRow(go, name, line) { return '<button type="button" class="ltw-tm-row" data-go="' + go + '"><b>' + esc(name) + '</b><span>' + esc(line) + '</span></button>'; }
  function pTools() {
    var T = PORTAL.tools, cards = toolCards();
    var does = cards.filter(function (c) { return c.kind === 'does'; }), steps = cards.filter(function (c) { return c.kind === 'steps' && !c.soon; });
    var nameTag = does.filter(function (c) { return c.id === 'name-tag' && !c.soon; })[0];
    var first = nameTag ? { h: T.first.heading, line: T.first.line, small: T.first.small, button: T.first.button, go: 'tool:name-tag' }
      : START_ROUTES_ON ? { h: T.start.name, line: T.start.line, small: '', button: T.start.name, go: 'tool:start' } : null;
    var h = '<div class="ltw-tm"><h2 class="ltw-big">' + esc(lab('all-tools')) + '</h2><p class="ltw-tm-lead">' + esc(T.lead) + '</p>';
    if (first) h += '<div class="ltw-tm-first"><div><h3 class="ltw-tm-first-h">' + esc(first.h) + '</h3><p class="ltw-tm-first-line">' + esc(first.line) + '</p>' + (first.small ? '<p class="ltw-tm-first-small">' + esc(first.small) + '</p>' : '') + '</div><button type="button" class="ltw-pill" data-go="' + first.go + '">' + esc(first.button) + '</button></div>';
    PORTAL.groups.forEach(function (g) {
      var open = does.filter(function (c) { return c.group === g.id && !c.soon; }), soon = does.filter(function (c) { return c.group === g.id && c.soon; });
      h += '<div class="ltw-tm-lane"><h3 class="ltw-tm-lane-h">' + esc(g.heading) + '</h3>' +
        (open.length ? '<ul class="ltw-tm-cells" data-n="' + open.length + '">' + open.map(toolCell).join('') + '</ul>' : '') +
        (soon.length ? '<ul class="ltw-tm-cells ltw-tm-cells-soon" data-n="' + soon.length + '">' + soon.map(toolCell).join('') + '</ul>' : '') + '</div>';
    });
    h += '<div class="ltw-tm-steps"><h3 class="ltw-tm-h2">' + esc(T.steps.heading) + '</h3><p class="ltw-tm-sub">' + esc(T.steps.line) + '</p><div class="ltw-tm-rows">' +
      (nameTag && START_ROUTES_ON ? stepRow('tool:start', T.start.name, T.start.line) : '') + steps.map(function (c) { return stepRow('tool:' + c.id, c.name, c.line); }).join('') + '</div></div>';
    return h + '</div>';
  }
  /* ---------- community boards (the portal's app/(portal)/community/boards). Adding one works in the page and goes nowhere. ---------- */
  function cbMember(m) { return m === 'me' ? esc(PORTAL.boards.you) : blurPx(CB_MEMBERS[m] + 16, W.memberHidden); }
  function cbName(r, pct) { return r.name ? '<span class="ltw-cb-typed">' + esc(r.name) + '</span>' : pct ? blurName(CB_ARTISTS[r.a]) : blurPx(CB_ARTISTS[r.a] + 30); }
  function cbKey(r) { return r.name ? 'n:' + r.name.toLowerCase() : r.a; }
  function cbWhen(r) {
    var B = PORTAL.boards;
    if (r.close) { var d = day(r.close); return B.closes + ' ' + MONS[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); }
    return B.age + ' ' + (r.ago ? r.ago + ' ' + (r.ago === 1 ? W.hrAgo : W.hrsAgo) : W.justNow);
  }
  function cbCount(n) { return n + ' ' + PORTAL.boards.noun[n === 1 ? 0 : 1]; }
  function cbGenres(rows) { var g = []; rows.forEach(function (r) { if (r.genre && g.indexOf(r.genre) < 0) g.push(r.genre); }); return g.sort(); }
  function cbShown() { return S.cb.filter(function (r) { return (S.cbBy === 'all' || r.m === S.cbBy) && (S.cbLane === 'all' || r.lane === S.cbLane); }); }
  function cbMsg() { return S.cbMsg ? '<p class="ltw-cb-msg" role="status">' + ic('check') + '<span>' + esc(S.cbMsg) + '</span><span class="ltw-demo">' + esc(W.demoNote) + '</span></p>' : ''; }
  function pBoards() {
    var B = PORTAL.boards, by = S.cb.filter(function (r) { return S.cbBy === 'all' || r.m === S.cbBy; }), list = cbShown();
    var title = S.cbBy === 'me' ? esc(B.mineTitle) : S.cbBy === 'all' ? esc(B.title) : B.samples.memberTitle.replace('{name}', cbMember(S.cbBy));
    var dek = S.cbBy === 'me' ? B.mineDek : S.cbBy === 'all' ? B.dek : B.memberDek;
    var chips = W.lanes.map(function (l) { var n = by.filter(function (r) { return r.lane === l; }).length; return '<button type="button" class="ltw-chip ltw-cb-chip' + (S.cbLane === l ? ' is-on ltw-chip-' + l : '') + '" data-cblane="' + l + '" aria-pressed="' + (S.cbLane === l) + '">' + esc(B.status[l.charAt(0).toUpperCase() + l.slice(1)]) + '<i>' + n + '</i></button>'; }).join('') +
      '<button type="button" class="ltw-chip ltw-cb-chip ltw-cb-pick" data-act="cbby">' + esc(B.pick) + ' <span class="ltw-dim">' + (S.cbBy === 'all' ? esc(B.pickEveryone) : S.cbBy === 'me' ? esc(B.pickMine) : cbMember(S.cbBy)) + '</span>' + ic('chev') + '</button>';
    var groups = W.lanes.map(function (l) {
      var items = list.filter(function (r) { return r.lane === l; });
      if (!items.length) return '';
      return '<div class="ltw-laneg"><h3>' + esc(l) + ' <i class="ltw-cb-n">' + items.length + '</i></h3><div class="ltw-bgrid">' + items.map(function (r) {
        return '<button type="button" class="ltw-bcard ltw-cb-card" data-cbopen="' + r.id + '"><span class="ltw-bcard-t"><span>' + esc(r.genre) + '</span><span class="ltw-dim">' + esc(cbWhen(r)) + '</span></span><span class="ltw-bname">' + cbName(r, true) + '</span><span class="ltw-dim ltw-cb-via">' + esc(W.via) + ' ' + cbMember(r.m) + '</span></button>';
      }).join('') + '</div></div>';
    }).join('');
    return '<div class="ltw-cb-head"><h2 class="ltw-big">' + title + '</h2><p class="ltw-cb-dek">' + esc(dek) + '</p><span class="ltw-cb-acts"><button type="button" class="ltw-cb-link" data-go="boards-room">' + esc(B.roomLink) + ' ›</button><button type="button" class="ltw-pill" data-go="boards-add">' + esc(B.add) + '</button></span></div>' +
      cbMsg() + '<div class="ltw-lanes ltw-cb-filters" role="group" aria-label="' + esc(B.label.status) + '">' + chips + '<span class="ltw-dim ltw-cb-total">' + list.length + ' ' + esc(W.of) + ' ' + esc(cbCount(by.length)) + '.</span></div>' +
      '<p class="ltw-examples">' + esc(W.cbExamples) + '</p>' + (groups || '<p class="ltw-dim ltw-empty">' + esc(S.cbBy === 'me' ? B.mineEmptyTitle : B.memberEmptyTitle) + '</p>');
  }
  function pBoardsAdd() {
    var B = PORTAL.boards;
    return '<button type="button" class="ltw-back" data-go="boards">' + ic('back') + esc(B.back) + '</button><h2 class="ltw-big">' + esc(B.addTitle) + '</h2>' +
      '<form class="ltw-send ltw-cb-form" data-form="cbadd"><label class="ltw-field"><span>' + esc(B.label.artist) + '</span><input type="text" maxlength="100" autocomplete="off" data-cbartist></label>' +
      '<label class="ltw-field"><span>' + esc(B.label.genre) + '</span><input type="text" maxlength="64" autocomplete="off" data-cbgenre></label>' +
      '<div class="ltw-field"><span>' + esc(B.label.status) + '</span><span class="ltw-cb-hot" role="group" aria-label="' + esc(B.label.status) + '">' + W.lanes.map(function (l) { return '<button type="button" class="ltw-chip' + (S.cbNew.lane === l ? ' is-on ltw-chip-' + l : '') + '" data-cbnew="' + l + '" aria-pressed="' + (S.cbNew.lane === l) + '">' + esc(B.status[l.charAt(0).toUpperCase() + l.slice(1)]) + '</button>'; }).join('') + '</span></div>' +
      '<p class="ltw-btns"><button type="submit" class="ltw-pill">' + esc(B.addSave) + '</button><button type="button" class="ltw-pill-ghost" data-go="boards">' + esc(B.cancel) + '</button><span class="ltw-demo">' + esc(W.demoNote) + '</span></p></form>';
  }
  function cbRow(id) { for (var i = 0; i < S.cb.length; i++) if (S.cb[i].id === id) return S.cb[i]; return S.cb[0]; }
  /* the room's pick: two made-up beats under every artist from two other members (blur bars), backed by 2 and 1. A visitor backs
     one (one back each: backing another moves it) and the pick card above the a&r counts it in. Nothing is saved or sent. */
  function cbBeats(r) {
    var ms = Object.keys(CB_MEMBERS).filter(function (m) { return m !== r.m; }), i = (r.id.charCodeAt(r.id.length - 1) || 0) % ms.length, mine = S.cbBack[r.id];
    return [ms[i], ms[(i + 1) % ms.length]].map(function (m, k) { return { k: k, m: m, w: k ? 150 : 190, backers: (k ? 1 : 2) + (mine === k ? 1 : 0), me: mine === k }; });
  }
  function cbPick(r) {
    var P = M.pick, beats = cbBeats(r), top = Math.max.apply(null, beats.map(function (b) { return b.backers; })), picks = beats.filter(function (b) { return b.backers === top; });
    return '<div class="ltw-card ltw-cb-pick" data-cb-pick><p class="ltw-send-h">' + esc(P.heading) + '</p><p class="ltw-dim ltw-cb-sendline">' + esc(P.line) + '</p>' + (picks.length > 1 ? '<p class="ltw-dim">' + esc(P.tie) + '</p>' : '') +
      picks.map(function (b) { return '<div class="ltw-cb-pickrow"><p>' + cbMember(b.m) + esc(P.beatBy) + '</p><p class="ltw-dim">' + esc(b.backers + ' ' + P.backers) + (b.me ? ' · ' + esc(P.backed) : '') + '</p></div>'; }).join('') + '</div>';
  }
  function cbBeatNote(r, b) {
    var P = M.pick;
    return '<div class="ltw-cb-beat"><b>' + cbMember(b.m) + '</b><div>' + blurPx(b.w, W.hidden) + '</div><div class="ltw-cb-links">' + demoLink(PORTAL.boards.beat + ' ↗') +
      (b.me ? '<span class="ltw-dim">' + esc(P.backed) + '</span><button type="button" class="ltw-link" data-cbunback="' + r.id + '">' + esc(P.takeBack) + '</button>'
        : '<button type="button" class="ltw-link" data-cbback="' + r.id + ':' + b.k + '">' + esc(P.back) + '</button>') +
      '<span class="ltw-dim">' + esc(b.backers + ' ' + P.backers) + '</span></div></div>';
  }
  function pBoardsArtist() {
    var B = PORTAL.boards, r = cbRow(S.cbArtist), notes = S.cbNotes[r.id] || [];
    var whose = r.m === 'me' ? esc(B.onMine) : B.samples.onBoard.replace('{name}', cbMember(r.m));
    return '<button type="button" class="ltw-back" data-go="boards">' + ic('back') + esc(B.back) + '</button>' +
      '<div class="ltw-bdetail"><div class="ltw-bmain"><p class="ltw-btags">' + laneTag(r.lane) + '</p><h2 class="ltw-bh">' + (r.name ? '<span class="ltw-cb-typed">' + esc(r.name) + '</span>' : blurName(CB_ARTISTS[r.a])) + '</h2><p class="ltw-dim">' + esc((r.genre ? r.genre + ' · ' : '') + cbWhen(r)) + ' · ' + whose + '</p>' +
      cbPick(r) + '<h3 class="ltw-h3">' + esc(B.arHeading) + ' <span class="ltw-dim">' + (2 + notes.length) + '</span></h3>' + cbBeats(r).map(function (b) { return cbBeatNote(r, b); }).join('') +
      notes.map(function (n) { return '<div class="ltw-note"><b>' + esc(B.you) + '</b><p>' + esc(n) + '</p></div>'; }).join('') + '</div>' +
      '<div class="ltw-bside"><form class="ltw-send" data-form="cbnote"><p class="ltw-send-h">' + esc(B.sendHeading) + '</p><p class="ltw-dim ltw-cb-sendline">' + esc(B.sendLine) + '</p><label class="ltw-field"><span>' + esc(B.noteLabel) + '</span><input type="text" maxlength="200" autocomplete="off" data-cbnote></label>' +
      '<p class="ltw-btns"><button type="submit" class="ltw-pill">' + esc(B.send) + '</button><span class="ltw-demo">' + esc(W.demoNote) + '</span></p>' + cbMsg() + '</form></div></div>';
  }
  function pBoardsRoom() {
    var B = PORTAL.boards, rows = S.cb, lanes = W.lanes;
    var byKey = {}, order = [];
    rows.forEach(function (r) { var k = cbKey(r); if (!byKey[k]) { byKey[k] = []; order.push(k); } byKey[k].push(r); });
    var overlaps = order.map(function (k) { return byKey[k]; }).filter(function (g) { var m = {}; g.forEach(function (r) { m[r.m] = 1; }); return Object.keys(m).length > 1; })
      .sort(function (a, b) { return b.length - a.length || lanes.indexOf(a[0].lane) - lanes.indexOf(b[0].lane); });
    var member1 = B.samples.genre11.split(' · ')[1].slice(2), members = B.samples.genre32.split(' · ')[1].slice(2);
    var genres = cbGenres(rows).map(function (g) { var rs = rows.filter(function (r) { return r.genre === g; }), a = {}, m = {}; rs.forEach(function (r) { a[cbKey(r)] = 1; m[r.m] = 1; }); return { genre: g, artists: Object.keys(a).length, members: Object.keys(m).length }; })
      .sort(function (a, b) { return b.artists - a.artists || b.members - a.members || (a.genre < b.genre ? -1 : 1); });
    var most = Math.max.apply(null, [1].concat(genres.map(function (g) { return g.artists; })));
    var ids = ['me'].concat(Object.keys(CB_MEMBERS)).filter(function (m) { return rows.some(function (r) { return r.m === m; }); });
    var over = overlaps.map(function (g) {
      var hot = g.slice().sort(function (a, b) { return lanes.indexOf(a.lane) - lanes.indexOf(b.lane); })[0], who = [];
      g.forEach(function (r) { if (who.indexOf(r.m) < 0) who.push(r.m); });
      who.sort(function (a, b) { return a === 'me' ? -1 : b === 'me' ? 1 : 0; });
      return '<li class="ltw-cb-row"><p class="ltw-cb-rowtop"><span class="ltw-cb-rowname">' + cbName(g[0]) + '</span>' + laneTag(hot.lane) + '<span class="ltw-dim">' + esc(B.samples.chasing2.replace(/^2/, who.length)) + '</span></p><p class="ltw-dim ltw-cb-who">' + who.map(cbMember).join(', ') + ' · ' + esc(cbGenres(g).join(', ')) + '</p></li>';
    }).join('');
    var gen = genres.map(function (g) { return '<li class="ltw-cb-row ltw-cb-genre"><p class="ltw-cb-rowtop"><span class="ltw-cb-rowname">' + esc(g.genre) + '</span><span class="ltw-dim">' + esc(cbCount(g.artists) + ' · ' + g.members + ' ' + (g.members === 1 ? member1 : members)) + '</span></p><span class="ltw-cb-bar" aria-hidden="true"><i style="width:' + Math.round(g.artists / most * 100) + '%"></i></span></li>'; }).join('');
    var boards = ids.map(function (m) { var rs = rows.filter(function (r) { return r.m === m; }); return '<li><button type="button" class="ltw-cb-row ltw-cb-board" data-cbby="' + m + '"><span class="ltw-cb-rowname">' + (m === 'me' ? esc(B.pickMine) : cbMember(m)) + '</span><span class="ltw-dim">' + esc(cbCount(rs.length) + (cbGenres(rs).length ? ' · ' + cbGenres(rs).join(', ') : '')) + '</span></button></li>'; }).join('');
    function cardHead(t, n, line) { return '<div class="ltw-cb-cardh"><h3>' + esc(t) + (n ? ' <i class="ltw-cb-n">' + n + '</i>' : '') + '</h3><p class="ltw-dim">' + esc(line) + '</p></div>'; }
    return '<button type="button" class="ltw-back" data-go="boards">' + ic('back') + esc(B.back) + '</button><h2 class="ltw-big">' + esc(B.roomTitle) + '</h2><p class="ltw-sub">' + esc(B.roomDek) + '</p><p class="ltw-examples">' + esc(W.cbExamples) + '</p>' +
      '<div class="ltw-cb-cols"><div class="ltw-cb-col"><div class="ltw-card ltw-cb-card2">' + cardHead(B.overlapsHeading, overlaps.length, B.overlapsLine) + (over ? '<ul class="ltw-cb-rows">' + over + '</ul>' : '<p class="ltw-dim">' + esc(B.overlapsEmpty) + '</p>') + '</div>' +
      '<div class="ltw-card ltw-cb-card2">' + cardHead(B.boardsHeading, ids.length, B.boardsLine) + '<ul class="ltw-cb-rows">' + boards + '</ul></div></div>' +
      '<div class="ltw-cb-col"><div class="ltw-card ltw-cb-card2">' + cardHead(B.genresHeading, 0, B.genresLine) + '<ul class="ltw-cb-rows">' + gen + '</ul></div></div></div>';
  }

  /* ---------- bottom player ---------- */
  function cur() { for (var i = 0; i < SOUNDS.length; i++) if (SOUNDS[i].id === S.playing) return SOUNDS[i]; return null; }
  function player() {
    var s = cur(); if (!s) return '';
    var bars = hashBars(s.title, 44), pct = S.dur ? S.pos / S.dur : 0;
    return '<div class="ltw-player" role="group" aria-label="now playing: ' + esc(s.title) + '"><button type="button" class="ltw-pb" data-act="prev" aria-label="previous sound">' + ic('prev') + '</button><button type="button" class="ltw-pb ltw-pb-main" data-play="' + s.id + '" aria-label="' + (S.state === 'playing' ? W.pause : W.play) + '">' + (S.state === 'loading' ? '<span class="ltw-spin"></span>' : ic(S.state === 'playing' ? 'pause' : 'play')) + '</button><button type="button" class="ltw-pb" data-act="next" aria-label="next sound">' + ic('next') + '</button>' +
      '<span class="ltw-pt"><b>' + esc(s.title) + '</b><small>' + s.bpm + ' ' + esc(W.bpm) + ' · ' + esc(s.kit) + '</small></span><span class="ltw-pw" aria-hidden="true">' + bars.map(function (h, i) { return '<i style="height:' + h + '%"' + (i / bars.length < pct ? ' class="is-p"' : '') + '></i>'; }).join('') + '</span>' +
      (S.err ? '<span class="ltw-perr">' + esc(W.noAudio) + '</span>' : '') + '</div>';
  }

  /* ---------- SoundCloud (the public playlists this page already embeds) ---------- */
  var widgets = {}, wantPlay = null;
  function scReady(cb) {
    if (window.SC && window.SC.Widget) return cb();
    var t = document.querySelector('script[src*="w.soundcloud.com/player/api.js"]');
    if (!t) { t = document.createElement('script'); t.src = 'https://w.soundcloud.com/player/api.js'; t.async = true; document.head.appendChild(t); }
    var n = 0, iv = setInterval(function () { if (window.SC && window.SC.Widget) { clearInterval(iv); cb(); } else if (++n > 60) { clearInterval(iv); fail(); } }, 100);
  }
  function widget(pl, cb) {
    var w = widgets[pl];
    if (w && w.ready) return cb(w);
    if (w) { w.q.push(cb); return; }
    w = widgets[pl] = { q: [cb], ready: false, ids: [] };
    scReady(function () {
      var f = document.createElement('iframe');
      f.className = 'ltw-sc'; f.title = 'kit previews'; f.allow = 'autoplay; encrypted-media'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true');
      f.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent('https://api.soundcloud.com/playlists/' + pl) + '&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false';
      mount.appendChild(f);
      var api = window.SC.Widget(f); w.api = api;
      api.bind(window.SC.Widget.Events.READY, function () {
        api.getSounds(function (list) {
          w.ids = (list || []).map(function (x) { return x && x.id; }); w.ready = true;
          api.bind(window.SC.Widget.Events.PLAY, function () { if (w.cur === S.playing) { S.state = 'playing'; S.err = false; paint(); } });
          api.bind(window.SC.Widget.Events.PAUSE, function () { if (w.cur === S.playing && S.state === 'playing') { S.state = 'paused'; paint(); } });
          api.bind(window.SC.Widget.Events.FINISH, function () { if (w.cur === S.playing) step(1); });
          api.bind(window.SC.Widget.Events.PLAY_PROGRESS, function (e) { if (w.cur !== S.playing) return; S.pos = e.currentPosition; S.dur = e.relativePosition ? e.currentPosition / e.relativePosition : S.dur; paintProgress(); });
          var q = w.q; w.q = []; q.forEach(function (fn) { fn(w); });
        });
      });
      setTimeout(function () { if (!w.ready) fail(); }, 9000);
    });
  }
  function fail() { if (S.state === 'loading') { S.state = 'idle'; S.err = true; paint(); } }
  function preload() { SOUNDS.forEach(function (s) { widget(s.pl, function () {}); }); }
  function stopAll() { Object.keys(widgets).forEach(function (k) { var w = widgets[k]; if (w.api && w.ready) { try { w.api.pause(); } catch (e) {} } }); }
  function play(id) {
    var s = null; SOUNDS.forEach(function (x) { if (x.id === id) s = x; });
    if (!s) return;
    if (S.playing === id && (S.state === 'playing' || S.state === 'paused')) {
      var w0 = widgets[s.pl]; if (w0 && w0.api) { if (S.state === 'playing') w0.api.pause(); else w0.api.play(); }
      S.state = S.state === 'playing' ? 'paused' : 'playing'; paint(); return;
    }
    stopAll(); S.playing = id; S.state = 'loading'; S.err = false; S.pos = 0; S.dur = 0; paint(); say(W.play + ' ' + s.title);
    wantPlay = id;
    widget(s.pl, function (w) {
      if (wantPlay !== id) return;
      var i = w.ids.indexOf(s.track);
      if (i < 0) { fail(); return; }
      w.cur = id; w.api.skip(i); w.api.play();
    });
  }
  function step(d) { var i = 0; SOUNDS.forEach(function (x, k) { if (x.id === S.playing) i = k; }); play(SOUNDS[(i + d + SOUNDS.length) % SOUNDS.length].id); }
  function paintProgress() {
    var bars = mount.querySelectorAll('.ltw-pw i'); if (!bars.length || !S.dur) return;
    var pct = S.pos / S.dur; for (var i = 0; i < bars.length; i++) bars[i].classList.toggle('is-p', i / bars.length < pct);
  }

  /* ---------- search palette ---------- */
  function palette() {
    var q = (S.pq || '').trim().toLowerCase();
    var items = [];
    Object.keys(LINES).forEach(function (l) { items.push([W.pages, lab(l), 'go', LINES[l][0]]); });
    BRIEFS.slice(0, 4).forEach(function (b) { items.push([W.briefsLabel, b.lane + ' · ' + b.genre + ' · ' + b.bpm, 'brief', b.id]); });
    SOUNDS.forEach(function (s) { items.push([W.soundsLabel, s.title + ' · ' + s.bpm + ' bpm', 'sound', s.id]); });
    items.push([W.modulesLabel, W.nextModule, 'go', 'mentor'], [W.modulesLabel, W.blueprint, 'go', 'mentor'], [W.modulesLabel, W.psychology, 'go', 'psy']);
    var hits = items.filter(function (it) { return !q || it[1].toLowerCase().indexOf(q) > -1 || it[0].indexOf(q) > -1; }).slice(0, 9);
    return hits.length ? hits.map(function (it, i) { return '<button type="button" class="ltw-pal-i' + (i === 0 ? ' is-on' : '') + '" data-pal="' + it[2] + ':' + it[3] + '"><span class="ltw-dim">' + esc(it[0]) + '</span><b>' + esc(it[1]) + '</b></button>'; }).join('') : '<p class="ltw-dim ltw-empty">' + esc(W.nothingFound) + '</p>';
  }
  function openPalette() {
    closePops();
    var d = document.createElement('div'); d.className = 'ltw-pop ltw-pal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', W.search);
    d.innerHTML = '<label class="ltw-pal-q">' + ic('find') + '<input type="search" placeholder="' + esc(W.search) + '" aria-label="' + esc(W.search) + '" data-pq></label><div class="ltw-pal-list">' + palette() + '</div>';
    mount.querySelector('.ltw-main').appendChild(d); d.querySelector('input').focus();
  }
  function openHelp() {
    closePops();
    var d = document.createElement('div'); d.className = 'ltw-pop ltw-helppop'; d.setAttribute('role', 'dialog');
    d.innerHTML = '<button type="button" class="ltw-ib ltw-pop-x" data-act="closepop" aria-label="close">' + ic('close') + '</button><p><b>' + esc(W.helpTitle) + '</b></p><p class="ltw-dim">' + esc(W.helpBody) + '</p>';
    mount.querySelector('.ltw-main').appendChild(d);
  }
  function closePops() { var p = mount.querySelectorAll('.ltw-pop'); for (var i = 0; i < p.length; i++) p[i].remove(); }

  /* ---------- render ---------- */
  var live, shellEl;
  function paint(keepScroll) {
    var sc = mount.querySelector('.ltw-scroll'), top = sc ? sc.scrollTop : 0, ae = document.activeElement, focusSel = null, caret = 0;
    if (ae && mount.contains(ae)) { ['data-vq', 'data-tempo', 'data-link', 'data-mine'].forEach(function (k) { if (ae.hasAttribute(k)) focusSel = '[' + k + ']'; }); if (ae.hasAttribute('data-sv')) focusSel = '[data-sv="' + ae.getAttribute('data-sv') + '"]'; caret = ae.selectionStart || 0; }
    var side = mount.querySelector('.ltw-side .ltw-nav'), sideTop = side ? side.scrollTop : 0, sideMode = side ? side.parentNode.getAttribute('data-menu') : '';
    mount.setAttribute('data-theme', S.theme);
    shellEl.innerHTML = shell();
    var side2 = mount.querySelector('.ltw-side .ltw-nav'); if (side2 && side2.parentNode.getAttribute('data-menu') === sideMode) side2.scrollTop = sideTop;
    var sc2 = mount.querySelector('.ltw-scroll'); if (sc2) sc2.scrollTop = keepScroll === false ? 0 : top;
    if (focusSel) { var f = mount.querySelector(focusSel); if (f) { f.focus(); try { f.setSelectionRange(caret, caret); } catch (x) {} } }
    live = mount.querySelector('[data-ltw-live]');
    if (keepScroll === false) showLit();
  }
  function say(t) { if (live) live.textContent = t; }
  /* one line of history is the page and what was showing on it: which board and lane, which part of your day */
  function entry() { var p = S.page; return p === 'brief' ? 'brief:' + S.brief : p === 'boards' ? 'boards@' + S.cbBy + '|' + S.cbLane : p === 'boards-artist' ? 'cbartist:' + S.cbArtist : p === 'day' ? 'day#' + S.daySub : p; }
  function mark() { if (S.hist.length) S.hist[S.hi] = entry(); }
  function go(p, push) {
    if (p === 'business') p = 'bz-invoices';
    clsStop();
    if (p === 'day') S.daySub = 0; /* your day opens on today; a phone has no inner menu to come back by */
    if (p === 'week') S.wk.back = 0;
    if (p === 'packs') S.pk.msg = '';
    if (p === 'flip') { S.fl.err = ''; S.fl.noSound = false; }
    if (p === 'subs') { S.sw = { at: null, src: 'upload', file: '', zip: '', link: '', err: '' }; S.own.open = false; S.own.err = ''; S.own.jumped = false; }
    if (p === 'mine') { S.mine.msg = ''; S.mine.adding = false; }
    if (p === 'day:send') { S.daySub = 0; S.sendOpen = true; S.sendMsg = ''; p = 'day'; } else if (p === 'day:due') { S.daySub = 9; p = 'day'; }
    if (p !== 'brief') S.brief = null;
    S.page = p;
    if (push !== false) { S.hist = S.hist.slice(0, S.hi + 1); S.hist.push(entry()); S.hi = S.hist.length - 1; }
    S.drawer = false; closePops(); S.cbMsg = S.cbMsgNext || ''; S.cbMsgNext = '';
    if (p !== 'boards-artist') S.cbArtist = null;
    if (p === 'vault') preload();
    paint(false); say(pageName());
  }
  function focusDraft() { var f = mount.querySelector('[data-drafttitle]'); if (f) { f.focus(); var sc = mount.querySelector('.ltw-scroll'), card = mount.querySelector('[data-rm-drafts]'); if (sc && card) sc.scrollTop = Math.max(0, card.offsetTop - 12); } }
  function openArtist(id) {
    S.hist = S.hist.slice(0, S.hi + 1); S.hist.push('cbartist:' + id); S.hi = S.hist.length - 1;
    go('boards-artist', false); S.cbArtist = id; paint(false);
  }
  function openBrief(id) {
    if (S.brief !== id) S.send = newSend();
    S.brief = id; go('brief');
  }
  function travel(d) {
    clsStop();
    var n = S.hi + d; if (n < 0 || n >= S.hist.length) return;
    S.hi = n; var e = S.hist[n];
    if (e.indexOf('brief:') === 0) { S.brief = e.slice(6); S.page = 'brief'; S.drawer = false; paint(false); }
    else if (e.indexOf('boards@') === 0) { var bb = e.slice(7).split('|'); S.cbBy = bb[0]; S.cbLane = bb[1] || 'all'; go('boards', false); }
    else if (e.indexOf('day#') === 0) { go('day', false); S.daySub = +e.slice(4) || 0; paint(false); }
    else if (e.indexOf('cbartist:') === 0) { S.cbArtist = e.slice(9); S.page = 'boards-artist'; S.drawer = false; S.cbMsg = ''; paint(false); } else go(e, false);
  }

  /* ---------- events ---------- */
  mount.addEventListener('click', function (e) {
    var t = e.target.closest('button, [data-drop]'); if (!t || !mount.contains(t)) { if (!e.target.closest('.ltw-pop')) closePops(); return; }
    if (S.tip) { S.tip = false; var tip = mount.querySelector('.ltw-tip'); if (tip) tip.remove(); }
    var a = t.getAttribute('data-act');
    if (t.hasAttribute('data-go')) { if (t.getAttribute('data-go') === 'boards' && t.closest('.ltw-nav')) S.cbBy = 'all'; /* the side menu's line is everyone's board */ return go(t.getAttribute('data-go')); }
    if (t.hasAttribute('data-brief')) return openBrief(t.getAttribute('data-brief'));
    if (t.hasAttribute('data-sendsrc')) { if (S.send.stage === 'sending') return; S.send.src = t.getAttribute('data-sendsrc'); S.send.err = ''; paint(); var nf = mount.querySelector(S.send.src === 'link' ? '[data-link]' : '[data-sendsrc].is-on'); if (nf) nf.focus(); return; }
    if (t.hasAttribute('data-daysub')) { S.daySub = +t.getAttribute('data-daysub'); S.adding = false; mark(); return paint(false); }
    if (t.hasAttribute('data-cbopen')) return openArtist(t.getAttribute('data-cbopen'));
    if (t.hasAttribute('data-bzf')) { S.bz.filter = t.getAttribute('data-bzf'); return paint(); }
    if (t.hasAttribute('data-bzt')) { S.bz.tab = t.getAttribute('data-bzt'); return paint(); }
    if (t.hasAttribute('data-bzs')) { S.bz.set = Math.max(0, M.bz.settings.chips.indexOf(t.getAttribute('data-bzs'))); return paint(); }
    if (t.hasAttribute('data-due')) { S.due.splice(+t.getAttribute('data-due'), 1); return paint(); }
    if (t.hasAttribute('data-draft')) { S.room.open = +t.getAttribute('data-draft'); S.room.edit = null; paint(); return focusDraft(); }
    if (t.hasAttribute('data-draftedit')) { S.room.edit = +t.getAttribute('data-draftedit'); S.room.open = S.room.drafts[S.room.edit].p; paint(); return focusDraft(); }
    if (t.hasAttribute('data-pick')) {
      var pk = t.getAttribute('data-pick').split(':'); S.pick[pk[0]] = +pk[1];
      var ps = t.parentNode.querySelectorAll('[data-pick]'); for (var pi = 0; pi < ps.length; pi++) { var pon = ps[pi] === t; ps[pi].className = 'ltw-chip' + (pon ? ' is-on' : ''); ps[pi].setAttribute('aria-pressed', String(pon)); }
      return;
    }
    if (t.hasAttribute('data-cblane')) { var cl = t.getAttribute('data-cblane'); S.cbLane = S.cbLane === cl ? 'all' : cl; S.cbMsg = ''; mark(); return paint(); }
    if (t.hasAttribute('data-cbby')) { S.cbBy = t.getAttribute('data-cbby'); S.cbLane = 'all'; return go('boards'); }
    if (t.hasAttribute('data-cbback')) { var cbb = t.getAttribute('data-cbback').split(':'); S.cbBack[cbb[0]] = +cbb[1]; paint(); return say(M.pick.backed); }
    if (t.hasAttribute('data-cbunback')) { delete S.cbBack[t.getAttribute('data-cbunback')]; paint(); return say(M.pick.back); }
    if (t.hasAttribute('data-flsound')) { S.fl.s = +t.getAttribute('data-flsound'); S.fl.noSound = false; return paint(); }
    if (t.hasAttribute('data-pkwho')) { S.pk.pick = +t.getAttribute('data-pkwho'); return paint(); }
    if (t.hasAttribute('data-pkoff')) { var po = S.pk.links[+t.getAttribute('data-pkoff')]; po.off = !po.off; return paint(); }
    if (t.hasAttribute('data-minelane')) { S.mine.lane = t.getAttribute('data-minelane'); var ml = t.parentNode.querySelectorAll('[data-minelane]'); for (var mi = 0; mi < ml.length; mi++) { var mon = ml[mi] === t; ml[mi].className = 'ltw-chip' + (mon ? ' is-on ltw-chip-' + S.mine.lane : ''); ml[mi].setAttribute('aria-pressed', String(mon)); } return; }
    if (t.hasAttribute('data-cbnew')) { S.cbNew.lane = t.getAttribute('data-cbnew'); var sib = t.parentNode.querySelectorAll('[data-cbnew]'); for (var si = 0; si < sib.length; si++) { var onl = sib[si] === t; sib[si].className = 'ltw-chip' + (onl ? ' is-on ltw-chip-' + S.cbNew.lane : ''); sib[si].setAttribute('aria-pressed', String(onl)); } return; }
    if (t.hasAttribute('data-play')) return play(t.getAttribute('data-play'));
    if (t.hasAttribute('data-lane')) { S.lane = t.getAttribute('data-lane'); return paint(); }
    if (t.hasAttribute('data-kind')) { S.kind = t.getAttribute('data-kind'); return paint(); }
    if (t.hasAttribute('data-task')) { var k = +t.getAttribute('data-task'); S.tasks[k].done = !S.tasks[k].done; return paint(); }
    if (t.hasAttribute('data-habit')) { var h = +t.getAttribute('data-habit'); S.habits[h].done = !S.habits[h].done; return paint(); }
    if (t.hasAttribute('data-sub')) { S.subOpen = t.getAttribute('data-sub'); S.sw.at = null; return paint(); }
    if (t.hasAttribute('data-ctshow')) { S.ct.show = t.getAttribute('data-ctshow'); return paint(); }
    if (t.hasAttribute('data-ixcat')) { S.idx.cat = +t.getAttribute('data-ixcat'); return paint(); }
    if (t.hasAttribute('data-ixvote')) { var ir = S.idx.rows[+t.getAttribute('data-ixvote')]; ir.me = !ir.me; ir.v += ir.me ? 1 : -1; paint(); return say(ir.me ? M.ideas.voted : M.ideas.vote); }
    if (t.hasAttribute('data-left')) {
      var lf = t.getAttribute('data-left').split(':'), lr = S.left.rows.splice(+lf[1], 1)[0];
      if (lf[0] === 'today') S.tasks.push({ t: lr.t, done: false }); else if (lf[0] === 'done') S.tasks.push({ t: lr.t, done: true });
      if (!S.left.rows.length) S.left.open = false; paint(); return say(lf[0] === 'today' ? M.rest.toToday : lf[0] === 'done' ? M.rest.done : M.rest.drop);
    }
    if (t.hasAttribute('data-clsch')) { S.cls.at = M.cls.chapters[+t.getAttribute('data-clsch')].at; S.cls.tab = M.cls.tabs[0]; return paint(); }
    if (t.hasAttribute('data-clstab')) { S.cls.tab = t.getAttribute('data-clstab'); return paint(); }
    if (t.hasAttribute('data-swapopen')) { S.sw = { at: +t.getAttribute('data-swapopen'), src: 'upload', file: '', zip: '', link: '', err: '' }; return paint(); }
    if (t.hasAttribute('data-swapsrc')) { S.sw.src = t.getAttribute('data-swapsrc'); S.sw.err = ''; return paint(); }
    if (t.hasAttribute('data-ownedit')) { S.own.edit = +t.getAttribute('data-ownedit'); S.own.open = true; S.own.err = ''; paint(); var oe = mount.querySelector('[data-ownname]'); if (oe) oe.focus(); return; }
    if (t.hasAttribute('data-crate')) { var c = t.getAttribute('data-crate'); S.crate[c] = !S.crate[c]; return paint(); }
    if (t.hasAttribute('data-like')) { var l = 'l' + t.getAttribute('data-like'); S.crate[l] = !S.crate[l]; return paint(); }
    if (t.hasAttribute('data-pull')) { return say(W.pullMembers), flash(t, W.pullMembers); }
    if (t.hasAttribute('data-pal')) { var v = t.getAttribute('data-pal').split(':'); closePops(); if (v[0] === 'brief') return openBrief(v[1]); if (v[0] === 'sound') { go('vault'); return play(v[1]); } return go(v[1]); }
    switch (a) {
      case 'back': return travel(-1);
      case 'fwd': return travel(1);
      case 'theme': S.theme = S.theme === 'dark' ? 'light' : 'dark'; return paint();
      case 'drawer': S.drawer = !S.drawer; paint(); if (S.drawer) showLit(); return;
      case 'find': return openPalette();
      case 'help': return openHelp();
      case 'closepop': return closePops();
      case 'addtask': S.adding = true; S.daySub = 0; mark(); paint(); var inp = mount.querySelector('.ltw-newtask input'); if (inp) inp.focus(); return;
      case 'plan': S.planOpen = !S.planOpen; return paint();
      case 'saveplan': S.planSaved = true; return paint();
      case 'prev': return step(-1);
      case 'next': return step(1);
      case 'cbby': S.cbBy = S.cbBy === 'all' ? 'me' : 'all'; S.cbLane = 'all'; S.cbMsg = ''; mark(); return paint();
      case 'cal': return say(W.demoNote), flash(t, W.demoNote);
      case 'demo': return say(W.demoNote), flash(t, W.demoNote);
      case 'clsplay': if (S.cls.on) clsStop(); else { if (S.cls.at >= M.cls.length) S.cls.at = 0; S.cls.on = true; clsTimer = setInterval(clsTick, 1000); } return paint();
      case 'leftfold': S.left.open = !S.left.open; return paint();
      case 'tmr': S.tmr = !S.tmr; return paint();
      case 'aimadd': S.aims.adding = true; paint(); var ai = mount.querySelector('[data-aim]'); if (ai) ai.focus(); return;
      case 'mvadd': S.mv.adding = true; paint(); var mi = mount.querySelector('[data-mv]'); if (mi) mi.focus(); return;
      case 'blockadd': S.dtype.adding = true; paint(); var bi = mount.querySelector('[data-block]'); if (bi) bi.focus(); return;
      case 'clscap': S.cls.cap = !S.cls.cap; return paint();
      case 'swapclose': S.sw.at = null; return paint();
      case 'swapdo':
        var sx = S.sent[S.sw.at], sw = S.sw; if (!sx) return;
        if (sw.src === 'link') { if (!sw.link.trim()) return; sx.file = sw.link.trim().replace(/^https?:\/\//, '').slice(0, 32); sx.replaced = true; }
        else { if (!sw.file && !sw.zip) return; if (sw.file) { sx.file = sw.file; sx.replaced = true; } if (sw.zip) sx.stems = true; }
        S.sw.at = null; paint(); return say(sx.replaced ? M.swap.replaced + ', ' + M.swap.kept : M.swap.stems);
      case 'sendv2': openBrief(EX.brief); S.send = newSend(); S.send.rev = 2; return paint();
      case 'ownjump': S.own.jumped = true; paint(); var oc = mount.querySelector('[data-own]'), osc = mount.querySelector('.ltw-scroll'); if (oc && osc) osc.scrollTop = Math.max(0, oc.getBoundingClientRect().top - osc.getBoundingClientRect().top + osc.scrollTop - 12); return;
      case 'ownadd': S.own.open = true; S.own.edit = null; S.own.err = ''; paint(); var on = mount.querySelector('[data-ownname]'); if (on) on.focus(); return;
      case 'ownclose': S.own.open = false; S.own.edit = null; S.own.err = ''; return paint();
      case 'flagain': S.fl.again = true; S.fl.file = ''; S.fl.err = ''; return paint();
      case 'pkmake': if (S.pk.pick < 0) return; S.pk.links.push({ who: S.pk.pick, way: 0, on: null, off: false }); S.pk.msg = M.packs.made2; paint(); return say(M.packs.made2);
      case 'mineadd': S.mine.adding = true; S.mine.msg = ''; paint(); var ma = mount.querySelector('[data-minartist]'); if (ma) ma.focus(); return;
      case 'mineclose': S.mine.adding = false; return paint();
      case 'wkyes': S.wk.yes = true; paint(); return say(M.week.confirmed.replace('{date}', shortDate(day(0))));
      case 'wkback': S.wk.back += 1; return paint();
      case 'wknext': S.wk.back = Math.max(0, S.wk.back - 1); return paint();
      case 'wkthis': S.wk.back = 0; return paint();
      case 'bzhide': S.bz.hidden = !S.bz.hidden; return paint();
      case 'bzdue': S.bz.due = !S.bz.due; return paint();
      case 'win': S.room.win = !S.room.win; return paint();
      case 'draftclose': S.room.open = null; S.room.edit = null; return paint();
      case 'sendopen': S.sendOpen = !S.sendOpen; S.sendMsg = ''; S.daySub = 0; mark(); paint(); var sw = mount.querySelector('[data-sendwho]'); if (sw) sw.focus(); return;
    }
  });
  function names(fs) { var n = fs.length; return fs[0].name + (n > 1 ? ' + ' + (n - 1) + ' ' + W.more : ''); }
  function flash(el, text) {
    var f = document.createElement('span'); f.className = 'ltw-flash'; f.textContent = text; el.parentNode.appendChild(f);
    setTimeout(function () { f.remove(); }, 2200);
  }
  mount.addEventListener('submit', function (e) {
    var f = e.target.getAttribute('data-form'); if (!f) return; e.preventDefault();
    if (f === 'mypage') {
      S.pg.slug = e.target.querySelector('[data-pgslug]').value.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
      S.pg.name = e.target.querySelector('[data-pgname]').value.trim().slice(0, 60); S.pg.what = e.target.querySelector('[data-pgwhat]').value.trim().slice(0, 120);
      S.pg.since = e.target.querySelector('[data-pgsince]').checked; S.pg.pub = e.target.querySelector('[data-pgpub]').checked; S.pg.saved = true;
      paint(); return say(M.page.state[S.pg.pub ? 0 : 1]);
    }
    if (f === 'idea') { var iv = e.target.querySelector('[data-idea]'), it = iv.value.trim(); if (!it) { iv.focus(); return; } S.idx.rows.unshift({ t: it.slice(0, 120), c: S.idx.cat < 0 ? 4 : S.idx.cat, st: '', v: 0, w: 0, me: false, mine: true }); S.idx.q = ''; paint(); return say(W.demoNote); }
    if (f === 'aim') { var av = e.target.querySelector('[data-aim]').value.trim(); if (av && S.aims.rows.length < 5) S.aims.rows.push(av.slice(0, 80)); S.aims.adding = false; return paint(); }
    if (f === 'mv') { var mv = e.target.querySelector('[data-mv]').value.trim(); if (mv && S.mv.rows.length < 20) S.mv.rows.push({ t: mv.slice(0, 40), m: 120, a: '10:00', b: '18:00' }); S.mv.adding = false; return paint(); }
    if (f === 'block') { var bv = e.target.querySelector('[data-block]').value.trim(); if (bv && S.dtype.rows.length < 20) S.dtype.rows.push({ t: bv.slice(0, 40), m: 60 }); S.dtype.adding = false; return paint(); }
    if (f === 'own') {
      var onm = e.target.querySelector('[data-ownname]'), oname = onm.value.trim();
      if (!oname) { S.own.err = M.own.noName; paint(); var on2 = mount.querySelector('[data-ownname]'); if (on2) on2.focus(); return say(M.own.noName); }
      var orow = { name: oname.slice(0, 100), with: e.target.querySelector('[data-ownwith]').value.trim().slice(0, 100), link: e.target.querySelector('[data-ownlink]').value.trim().slice(0, 500), date: e.target.querySelector('[data-owndate]').value };
      if (S.own.edit !== null) S.own.rows[S.own.edit] = orow; else S.own.rows.unshift(orow);
      S.own.open = false; S.own.edit = null; S.own.err = ''; return paint();
    }
    if (f === 'flip') {
      var fn = e.target.querySelector('[data-flname]');
      if (!S.fl.file) return;
      if (!S.fl.name.trim()) { S.fl.err = M.flip.noName; paint(); fn = mount.querySelector('[data-flname]'); if (fn) fn.focus(); return say(M.flip.noName); }
      if (S.fl.s === null) { S.fl.err = ''; S.fl.noSound = true; paint(); return say(M.flip.pickFirst); }
      S.fl.sent = { s: S.fl.s }; S.fl.again = false; S.fl.file = ''; S.fl.err = ''; paint(); return say(M.flip.yours[1]);
    }
    if (f === 'mineadd') {
      var mar = e.target.querySelector('[data-minartist]'), mname = mar.value.trim();
      if (!mname) { mar.focus(); return; }
      S.mine.rows.push({ artist: mname.slice(0, 100), genre: e.target.querySelector('[data-mingenre]').value.trim().toLowerCase().slice(0, 64), lane: S.mine.lane, notes: e.target.querySelector('[data-minnotes]').value.trim().slice(0, 300) });
      S.mine.adding = false; S.mine.msg = M.mine.added; S.mine.lane = 'hot'; paint(); return say(M.mine.added);
    }
    if (f === 'match') {
      if (!(S.mt.key.trim() || S.mt.bpm || S.mt.genre.trim() || S.mt.tags.trim())) { var mk = e.target.querySelector('[data-mt]'); if (mk) mk.focus(); return; }
      S.mt.res = matchBriefs(S.mt); paint(); var hd = mount.querySelector('.ltw-bmx-count, .ltw-bmx-none'); return say(hd ? hd.textContent : '');
    }
    if (f === 'task') { var v = e.target.querySelector('input').value.trim(); if (v) S.tasks.push({ t: v, done: false }); S.adding = false; return paint(); }
    if (f === 'cbadd') {
      var an = e.target.querySelector('[data-cbartist]'), ag = e.target.querySelector('[data-cbgenre]'), nm = an.value.trim();
      if (!nm) { an.focus(); return; }
      S.cb.push({ id: 'n' + S.cb.length, lane: S.cbNew.lane, genre: ag.value.trim().toLowerCase(), m: 'me', name: nm.slice(0, 100) });
      S.cbBy = 'all'; S.cbLane = 'all'; S.cbNew = { lane: 'hot' }; S.cbMsgNext = PORTAL.boards.messages.added; go('boards'); return say(PORTAL.boards.messages.added);
    }
    if (f === 'logsend') {
      var wi = e.target.querySelector('[data-sendwho]'), wh = e.target.querySelector('[data-sendwhat]'), who = wi.value.trim();
      if (!who) { wi.focus(); return; }
      if (!wh.value.trim()) { wh.focus(); return; }
      var days = M.day.followDays[S.pick.follow];
      S.sends += 1; S.sendOpen = false;
      S.sendMsg = days ? M.day.saved.replace('{who}', who.slice(0, 60)).replace('{day}', shortDate(day(days))) : M.day.savedNone;
      paint(false); return say(S.sendMsg);
    }
    if (f === 'draft') {
      var dt = e.target.querySelector('[data-drafttitle]'), title = dt.value.trim();
      if (!title) { dt.focus(); return; }
      var sh = e.target.querySelectorAll('[data-draftshare]'), pct = function (el) { var n = Math.round(Number(el.value)); return isFinite(n) ? Math.min(100, Math.max(0, n)) : 50; };
      var nd = { title: title.slice(0, 100), p: S.room.open, song: pct(sh[0]), master: pct(sh[1]) };
      if (S.room.edit !== null) S.room.drafts[S.room.edit] = nd; else S.room.drafts.push(nd);
      S.room.open = null; S.room.edit = null; return paint();
    }
    if (f === 'cbnote') {
      var nt = e.target.querySelector('[data-cbnote]'), body = nt.value.trim();
      if (!body) { nt.focus(); return; }
      (S.cbNotes[S.cbArtist] = S.cbNotes[S.cbArtist] || []).push(body.slice(0, 200)); S.cbMsg = PORTAL.boards.messages.sent; paint(); return say(PORTAL.boards.messages.sent);
    }
    if (f === 'send') {
      if (!sendHas() || S.send.stage === 'sending') return;
      if (!S.send.mine) { S.send.miss = true; paint(); var mt = mount.querySelector('[data-mine]'); if (mt) mt.focus(); return say(M.brief.mineMissing); }
      /* what goes in is what the card held when submit was pressed: the card holds still while it sends, and a brief opened meanwhile keeps its own card */
      var snd = S.send, b = findBrief(S.brief), sentAs = snd.src === 'link' ? snd.link.trim().replace(/^https?:\/\//, '').slice(0, 32) : snd.file;
      snd.stage = 'sending'; paint();
      setTimeout(function () {
        S.sent.unshift({ brief: b.id, title: b.lane + ' · ' + b.genre + ' · ' + b.bpm.split('–')[0] + ' bpm', file: sentAs, rev: snd.rev || 0 }); S.sw.at = null;
        snd.stage = 'done'; S.subOpen = 'n0'; paint(); if (S.send === snd) say(M.brief.done.replace('{n}', sendNo(b.id)));
      }, 1400);
    }
  });
  mount.addEventListener('input', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-vq')) { S.q = t.value; var r = mount.querySelector('[data-ltw-rows]'); if (r) r.innerHTML = soundRows(); return; }
    if (t.hasAttribute('data-tempo')) { t.value = t.value.replace(/\D/g, ''); S.tempo = t.value; var r2 = mount.querySelector('[data-ltw-rows]'); if (r2) r2.innerHTML = soundRows(); return; }
    if (t.hasAttribute('data-link')) { if (S.send.stage === 'sending') { t.value = S.send.link; return; } S.send.link = t.value; var sb = mount.querySelector('.ltw-submit'); if (sb) sb.disabled = !sendHas(); return; }
    if (t.hasAttribute('data-sv')) { if (t.getAttribute('data-sv') === 'bpm') t.value = t.value.replace(/\D/g, ''); S.send.v[t.getAttribute('data-sv')] = t.value; return; }
    if (t.hasAttribute('data-mt')) { if (t.getAttribute('data-mt') === 'bpm') t.value = t.value.replace(/\D/g, ''); S.mt[t.getAttribute('data-mt')] = t.value; return; }
    if (t.hasAttribute('data-flname')) { S.fl.name = t.value; return; }
    if (t.hasAttribute('data-idea')) { S.idx.q = t.value; return; }
    if (t.hasAttribute('data-clsq')) { S.cls.q = t.value; var cl = mount.querySelector('[data-cls-lines]'); if (cl) cl.innerHTML = clsLines(M.cls.chapters.filter(function (x) { return !t.value.trim() || x.title.toLowerCase().indexOf(t.value.trim().toLowerCase()) > -1; })); return; }
    if (t.hasAttribute('data-swaplink')) { S.sw.link = t.value; var swb = mount.querySelector('[data-act="swapdo"]'); if (swb) swb.disabled = !t.value.trim(); return; }
    if (t.hasAttribute('data-pq')) { S.pq = t.value; var l = mount.querySelector('.ltw-pal-list'); if (l) l.innerHTML = palette(); return; }
  });
  mount.addEventListener('change', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-sv')) { S.send.v[t.getAttribute('data-sv')] = t.value; return; }
    if (t.hasAttribute('data-mine')) { S.send.mine = t.checked; if (t.checked && S.send.miss) { S.send.miss = false; t.removeAttribute('aria-invalid'); var mm = mount.querySelector('[data-minemiss]'); if (mm) mm.parentNode.removeChild(mm); } return; }
    if (t.hasAttribute('data-cttag')) { S.ct.tag = t.value; return paint(); }
    if (t.hasAttribute('data-swapfile')) { var sfs = t.files ? [].slice.call(t.files) : []; t.value = ''; if (sfs.length) takeSwap(sfs); return; }
    if (t.hasAttribute('data-flfile')) { var ff = t.files && t.files[0]; t.value = ''; if (!ff) return; var okf = /\.(mp3|wav)$/i.test(ff.name); S.fl.file = okf ? ff.name : ''; S.fl.err = okf ? '' : M.flip.badKind; return paint(); }
    if (t.hasAttribute('data-mfile')) { var bf = t.files && t.files[0]; t.value = ''; if (bf) takeBeat(bf); return; }
    if (!t.hasAttribute('data-file')) return;
    var fs = t.files; if (fs && fs.length) { var picked = [].slice.call(fs); t.value = ''; takeFiles(picked); }
  });
  ['dragenter', 'dragover'].forEach(function (ev) { mount.addEventListener(ev, function (e) { var z = e.target.closest && e.target.closest('[data-drop]'); if (!z) return; e.preventDefault(); z.classList.add('is-over'); }); });
  mount.addEventListener('dragleave', function (e) { var z = e.target.closest && e.target.closest('[data-drop]'); if (z) z.classList.remove('is-over'); });
  mount.addEventListener('drop', function (e) {
    var z = e.target.closest && e.target.closest('[data-drop]'); if (!z) return; e.preventDefault();
    var fs = e.dataTransfer && e.dataTransfer.files; if (fs && fs.length) { if (z.getAttribute('data-drop') === 'match') takeBeat(fs[0]); else if (z.getAttribute('data-drop') === 'swap') takeSwap([].slice.call(fs)); else takeFiles(fs); }
  });
  mount.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); openPalette(); return; }
    if (e.key === 'Escape') { if (mount.querySelector('.ltw-pop')) { closePops(); return; } if (S.drawer) { S.drawer = false; paint(); } return; }
    if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-pq')) { var first = mount.querySelector('.ltw-pal-i'); if (first) first.click(); }
  });
  document.addEventListener('click', function (e) { if (!mount.contains(e.target)) closePops(); });
  /* 17 Dec · a phone: the window fills most of the screen, and a thumb scrolling down the page was caught in it (the page stood
     still while the window scrolled). On a touch screen the window now rests: a swipe over it moves the page. A tap anywhere in it
     wakes it, and it scrolls inside as before; it rests again once it has left the screen. Mouse and trackpad: as before. */
  if (window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches) {
    mount.classList.add('ltw-rest');
    mount.addEventListener('click', function () { mount.classList.remove('ltw-rest'); }, true);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (!es[es.length - 1].isIntersecting) mount.classList.add('ltw-rest'); }).observe(mount);
  }

  /* ---------- boot ---------- */
  shellEl = document.createElement('div'); shellEl.className = 'ltw-shell';
  mount.innerHTML = ''; mount.appendChild(shellEl);
  function readCount() {
    var src = document.querySelector('[data-open-briefs]:not([data-ltw-count])');
    var t = src && src.textContent.trim();
    if (t && /^\d[\d,]*\+$/.test(t) && t !== briefCount) { briefCount = t; var els = mount.querySelectorAll('[data-ltw-count]'); for (var i = 0; i < els.length; i++) els[i].textContent = t; }
  }
  paint(false);
  readCount(); setTimeout(readCount, 1500); setTimeout(readCount, 5000);
  setInterval(function () { var c = mount.querySelector('[data-ltw-clock]'); if (c) c.textContent = clock(); }, 30000);
  mount.classList.add('is-ready');
  /* 24 Dec · the everything screen opens a page of this window (js/s1224-everything.js) */
  document.addEventListener('ltw:go', function (e) { if (e.detail) go(String(e.detail)); });
})();
