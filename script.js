const btnAgregar = document.getElementById("btnAgregar");
const tarea = document.getElementById("tarea");
const lista = document.getElementById("lista");

btnAgregar.addEventListener("click", () => {

  if(tarea.value === ""){
    alert("Escribí una tarea");
    return;
  }

  const li = document.createElement("li");
  li.textContent = tarea.value;

  lista.append(li);

  tarea.value = "";
});