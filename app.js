"use strict";
const $ = (id) => document.getElementById(id);
function el(tag, text, onclick) {
    const e = document.createElement(tag);
    e.textContent = text;
    if (onclick)
        e.onclick = onclick;
    return e;
}
const store = {
    get(k) { try {
        return localStorage.getItem(k);
    }
    catch {
        return null;
    } },
    set(k, v) { try {
        localStorage.setItem(k, v);
    }
    catch { } },
};
// ---------- التنقل ----------
const tabs = { daily: ['📖', 'الرسالة'], quiz: ['🏆', 'المسابقة'], cards: ['🎁', 'البطاقات'], more: ['☰', 'المزيد'] };
const show = (k) => {
    document.querySelectorAll('section').forEach(s => s.classList.toggle('on', s.id === k));
    for (const b of Array.from($('nav').children))
        b.classList.toggle('on', b.dataset.k === k);
    scrollTo(0, 0);
};
for (const [k, [icon, name]] of Object.entries(tabs)) {
    const b = el('button', '', () => show(k));
    b.dataset.k = k;
    b.append(el('span', icon), el('small', name));
    $('nav').append(b);
}
show('daily');
$('acc').onclick = () => show('login');
// ---------- المحتوى الجاهز ----------
const today = () => new Date().toLocaleDateString('en-CA');
const dayNumber = () => Math.floor(Date.parse(today()) / 864e5);
// اللفة بتبدأ من يوم الإطلاق، فأول محتوى هو أول سطر
const START = Date.parse('2027-01-02') / 864e5;
const position = (length) => (((dayNumber() - START) % length) + length) % length;
const pick = (list) => list[position(list.length)];
const WARN_AT = 3;
// كام يوم فاضل بعد النهارده قبل ما المحتوى يتكرر
function checkRepeat() {
    const lines = [];
    for (const [name, total] of [['الآيات', window.CONTENT.daily.length + extraDaily.length], ['الأسئلة', window.CONTENT.quiz.length + extraQuiz.length]]) {
        const left = total - 1 - position(total);
        if (left <= WARN_AT)
            lines.push(left ? `⚠️ ${name}: فاضل ${left === 1 ? 'يوم جديد واحد' : left === 2 ? 'يومين جداد' : left + ' أيام جديدة'} وبعدها هتتكرر. ضيف من «إضافة سريعة».` : `⚠️ ${name}: النهارده آخر يوم، ومن بكرة هتتكرر. ضيف من «إضافة سريعة».`);
    }
    const box = $('warn');
    box.textContent = '';
    for (const t of lines)
        box.append(el('p', t));
    box.hidden = !lines.length;
    $('adm').textContent = lines.length ? '⚠️ لوحة الإدارة' : 'لوحة الإدارة';
}
let extraDaily = [], extraQuiz = [];
let adminDaily = null, adminQuiz = null;
let daily, quiz;
let answer = (_q, _right) => { alert('المسابقة محتاجة إنترنت'); return false; };
function renderDaily() {
    daily = adminDaily?.date === today() ? adminDaily : pick([...window.CONTENT.daily, ...extraDaily]);
    const m = $('msg');
    m.textContent = '';
    for (const t of [daily.v, daily.m, daily.q])
        if (t?.trim())
            m.append(el('p', t));
    if (daily.h && /^https:\/\//.test(daily.h)) {
        const a = el('a', '🎵 اسمع اللحن');
        a.href = daily.h;
        a.target = '_blank';
        a.rel = 'noopener';
        m.append(a);
    }
}
function renderQuiz() {
    quiz = adminQuiz?.date === today() ? adminQuiz : { ...pick([...window.CONTENT.quiz, ...extraQuiz]), id: today() };
    const box = $('qbox'), key = 'quiz' + quiz.id;
    box.textContent = '';
    box.append(el('p', quiz.q));
    quiz.o.map((t, i) => [t, i]).sort(() => Math.random() - .5).forEach(([t, i]) => box.append(el('button', t, () => {
        if (store.get(key))
            return alert('جاوبت على سؤال النهارده قبل كده');
        if (!answer(quiz, i === 0))
            return;
        store.set(key, '1');
        alert(i === 0 ? 'صح 🎉' : 'الإجابة: ' + quiz.o[0]);
    })));
}
renderDaily();
renderQuiz();
checkRepeat();
// ---------- البطاقات ----------
const F = [['الميلاد المجيد', '🌟', 'كل سنة وأنت طيب، المسيح وُلد'], ['الختان', '🕊️'], ['الغطاس', '💧'], ['عرس قانا الجليل', '🏺'], ['دخول المسيح الهيكل', '🕯️'], ['البشارة', '⚜️'], ['أحد الشعانين', '🌿'], ['خميس العهد', '🍇'], ['القيامة المجيد', '🌅', 'المسيح قام.. بالحقيقة قام'], ['أحد توما', '✋'], ['دخول المسيح أرض مصر', '🌴'], ['الصعود', '☁️'], ['العنصرة', '🔥'], ['الرسل', '📜'], ['التجلي', '✨'], ['العذراء مريم', '🌹'], ['النيروز', '🌾'], ['الصليب', '✝️'], ['رأس السنة', '🎆']];
const feast = $('feast'), cv = $('cv');
for (const s of [feast, $('tf')])
    F.forEach((f, i) => s.add(new Option('عيد ' + f[0], String(i))));
