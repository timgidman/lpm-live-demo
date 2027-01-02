# Interactive Bibles Come Alive (Leaders Series) - change log
- v79 (2027-01-02): chapter screens: slim top, verses first. Back/Home smaller, voice row and scroll/verse row thin, Bible Gateway, overview and study tools moved below the chapter. Component: slim-top.css (index.html and quiet.html). Waiting for Tim.
- v78 (2027-01-02): lectern front page, upright Holy Bible opening page, three small buttons lower left, QR 10% larger. Includes v75-v77 changes. quiet.html unchanged.
- v74 (2026-12-30): Sound and Scroll are separate switches. The voice moves the page only when Scroll is ON. Components: lpm-john-audio.js mark(), scroll loop. Also: scroll pace slowed to about 130 words a minute; yellow Close removed from Spotlight (Home / Go back leave it). Waiting for Tim.
- v73 (2026-12-30): wide, dark, always visible scroll bar (arrows on tablet/laptop). Component: ../lpm-scrollbar.css. Waiting for Tim.
- v72 (2026-12-30): phone, tablet and laptop: voice and Spotlight buttons sit at the top and never float over the page.
- v71 (2026-12-29): One control bar just above the current verse: Sound left, Iron John / Grace Ann right, gold Spotlight button with the main functions. Other sound buttons and the old voice strip removed. Waiting for Tim.
- v70 (2026-12-29): Iron John on every opening; reads all books (KJV, recorded audio on the "audio" branch, filling in as recording finishes) and menu words. Grace Ann is a choice for John only. Commentary and study text still use the phone voice. Waiting for Tim.
- v69 (2026-12-29): Iron John / Grace Ann buttons moved to the top of the screen; on John, Sound now switches to King James and plays the chosen voice (v44 bar was off screen and only worked on KJV). Other books and menu words still use the phone voice. Waiting for Tim.

## v68 and v68 No Voice (2026-12-29) IRON JOHN IS THE DEFAULT
- Tim: Iron John first, user may change to Grace Ann. Sound buttons on John (KJV) use the chosen voice. Waiting for Tim.

## v67 and v67 No Voice (2026-12-29) JOHN IN HUMAN VOICES
- John (King James), all 21 chapters, recorded in Grace Ann and Iron John (john-audio/, lpm-john-audio.js). Waiting for Tim.

## v66 and v66 No Voice (2026-12-29) BETTER VOICE
- Tim: recent versions used a poor voice. Some Listen buttons skipped the best-voice picker.
- All speech now goes through lpm-voice-best.js (repo root). Status: waiting for Tim to confirm.

## v65 and v65 No Voice (2026-12-27) MORE RESOURCES AND GATEWAY
- Added More Resources (opens over the Bible; Back returns to your place) and Bible Gateway buttons (NIV, NKJV, NLT, ESV links).
- Screen sizing checked at phone (390), tablet (820) and desktop (1366) widths on the menu and More Resources: automatic, no sideways overflow.
- Approved by Tim 2026-12-27 to go public. Waiting for him to check on his phone.

- Menu now has XXXI items; More Resources is XXVI, Tap a verse stays last.

## v63 and v63 No Voice (2026-12-27) MENU TIDY
- Removed the Try What's New heading between XXIV and XXV.
- Last item XXX is now named Tap a verse: key words and related verses.
- Status: WORKING PROPERLY, confirmed by Tim 2026-12-27.

## v62 and v62 No Voice (2026-12-27) TAP A VERSE MOVED
- Tim: Tap a Verse goes to Share & Teach; Try What's New keeps items 1-3.
- Try What's New screens now fit when the phone is zoomed in (Tim's picture showed them running off both sides).
- Status: waiting for Tim to confirm.

## v61 and v61 No Voice (2026-12-27) TRY WHAT'S NEW
- Tim: add a new section with two Bibles side by side, one-minute book overviews, free book videos, and tap-a-verse key words with related verses.
- Added as whats-new.js (in LPM-IBA-Leaders, shared by all three pages). Videos are links to BibleProject.
- Status: waiting for Tim to confirm.

