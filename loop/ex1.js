// afficher un chiffre entre 0 et 10 , sinon c'est une erreur

let user = 5

if (user >= 0 && user <= 10) {
    console.log(user);
} else {
   while( user < 0 || user > 10 ) {
       console.log(user);
       user++;
   }
}
