/* eslint-disable */
const {Hook} = require('../'); // require-in-the-middle

const hookOpts = {
    // internals: true,
}
Hook(['hook-me-indirect-main'], hookOpts, function onRequire(exports, name, baseDir) {
    console.log('HIT: name=%s', name);
    exports.aThing += ' shimmed';
    return exports;
});

console.log('hook-me-indirect-main/moar:', require('hook-me-indirect-main/moar'));
