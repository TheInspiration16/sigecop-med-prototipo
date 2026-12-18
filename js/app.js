const $=s=>document.querySelector(s),V=$("#vista");let sesion=null;
const bar=p=>`<div class="bar"><i style="width:${p}%"></i></div>`;
function login(msg=""){$("#nav").hidden=true;V.innerHTML=`<div class="card"><h2>Iniciar sesión</h2>
<p class="mal">${msg}</p><input id="u" placeholder="Usuario"><br><input id="p" type="password" placeholder="Contraseña"><br>
<button class="btn" id="go">Entrar</button><p class="nota">Demo: admin / admin123 · operario / op123</p></div>`;
$("#go").onclick=()=>{const x=USUARIOS.find(a=>a.u===$("#u").value&&a.p===$("#p").value);
 if(!x)return login("Credenciales incorrectas");sesion=x;$("#nav").hidden=false;ir("empleados")}}
const vistas={
 empleados(){const l=sesion.rol==="RRHH"?EMPLEADOS:EMPLEADOS.filter(e=>e.id===sesion.empId);
  return `<div class="card"><h2>Empleados</h2><table><tr><th>Nombre</th><th>Área</th><th>Puesto</th></tr>
  ${l.map(e=>`<tr><td>${e.nombre}</td><td>${e.area}</td><td>${e.puesto}</td></tr>`).join("")}</table></div>`},
 capacitaciones(){return `<div class="card"><h2>Capacitaciones asignadas</h2><table><tr><th>Título</th><th>Competencia</th><th>Fecha</th></tr>
  ${CAPACITACIONES.map(c=>`<tr><td>${c.titulo}</td><td>${COMPETENCIAS[c.comp]}</td><td>${c.fecha}</td></tr>`).join("")}</table></div>`},
 evaluacion(){const n=Evaluacion.intentos(sesion.u);
  if(n>=MAX_INTENTOS)return `<div class="card"><h2>Evaluación</h2><p class="mal">Intentos agotados (${MAX_INTENTOS}).</p></div>`;
  return `<div class="card"><h2>Evaluación de BPM</h2><p class="nota">Intento ${n+1} de ${MAX_INTENTOS}</p>
  ${PREGUNTAS.map((p,i)=>`<p><b>${i+1}. ${p.q}</b></p>${p.op.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${o}</label><br>`).join("")}`).join("")}
  <br><button class="btn" id="enviar">Enviar respuestas</button><div id="res"></div></div>`},
 compatibilidad(){const l=sesion.rol==="RRHH"?EMPLEADOS:EMPLEADOS.filter(e=>e.id===sesion.empId);
  return l.map(e=>`<div class="card"><h2>${e.nombre}</h2><p class="nota">Recomendación de apoyo; no sustituye el criterio humano.</p>
  ${ranking(e).map(r=>`<p>${r.a}: <b>${r.p}%</b>${bar(r.p)}</p>`).join("")}</div>`).join("")},
 reportes(){const f=EMPLEADOS.map(e=>{const m=ranking(e)[0];return `<tr><td>${e.nombre}</td><td>${e.area}</td><td>${compatibilidad(e,e.area)}%</td><td>${m.a} (${m.p}%)</td></tr>`}).join("");
  return `<div class="card"><h2>Reporte gerencial</h2><table><tr><th>Empleado</th><th>Área actual</th><th>Compat. actual</th><th>Mejor área</th></tr>${f}</table>
  <br><button class="btn" id="csv">Exportar CSV</button></div>`}};
function ir(v){V.innerHTML=vistas[v]();document.querySelectorAll("nav button[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));
 if(v==="evaluacion"&&$("#enviar"))$("#enviar").onclick=()=>{const r=PREGUNTAS.map((_,i)=>{const s=document.querySelector(`input[name=q${i}]:checked`);return s?+s.value:-1});
  const nota=Evaluacion.calificar(r);Evaluacion.registrar(sesion.u);
  $("#res").innerHTML=`<p class="${nota>=70?"ok":"mal"}">Calificación: ${nota}/100 — ${nota>=70?"Aprobado":"Reprobado"}</p>`;};
 if(v==="reportes")$("#csv").onclick=()=>{const t="Empleado,Area,Compatibilidad\n"+EMPLEADOS.map(e=>`${e.nombre},${e.area},${compatibilidad(e,e.area)}`).join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv"}));a.download="reporte.csv";a.click()}}
document.querySelectorAll("nav button[data-v]").forEach(b=>b.onclick=()=>ir(b.dataset.v));
$("#salir").onclick=()=>{sesion=null;login()};login();
