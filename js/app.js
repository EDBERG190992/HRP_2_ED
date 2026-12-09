{
const S=1968,E=1990,pct=y=>((y-S)/(E-S)*100).toFixed(2);
const hechos=[
 {y:1968.78,t:'1968 · Golpe de Estado',d:'La Guardia Nacional derroca a Arnulfo Arias a los once días de su gobierno.'},
 {y:1972.8,t:'1972 · Nueva Constitución',d:'Se aprueba la Constitución de 1972 y el Código de Trabajo, con Torrijos al mando.'},
 {y:1977.68,t:'1977 · Tratados Torrijos-Carter',d:'Panamá y Estados Unidos acuerdan que el Canal pasará a manos panameñas en 1999.'},
 {y:1981.58,t:'1981 · Muere Torrijos',d:'Su avión se estrella en Coclé. Empieza la pelea por el mando de la Guardia.'},
 {y:1983.6,t:'1983 · Llega Noriega',d:'Noriega toma el mando y crea las Fuerzas de Defensa de Panamá.'},
 {y:1985.7,t:'1985 · Crimen de Spadafora',d:'Hugo Spadafora, crítico de Noriega, aparece asesinado. El presidente Barletta renuncia.'},
 {y:1987.45,t:'1987 · Cruzada Civilista',d:'Tras las denuncias de Díaz Herrera, miles salen a la calle con pañuelos blancos.'},
 {y:1989.35,t:'1989 · Elecciones anuladas',d:'La oposición gana el 7 de mayo y el gobierno anula los comicios tres días después.'},
 {y:1989.97,t:'1989 · Invasión',d:'El 20 de diciembre Estados Unidos invade Panamá. Noriega se entrega el 3 de enero de 1990.'}
];
const bar=document.getElementById('bar'),chips=document.getElementById('chips'),det=document.getElementById('detail'),ticks=document.getElementById('ticks');
const segs=bar.querySelectorAll('.seg');segs[0].style.width=pct(1981.58)+'%';segs[1].style.width=(pct(1983.6)-pct(1981.58)).toFixed(2)+'%';segs[2].style.width=(pct(1990)-pct(1983.6)).toFixed(2)+'%';
hechos.forEach((h,i)=>{const b=document.createElement('button');b.className='dot';b.style.left=pct(h.y)+'%';b.setAttribute('aria-label',h.t);b.onclick=()=>sel(i);bar.appendChild(b);
 const c=document.createElement('button');c.className='chip';c.textContent=h.t;c.onclick=()=>sel(i);chips.appendChild(c);});
const drawTicks=()=>{const step=bar.clientWidth<520?4:2;let s='';for(let y=S;y<=E;y+=step)s+='<span style="left:'+pct(y)+'%">'+y+'</span>';ticks.innerHTML=s};
const ro=new ResizeObserver(drawTicks);ro.observe(bar);
function sel(i){const h=hechos[i];det.innerHTML='';const b=document.createElement('b');b.textContent=h.t;det.appendChild(b);det.appendChild(document.createTextNode(h.d));
 bar.querySelectorAll('.dot').forEach((d,j)=>d.classList.toggle('on',j===i));chips.querySelectorAll('.chip').forEach((d,j)=>d.classList.toggle('on',j===i));}
sel(0);

const st={vf:0,quiz:0};
function cmp(){document.getElementById('cmpA').textContent=st.vf+'/6';document.getElementById('cmpB').textContent=st.quiz+'/6';
 const m=document.getElementById('cmpMsg');const d=st.quiz-st.vf;m.textContent=st.quiz===0?'Completa el cuestionario para ver tu avance.':d>0?'Subiste '+d+(d===1?' punto':' puntos')+'. Buen trabajo.':d===0?'Mantuviste tu resultado. Repasa los capítulos donde fallaste.':'Bajaste un poco. Vuelve a leer el contenido y prueba otra vez.'}
function build(id,items,key,label){const box=document.getElementById(id);
 items.forEach(it=>{const q=document.createElement('div');q.className='q';const p=document.createElement('p');p.textContent=it.q;q.appendChild(p);
  const o=document.createElement('div');o.className='opts';const fb=document.createElement('p');fb.className='fb';
  it.o.forEach((t,k)=>{const b=document.createElement('button');b.className='opt';b.textContent=t;b.onclick=()=>{o.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;if(j===it.a)x.classList.add('ok')});
   if(k===it.a){st[key]++;fb.textContent='Correcto. '+it.e}else{b.classList.add('bad');fb.textContent='No exactamente. '+it.e}
   document.getElementById(label.id).textContent=label.txt+st[key]+' de 6';cmp()};o.appendChild(b)});
  q.appendChild(o);q.appendChild(fb);box.appendChild(q)})}
