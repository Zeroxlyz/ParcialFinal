function calcular(){
  var peso = parseFloat(document.getElementById("peso").value);
  var altura = parseFloat(document.getElementById("altura").value);
  var res = document.getElementById("resultado");
  res.style.display = "block";
  res.classList.remove("error");
  for(var i=0;i<5;i++){ document.getElementById("f"+i).classList.remove("activa"); }

  if(isNaN(peso) || isNaN(altura) || peso<=0 || altura<=0){
    res.classList.add("error");
    res.innerHTML = "Ingrese un peso y una altura válidos.";
    return;
  }
  var imc = peso / (altura*altura);
  var texto, fila;
  if(imc < 25){ texto="Peso bajo / normal"; fila=0; }
  else if(imc < 30){ texto="No obeso"; fila=1; }
  else if(imc < 35){ texto="Obeso grado 1"; fila=2; }
  else if(imc < 40){ texto="Obeso grado 2"; fila=3; }
  else { texto="Obeso grado 3"; fila=4; }

  res.innerHTML = "Su IMC es <strong>" + imc.toFixed(1).replace(".",",") + "</strong>Interpretación: " + texto;
  document.getElementById("f"+fila).classList.add("activa");
}
