const url = require('url');
let webAddress = 'http://localhost:2000/index.html?lastName=Kent&firstName=Clark';
let qry = url.parse(webAddress, true);
let qrydata = qry.query; //renvoie un objet : {lastName: 'Kent', firstName: 'Clark'}
console.log(qrydata); //affiche Clark