# صفحة «اليوم» المختصرة — خطة التنفيذ

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** صفحة «اليوم» أقصر وأسرع: كل عمل في سطر، المنجز يُطوى في الأسفل، وبطاقة «⏱ الآن» بما حان وقته.

**Architecture:** كل شيء في `index.html` (ملف واحد، JS عادي). نعدّل `taskHTML` و`list` (شكل السطر الواحد يسري على كل الموقع)، ونطوي المنجز بـ CSS `order` + صنف على القائمة بلا إعادة رسم، ونضيف `nowItems`/`nowCard` في `renderToday`.

**Tech Stack:** HTML/CSS/JS بلا مكتبات؛ اختبارات Playwright (مثبّت مسبقاً) كسكربتات node في `tests/`، تُشغَّل على `python3 -m http.server 8765`.

**Spec:** `docs/superpowers/specs/2026-12-12-today-compact-design.md`

## Global Constraints
- مفتاح الحفظ `rajab1448_v1` وأسماء المفاتيح (`c{n}-i`، `d{n}-i`، `n{n}-i`، `f{n}-i`، `r{n}-i`، `rt{n}-0`، `d{n}_{k}`) لا تتغيّر.
- اليوم يبدأ ٦ صباحاً (`DAY_START`)؛ الأوقات: صباح ٦–١٢، ظهر/عصر ١٢–١٧، مساء/ليل ١٧–٦.
- بطاقة «الآن»: حدّ أقصى ٥ أعمال، ثم سطر «و N أخرى».
- نص الطيّ: `✓ أنجزت N — اضغط لعرضها` / `إخفاء المنجز`.
- لا قفز في الصفحة عند التأشير؛ لا خطأ في الـ console.

## Review Focus
1. تأشير عمل في «الآن» يؤشّر نفس العمل في بطاقته (نفس `data-k`) ويحدّث عدّاد الطيّ في القائمتين — اختبار في Task 2.
2. إلغاء تأشير عمل من داخل المنجز المطويّ المفتوح يعيده لمكانه بين غير المنجز — Task 1.
3. خطوات أم داود/المبعث (`ol.st`) وما فاتني يبقيان يعملان بالشكل الجديد — Task 1 (تشغيل t10 + فتح التبويبات بلا أخطاء).
4. يوم ٣٠ ليلاً (لا ليلة ٣١) ويوم ٠ (ليلة الشهر الأولى) لا يكسران «الآن» — Task 2.
5. الوضع الليلي: السطر والطيّ مقروءان — Task 1 (لقطة شاشة).

---

### Task 1: سطر واحد لكل عمل + طيّ المنجز

**Files:**
- Modify: `index.html` (`taskHTML`، `list`، `commonList`، CSS، معالج `change`)
- Test: `tests/compact.test.js`

**Interfaces:**
- Produces: `taskHTML(it,key)` بنفس التوقيع؛ يُخرج `<li class="t1 [done]"><div class="row"><input type="checkbox" data-k=…><details class="tx"><summary><span class="tt">…</span>[أساسي]</summary><div class="det">[📖 ص]…</div></details></div></li>`.
- Produces: `foldLi()` → `'<li class="fold" onclick="foldToggle(this)"></li>'` يُلحق بآخر كل `ul.tasks`؛ `refreshFolds(root=document)` يكتب نصّ كل `li.fold` من عدد `li.done` في قائمته ويخفيه عند ٠؛ `foldToggle(li)` يبدّل صنف `showdone` على الـ ul.
- CSS: `ul.tasks{display:flex;flex-direction:column}`، `li.done{order:90}`، `li.fold{order:80}`، `ul.tasks:not(.showdone)>li.done{display:none}`.

