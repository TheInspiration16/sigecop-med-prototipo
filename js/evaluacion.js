// Calificación automática y control de intentos
const Evaluacion={
 intentos(id){return +(localStorage.getItem("int_"+id)||0)},
 calificar(resp){let b=0;PREGUNTAS.forEach((p,i)=>{if(resp[i]===p.ok)b++});
  return Math.round(b/PREGUNTAS.length*100)},
 registrar(id){localStorage.setItem("int_"+id,this.intentos(id)+1)}
};