const load = (src) => new Promise((ok, no) => { const i = new Image; i.onload = () => ok(i); i.onerror = no; i.src = src; });
let logo = 'icon.png', custom = [], bg = null;
let style = -1, ty = null, iconLogo = null;
const P = [['#0b3a68', '#f6ecd6'], ['#7c0f17', '#ffe9b0'], ['#f6ecd6', '#5a1015']];
function wrap(c, t, y, w, h) {
    let l = '';
    for (const word of t.split(/\s+/)) {
        if (l && c.measureText(l + ' ' + word).width > w) {
            c.fillText(l, 540, y);
            y += h;
            l = word;
        }
        else
            l = l ? l + ' ' + word : word;
    }
    c.fillText(l, 540, y);
    return y + h;
}
async function draw() {
    const c = cv.getContext('2d'), f = F[+feast.value], [a, b] = P[style] || P[0];
    const to = $('to').value.trim(), from = $('from').value.trim(), note = $('note').value.trim(), z = +$('size').value || 1;
    c.direction = 'rtl';
    c.textAlign = 'center';
    if (!bg && style < 0)
        return drawIcon(c, +feast.value, { to, from, note, size: z, logo: iconLogo });
    if (bg)
        c.drawImage(bg.img, 0, 0, 1080, 1350);
    else {
        const g = c.createRadialGradient(540, 380, 50, 540, 600, 1000);
        g.addColorStop(0, ['#1f5591', '#a82531', '#fffaf0'][style]);
        g.addColorStop(1, ['#061a33', '#3d060b', '#e9d6ad'][style]);
        c.fillStyle = g;
        c.fillRect(0, 0, 1080, 1350);
        c.fillStyle = c.strokeStyle = style === 2 ? '#9a7425' : '#e2bd6a';
        for (let i = 0; i < 90; i++) {
            c.globalAlpha = .15 + (i % 5) / 10;
            c.beginPath();
            c.arc(70 + i * 397 % 940, 70 + i * 233 % 1200, 1 + i % 4, 0, 7);
            c.fill();
        }
        c.globalAlpha = .35;
        c.lineWidth = 2;
        for (let i = 0; i < 36; i++) {
            const t = i * Math.PI / 18, r = i % 2 ? 235 : 275;
            c.beginPath();
            c.moveTo(540 + 180 * Math.cos(t), 330 + 180 * Math.sin(t));
            c.lineTo(540 + r * Math.cos(t), 330 + r * Math.sin(t));
            c.stroke();
        }
        c.globalAlpha = 1;
        for (const [m, w] of [[34, 6], [54, 2]]) {
            c.lineWidth = w;
            c.beginPath();
            c.roundRect(m, m, 1080 - 2 * m, 1350 - 2 * m, [420, 420, 30, 30]);
            c.stroke();
        }
        c.lineWidth = 5;
        c.beginPath();
        c.arc(540, 330, 160, 0, 7);
        c.stroke();
        c.font = '170px serif';
        c.fillText(f[1], 540, 390);
    }
    let y = ty ?? (bg ? bg.y : 600);
    c.save();
    if (bg) {
        c.shadowColor = '#000';
        c.shadowBlur = 14;
        c.shadowOffsetY = 3;
    }
    c.fillStyle = bg ? '#fff' : b;
    c.font = `700 ${82 * z}px Amiri`;
    y = wrap(c, 'عيد ' + f[0] + ' سعيد', y, 940, 100 * z);
    c.font = `700 ${48 * z}px Cairo`;
    if (to)
        y = wrap(c, 'إلى: ' + to, y + 10, 920, 72 * z);
    y = wrap(c, note || f[2] || 'كل سنة وأنت طيب', y + 10, 920, 72 * z);
    if (from)
        wrap(c, 'من: ' + from, y + 20, 920, 72 * z);
    c.restore();
    c.direction = 'rtl';
    c.textAlign = 'center';
    c.fillStyle = bg ? '#fff' : b;
    try {
        c.drawImage(await load(logo), 70, 1150, 130, 130);
    }
    catch { }
    c.font = '36px Cairo';
    c.fillText('Jesus Love', 540, 1260);
}
// يختار أهدى منطقة في الصورة (أقل تفاصيل) لوضع الكلام
function calm(img) {
    const v = document.createElement('canvas');
    v.width = 108;
    v.height = 135;
    const c = v.getContext('2d');
    c.drawImage(img, 0, 0, 108, 135);
    const d = c.getImageData(0, 0, 108, 135).data, row = [];
    for (let y = 0; y < 135; y++) {
        let s = 0;
        for (let x = 8; x < 100; x++) {
            const i = (y * 108 + x) * 4;
            s += Math.abs(d[i] + d[i + 1] + d[i + 2] - d[i + 4] - d[i + 5] - d[i + 6]);
        }
        row.push(s);
    }
    let best = 20, min = 1e12;
    for (let y = 10; y <= 55; y++) {
        const s = row.slice(y, y + 60).reduce((p, q) => p + q);
        if (s < min) {
            min = s;
            best = y;
        }
    }
    return best * 10 + 90;
}
function designs() {
    const d = $('designs');
    d.textContent = '';
    bg = null;
    ty = null;
    d.append(el('button', 'أيقونة', () => { style = -1; bg = null; ty = null; draw(); }));
    P.forEach((_, i) => d.append(el('button', 'تصميم ' + (i + 1), () => { style = i; bg = null; ty = null; draw(); })));
    custom.filter(t => t.feast === feast.value).forEach((t, i) => d.append(el('button', 'كارت ' + (i + 1), async () => { const img = await load(t.img); bg = { img, y: calm(img) }; ty = null; draw(); })));
    draw();
}
feast.onchange = designs;
for (const i of ['to', 'from', 'note', 'size'])
    $(i).oninput = draw;
