"use strict";
// الإشعارات: الأدمن يبعت، والمستخدم يقرا ويرد مرة واحدة
(() => {
    if (!online())
        return;
    const au = firebase.auth(), db = firebase.firestore();
    let uid = null, notices = [], replies = [], stops = [], loaded = false;
    const mine = {}, drafts = {};
    const when = (at) => new Date(at).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' });
    const card = (n) => { const d = el('div', ''); d.className = 'b'; const p = el('p', n.text); p.className = 'pre'; d.append(p, el('small', when(n.at))); return d; };
    const seen = () => { try {
        return +localStorage.seenAt || 0;
    }
    catch {
        return 0;
    } };
    function badge() {
        if ($('notif').classList.contains('on') && notices[0])
            try {
                localStorage.seenAt = String(notices[0].at);
            }
            catch { }
        const c = notices.filter(n => n.at > seen()).length;
        $('bell').textContent = c ? '🔔 ' + c : '🔔';
    }
    function draw() {
        const box = $('nlist');
        box.textContent = notices.length ? '' : 'مفيش إشعارات لسه';
        for (const n of notices) {
            const d = card(n);
            if (n.reply && mine[n.id])
                d.append(el('p', '✔ ردك: ' + mine[n.id]));
            else if (n.reply && mine[n.id] === null) {
                const t = el('textarea', '');
                t.maxLength = 300;
                t.placeholder = 'اكتب ردك (رد واحد بس)';
                t.value = drafts[n.id] || '';
                t.oninput = () => drafts[n.id] = t.value;
                const b = el('button', 'ابعت الرد', async () => {
                    const text = t.value.trim();
                    if (!text)
                        return alert('اكتب الرد الأول');
                    if (!confirm('هتقدر ترد مرة واحدة بس. تبعت؟'))
                        return;
                    b.disabled = true;
                    try {
                        await db.doc(`replies/${n.id}_${uid}`).set({ nid: n.id, text, name: $('rname').value.trim(), at: Date.now() });
                        mine[n.id] = text;
                        draw();
                    }
                    catch {
                        b.disabled = false;
                        alert('الرد ما اتبعتش، جرّب تاني');
                    }
                });
                d.append(t, b);
            }
            box.append(d);
        }
        badge();
    }
    function loadMine() {
        const me = uid;
        for (const n of notices)
            if (n.reply && !(n.id in mine)) {
                mine[n.id] = undefined;
                db.doc(`replies/${n.id}_${me}`).get().then((d) => { if (me === uid) {
                    mine[n.id] = d.exists ? d.data().text : null;
                    draw();
                } })
                    .catch(() => { delete mine[n.id]; });
            }
    }
    function drawAdmin() {
        const box = $('nsent');
        box.textContent = '';
        for (const n of notices) {
            const d = card(n), r = replies.filter(x => x.nid === n.id).sort((a, b) => a.at - b.at);
            if (n.reply)
                d.append(el('p', `الردود: ${r.length}`), ...r.map(x => el('p', `↩ ${x.name || 'من غير اسم'}: ${x.text}`)));
            else
                d.append(el('small', ' · من غير رد'));
            d.append(el('br', ''), el('button', 'حذف', async () => {
                if (!confirm('تمسح الإشعار وردوده؟'))
                    return;
                await Promise.all(r.map(x => db.doc('replies/' + x.id).delete()));
                await db.doc('notices/' + n.id).delete();
            }));
            box.append(d);
        }
    }
    // ---------- إشعارات الموبايل ----------
    const canPush = () => !!(PUSH.publicKey && PUSH.workerUrl) && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    const bytes = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const idOf = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
    async function subscribe() {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(PUSH.publicKey) });
        await db.doc('subs/' + await idOf(sub.endpoint)).set({ endpoint: sub.endpoint, uid });
    }
    function pushButton() { $('penable').hidden = !canPush() || Notification.permission === 'granted'; }
    $('penable').onclick = async () => {
        try {
            if (await Notification.requestPermission() !== 'granted')
                return alert('الإشعارات مقفولة. افتحها من إعدادات المتصفح.');
            await subscribe();
            pushButton();
            alert('تم تفعيل الإشعارات ✅');
        }
        catch {
            alert('ما قدرتش أفعّل الإشعارات على الجهاز ده');
        }
    };
    async function wake() {
        if (!PUSH.workerUrl)
            return;
        const docs = (await db.collection('subs').get()).docs;
        const token = await au.currentUser.getIdToken();
        for (let i = 0; i < docs.length; i += 40) {
            const chunk = docs.slice(i, i + 40);
            const res = await fetch(PUSH.workerUrl, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                body: JSON.stringify({ endpoints: chunk.map((d) => d.data().endpoint) }) });
            if (!res.ok)
                throw new Error('push ' + res.status);
            const { gone } = await res.json();
            await Promise.all(chunk.filter((d) => gone.includes(d.data().endpoint)).map((d) => d.ref.delete()));
        }
    }
    async function send(reply) {
        const text = $('ntext').value.trim();
        if (!text)
            return alert('اكتب الإشعار الأول');
        try {
            await db.collection('notices').add({ text, reply, at: Date.now() });
            $('ntext').value = '';
        }
        catch (e) {
            return alert('الإشعار ما اتبعتش: ' + e.message);
        }
        try {
            await wake();
            alert('الإشعار اتبعت ✅');
        }
        catch (e) {
            console.warn(e);
            alert('الإشعار اتحفظ، بس إشعار الموبايل ما اتبعتش');
        }
    }
    $('sendR').onclick = () => send(true);
    $('sendN').onclick = () => send(false);
    $('bell').onclick = () => { show('notif'); badge(); pushButton(); };
    db.collection('notices').orderBy('at', 'desc').limit(20).onSnapshot((s) => {
        notices = s.docs.map((d) => ({ id: d.id, ...d.data() }));
        if (uid)
            loadMine();
        draw();
        drawAdmin();
        if (!loaded) {
            loaded = true;
            if (location.search.includes('n=1'))
                $('bell').click();
        }
    });
    au.onAuthStateChanged((u) => {
        stops.forEach(f => f());
        stops = [];
        replies = [];
        uid = u?.uid || null;
        for (const k in mine)
            delete mine[k];
        if (!uid)
            return;
        loadMine();
        draw();
        pushButton();
        if (canPush() && Notification.permission === 'granted')
            subscribe().catch(console.warn);
        if (!u.isAnonymous)
            stops.push(db.doc('admins/' + uid).onSnapshot((d) => {
                if (d.exists)
                    stops.push(db.collection('replies').onSnapshot((s) => { replies = s.docs.map((x) => ({ id: x.id, ...x.data() })); drawAdmin(); }));
            }));
    });
})();
