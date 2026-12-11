const fs = require('node:fs');
const index = 'index.html';
const original = fs.readFileSync(index, 'utf8');
const anchor = "  $(&#x27;fetch&#x27;).disabled=live.busy || snapshotLocked;";
if (original.split(anchor).length !== 2) throw new Error('Expected one retry control in the fixed baseline');
const replacement = anchor + "\n  $(&#x27;fetch&#x27;).textContent=live.busy ? &#x27;조회 중…&#x27; : live.code === &#x27;none&#x27; ? &#x27;기온 조회&#x27; : &#x27;다시 조회&#x27;;";
fs.writeFileSync(index, original.replace(anchor, replacement));
