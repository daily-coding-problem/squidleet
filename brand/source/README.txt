Builds brand/banner.png (shown to people who ask for less motion) and brand/banner.gif.

  npm ci
  npm run build

It runs the random, study-plan, custom and daily practice modes against LeetCode with no
account, and draws what they print. If any of them does not reach its file watcher, nothing
is drawn. The editor is a stand-in, so no window opens.

Needs network access, uv, ffmpeg and Google Chrome (set CHROME to use another Chromium).
Set TRANSCRIPTS to an existing folder to keep what each mode printed.

avatar.png is the organization's avatar. brand/logo.svg is drawn by hand and is not built.
The Libre Franklin font is under the SIL Open Font License, in LibreFranklin-OFL.txt.
