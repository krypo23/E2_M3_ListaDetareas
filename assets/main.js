let listaDeTareas = [];

do {
  listaDeTareas.push(prompt("Ingrese una tarea:"));
  if(listaDeTareas[listaDeTareas.length - 1] === null || listaDeTareas[listaDeTareas.length - 1].trim() === "") {   
    listaDeTareas.pop();
    alert("No se ha ingresado ninguna tarea."); 
  }   
   
    
} while (confirm("¿Desea agregar una tarea +"));

if (listaDeTareas.length === 0) {
  alert("No se han ingresado tareas.");
} else {
  listaDeTareas.forEach(function (tarea) {
    let indice = listaDeTareas.indexOf(tarea) + 1;
    console.log("tarea N°" + indice + ": " + tarea);
  });
}

alert("¡Gracias por usar la lista de tareas!");
