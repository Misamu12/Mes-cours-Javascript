let util = require('util');
let str = 'La boucle a été exécutée %d fois.';

for (let i = 0 ; i <= 10 ; i++) {
    console.log(util.format(str , i));
}
