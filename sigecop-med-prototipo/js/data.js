// Datos simulados (en producción vendrían de la base de datos)
const USUARIOS=[{u:"admin",p:"admin123",rol:"RRHH"},{u:"operario",p:"op123",rol:"Colaborador",empId:1}];
const COMPETENCIAS={BPM:"Buenas Prácticas de Manufactura",SEG:"Seguridad Ocupacional",CAL:"Control de Calidad",EMP:"Empaque y etiquetado"};
const AREAS={
 "Producción":{BPM:3,SEG:2,CAL:1,EMP:0},
 "Ensamblaje":{BPM:2,SEG:2,CAL:2,EMP:0},
 "Control de Calidad":{BPM:2,SEG:1,CAL:4,EMP:1},
 "Empaque":{BPM:1,SEG:1,CAL:1,EMP:4}};   // ponderaciones parametrizables
const EMPLEADOS=[
 {id:1,nombre:"Carlos Pérez",area:"Producción",puesto:"Operario",notas:{BPM:85,SEG:70,CAL:60,EMP:40}},
 {id:2,nombre:"Ana Rodríguez",area:"Empaque",puesto:"Auxiliar",notas:{BPM:75,SEG:80,CAL:55,EMP:90}},
 {id:3,nombre:"Luis Martínez",area:"Ensamblaje",puesto:"Técnico",notas:{BPM:65,SEG:60,CAL:88,EMP:50}}];
const CAPACITACIONES=[
 {id:1,titulo:"Buenas Prácticas de Manufactura (BPM)",comp:"BPM",fecha:"2027-01-20"},
 {id:2,titulo:"Seguridad e higiene industrial",comp:"SEG",fecha:"2027-01-27"},
 {id:3,titulo:"Inspección y control de calidad",comp:"CAL",fecha:"2027-02-03"}];
const PREGUNTAS=[
 {q:"El lavado de manos antes de ingresar al área limpia es obligatorio.",tipo:"vf",op:["Verdadero","Falso"],ok:0},
 {q:"¿Qué norma regula la calidad en dispositivos médicos?",tipo:"mc",op:["ISO 9001","ISO 13485","ISO 14001"],ok:1},
 {q:"Un producto con etiqueta ilegible puede despacharse si el lote es correcto.",tipo:"vf",op:["Verdadero","Falso"],ok:1},
 {q:"Ante un derrame químico se debe:",tipo:"mc",op:["Ignorarlo","Limpiarlo sin protección","Aislar el área y avisar"],ok:2},
 {q:"BPM significa:",tipo:"mc",op:["Buenas Prácticas de Manufactura","Balance de Producción Mensual","Base de Procesos Médicos"],ok:0}];
const MAX_INTENTOS=3;
