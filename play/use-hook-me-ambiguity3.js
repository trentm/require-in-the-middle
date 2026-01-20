/* eslint-disable */
const {Hook} = require('../'); // require-in-the-middle

// In this file I'm playing with possible additional RITM options to allow
// **turning off** various features that add complexity, IMHO.

const hookOpts = {
    internals: true,
    matchSpecifier: false,
    normalizeSubmoduleName: false,
};

Hook(['hook-me-ambiguity/thing'], hookOpts, function onRequire(exports, name, baseDir) {
    console.log('HIT: name=%s', name);
    return exports;
});

// `normalizeSubmoduleName: false` makes it so 'hook-me-ambiguity/thing' does
// NOT match, but 'hook-me-ambiguity/thing.js' DOES match, because RITM internal
// `fullModuleName` no longer removes the ".js" extension.
console.log('hook-me-ambiguity/thing.js:', require('hook-me-ambiguity/thing.js'));

// `matchSpecifier: false` disables this hit:
console.log('hook-me-ambiguity/thing:', require('hook-me-ambiguity/thing'));

