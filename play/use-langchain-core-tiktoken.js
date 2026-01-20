/* eslint-disable */
const {Hook} = require('../'); // require-in-the-middle

// FAIL
// Hook(['@langchain/core/utils/tiktoken'], function onRequire(exports, name, baseDir) {

// WORKS
// Hook(['@langchain/core/dist/utils/tiktoken.cjs'], function onRequire(exports, name, baseDir) {
//     console.log('HIT: name=%s', name);
//     return exports;
// });

// WORKS
Hook(['@langchain/core'], {internals: true}, function onRequire(exports, name, baseDir) {
    if (name === '@langchain/core/dist/utils/tiktoken.cjs') {
        console.log('HIT: name=%s', name);
    }
    return exports;
});

// console.log('@langchain/core/utils/tiktoken:', require('@langchain/core/utils/tiktoken'));
console.log('@langchain/core/language_models/base:', require('@langchain/core/language_models/base'));

