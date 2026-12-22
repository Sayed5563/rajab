# «تصميم القمر» — design (approved by the user, 22 Dec 2026)

**Why:** the user compared the site with rajabyoon.com and wants a clearer, better-looking site with *its own* identity (not a copy), the month's occasions visible, and every deed (dua, prayer or dhikr) opening *into* its own page with text and book page, instead of expanding downwards.

**What**
- Identity: the moon. Moon phase per night, turquoise sky by day, lapis sky at night, counter is a moon that fills up. Fonts: Reem Kufi (big dates), Readex Pro (UI), Scheherazade New (duas), all self-hosted.
- Bottom bar: اليوم / الشهر / الأدعية / المزيد. Everything else moves under المزيد.
- Today: sky with moon and date, strip of days 1–30, next occasion, day/night switch, then plain rows. «الآن» group first. Finished rows fold at the end.
- Reader: full page per deed. Tabs النص / صفحة الكتاب, font size, «أتممت», «العمل التالي». Phone back button returns to the same place.
- Month: moon grid, short summary, list of occasions (yellow joy, red grief). Fix: 3 Rajab is the martyrdom of Imam al-Hadi (a), not his birth.
- Setting: maghrib time (changes the view only).

**Must not change:** localStorage key and key names, 6 AM day start, linked fasting ticks, day list without the nightly two rak'as, offline use, PDF pages, dark mode, ما فاتني, الأعمال الكبرى.

**Not now:** hiding deeds / levels, extra duas (العهد، كميل، الندبة، الجامعة).

**Approaches:** (1) copy their layout: rejected by the user; (2) restyle only: does not give the reader; (3) own moon identity plus reader on top of the existing data and state: chosen.

**Occasion source:** sayyid-shouhadaa-center.com list; disputed ones carry «على رواية».
