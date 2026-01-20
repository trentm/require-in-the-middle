/* eslint-disable */
const {Hook} = require('../');

if (false) {
    Hook(['hook-me-submodule-vs-internal/lib/foo'], function onRequire(exports, name, baseDir) {
        console.log('HIT: name=%s', name);
        // HIT: name=hook-me-submodule-vs-internal/lib/foo
        // This is a sub-module hit (`fullModuleName` in RITM code).
        return exports;
    });
} else {
    Hook(['hook-me-submodule-vs-internal'], {internals: true}, function onRequire(exports, name, baseDir) {
        console.log('HIT: name=%s', name);
        // HIT: name=hook-me-submodule-vs-internal/lib/foo.js
        //                                                ---
        //                                                   `-- difference
        // This is an "internals: true" hit.
        return exports;
    });
}

var mod = require('hook-me-submodule-vs-internal/lib/foo');
console.log('mod:', mod);