- [ ] **Step 1: الاختبار** `tests/compact.test.js` (الوقت `2026-12-12T10:00`، Pixel 7):
  - كل `#v-today li.t1` ارتفاعه ≤ 70px وهو مغلق.
  - الضغط على `summary` لـ `c1-4` يُظهر `.det` فيه «📖 ص ٢٨».
  - تأشير `c1-3` ⇒ يختفي سطره، و`li.fold` في قائمته نصّه `✓ أنجزت ١ — اضغط لعرضها`، و`window.scrollY` لم يتغيّر.
  - الضغط على `li.fold` ⇒ يظهر `c1-3` في الأسفل؛ إلغاء تأشيره ⇒ يعود ويختفي `li.fold`.
  - بعد إعادة التحميل يبقى `st.done['c1-3']` كما تُرك.
- [ ] **Step 2:** `node tests/compact.test.js` ⇒ يفشل (لا `li.t1`).
- [ ] **Step 3:** نفّذ الواجهات أعلاه؛ استدعِ `refreshFolds()` في نهاية كل render وفي معالج `change` بعد مزامنة الخانات.
- [ ] **Step 4:** `node tests/compact.test.js` ⇒ `PASS`؛ و`node tests/regress.test.js` (نسخة t10: كل التبويبات × ٥ تواريخ) ⇒ `errs []`؛ لقطة الوضع الليلي سليمة.
- [ ] **Step 5:** commit «One-line task rows; fold completed items».

### Task 2: بطاقة «⏱ الآن»

**Files:**
- Modify: `index.html` (دوال جديدة قبل `renderToday`، واستدعاء فيه)
- Test: `tests/now.test.js`

**Interfaces:**
- Consumes: `taskHTML`، `foldLi`، `refreshFolds` (Task 1)؛ `zkHTML(n,x)`، `dailyZ(n)`، `commonItems(n)`، `itemsOf(n)`، `isFri`، `DAY_START`.
- Produces: `nowSlot(h:number) -> 'am'|'pm'|'night'`؛ `nowItems(i:number,h:number) -> Array<{t:'chk',key:string,it:object}|{t:'z',n:number,x:object}>` (غير المنجز فقط، بالترتيب في الـ spec)؛ `nowCard(i:number) -> string` (بطاقة `#tnow`، أول ٥ ثم `و N أخرى` يقفز إلى `#tday` أو `#tnight`؛ وعند الفراغ `✓ أنجزت أعمال هذا الوقت`).
- ترتيب الصباح: `i70a`، `c{i}-3`، `c{i}-4`، ثم `d{i}-*` (`core` أولاً). الظهر: `i70b`، `f{i}-*` إن جمعة، `d{i}-*`، ثم `is`/`th`/`tw`. الليل (n=i+1 ≤ ٣٠): `r{n}-*` إن رغائب، `n{n}-*`، `c{n}-1`، ثم `i70b` إن لم يتمّ.

- [ ] **Step 1: الاختبار** `tests/now.test.js`:
  - `2026-12-12T09:00` ⇒ أول عنصر في `#tnow` عدّاد `i70a`، و`#tnow` يضم `c1-3`.
  - `2026-12-12T20:00` ⇒ `#tnow` يضم `n2-0` و`c2-1`، ولا يضم `c1-3`.
  - `2026-12-13T03:00` ⇒ نفس عناصر ليل الليلة ٢ (اليوم ما زال ١).
  - تأشير `c1-3` من `#tnow` ⇒ خانة `c1-3` في قائمة النهار مؤشّرة أيضاً، ويختفي من «الآن».
  - `2026-12-11T20:00` (يوم ٠) و`2027-01-10T21:00` (يوم ٣٠) ⇒ بلا أخطاء.
- [ ] **Step 2:** `node tests/now.test.js` ⇒ يفشل (لا `#tnow`).
- [ ] **Step 3:** نفّذ الدوال؛ أدرج `nowCard(i)` بعد بطاقة اليوم وقبل `alertsCard(i)`؛ عند تأشير عنصر داخل `#tnow` يُعاد رسم البطاقة وحدها (`outerHTML`) بلا قفز.
- [ ] **Step 4:** `node tests/now.test.js` و`compact` و`regress` ⇒ كلها تمرّ.
- [ ] **Step 5:** commit «Now card on Today page»؛ ثم push إلى GitHub ونشر `index.html` في Claude.