for (const n of window.CONTENT.notes)
    $('notes').append(el('button', n, () => { $('note').value = n; draw(); }));
cv.onpointermove = e => { if (e.buttons) {
    const r = cv.getBoundingClientRect();
    ty = Math.max(100, Math.min(800, (e.clientY - r.top) / r.height * 1350));
    draw();
} };
function share(c) {
    c.toBlob(async (b) => {
        const file = new File([b], 'jesus-love.png', { type: 'image/png' });
        if (navigator.canShare?.({ files: [file] })) {
            try {
                await navigator.share({ files: [file] });
            }
            catch { }
        }
        else {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(file);
            a.download = file.name;
            a.click();
        }
    });
}
$('shareCard').onclick = () => share(cv);
$('shareMsg').onclick = async () => {
    const v = document.createElement('canvas');
    v.width = 1080;
    let c = v.getContext('2d');
    const rows = [];
    for (const [t, font, h] of [[daily.v, '700 60px Amiri', 96], [daily.m, '42px Cairo', 68], [daily.q, '700 42px Cairo', 68]]) {
        if (!t?.trim())
            continue;
        if (rows.length)
            rows.push(['', font, 30]);
        c.font = font;
        for (const para of t.trim().split('\n')) {
            let l = '';
            for (const w of para.split(/\s+/)) {
                if (l && c.measureText(l + ' ' + w).width > 920) {
                    rows.push([l, font, h]);
                    l = w;
                }
                else
                    l = l ? l + ' ' + w : w;
            }
            rows.push([l, font, h]);
        }
    }
    v.height = rows.reduce((s, r) => s + r[2], 0) + 260;
    c = v.getContext('2d');
    c.fillStyle = P[0][0];
    c.fillRect(0, 0, 1080, v.height);
    c.fillStyle = P[0][1];
    c.direction = 'rtl';
    c.textAlign = 'center';
    let y = 50;
    for (const [t, font, h] of rows) {
        y += h;
        c.font = font;
        c.fillText(t, 540, y);
    }
    try {
        c.drawImage(await load(logo), 70, v.height - 170, 130, 130);
    }
    catch { }
    c.font = '36px Cairo';
    c.fillText('Jesus Love', 540, v.height - 80);
    share(v);
};
load(logo).then(i => { iconLogo = i; draw(); }).catch(() => { });
designs();
document.fonts.load('700 82px Amiri', 'عيد').then(draw);
document.fonts.load('48px Cairo', 'عيد').then(draw);
if ('serviceWorker' in navigator)
    navigator.serviceWorker.register('sw.js');
