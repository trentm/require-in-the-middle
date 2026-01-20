/* eslint-disable */
const {Hook} = require('../'); // require-in-the-middle

// FAIL
Hook(['@langchain/core/vectorstores'], function onRequire(exports, name, baseDir) {
    console.log('HIT: name=%s', name);
    return exports;
});

// WORKS
// Hook(['@langchain/core/dist/vectorstores.cjs'], function onRequire(exports, name, baseDir) {
//     console.log('HIT: name=%s', name);
//     return exports;
// });

// WORKS
// Hook(['@langchain/core'], {internals: true}, function onRequire(exports, name, baseDir) {
//     if (name === '@langchain/core/dist/vectorstores.cjs') {
//         console.log('HIT: name=%s', name);
//     }
//     return exports;
// });

// console.log('@langchain/core/vectorstores:', require('@langchain/core/vectorstores'));
console.log('@langchain/core/load:', require('@langchain/core/load'));