## v60 (2026-12-27)
- Tim: v59 maps still did not show on his phone. Maps are now picture files (maps/*.png) at the top of each map screen, fit to width, with a button to enlarge. Index and No Voice.
- Waiting for Tim to confirm.

## v59 (2026-12-27)
- Maps: map pictures were squashed to a thin line on phones; now full height. Index and No Voice.
- Waiting for Tim to confirm.

## v58 and v58 No Voice (2026-12-27) YLT IS A REGULAR BIBLE
- Tim: YLT should be listed and work like the other versions. It is now in the version buttons and Compare; removed from the Share & Teach menu.
- Fixed: Compare now loads whichever versions are picked (BBE, NHEB, YLT could fail before).
- Status: waiting for Tim to confirm.

## v57 and v57 No Voice (2026-12-27) SEE YOUR BIBLE CHOICE
- Tim: touching a Bible version did nothing. Test taps did switch it, but no change showed on screen.
- A large pop-up now names the Bible and shows John 3:16 in it. New Beginnings reader also moves to the verses.
- Status: waiting for Tim to confirm.

## v56 and v56 No Voice (2026-12-27) YLT IN SHARE & TEACH
- Added Young's Literal Translation (1898, public domain) as a button in the Share & Teach add-on section.
- Status: waiting for Tim to confirm.

## v55 and v55 No Voice (2026-12-27) NO MORE DEAD ENDS
- HOME added at top right beside BACK on every screen below the first menu; title, voice button and X moved under them.
- The phone's own Back key now goes up one level instead of leaving the Bible.
- Tested by automated tapping of 220 buttons per copy (not every single verse or chapter).
- Status: waiting for Tim to confirm.

## v54 and v54 No Voice (2026-12-27) TAPS AND BACK
- Tim: taps did nothing and Back not seen on Read the Bible; his picture looks zoomed in.
- Pinch zoom and sideways drift turned off; spare BACK button if a phone zooms anyway.
- Taps not reproduced failing in test browser. Status: waiting for Tim to confirm.

## v53 and v53 No Voice (2026-12-27) SHARE & TEACH
- Gift Page moved out of the add-on section (free, part of the Bible). Heading renamed Share & Teach.
- Status: waiting for Tim to confirm.

## v52 and v52 No Voice (2026-12-27) ACTIVE VERSE
- The verse being scrolled, read or tapped is light green with black bold print, in every translation.
- Status: waiting for Tim to confirm.

## v51 and v51 No Voice (2026-12-27) LIGHTING, BIBLES, FONTS
- First menu: brightness, Bible version and font choices are under one short button that opens and closes.
- Status: waiting for Tim to confirm.

## v50 and v50 No Voice (2026-12-27) BACK BUTTON
- One large yellow BACK button, top left, on every screen below the first menu; goes up one level.
- Chain buttons were black on black; now gold on brown.
- Status: waiting for Tim to confirm.

## v49 and v49 No Voice (2026-12-27) OPENING SCREEN AND SOUND
- Problem: in the phone's wide layout the v46 enlargement pushed the green open button off the screen.
- Fix: opening screen scales to fit; SOUND and TAP TO OPEN are at the top.
- Sound is ON at start: swishes on the opening tap, pages read themselves until SOUND is tapped off. Scroll is separate.
- Status: waiting for Tim to confirm.

## v47 No Voice (quiet.html) and v48 (2026-12-27) TAP TO SELECT
- Problem: tapping a verse did not select it; only the Verse drop-down moved the highlight.
- Fix: a tap on a verse highlights it, sets the Verse box and moves the star to it.
- Chapter title no longer breaks a book name in two.
- Status: waiting for Tim to confirm.

## v46 (2026-12-27)
- Voice never starts by itself; it waits for SOUND. Scroll waits for SCROLL.
- With sound on, tapping another verse or paragraph reads from there.
- Smaller SOUND / SCROLL buttons.
- Know God cards held to the screen; a phone stuck in wide desktop layout is scaled back.
- Status: waiting for Tim to confirm.

## v45 No Voice (2026-12-27, file quiet.html)
- Same Bible as v46 with no voice, no SOUND, no SCROLL, no Speed.
- Status: waiting for Tim to confirm.

## v44 (2026-12-27) SCROLL FIX
- CAUSE: the v40 opening page added a second function named start() in the same script as Scroll's start(). The second one replaced the first, so SCROLL did nothing in v40 to v43.
- FIX: Scroll's functions renamed scStart() / scStop(). Touch pause now 1.5 seconds, the same as New Beginnings v30.
- TEST: with a stand-in voice that really "speaks": sound on + scroll off holds still; scroll on moves; scroll off stops.
- RULE: test SOUND and SCROLL both ways on every new version.
- Status: waiting for Tim to confirm.

## v43 (2026-12-27)
- Dark red replaced everywhere: buttons and labels are now medium brown with bold gold lettering; dark red lettering on cream is now medium brown.
- SOUND OFF stays bright red.
- Status: waiting for Tim to confirm.

## v42 (2026-12-26)
- All print darker and bolder (near-black brown, heavy lettering).
- Menu page top: SOUND, Extra Bright, Bible version, settings, then the choices.
- Page held to the width of the phone (Tim's screen showed it cut off on the right; cause not reproduced in testing).
- Status: waiting for Tim to confirm.

## v41 (2026-12-26)
- Third page and beyond open with sound (chapters read from verse 1; other pages read aloud).
- Detail pages: solid cream background, dark bold brown lettering.
- SOUND, BACK, MENU at the top of each detail page; on the menu page, Extra Bright, Bible version and settings moved to the top.
- First-time Voice box no longer pops up by itself (still under the Aa button).
- Status: waiting for Tim to confirm.

## v40 (2026-12-26)
- Opening page and first menu page now use the New Beginnings colors and styling (open book, Tap button, page flip and sounds, numbered menu). Detail pages unchanged.
- Status: waiting for Tim to confirm.

## v39 (2026-12-26)
- Opening waits for one touch (TOUCH ANYWHERE TO BEGIN), then spin, sounds and animation play from the start. Phones block sound before a touch.
- Big SOUND button (left, top of chapter) and SCROLL button beside it.
- Voice no longer moves the page; Scroll is its own switch.
- Status: waiting for Tim to confirm.

## v38 (2026-12-26)
- Change: always opens in English. A saved Spanish (RV) choice is no longer restored at start; tapping RV still works.
- Status: waiting for Tim to confirm.

## v37 (2026-12-26)
- Problem: no sound when opened inside the Claude app (its window has no read-aloud voice).
- Fix: web copy on GitHub Pages so it opens in Chrome. Program code unchanged from v36 except the version number.
- Outside Claude, saved notes stay on the one device (no account sync).
- Status: waiting for Tim to confirm sound on his phone.
