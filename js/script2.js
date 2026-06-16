function probando(){
    var val1 = parseFloat(document.getElementById("caja1").value)
    var val2 = parseFloat(document.getElementById("caja2").value)
    let oper = document.getElementsByName("operacion")
       
/*
    for (let i = 0; i < oper.length; i++) {
        window.alert(oper[i].value)
        
    } */
    for (let i = 0; i < oper.length; i++) {
        if(oper[i].checked){
            if (oper[i].value == 'su'){
                let salida = val1 + val2
                window.alert('La suma es: '+salida)
            }
            else if(oper[i].value == 're'){
                let salida = val1 - val2
                window.alert('La resta es: '+salida)
            }
            else if(oper[i].value == 'mu'){
                let salida = val1 * val2
                window.alert('La multiplicación es: '+salida)
            }
            else if(oper[i].value == 'di'){
                if (val2 != 0){
                    let salida = val1 / val2
                    window.alert('La división es: '+salida)
                }
                else{
                    window.alert('Error, no se puede dividir por cero') 
                }        
            }
            else if(oper[i].value == 'mo'){
                if (val2 != 0){
                    let salida = val1 % val2
                    window.alert('El módulo de la división es: '+salida)
                }
                else{
                    window.alert('Error, no se puede dividir por cero') 
                }        
            }
            else{
                if (val2 != 0){
                    let salida = Math.floor(val1/val2)
                    window.alert('El módulo de la división es: '+salida)
                }
                else{
                    window.alert('Error, no se puede dividir por cero') 
                }        
            }
        }
        
        
    }
}