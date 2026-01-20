/* eslint-disable */
const {Hook} = require('../'); // require-in-the-middle

Hook(['hook-me-ambiguity/thing'], function onRequire(exports, name, baseDir) {
    console.log('HIT: name=%s', name);
    return exports;
});

// This loads "./thing.js". RITM matches to its **normalized sub-module path**:
// "hook-me-ambiguity/thing".
console.log('hook-me-ambiguity/thing.js:', require('hook-me-ambiguity/thing.js'));

// This loads "./new-thing.js". RITM matches to the **specifier** string passed
// to `require(...)`, "hook-me-ambiguity/thing".
console.log('hook-me-ambiguity/thing:', require('hook-me-ambiguity/thing'));

/*
ISSUE: In both cases the `name` returned by RITM is the same string, so
the onRequire code cannot distinguish whether it is patching the "thing.js"
file or the "new-thing.js" file.

Result:
    % node use-hook-me-ambiguity.js
    HIT: name=hook-me-ambiguity/thing
    hook-me-ambiguity/thing.js: { thing: 'old thing' }
    HIT: name=hook-me-ambiguity/thing
    hook-me-ambiguity/thing: { thing: 'new thing' }

Compare to "use-hook-me-ambiguity2.js".
*/
