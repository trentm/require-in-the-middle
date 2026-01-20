/* eslint-disable */
const {Hook} = require('../'); // require-in-the-middle

// 1. Remove "hook-me-ambiguity/thing" from modules, and use `internals: true`.
Hook(['hook-me-ambiguity'], {internals: true}, function onRequire(exports, name, baseDir) {
    console.log('HIT: name=%s', name);
    return exports;
});

console.log('hook-me-ambiguity/thing.js:', require('hook-me-ambiguity/thing.js'));
console.log('hook-me-ambiguity/thing:', require('hook-me-ambiguity/thing'));

/*
Result:
    % node use-hook-me-ambiguity2.js
    HIT: name=hook-me-ambiguity/thing.js
    hook-me-ambiguity/thing.js: { thing: 'old thing' }
    HIT: name=hook-me-ambiguity/new-thing.js
    hook-me-ambiguity/thing: { thing: 'new thing' }

Note that the `name` values are **no longer ambiguous**.
Compare to "use-hook-me-ambiguity.js".
*/
