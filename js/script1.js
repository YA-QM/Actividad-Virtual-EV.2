function saludo(){
    window.alert('Hola desde aquí!')
}

function cambio(nro){
    window.alert(' Resize '+nro)
    mensaje = otroMensaje()
    window.alert(mensaje)
}

function otroMensaje(){
    for (let i = 0; i < 5; i++) {
        window.alert('hola '+i)
        
    }
    return 'otra función'
}