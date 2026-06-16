var listaUsers = new Array()
var ventana

function Usuario(id, name, genre){
    this.id = id
    this.name = name
    this.genre = genre

    this.getId = function(){
        return this.id
    }
    this.getName = function(){
        return this.name
    }
    this.getGenre = function(){
        return this.genre
    }
    this.setId = function(newId){
        this.id = newId
    }
    this.verTodo = function(){
        window.alert(this.id+" - "+this.name+" - "+this.genre)
    }
}

// Inicialización
function inicializar(){
    cargarLista();          // crea usuarios iniciales
    cargarSelectUsuarios(); // llena el select
}

function cargarLista(){
    listaUsers[0] = new Usuario(23,'Pedrito','Masculino')
    listaUsers.push(new Usuario(45,'Pascuala','Femenino'))
    listaUsers.unshift(new Usuario(17,'Santiago','Masculino'))
}

function agregarUser(){
    var ide = parseInt(document.getElementById("cajaId").value)
    var nam = document.getElementById("cajaName").value
    var gen = document.getElementsByName("r1")
    var seleccion
    for (let i = 0; i < gen.length; i++) {
        if(gen[i].checked){
            seleccion = gen[i].value
        }        
    }
    listaUsers.push(new Usuario(ide, nam, seleccion))
    window.alert('Agregado Ok!')
    cargarSelectUsuarios();
}

function verUserVentana(){
    ventana = window.open("","","height=400,width=500")
    contenido = "<html><head><title>Lista Users</title></head><body bgcolor='salmon'>"
    contenido += "<table border='1'><tr><th>ID</th><th>Nombre</th><th>Género</th></tr>"
    ventana.document.write(contenido)
    for (let i = 0; i < listaUsers.length; i++) {
        ventana.document.write("<tr><td>"+listaUsers[i].getId()+"</td>")
        ventana.document.write("<td>"+listaUsers[i].getName()+"</td>")
        ventana.document.write("<td>"+listaUsers[i].getGenre()+"</td></tr>")  
    }
    ventana.document.write("</table></body></html>")
}

f// Actualizar usuario (unificada)
function actualizarUser(id, datosActualizados = null) {
    // Si no se pasan datos, los tomamos desde el formulario
    if (!datosActualizados) {
        let nam = document.getElementById("cajaName").value;
        let gen = document.getElementsByName("r1");
        let seleccion;

        for (let i = 0; i < gen.length; i++) {
            if (gen[i].checked) {
                seleccion = gen[i].value;
            }
        }

        datosActualizados = { name: nam, genre: seleccion };
    }

    let user = listaUsers.find(u => u.getId() === id);

    if (user) {
        Object.assign(user, datosActualizados);
        window.alert("Usuario actualizado correctamente!");
        cargarSelectUsuarios();
    } 
    else {
        window.alert("Usuario no encontrado.");
    }
}

function eliminarUser(id = null) {
    if (!id) {
        id = parseInt(document.getElementById("cajaId").value);
    }
    if (!id || isNaN(id)) {
        window.alert("Por favor ingresa un ID válido.");
        return;
    }

    let index = listaUsers.findIndex(u => parseInt(u.getId()) === parseInt(id));

    if (index !== -1) {
        listaUsers.splice(index, 1);
        window.alert("Usuario eliminado correctamente!");
        cargarSelectUsuarios();
    } 
    else {
        window.alert("Usuario no encontrado.");
    }
}


// Cargar usuarios en el select
function cargarSelectUsuarios() {
    const select = document.getElementById("selectUsuarios");
    select.innerHTML = '<option value="">-- Selecciona un usuario --</option>';

    listaUsers.forEach(user => {
        let opt = document.createElement("option");
        opt.value = user.getId();          // ID como value
        opt.textContent = user.getName();  // Nombre visible
        select.appendChild(opt);
    });
}

// Al seleccionar un usuario, cargar sus datos en el formulario
function cargarDatosUsuario() {
    const select = document.getElementById("selectUsuarios");
    const idSeleccionado = parseInt(select.value);

    if (!idSeleccionado || isNaN(idSeleccionado)) {
        console.log("No se seleccionó un usuario válido");
        return;
    }

    // Buscar el usuario en la lista
    let user = listaUsers.find(u => u.getId() === idSeleccionado);

    if (user) {
        // Cargar datos en los inputs
        document.getElementById("cajaId").value = user.getId();
        document.getElementById("cajaName").value = user.getName();

        // Seleccionar el radio correspondiente
        let radios = document.getElementsByName("r1");
        for (let i = 0; i < radios.length; i++) {
            radios[i].checked = (radios[i].value === user.getGenre());
        }
    }
}