const shrink = async (file, w, h) => {
    const i = await load(URL.createObjectURL(file)), v = document.createElement('canvas');
    v.width = w;
    v.height = h;
    v.getContext('2d').drawImage(i, 0, 0, w, h);
    return v.toDataURL('image/jpeg', .8);
};
// ---------- Firebase (لو مفيش نت المحتوى الجاهز بيفضل شغال) ----------
const online = () => typeof firebase !== 'undefined' && !!window.firebaseConfig?.apiKey;
if (online()) {
    firebase.initializeApp(firebaseConfig);
    const au = firebase.auth(), db = firebase.firestore(), inc = firebase.firestore.FieldValue.increment(1);
    let me = null, off = [];
    answer = (_q, right) => {
        const n = $('pname').value.trim();
        if (!n) {
            alert('اكتب اسمك الأول');
            return false;
        }
        if (!au.currentUser) {
            alert('استنى ثانية وجرب تاني');
            return false;
        }
        if (right)
            db.doc('scores/' + au.currentUser.uid).set({ n, p: inc }, { merge: true }).catch(() => alert('النقطة ما اتسجلتش'));
        return true;
    };
    function adminPanels() {
        return [
            db.collection('suggestions').orderBy('at', 'desc').onSnapshot((s) => {
                const b = $('suggs');
                b.textContent = s.empty ? 'لسه مفيش اقتراحات' : '';
                s.forEach((d) => {
                    const x = d.data(), p = el('p', x.text);
                    p.className = 'pre';
                    b.append(p, el('small', (x.name || 'من غير اسم') + ' · ' + new Date(x.at).toLocaleDateString('ar-EG') + ' '), el('button', 'حذف', () => { if (confirm('تمسح الاقتراح؟'))
                        d.ref.delete(); }));
                });
            }, (e) => { $('suggs').textContent = 'الاقتراحات مش ظاهرة: ' + e.message; }),
            db.collection('users').onSnapshot(async (s) => {
                const a = (await db.collection('admins').get()).docs.map((d) => d.id);
                $('users').textContent = '';
                s.forEach((x) => {
                    if (x.id === me.uid)
                        return;
                    const on = a.includes(x.id), r = db.doc('admins/' + x.id), p = el('p', x.data().email + ' ');
                    p.append(el('button', on ? 'رجّعه مستخدم عادي' : 'خليه أدمن', async (e) => { await (on ? r.delete() : r.set({})); e.target.textContent = 'تم'; }));
                    $('users').append(p);
                });
            }),
        ];
    }
    au.onAuthStateChanged((u) => {
        if (!u)
            return au.signInAnonymously();
        off.forEach(f => f());
        off = [];
        me = u;
        $('adm').hidden = true;
        $('acc').textContent = u.isAnonymous ? 'دخول الإدارة' : 'خروج';
        if (u.isAnonymous)
            return;
        show('daily');
        db.doc('users/' + u.uid).set({ email: u.email });
        off.push(db.doc('admins/' + u.uid).onSnapshot((d) => {
            $('adm').hidden = !d.exists;
            if (d.exists)
                off.push(...adminPanels());
        }));
    });
    $('adm').onclick = () => show('admin');
    $('acc').onclick = () => me && !me.isAnonymous ? au.signOut() : show('login');
    const fail = () => alert('راجع الإيميل وكلمة السر (6 حروف على الأقل)');
    $('in').onclick = () => au.signInWithEmailAndPassword($('em').value, $('pw').value).catch(fail);
    $('up').onclick = () => au.createUserWithEmailAndPassword($('em').value, $('pw').value).catch(fail);
    db.doc('settings/app').onSnapshot((d) => {
        const x = d.data() || {}, box = $('links');
        box.textContent = '';
        for (const [k, i, t] of [['wa', 'lwa', 'قناة الواتساب'], ['fb', 'lfb', 'صفحة الفيسبوك']]) {
            $(i).value = x[k] || '';
            if (/^https:\/\//.test(x[k])) {
                const a = el('a', t);
                a.href = x[k];
                a.target = '_blank';
                a.rel = 'noopener';
                box.append(a);
            }
        }
        if (x.logo) {
            logo = $('logo').src = x.logo;
            load(logo).then(i => { iconLogo = i; draw(); });
        }
    });
    db.doc('daily/now').onSnapshot((d) => { adminDaily = d.data() || null; renderDaily(); });
    db.doc('quiz/now').onSnapshot((d) => { adminQuiz = d.data() || null; renderQuiz(); });
    db.collection('library').onSnapshot((s) => {
        const all = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.at || 0) - (b.at || 0));
        extraDaily = all.filter((x) => x.type === 'daily');
        extraQuiz = all.filter((x) => x.type === 'quiz');
        renderDaily();
        renderQuiz();
        checkRepeat();
        const box = $('lib');
        box.textContent = all.length ? '' : 'لسه مضفتش حاجة';
        for (const x of all) {
            const p = el('p', x.type === 'daily' ? x.v : x.q + ' ');
            p.append(el('button', 'حذف', () => { if (confirm('تمسحه؟'))
                db.doc('library/' + x.id).delete(); }));
            box.append(p);
        }
    }, () => { $('lib').textContent = 'انشر قواعد Firestore الجديدة عشان الإضافة السريعة تشتغل'; });
    db.collection('scores').orderBy('p', 'desc').limit(10).onSnapshot((s) => {
        $('board').textContent = 'الترتيب';
        s.forEach((d) => $('board').append(el('div', d.data().n + ' — ' + d.data().p)));
    });
    db.collection('templates').onSnapshot((s) => { custom = s.docs.map((d) => d.data()); designs(); });
    $('ssend').onclick = async () => {
        const t = $('stext').value.trim();
        if (!t)
            return alert('اكتب الاقتراح الأول');
        const b = $('ssend');
        b.disabled = true;
        try {
            await db.collection('suggestions').add({ text: t, name: $('sname').value.trim(), at: Date.now() });
            $('stext').value = '';
            alert('وصل للإدارة، شكرًا ليك 🙏');
        }
        catch {
            alert('الاقتراح ما اتبعتش، جرّب تاني بعدين');
        }
        b.disabled = false;
    };
    const save = (p) => p.then(() => alert('تم')).catch((e) => alert(e.message));
    $('saveL').onclick = () => {
        const wa = $('lwa').value.trim(), fb = $('lfb').value.trim();
        if ([wa, fb].some(l => l && !/^https:\/\//.test(l)))
            return alert('اللينك لازم يبدأ بـ https://');
        save(db.doc('settings/app').set({ wa, fb }, { merge: true }));
    };
    $('saveD').onclick = () => {
        if (!$('av').value.trim())
            return alert('اكتب الآية الأول');
        save(db.doc('daily/now').set({ v: $('av').value, m: $('am').value, q: $('aq').value, h: $('ah').value, date: today() }));
    };
    $('saveQ').onclick = () => {
        const o = ['o0', 'o1', 'o2'].map(i => $(i).value.trim()), q = $('qq').value.trim();
        if (!q || o.some(x => !x))
            return alert('املا السؤال والتلات إجابات');
        save(db.doc('quiz/now').set({ id: Date.now(), q, o, date: today() }));
    };
    // إضافة سريعة: كل سطر عنصر، والخانات بينها |
    $('bulk').onclick = () => {
        const type = $('btype').value, batch = db.batch();
        const lines = $('btext').value.split('\n').map(l => l.trim()).filter(Boolean);
        if (!lines.length || lines.length > 400)
            return alert('اكتب من سطر لحد 400 سطر');
        for (const [n, line] of lines.entries()) {
            const p = line.split('|').map(x => x.trim());
            if (type === 'quiz' ? p.length !== 4 || p.some(x => !x) : !p[0] || p.length > 3)
                return alert('راجع السطر رقم ' + (n + 1));
            const at = Date.now() + n; // عشان الجديد يتحط في آخر اللفة
            batch.set(db.collection('library').doc(), type === 'quiz' ? { type, at, q: p[0], o: p.slice(1) } : { type, at, v: p[0], m: p[1] || '', q: p[2] || '' });
        }
        save(batch.commit().then(() => { $('btext').value = ''; }));
    };
    $('lf').onchange = async (e) => {
        const i = await load(URL.createObjectURL(e.target.files[0])), v = document.createElement('canvas');
        v.width = v.height = 400;
        const k = 400 / Math.max(i.width, i.height), w = i.width * k, h = i.height * k;
        v.getContext('2d').drawImage(i, (400 - w) / 2, (400 - h) / 2, w, h);
        save(db.doc('settings/app').set({ logo: v.toDataURL('image/png') }, { merge: true }));
    };
    $('tfile').onchange = async (e) => save(db.collection('templates').add({ feast: $('tf').value, img: await shrink(e.target.files[0], 1080, 1350) }));
}
// ---------- تثبيت التطبيق ----------
if (!matchMedia('(display-mode: standalone)').matches && !navigator.standalone) {
    let ask = null;
    const b = $('install');
    b.hidden = false;
    b.onclick = async () => {
        if (!ask)
            return alert('من قائمة المتصفح اختار: إضافة إلى الشاشة الرئيسية');
        ask.prompt();
        const r = await ask.userChoice;
        ask = null;
        if (r.outcome === 'accepted')
            b.hidden = true;
    };
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; });
    addEventListener('appinstalled', () => { b.hidden = true; });
}
