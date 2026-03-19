const jsonString = '{"title":"JavaScript Guide","author":"Patrick","rating":4.5}';

// C’est une chaîne, donc pas directement accessible comme un objet
console.log(jsonString.title);  // undefined !

// Conversion en objet
const bookObj = JSON.parse(jsonString);
console.log(bookObj.title);  // JavaScript Guides