# Jesus Love
جميع الحقوق محفوظة.

1. Firebase: فعّل Authentication (Anonymous + Email/Password) وFirestore وHosting.
2. أضف مستخدم الأدمن، وحط إيميله مكان ADMIN_EMAIL في firestore.rules وانشر القواعد.
3. الصق الإعدادات في firebase-config.js.

## البناء
- التطبيق: TypeScript في `src/` — `tsc -p .`
- المحتوى الجاهز: `content/*.txt` ثم `cargo run --manifest-path tools/Cargo.toml` (Rust)
- `cards.js` و`sw.js` و`worker.js`: JavaScript