build('vf',[
 {q:'Antes de 1968 Panamá tenía un ejército formal.',o:['Verdadero','Falso'],a:1,e:'El ejército se disolvió en 1904. Había una Policía Nacional que en 1953 pasó a ser Guardia Nacional.'},
 {q:'El golpe de 1968 derrocó a un presidente elegido en las urnas.',o:['Verdadero','Falso'],a:0,e:'Arnulfo Arias había ganado las elecciones de mayo de 1968.'},
 {q:'Torrijos firmó con Carter los tratados que devolvieron el Canal.',o:['Verdadero','Falso'],a:0,e:'Los Tratados Torrijos-Carter se firmaron en 1977.'},
 {q:'Noriega siempre fue enemigo de Estados Unidos.',o:['Verdadero','Falso'],a:1,e:'Durante años colaboró con la CIA en plena Guerra Fría.'},
 {q:'La OEA apoyó la invasión de 1989.',o:['Verdadero','Falso'],a:1,e:'La OEA la lamentó por 20 votos contra 1, el de Estados Unidos.'},
 {q:'Hoy Panamá no tiene ejército.',o:['Verdadero','Falso'],a:0,e:'Una reforma constitucional de 1994 lo prohíbe.'}
],'vf',{id:'vfScore',txt:'Aciertos: '});
build('quiz',[
 {q:'1. ¿Qué institución dio el golpe de 1968?',o:['La Guardia Nacional','Las Fuerzas de Defensa','El ejército de EE. UU.','La Policía de la Zona'],a:0,e:'Las Fuerzas de Defensa se crearon después, en 1983.'},
 {q:'2. ¿Cuántos días gobernó Arnulfo Arias en 1968?',o:['30 días','11 días','100 días','Un año'],a:1,e:'Asumió el 1 de octubre y lo derrocaron el 11.'},
 {q:'3. ¿Por qué Estados Unidos toleró a Noriega durante años?',o:['Porque ganó elecciones limpias','Porque devolvió el Canal','Porque le era útil en la Guerra Fría','Porque combatía el narcotráfico'],a:2,e:'Colaboraba con la CIA contra los gobiernos de izquierda en Centroamérica.'},
 {q:'4. ¿Qué movimiento protestaba con pañuelos blancos?',o:['Los Batallones de la Dignidad','La Cruzada Civilista','La Operación Soberanía','El G-2'],a:1,e:'Nació en 1987 tras las denuncias de Díaz Herrera.'},
 {q:'5. ¿Cómo llamó Estados Unidos a la invasión?',o:['Operación Causa Justa','Tormenta del Desierto','Plan Cóndor','Operación Soberanía'],a:0,e:'Empezó el 20 de diciembre de 1989.'},
 {q:'6. ¿Qué pasó con la fuerza militar después de la invasión?',o:['Volvió la Guardia Nacional','Se unió al ejército de EE. UU.','Se disolvió y en 1994 se prohibió el ejército','Noriega la mantuvo desde Miami'],a:2,e:'Se creó una Fuerza Pública civil.'}
],'quiz',{id:'quizScore',txt:'Puntaje: '});
cmp();

const ev=[['Remón crea la Guardia Nacional',1953],['Golpe contra Arnulfo Arias',1968],['Tratados Torrijos-Carter',1977],['Noriega toma el mando',1983],['Elecciones anuladas',1989],['Noriega se entrega',1990]];
let cur=[3,0,5,2,4,1];const ol=document.getElementById('order');
function drawOrder(){ol.innerHTML='';cur.forEach((e,i)=>{const li=document.createElement('li');const s=document.createElement('span');s.textContent=ev[e][0];li.appendChild(s);
 [['↑',-1],['↓',1]].forEach(([g,d])=>{const b=document.createElement('button');b.className='mv';b.textContent=g;b.setAttribute('aria-label',(d<0?'Subir ':'Bajar ')+ev[e][0]);b.disabled=(i+d<0||i+d>=cur.length);
  b.onclick=()=>{[cur[i],cur[i+d]]=[cur[i+d],cur[i]];document.getElementById('orderMsg').textContent='';drawOrder()};li.appendChild(b)});ol.appendChild(li)})}
drawOrder();
document.getElementById('chkOrder').onclick=()=>{let ok=0;ol.querySelectorAll('li').forEach((li,i)=>{const good=cur[i]===i;li.classList.toggle('ok',good);li.classList.toggle('bad',!good);
 if(good){ok++;li.querySelector('span').textContent=ev[cur[i]][0]+' ('+ev[cur[i]][1]+')'}});
 document.getElementById('orderMsg').textContent=ok===6?'¡Perfecto! 6 de 6 en su lugar.':ok+' de 6 en su lugar. Mueve los que están en rojo.'};
document.getElementById('ideas').onclick=()=>{document.getElementById('ideasList').hidden=false};
document.getElementById('pistas').onclick=()=>{document.getElementById('pistasTxt').hidden=false};
}
