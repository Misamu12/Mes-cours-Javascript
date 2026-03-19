const crypto = require('crypto')
const hash = crypto.createHash('md5')
hash.update('Nodejs est cool!');
const hashedvalue = hash.digest('hex');

console.log(hashedvalue);

