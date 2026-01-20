/* eslint-disable */
const {Hook} = require('../');

const hookOpts = {
    // internals: true
};
// Hook(['hook-me-simple'], {internals: true}, function onRequire(exports, name, baseDir) {
// Hook(['XXhook-me-simple'], {internals: true}, function onRequire(exports, name, baseDir) {
Hook(null, hookOpts, function onRequire(exports, name, baseDir) {
    console.log('HIT: name=%s', name);
    return exports;
});

var mod = require('hook-me-simple');
console.log('mod:', mod);
