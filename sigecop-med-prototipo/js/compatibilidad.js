// Motor de compatibilidad: promedio ponderado de notas vs requisitos del área
function compatibilidad(emp,area){
 const w=AREAS[area];let num=0,den=0;
 for(const c in w){num+=w[c]*(emp.notas[c]||0);den+=w[c]}
 return den?Math.round(num/den):0;
}
function ranking(emp){return Object.keys(AREAS).map(a=>({a,p:compatibilidad(emp,a)})).sort((x,y)=>y.p-x.p)}
