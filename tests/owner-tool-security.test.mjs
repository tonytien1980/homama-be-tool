import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

assert.match(
  html,
  /const\s+ownerPasscode\s*=\s*ref\(""\)/,
  "owner tool should keep an ownerPasscode ref in memory"
);

assert.match(
  html,
  /v-model="ownerPasscode"/,
  "owner tool should expose a passcode input before submitting"
);

assert.match(
  html,
  /ownerPasscode:\s*ownerPasscode\.value/,
  "owner tool should include ownerPasscode in the POST payload"
);

assert.match(
  html,
  /:disabled="[^"]*!\s*ownerPasscode\.trim\(\)[^"]*"/,
  "submit button should be disabled until a passcode is entered"
);

assert.match(
  html,
  /result\.code === 'UNAUTHORIZED'/,
  "owner tool should tell the owner when the passcode is rejected instead of a generic network error"
);

assert.doesNotMatch(
  html,
  /const\s+OWNER_PASSCODE\s*=\s*["'][^"']+["']/,
  "owner tool must not hard-code the actual passcode in public HTML"
);
