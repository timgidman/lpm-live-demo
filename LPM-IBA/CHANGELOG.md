# Interactive Bible New Beginnings - change log (newest first)
- v53 (2027-01-02): lectern front page, upright Holy Bible opening page, three small buttons lower left, QR lower right and repaired. Includes v52 desktop spread.
- v51 (2026-12-30): Sound and Scroll are separate switches. The voice moves the page only when Scroll is ON. Components: lpm-john-audio.js mark(), scroll loop. Also: scroll pace slowed to about 130 words a minute; yellow Close removed from Spotlight (Home / Go back leave it). Waiting for Tim.
- v50 (2026-12-30): wide, dark, always visible scroll bar (arrows on tablet/laptop). Component: ../lpm-scrollbar.css. Waiting for Tim.
- v49 (2026-12-30): Phone, tablet and laptop, every page: controls sit in the top bar and never float over the page. Component: lpm-john-audio.js place(). Waiting for Tim.
- v48 (2026-12-30): Tablet and laptop, every page: Sound, Iron John, Grace Ann, Spotlight and Scroll are a small strip in the top bar. Phone layout unchanged. Component: lpm-john-audio.js place(). Waiting for Tim.
- v47 (2026-12-29): One control bar just above the current verse: Sound left, Iron John / Grace Ann right, gold Spotlight button with the main functions. Other sound buttons and the old voice strip removed. Waiting for Tim.
- v46 (2026-12-29): Iron John on every opening; reads all books (KJV, recorded audio on the "audio" branch, filling in as recording finishes) and menu words. Grace Ann is a choice for John only. Commentary and study text still use the phone voice. Waiting for Tim.
- v45 (2026-12-29): Iron John / Grace Ann buttons moved to the top of the screen; on John, Sound now switches to King James and plays the chosen voice (v44 bar was off screen and only worked on KJV). Other books and menu words still use the phone voice. Waiting for Tim.

## v44 (2026-12-29) IRON JOHN IS THE DEFAULT
- Tim: Iron John first, user may change to Grace Ann. Sound buttons on John (KJV) use the chosen voice. Waiting for Tim.

## v43 (2026-12-29) JOHN IN HUMAN VOICES
- John (King James), all 21 chapters, recorded in Grace Ann and Iron John (john-audio/, lpm-john-audio.js). Waiting for Tim.

## v42 (2026-12-29) BETTER VOICE
- Tim: recent versions used a poor voice. Some Listen buttons skipped the best-voice picker.
- All speech now goes through lpm-voice-best.js (repo root). Status: waiting for Tim to confirm.

| Version | Change | Result |
|---|---|---|
| v41 | Added More Resources and Bible Gateway buttons. Screen sizing checked for phone, tablet, desktop. | Waiting for Tim to confirm |
| v39 | Try What's New holds items 1-3 only (Tap a Verse removed). Screen now fits when the phone is zoomed in. | WORKING PROPERLY, confirmed by Tim 2026-12-27 |
| v38 | New section Try What's New (two Bibles, book overviews, videos, key words). | Waiting for Tim to confirm |
| v30 | Sound and Scroll moved into the top bar. | WORKING - Tim confirmed 2026-12-26 that Scroll ON/OFF is fixed |
| v29 | Buttons fixed at bottom; Scroll ON starts from current spot. | Tim: buttons not seen there |
| v28 | Scroll made separate from voice. | Tim: Scroll OFF still failed. Button moved with the verse and Scroll ON jumped to verse 1 |
| v27 | Speed button to top left; faster scroll. | Tim: still scrolls when sound is on |
| v26 | Speed slides out; voice stops moving the page when Scroll is OFF (first version to do this). | Tim: still failed |
| v25 | Talking speed slider. | Tim: Scroll OFF does not stop scrolling |
| v23-v24 | Extra Bright mode and highlight fix. | Highlight fix requested after v23 |
| v12-v22 | Earlier versions. Voice moved the page even with Scroll OFF. v17 put the buttons above the current verse. | |

## v37 (2026-12-27) SEE YOUR BIBLE CHOICE
- Tim: touching a Bible version did nothing. Test taps did switch it, but no change showed on screen.
- A large pop-up now names the Bible and shows John 3:16 in it. New Beginnings reader also moves to the verses.
- Status: waiting for Tim to confirm.

## v36 (2026-12-27) TWO MORE BIBLES
- Added American Standard Version (ASV, 1901) and Spanish Reina-Valera 1909 (button says Español). Both public domain.
- Spanish verses are read with a Spanish voice; menus stay English.
- Status: waiting for Tim to confirm.

## v35 (2026-12-27) NO MORE DEAD ENDS
- HOME made large and yellow like BACK.
- The phone's own Back key now goes up one level instead of leaving the Bible.
- Tested by automated tapping of 220 buttons per copy (not every single verse or chapter).
- Status: waiting for Tim to confirm.

## v34 (2026-12-27) TAPS AND BACK
- Tim: taps did nothing and Back not seen on Read the Bible; his picture looks zoomed in.
- Pinch zoom and sideways drift turned off; spare BACK button if a phone zooms anyway.
- Taps not reproduced failing in test browser. Status: waiting for Tim to confirm.

## v33 (2026-12-27) GIFT PAGE
- Free Gift Page added to the first menu, after Know God personally.
- Status: waiting for Tim to confirm.

## v32 (2026-12-27) ACTIVE VERSE
- The verse being scrolled, read or tapped is light green with black bold print, in every translation.
- Status: waiting for Tim to confirm.

## v31 (2026-12-27) BACK BUTTON
- Back button made large and yellow at top left; rule: every screen below the first has it.
- Status: waiting for Tim to confirm.

