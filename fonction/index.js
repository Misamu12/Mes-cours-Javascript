const canDrive = function(age , pays ) {
    if( (age >= 18 && pays === "FR") || (age >= 18 && pays === "US") ) {
        return true
    } else {
        return false
    }
   }

   console.log(canDrive(19 , "FR"));