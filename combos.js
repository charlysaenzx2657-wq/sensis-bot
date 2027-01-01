/* Combos de habilidades: se abre desde el botón del feed o desde el anuncio. Imágenes en combos.dat */
(()=>{
const Q=[
 {t:'¿Con quién juegas?',o:[['solo','#f97316','Solo','Todo depende de ti'],['duo','#10b981','Dúo','Tú y un compañero'],['squad','#3b82f6','Escuadra','Equipo completo']]},
 {t:'Estilo de juego',o:[['dano','#ef4444','Combate','Más daño'],['rush','#f97316','Rush','Entrar y presionar'],['sigilo','#10b981','Sigilo','Que no te vean'],['lejos','#3b82f6','Francotirador','Pegar de lejos'],['cadencia','#eab308','Cadencia','Disparar más rápido'],['correr','#06b6d4','Velocidad','Correr más'],['aguante','#8b5cf6','Resistencia','Recibir menos daño'],['sinbot','#14b8a6','Sin botiquines','Curación automática'],['ep','#a3e635','Energía PE','Romper chalecos'],['escudos','#22d3ee','Escudos','Muchos puntos de escudo'],['curar','#ec4899','Curación','Sostener la vida'],['paredes','#f59e0b','Romper paredes','Que la Gloo no salve'],['ver','#38bdf8','Rastreo','Ubicar al enemigo']]},
 {t:'¿Con qué armas juegas?',o:[['var','#8b5cf6','De todo','No cambia el combo'],['cc','#f97316','Corta + corta','Escopeta y subfusil'],['cl','#ef4444','Corta + larga','Escopeta y sniper'],['ll','#3b82f6','Larga + larga','Sniper y tirador'],['mc','#10b981','Rifle + corta','Rifle y escopeta'],['ml','#eab308','Rifle + larga','Rifle y sniper']]},
 {t:'¿Qué te complica?',o:[['nada','#10b981','Nada','Mascota del combo'],['granada','#ef4444','Granadas','Menos explosivos'],['espalda','#f97316','Por la espalda','Protección trasera'],['marca','#eab308','Que me marquen','Marcas más cortas'],['curando','#ec4899','Curándome','Menos daño al curar']]}
];
const I={
solo:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z',
duo:'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.300 13 8 13zm8 0l-1 .05c1.2.9 2 2 2 3.45V19h6v-2.500c0-2.3-4.7-3.5-7-3.5z',
squad:'M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm14 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 13c-3 0-6 1.500-6 4v3h12v-3c0-2.500-3-4-6-4zm-7.500 1C2.500 14.300 1 15.400 1 17v2h3.500v-2c0-1.100.400-2.100 1.100-2.900zm15 0 -1.100.100c.700.800 1.100 1.800 1.100 2.900v2H23v-2c0-1.600-1.500-2.700-3.500-3z',
dano:'M6.92 5H5l9 9 1-.94m4.96 6.06-.84.84a.996.996 0 0 1-1.41 0l-3.12-3.12-2.68 2.66-1.41-1.41 1.42-1.42L3 7.75V3h4.75l8.92 8.92 1.42-1.42 1.41 1.41-2.67 2.67 3.12 3.12c.4.4.4 1.03.01 1.42M16.25 3H21v4.75l-5.67 5.67-1.41-1.41L19 6.92V5h-1.92l-5.09 5.08-1.41-1.41L16.25 3Z',
rush:'M13 5l7 7-7 7v-4H4v-6h9V5zm-11 2h4v2H2V7zm0 4h6v2H2v-2zm0 4h4v2H2v-2z',
sigilo:'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
lejos:'M12 2a1 1 0 0 1 1 1v2.07A7.002 7.002 0 0 1 18.93 11H21a1 1 0 1 1 0 2h-2.07A7.002 7.002 0 0 1 13 18.93V21a1 1 0 1 1-2 0v-2.07A7.002 7.002 0 0 1 5.07 13H3a1 1 0 1 1 0-2h2.07A7.002 7.002 0 0 1 11 5.07V3a1 1 0 0 1 1-1zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
cadencia:'M7 2v11h3v9l7-12h-4l4-8z',
correr:'M5.6 7.4 7 6l6 6-6 6-1.4-1.4L10.200 12zm6 0L13 6l6 6-6 6-1.4-1.4 4.600-4.600z',
aguante:'M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.260 9-6.450 9-12V5z',
sinbot:'M18.6 6.620c-1.440 0-2.800.560-3.770 1.530L12 10.660 10.480 12l-2.650 2.350c-.640.640-1.490.990-2.400.990-1.870 0-3.390-1.510-3.390-3.340s1.520-3.340 3.390-3.340c.910 0 1.760.350 2.440 1.030l1.130 1 1.510-1.340L9.220 8.200A5.280 5.280 0 0 0 5.430 6.660C2.430 6.660 0 9.050 0 12s2.430 5.340 5.430 5.340c1.440 0 2.800-.560 3.770-1.530l2.830-2.500.010.010L13.520 12h-.010l2.650-2.340c.640-.640 1.490-.990 2.400-.990 1.870 0 3.390 1.510 3.390 3.340s-1.520 3.340-3.390 3.340c-.900 0-1.760-.350-2.440-1.030l-1.140-1.010-1.510 1.340 1.270 1.120a5.320 5.320 0 0 0 3.860 1.580c3 0 5.400-2.390 5.400-5.350s-2.400-5.340-5.400-5.340z',
ep:'M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.34C7 21.4 7.600 22 8.330 22h7.340c.730 0 1.330-.600 1.330-1.330V5.330C17 4.600 16.400 4 15.670 4zM11 20v-5.500H9L13 7v5.500h2z',
curar:'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.100.900 2 2 2h14c1.100 0 2-.900 2-2V5c0-1.100-.900-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4z',
paredes:'M3 4h8v5H3zm10 0h8v5h-8zM3 10.500h4v5H3zm6 0h8v5H9zm10 0h2v5h-2zM3 17h8v4H3zm10 0h8v4h-8z',
ver:'M15.500 14h-.800l-.300-.300A6.500 6.500 0 1 0 9.500 16c1.600 0 3.100-.600 4.200-1.600l.300.300v.800l5 5 1.500-1.500zm-6 0a4.500 4.500 0 1 1 0-9 4.500 4.500 0 0 1 0 9z',
var:'M10.590 9.170 5.410 4 4 5.410l5.170 5.170zM14.500 4l2.040 2.040L4 18.590 5.410 20 17.960 7.460 20 9.500V4zm.330 9.410-1.410 1.410 3.130 3.130L14.500 20H20v-5.500l-2.040 2.040z',
esc:'M2 8h17v3h3v2h-9l-1 2H9l-2 5H3l2-7H2z',
rifle:'M2 7h14V5h2v2h4v3h-6l-1 2h-2v4h-3v-4H9l-2 6H3l2-8H2z',
nada:'M9 16.17 4.830 12l-1.420 1.410L9 19 21 7l-1.410-1.410z',
granada:'M9 2h6v3h-1v1.100A7.500 7.500 0 1 1 10 6.100V5H9zm7 1h2l3 4-1.500 1-2.500-3h-1z',
espalda:'M12.500 8c-2.650 0-5.050.990-6.900 2.600L2 7v9h9l-3.620-3.620c1.390-1.160 3.160-1.880 5.120-1.880 3.540 0 6.550 2.310 7.600 5.500l2.370-.780C21.080 11.030 17.150 8 12.500 8z',
marca:'M12 2a7 7 0 0 0-7 7c0 5.250 7 13 7 13s7-7.750 7-13a7 7 0 0 0-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z',
curando:'M12 21.350 10.550 20.030C5.400 15.360 2 12.280 2 8.500 2 5.420 4.420 3 7.500 3c1.740 0 3.410.810 4.500 2.090C13.090 3.810 14.760 3 16.500 3 19.580 3 22 5.420 22 8.500c0 3.780-3.400 6.860-8.550 11.540zM11 7v3H8v2h3v3h2v-3h3v-2h-3V7z'
};
I.cc=I.esc; I.cl=I.var; I.ll=I.lejos; I.mc=I.rifle; I.ml=I.rifle; I.escudos='M12 1 3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5zm0 4 5 2.2V11c0 3.3-2.100 6.400-5 7.500-2.900-1.100-5-4.200-5-7.500V7.200z';
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const K={
'Kenta':[['def',20,'Escudo con 20% menos daño por 8 s al soltar la tempestad. Enfría en 45 s'],['dan',0,'25 de daño y atraviesa paredes']],
'Homero':[['dan',0,'Dron: 25 de daño y el rival dispara y corre 40% más lento 5 s. Enfría en 60 s']],
'Steffie':[['def',0,'40 puntos de escudo temporales por 15 s y bloquea lanzables en 4 m']],
'Kassie':[['vida',0,'Vínculo con un compañero: 3 PV/s para los dos, o curación instantánea']],
'Oscar':[['dan',0,'Embestida: 25 de daño, empuja y rompe paredes. Enfría en 60 s']],
'Ray':[['dan',0,'Marca a un enemigo y lo derriba cuando baja a 35 PV o menos']],
'Nero':[['pared',0,'Crea una zona donde no se ponen paredes; los rivales pierden 6 PV/s']],
'Ryden':[['info',0,'Araña que frena 80% y quita 10 PV/s por 4 s']],
'Bestion':[['extra',0,'Lanzas granadas y otros objetos 30% más lejos']],
'Orion':[['def',0,'3 s sin recibir daño mientras absorbes PV cercanos']],
'Iris':[['pared',0,'Disparas a través de hasta 5 paredes y marcas detrás']],
'A124':[['info',0,'Apaga las habilidades enemigas 10 s y quita 25 PV en 30 m']],
'Santino':[['info',0,'Maniquí de 200 PV con el que cambias de posición']],
'Álvaro El Explosivo':[['dan',0,'+25% de daño con explosivos y +10% de alcance']],
'Suzy':[['extra',0,'Ganas monedas extra al eliminar marcados']],
'Sonia':[['def',0,'Tras daño mortal, 0,4 s sin recibir daño y 2 s más de vida']],
'Nairi':[['vida',0,'Tu pared se repara y cura 5 PV/s a compañeros']],
'Luqueta':[['def',0,'+15 de escudo máximo por eliminación, hasta +45']],
'Notora':[['vida',0,'En vehículo, 5 PV cada 2 s']],
'Misha':[['def',0,'En vehículo, 20% menos daño y 10% más rápido']],
'Maxim':[['vida',0,'Comes hongos y usas botiquín 25% más rápido']],
'Kla':[['dan',0,'+400% de daño con el puño']],
'Morse':[['vel',20,'Sigilo hasta 13 s: +20% de velocidad y no te ven a más de 12 m. No puedes disparar'],['def',0,'+25 puntos de escudo temporales']],
'Wukong':[['info',0,'Te vuelves arbusto 10 s (5% más lento). Se reinicia al derribar']],
'Alok Renacido':[['vel',15,'+15% de velocidad durante 10 s'],['vida',0,'5 PV/s por 10 s = 50 PV (25% de tu vida). Enfría en 45 s']],
'Tatsuya':[['vel',0,'Impulso de 0,3 s; al derribar se restablece. Enfría en 90 s']],
'Clu':[['vel',10,'+10% de velocidad mientras rastrea'],['info',0,'Revela enemigos de pie en 80 m por 10 s']],
'Koda':[['vel',15,'+15% de velocidad durante 8 s'],['info',0,'Revela enemigos a cubierto en 50 m']],
'Xayne':[['def',0,'+70 puntos de escudo por 15 s, y otros 70 por derribo']],
'Microchip de Chrono':[['def',0,'Campo que bloquea 1000 de daño por 10 s. Enfría en 45 s']],
'Dimitri':[['vida',0,'10 PV/s por 6 s = 60 PV (30% de tu vida) para quien esté dentro']],
'K':[['pe',0,'Sube los PE máximos y recupera 3 PE/s hasta 250, o convierte PE en PV mucho más rápido']],
'Skyler':[['pared',0,'500 de daño por segundo a las paredes en 4 m. 2 cargas']],
'Ignis':[['pared',0,'400 de daño a la pared al tocarla y 150 por segundo']],
'Jota':[['vida',0,'Recuperas PV al acertar y 40 PV (20%) al derribar']],
'Dasha':[['cad',18,'+18% de velocidad de disparo 10 s tras derribar'],['vel',12,'+12% de velocidad 10 s tras derribar']],
'Kelly La Veloz':[['vel',6,'+6% al correr'],['dan',0,'Tras correr 4 s, el primer disparo sube a 106%']],
'Luna':[['cad',5,'+5% de velocidad de disparo'],['vel',0,'Al acertar, hasta 10% de cadencia se vuelve velocidad']],
'Maro':[['dan',25,'Hasta +20% por distancia y +5% a marcados']],
'Wolfrahh':[['dan',0,'Hasta +30% en tiros a la cabeza (por acumulaciones)'],['def',0,'Hasta -12% de daño de tiros a la cabeza recibidos']],
'Moco Enigma':[['info',0,'Marca al enemigo que dañas, para el equipo']],
'Microchip de Jai':[['cad',0,'Recarga el 100% del cargador al derribar o usar la activa']],
'Nikita':[['cad',0,'Recarga 20% más rápido'],['dan',0,'El rival herido se cura 50% menos por 6 s']],
'Di Bee':[['vel',0,'+50% de velocidad al moverte mientras disparas'],['dan',0,'+60% de precisión en ese momento']],
'Joseph':[['vel',10,'+10% por 5 s si te aplican una debilitación, e inmunidad']],
'Frey':[['def',12,'1% menos daño por cada golpe, hasta 12%']],
'Antonio':[['def',0,'+20 puntos de escudo y los recupera tras el combate']],
'Hayato Rebelde':[['def',0,'2% menos daño frontal por cada 10% de vida perdida'],['dan',0,'+3,5% de penetración por cada 10% de vida perdida']],
'Andrew El Imparable':[['def',4,'+4% de defensa del chaleco, +1% por compañero cerca, y dura 40% más']],
'Shani':[['def',0,'30 de escudo para ti y aliados al usar la activa']],
'Leon':[['vida',0,'A los 4 s de recibir daño, 4 PV/s por 15 s = 60 PV (30%)']],
'Ford':[['vida',0,'Al recibir daño, 10 PV/s por 3 s = 30 PV (15%). Enfría en 20 s']],
'Olivia':[['vida',0,'+30% de curación y reparte 90% a aliados en 20 m']],
'Thiva':[['vida',0,'Levantas 70% más rápido; el aliado recupera 60 PV']],
'Kapella':[['vida',0,'Tus balas curan aliados un 20% del daño']],
'Kairos':[['pe',0,'Recupera 2 PE/s. Con PE llenos, también resta escudo o chaleco por el 90% del daño, gastando 20 PE/s']],
'Miguel':[['pe',0,'+200 PE por cada derribo']],
'Microchip de JBiebs':[['def',8,'Bloquea 8% del daño gastando PE (tú y aliados en 15 m)'],['pe',0,'Lo que gastan tus aliados vuelve a tus PE']],
'Laura':[['dan',0,'+60% de precisión con mira']],
'Rafael':[['dan',0,'Silencia francotirador y tirador; el derribado sangra 85% más rápido']],
'Rin':[['pared',0,'Un kunái cada 8 s (hasta 3); hasta 12 de daño a paredes o enemigos']],
'Paloma':[['pared',0,'Más precisión 10 s tras romper una pared']],
'Lila':[['info',0,'Con rifle o tirador ralentiza 10% y puede darte 2 paredes']],
'Shirou':[['info',0,'Marca 8 s a quien te dispare a menos de 100 m']],
'Otho':[['info',0,'Al derribar marca y ralentiza 25% a los cercanos']],
'Caroline':[['vel',16,'+16% de velocidad con escopeta']],
'Rockie':[['extra',0,'15% menos de enfriamiento de la activa']],
'Detective Pandita':[['vida',0,'10 PV por cada eliminación']],
'Dragoncito':[['info',0,'Cuenta los enemigos en 50 m por 6 s']],
'Don Cuack':[['vel',0,'+60% de velocidad agachado']],
'Tiburoncin':[['vel',4,'+4% de velocidad cuando cae un jugador cerca']],
'Robo':[['def',0,'+100 PV a tu Pared Gloo']],
'Flash':[['def',0,'25% menos daño por la espalda, hasta 150 puntos. Enfría en 90 s']],
'Yeti':[['def',0,'30% menos daño de explosivos cada 90 s']],
'Tigri Sensei':[['def',0,'Las marcas enemigas duran 50% menos']],
'Moony':[['def',0,'35% menos daño mientras usas botiquín u hongos']],
'Colmillo':[['pe',0,'30 PE cuando derriban a un compañero (15 PV si no estás lleno)']],
'Kactus':[['pe',0,'Quieto 6 s: 10 PE/s hasta 100']],
'Agente C':[['pe',0,'+50 PE cada vez que se cierra la zona']],
'Zorrito Espiritual':[['vida',0,'+10 PV por botiquín']],
'Lutrino':[['pe',0,'Quien cures recupera en PE el 65% de los PV']],
'Bubo':[['info',0,'Escaneos con +10 m y +2,5 s']],
'Sr Wagger':[['pared',0,'Con menos de 2 paredes, fabrica 1 cada 100 s']],
'Martillo de mejora':[['extra',0,'Mejora tu arma al máximo (en Duelo de Escuadras, una pared extra)']],
'Superbolsillos':[['extra',0,'Fogatas, katanas y mejor armadura']],
'Soporte de equipo':[['extra',0,'Potenciadores y ayuda a distancia para el equipo']],
'Mercado táctico':[['extra',0,'Dispositivos tácticos; en BR, lanzarrayos']]
};
const CAT={vel:['👟 Velocidad','%'],cad:['⚡ Cadencia','%'],dan:['💥 Daño y puntería','%'],def:['🛡️ Resistencia','%'],vida:['❤️ Vida (tienes 200 PV)',''],pe:['🔋 PE',''],pared:['🧱 Contra paredes',''],info:['👁️ Información',''],extra:['🎁 Extras','']};
const ROLE=['Activa','Pasiva','Pasiva','Pasiva','Mascota','Herramienta'];
const COL=['#ef4444','#f97316','#10b981','#3b82f6','#8b5cf6','#eab308'];
// Por estilo: a = activas que dan el efecto, pick = activas recomendadas si ninguna lo da,
// p = pasivas que dan el efecto, f = ayudas extra para completar, m = mascotas, h = herramienta
const M='Martillo de mejora',S='Superbolsillos',E='Soporte de equipo',T='Mercado táctico';
const C={
 dano:{n:'Verdugo',a:['Kenta','Homero','Ignis'],p:['Maro','Wolfrahh','Hayato Rebelde','Kelly La Veloz','Kairos'],f:['Moco Enigma','Miguel','Jota'],m:['Detective Pandita','Dragoncito'],h:M},
 rush:{n:'Relámpago',a:['Tatsuya','Alok Renacido','Oscar'],p:['Kelly La Veloz','Dasha','Jota','Luna'],f:['Frey','Ford'],m:['Rockie','Tiburoncin'],h:M},
 sigilo:{n:'Fantasma',a:['Morse','Wukong','Santino'],p:['Rafael','Joseph'],f:['Kelly La Veloz','Di Bee','Dasha'],m:['Don Cuack','Tigri Sensei'],h:S},
 lejos:{n:'Halcón',pick:[['Clu','Te dice dónde están antes de apuntar'],['Koda','Revela a los que se cubren'],['Iris','Dispara a través de sus paredes']],p:['Maro','Laura','Rafael'],f:['Moco Enigma','Shirou'],m:['Bubo','Dragoncito'],h:M},
 cadencia:{n:'Metralla',pick:[['Alok Renacido','Más velocidad y vida mientras disparas'],['Tatsuya','Impulso para quedar en buena posición'],['Xayne','Escudo para aguantar el tiroteo']],p:['Dasha','Luna'],f:['Microchip de Jai','Nikita','Jota'],m:['Rockie','Detective Pandita'],h:M},
 correr:{n:'Viento',a:['Alok Renacido','Koda','Clu'],p:['Kelly La Veloz','Dasha','Joseph','Di Bee','Luna'],f:['Leon','Jota'],m:['Don Cuack','Tiburoncin'],h:S},
 aguante:{n:'Muralla',a:['Steffie','Kenta','Xayne'],p:['Frey','Andrew El Imparable','Hayato Rebelde','Microchip de JBiebs','Wolfrahh'],f:['Antonio','Ford'],m:['Flash','Moony','Yeti','Robo'],h:S},
 escudos:{n:'Coraza',a:['Xayne','Steffie','Morse'],p:['Antonio','Luqueta','Shani'],f:['Frey','Ford','Andrew El Imparable'],m:['Robo','Flash'],h:E},
 sinbot:{n:'Inagotable',a:['Alok Renacido','Dimitri','Kassie'],p:['Leon','Ford','Jota','Nairi'],f:['Frey','Microchip de JBiebs'],m:['Detective Pandita','Colmillo'],h:S},
 curar:{n:'Sanatorio',a:['Dimitri','Alok Renacido','Kassie'],p:['Olivia','Leon','Ford','Jota','Thiva','Kapella'],f:['Maxim','Frey'],m:['Zorrito Espiritual','Lutrino','Detective Pandita'],h:E},
 ep:{n:'Rompechalecos',a:['K'],p:['Kairos','Miguel','Microchip de JBiebs'],f:['Frey','Jota','Leon'],m:['Kactus','Agente C','Colmillo'],h:S},
 paredes:{n:'Demolición',a:['Skyler','Ignis','Oscar'],p:['Rin','Paloma'],f:['Nikita','Moco Enigma','Lila','Microchip de Jai'],m:['Sr Wagger','Bestion'],h:T},
 ver:{n:'Radar',a:['Koda','Clu','Iris'],p:['Moco Enigma','Shirou','Otho'],f:['Maro','Di Bee'],m:['Dragoncito','Bubo'],h:T}
};
const ARMA={cc:['Caroline'],cl:['Caroline','Rafael'],ll:['Rafael','Laura'],mc:['Lila','Caroline'],ml:['Lila','Laura']};
const PET={granada:'Yeti',espalda:'Flash',marca:'Tigri Sensei',curando:'Moony'};
const DE_EQUIPO=['Thiva','Kapella','Kassie','Nairi'];
const rot=(l,n)=>l.length?l.map((_,i)=>l[(i+n)%l.length]):l;
function combo([team,goal,gun,pain],v=0,elegida){
  const R=C[goal], ok=x=>team!=='solo'||!DE_EQUIPO.includes(x), notes=[];
  const acts=(R.a||[]).filter(ok);
  const act=R.pick?(elegida===undefined?R.pick[0][0]:elegida):acts[v%acts.length];
  // primero las que dan el efecto; las ayudas (y las de tu arma) solo rellenan lo que sobre
  let core=R.p.filter(ok); if(goal==='correr'&&['cc','cl','mc'].includes(gun)) core=['Caroline',...core];
  const slots=act?3:4, pas=rot(core,v).slice(0,slots);
  const armas=(ARMA[gun]||[]).filter(x=>!pas.includes(x)), extra=[];
  for(const x of [...rot(armas,v),...rot(R.f.filter(ok),v)]){ if(pas.length>=slots) break; if(!pas.includes(x)){ pas.push(x); extra.push(x); } }
  if(extra.length) notes.push(`Ayuda extra: ${extra.join(', ')} (ya no hay más que den justo lo que pediste)`);
  if(armas.length&&!extra.some(x=>armas.includes(x))) notes.push('Tu arma no cambia nada: todo el combo va a lo que pediste');
  const pet=PET[pain]||rot(R.m,v)[0];
  return {name:R.n,parts:[...(act?[act]:[]),...pas,pet,R.h],notes};
}
// Mejorar: marca cada pieza (2 = da lo que buscas, 1 = ayuda válida, 0 = no va) y propone cambios
function review([team,goal],mine){
  const R=C[goal], ok=x=>team!=='solo'||!DE_EQUIPO.includes(x), core=R.p.filter(ok), fill=R.f.filter(ok);
  if(goal==='correr') core.push('Caroline');
  const acts=(R.a||R.pick.map(x=>x[0])).filter(ok), gun=Object.values(ARMA).flat();
  const out=[...mine], sk=[0,1,2,3];
  const nota=mine.map((n,i)=>i===4?(R.m.includes(n)?2:Object.values(PET).includes(n)?1:0):i===5?(n===R.h?2:0):(acts.includes(n)||core.includes(n))?2:(fill.includes(n)||gun.includes(n))&&ok(n)?1:0);
  const act=sk.find(i=>ACTIVAS.has(out[i]));
  if(act!==undefined&&!acts.includes(out[act])) out[act]=acts.find(a=>!out.includes(a));
  const pasivas=()=>sk.filter(i=>!ACTIVAS.has(out[i])&&!core.includes(out[i])).sort((a,b)=>nota[a]-nota[b]);
  for(const c of core){ const i=pasivas()[0]; if(i===undefined) break; if(!out.includes(c)&&(c!=='Caroline'||nota[i]===0)) out[i]=c; }
  if(R.a&&!sk.some(i=>ACTIVAS.has(out[i]))){ const i=pasivas()[0]; if(i!==undefined) out[i]=acts[0]; }
  for(const i of pasivas()) if(nota[i]===0&&out[i]===mine[i]){ const f=fill.find(x=>!out.includes(x)); if(f) out[i]=f; }
  if(nota[4]===0) out[4]=R.m[0];
  if(nota[5]===0) out[5]=R.h;
  return {nota,out,cambios:out.map((n,i)=>n!==mine[i]?i:-1).filter(i=>i>=0),name:R.n};
}
const ACTIVAS=new Set(['Alok Renacido','Kenta','Wukong','Skyler','Homero','Kassie','Koda','Microchip de Chrono','Oscar','Ray','Morse','Nero','Ryden','Ignis','Orion','Tatsuya','Iris','Xayne','Dimitri','K','Clu','Steffie','A124','Santino']);
let modo='generar', mios=Array(6).fill(null);
let cur=null, items=null, ans=[], root, timer, v=0, elegida, now=null;
const q=s=>root.querySelector(s);
const CSS=`
#cx{position:fixed;inset:0;z-index:100000;overflow-y:auto;overflow-x:hidden;background:#0d1015;color:#fff;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;animation:cxIn .35s ease}
#cx [hidden]{display:none!important}#cx button,#cx input{font-family:inherit}
#cx .lights{position:fixed;inset:0;pointer-events:none;overflow:hidden}#cx .lights i{position:absolute;width:340px;height:340px;border-radius:50%;opacity:.38;background:radial-gradient(circle,var(--l),transparent 68%);animation:cxFloat 8s ease-in-out infinite alternate}
#cx .wrap{position:relative;max-width:480px;margin:auto;padding:calc(14px + env(safe-area-inset-top,0px)) 18px 50px;display:flex;flex-direction:column;gap:18px}
#cx .top{display:flex;justify-content:space-between;min-height:42px}#cx .rb{width:42px;height:42px;border-radius:14px;border:1.5px solid #ffffff40;background:linear-gradient(135deg,#ffffff1f,#ffffff08);color:#fff;font-size:18px;cursor:pointer;box-shadow:inset 0 1px 1px #ffffff59}
#cx .hg{padding:18px 14px;text-align:center;border-radius:20px;border:1.5px solid #ffffff40;background:linear-gradient(135deg,#ffffff1f,#ffffff08);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 10px 30px #0006,inset 0 1px 1px #ffffff59}
#cx .hg h1{margin:0;font-size:1.4rem;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;line-height:1.25}#cx .hg p{margin:6px 0 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#ffffff8c}
#cx .body{display:flex;flex-direction:column;gap:14px}#cx .gr{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
#cx .cd{--a:#fff;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;margin:0;padding:24px 10px;color:#fff;text-align:center;cursor:pointer;border:2px solid var(--a);border-radius:22px;background:linear-gradient(145deg,#ffffff1a,#ffffff05);box-shadow:0 8px 25px #00000059,inset 0 1px 1px #ffffff4d,inset 0 -10px 25px color-mix(in srgb,var(--a) 18%,transparent);transition:transform .3s cubic-bezier(.22,1,.36,1),box-shadow .3s,background .3s;animation:cxUp .45s backwards}
#cx .cd::before{content:'';position:absolute;top:0;left:-120%;width:80%;height:100%;background:linear-gradient(90deg,transparent,#ffffff40,transparent);transform:skewX(-25deg);transition:left .6s;pointer-events:none}
@media(hover:hover){#cx .cd:hover{transform:translateY(-6px) scale(1.02)}#cx .cd:hover::before{left:150%}}#cx .cd:active{transform:scale(.97)}
#cx .cd.sel{background:linear-gradient(145deg,color-mix(in srgb,var(--a) 35%,#ffffff26),color-mix(in srgb,var(--a) 12%,transparent));box-shadow:0 0 25px color-mix(in srgb,var(--a) 45%,transparent),inset 0 1px 2px #fff9}#cx .cd.sel::before{left:150%}
#cx .cd svg{width:48px;height:48px;fill:var(--a);filter:drop-shadow(0 4px 10px color-mix(in srgb,var(--a) 40%,transparent))}
#cx .cd strong{font-size:.92rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;line-height:1.2}#cx .cd small{margin-top:-7px;font-size:11px;color:#ffffff80}
#cx .pn{--a:#fff;position:relative;border:2px solid var(--a);border-radius:22px;padding:14px;background:linear-gradient(145deg,#ffffff1a,#ffffff05);box-shadow:0 8px 25px #00000059,inset 0 1px 1px #ffffff4d,inset 0 -10px 25px color-mix(in srgb,var(--a) 18%,transparent);animation:cxUp .45s backwards}
#cx .it{display:flex;gap:14px;align-items:center;width:100%;margin:0;padding:0;background:none;border:0;color:#fff;text-align:left;cursor:pointer}#cx .it img{width:66px;height:66px;flex-shrink:0;border-radius:18px;border:2px solid var(--a);box-shadow:0 4px 14px color-mix(in srgb,var(--a) 45%,transparent)}
#cx .it small{display:block;color:var(--a);font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase}#cx .it strong{display:block;font-size:1rem;letter-spacing:.5px;text-transform:uppercase}#cx .ln{font-size:12px;color:#ffffffb3;line-height:1.5;margin-top:4px}
#cx .card{display:block;width:100%;margin-top:12px;border-radius:14px;animation:cxIn .3s}#cx .st{display:flex;justify-content:space-between;align-items:center;font-weight:800;letter-spacing:1px;text-transform:uppercase;font-size:13px}#cx .st em{font-style:normal;font-size:22px;color:var(--a)}
#cx .chg{margin-top:10px;width:100%;padding:9px;border-radius:12px;border:1px solid #ffffff30;background:#ffffff0d;color:#fff;font-weight:700;font-size:12px;cursor:pointer}#cx .br{height:6px;border-radius:9px;background:#ffffff14;margin:8px 0 4px;overflow:hidden}#cx .br i{display:block;height:100%;background:var(--a);box-shadow:0 0 10px var(--a);animation:cxBar .9s ease both}#cx .note{text-align:center;font-size:12px;color:#ffffff8c;line-height:1.5;margin:0}
#cx form{display:flex;flex-direction:column;gap:14px}#cx input{width:100%;padding:16px;text-align:center;letter-spacing:3px;font-size:16px;color:#fff;border-radius:18px;border:1.5px solid #ffffff40;background:#ffffff0d;outline:0;box-sizing:border-box}
#cx .bad{animation:cxShake .4s}#cx .spin{width:64px;height:64px;margin:12vh auto;border-radius:18px;border:2px solid #3b82f6;box-shadow:0 0 30px #3b82f688;animation:cxSpin 1s ease-in-out infinite}
@keyframes cxIn{from{opacity:0}}@keyframes cxUp{from{opacity:0;transform:translateY(20px)}}@keyframes cxBar{from{width:0}}@keyframes cxFloat{to{transform:translate(20px,-25px) scale(1.1)}}@keyframes cxSpin{to{transform:rotate(360deg)}}@keyframes cxShake{20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}
@media(prefers-reduced-motion:reduce){#cx,#cx *{animation:none!important}}`;
async function load(){
  const r=await fetch('combos.dat?v=2'); if(!r.ok) throw new Error('archivo');
  const d=new Uint8Array(await r.arrayBuffer());
  const n=new DataView(d.buffer).getUint32(0), meta=JSON.parse(new TextDecoder().decode(d.slice(4,4+n)));
  let o=4+n; const url=(len,type)=>{const u=URL.createObjectURL(new Blob([d.slice(o,o+len)],{type}));o+=len;return u};
  return meta.map(([t,name,a,b])=>({t,name,card:url(a,'image/avif'),th:url(b,'image/webp')}));
}
function open_(){
  if(document.getElementById('cx')) return;
  if(!document.getElementById('cxCss')){const t=document.createElement('style');t.id='cxCss';t.textContent=CSS;document.head.append(t);}
  root=document.createElement('div'); root.id='cx'; root.setAttribute('translate','no');
  root.innerHTML=`<div class="lights"><i style="--l:#ef4444;top:6%;left:-90px"></i><i style="--l:#f97316;top:4%;right:-90px;animation-delay:-2s"></i><i style="--l:#10b981;bottom:4%;left:-90px;animation-delay:-4s"></i><i style="--l:#3b82f6;bottom:6%;right:-90px;animation-delay:-6s"></i></div><div class="wrap"><div class="top"><button class="rb back" aria-label="Atrás" hidden>‹</button><span></span><button class="rb x" aria-label="Cerrar">✕</button></div><div class="hg"><h1></h1><p></p></div><div class="body"></div></div>`;
  document.body.appendChild(root);
  q('.x').onclick=()=>{clearTimeout(timer);root.remove()};
  q('.back').onclick=goBack;
  ans=[]; items?menu():start();
}
function head(title,sub){ q('.hg h1').textContent=title; q('.hg p').textContent=sub; q('.body').replaceChildren(); root.scrollTop=0; }
function add(cls,html,color,i=0){ const d=document.createElement('div'); d.className=cls; if(color) d.style.setProperty('--a',color); d.style.animationDelay=i*70+'ms'; d.innerHTML=html; q('.body').appendChild(d); return d; }
function card(grid,icon,name,desc,color,i,fn){
  const b=document.createElement('button'); b.type='button'; b.className='cd'; b.style.setProperty('--a',color); b.style.animationDelay=i*50+'ms';
  b.innerHTML=`${svg(icon)}<strong>${name}</strong>${desc?`<small>${desc}</small>`:''}`; b.onclick=()=>fn(b); grid.appendChild(b); return b;
}
async function start(){
  head('⚔️ Combos','Cargando…'); add('spin','');
  try{ items=await load(); menu(); }
  catch(x){ head('⚠️ No se pudo cargar','Revisa tu conexión'); card(add('gr',''),'cadencia','Reintentar','','#3b82f6',0,()=>start()); }
}
function goBack(){
  clearTimeout(timer);
  if(now==='mio') return mine();
  if(now){ now=null; if(modo==='mejorar'||!C[ans[1]].pick||!q('.body .pick-s')) return show(); }
  if(ans.length){ ans.pop(); return step(); }
  modo==='mejorar'&&!q('.body .slot-s')?mine():menu();
}
function menu(){
  now=null; ans=[]; q('.back').hidden=true; head('⚔️ Combos','¿Qué quieres hacer?');
  const g=add('gr','');
  card(g,'dano','Generar combo','Te armo uno','#f97316',0,()=>{modo='generar';step()}).classList.add('m-gen');
  card(g,'aguante','Mejorar combo','Revisa el tuyo','#10b981',1,()=>{modo='mejorar';mine()}).classList.add('m-mej');
  add('note','Al generar, el nombre del combo, para qué sirve y las imágenes de sus piezas se publican en EN VIVO con tu apodo (máximo 2 al día).');
}
const HUECO=['Habilidad 1','Habilidad 2','Habilidad 3','Habilidad 4','Mascota','Herramienta'];
function mine(){
  now=null; ans=[]; q('.back').hidden=false; head('Tu combo','1 activa como máximo');
  add('slot-s','');
  mios.forEach((nm,i)=>{
    const d=nm?row(nm,i>3?HUECO[i]:(item(nm).t==='a'?'Activa':'Pasiva'),COL[i],i,'Toca para cambiar'):add('pn',`<button type="button" class="it"><span><small>${HUECO[i]}</small><strong>＋ Elegir</strong></span></button>`,COL[i],i);
    d.firstChild.onclick=()=>pickMine(i);
  });
  if(mios.every(Boolean)){ const g=add('gr',''); card(g,'ver','Revisar mi combo','','#3b82f6',0,()=>step()).classList.add('rev'); }
}
function pickMine(i){
  now='mio'; const hayOtra=mios.some((n,k)=>n&&k!==i&&k<4&&item(n).t==='a');
  head(HUECO[i],i<4?(hayOtra?'Ya tienes 1 activa: elige una pasiva':'Activa o pasiva'):'Elige la tuya');
  (i<4?['a','p']:[i===4?'m':'h']).forEach(t=>{
    if(t==='a'&&hayOtra) return;
    if(i<4) add('note',t==='a'?'Activas':'Pasivas');
    items.filter(x=>x.t===t&&!mios.some((n,k)=>n===x.name&&k!==i)).forEach(x=>{ row(x.name,t==='a'?'Activa':t==='p'?'Pasiva':HUECO[i],COL[i],0).firstChild.onclick=()=>{mios[i]=x.name;mine()}; });
  });
}
function verdict(){
  now=null; q('.back').hidden=false; const r=review(ans,mios), bien=!r.cambios.length;
  head(bien?'🏆 ¡Combo perfecto!':'Se puede mejorar',label());
  add('note veredicto',bien?'¡Muy bien armado! Todas tus piezas van con lo que buscas. No le cambiaría nada. 🔥':`Te recomiendo ${r.cambios.length} cambio${r.cambios.length>1?'s':''}.`);
  mios.forEach((nm,i)=>row(nm,['❌ No va con tu objetivo','🟡 Ayuda válida','✅ Va con tu objetivo'][r.nota[i]],['#ef4444','#eab308','#10b981'][r.nota[i]],i));
  const g=add('gr','');
  if(!bien) card(g,'cadencia','Mejorar mi combo',`${r.cambios.length} cambio${r.cambios.length>1?'s':''}`,'#10b981',0,()=>{ cur={name:r.name,parts:r.out,notes:r.cambios.map(i=>`🔁 ${mios[i]} → ${r.out[i]}`)}; v=0; elegida=undefined; now='mejorado'; show(); }).classList.add('mejorar');
  else card(g,'nada','Ver lo que te da','','#10b981',0,()=>{cur={name:r.name,parts:[...mios],notes:['🏆 Combo perfecto']};show()}).classList.add('ver');
  card(g,'espalda','Cambiar mis piezas','','#f97316',1,()=>mine());
}
function step(){
  const n=ans.length; q('.back').hidden=false; now=null;
  if(modo==='mejorar'&&n===2) return verdict();
  if(n===Q.length){ v=0; elegida=undefined; return C[ans[1]].pick?chooseActive():build(); }
  head(Q[n].t,`Paso ${n+1} de ${modo==='mejorar'?2:Q.length}`);
  const g=add('gr','');
  Q[n].o.forEach(([val,color,name,desc],i)=>card(g,val,name,desc,color,i,b=>{ if(ans.length!==n||g.querySelector('.sel')) return; b.classList.add('sel'); timer=setTimeout(()=>{ans.push(val);step()},260); }));
}
const item=nm=>items.find(x=>x.name===nm);
const info=nm=>K[nm]?K[nm].map(x=>x[2]).join(' · '):'';
function row(nm,label,color,i,sub){
  return add('pn',`<button type="button" class="it"><img src="${item(nm).th}" alt=""><span><small>${label}</small><strong>${nm}</strong><div class="ln">${sub||info(nm)}</div></span></button>`,color,i);
}
function chooseActive(){
  head('Elige tu activa','Ninguna da justo ese efecto: estas convienen');
  add('pick-s','');
  C[ans[1]].pick.forEach(([nm,why],i)=>row(nm,'★ Recomendada',COL[i],i,why+'. '+info(nm)).firstChild.onclick=()=>{elegida=nm;build()});
  const g=add('gr','');
  card(g,'nada','Sin activa','4 pasivas','#8b5cf6',0,()=>{elegida=null;build()}).classList.add('none');
}
let aviso='';
// Se publica solo al generar (no en "Generar de nuevo", que repetiría la misma tarjeta). Generar es ilimitado.
function publicar(){
  const goal=ans[1], mio=cur; if(!window.sgPublicarCombo) return;
  window.sgPublicarCombo(goal,mio.parts).then(r=>{
    aviso=r==='ok'?'📤 Publicado en EN VIVO':r==='limite'?'Ya publicaste 2 combos hoy. Puedes seguir generando los que quieras.':'No se pudo publicar en EN VIVO';
    if(cur===mio&&!now&&q('.pub')) q('.pub').textContent=aviso;
  });
}
function build(){ head('Armando tu combo','Un momento'); add('spin',''); timer=setTimeout(()=>{ now=null; cur=combo(ans,v,elegida); aviso=''; if(modo==='generar'&&v===0) publicar(); show(); },700); }
const label=()=>Q[1].o.find(o=>o[0]===ans[1])[2]+' · '+Q[0].o.find(o=>o[0]===ans[0])[2];
const skills=()=>cur.parts.length-2;
const role=i=>i>=skills()?(i===skills()?'Mascota':'Herramienta'):(item(cur.parts[i]).t==='a'?'Activa':'Pasiva');
function show(){
  now=null; q('.back').hidden=false;
  head(`Combo ${cur.name}`,label());
  add('note pub',aviso);
  if(cur.notes.length) add('note',cur.notes.join('<br>'));
  cur.parts.forEach((nm,i)=>{
    const d=row(nm,role(i),COL[i%6],i);
    d.firstChild.onclick=()=>{const old=d.querySelector('.card'); if(old) return old.remove(); const im=new Image();im.src=item(nm).card;im.alt=nm;im.className='card';d.appendChild(im)};
    if(i<skills()){ const c=document.createElement('button'); c.type='button'; c.className='chg'; c.textContent='🔁 Cambiar'; c.onclick=()=>swap(i); d.appendChild(c); }
  });
  const all=cur.parts.flatMap(p=>(K[p]||[]).map(([c,n,t])=>({p,c,n,t})));
  add('hg','<h1>Lo que te da</h1>');
  Object.entries(CAT).filter(([c])=>c!=='extra'&&all.some(x=>x.c===c)).forEach(([c,[title,u]],i)=>{const L=all.filter(x=>x.c===c), total=L.reduce((t,x)=>t+x.n,0);
    add('pn',`<div class="st"><span>${title}</span>${total?`<em>${c==='def'?'−':'+'}${total}${u}</em>`:''}</div>${total?`<div class="br"><i style="width:${Math.min(100,total*2)}%"></i></div>`:''}${L.map(x=>`<div class="ln"><b>${x.p}:</b> ${x.t}</div>`).join('')}`,COL[i%6],i)});
  add('note','Los totales suman los porcentajes de las tarjetas con todas sus condiciones activas. El juego puede combinarlos distinto.');
  const g=add('gr','');
  card(g,'cadencia','Generar de nuevo','Combo diferente','#10b981',0,()=>{v++;build()}).classList.add('regen');
  card(g,'ver','Paso a paso','Qué hace cada uno','#3b82f6',1,()=>tour(0)).classList.add('tour');
  card(g,'nada','Copiar combo','','#eab308',2,async b=>{const t=b.querySelector('strong'); try{await navigator.clipboard.writeText('⚔️ Combo '+cur.name+' ('+label()+')\n'+cur.parts.map((p,i)=>role(i)+': '+p).join('\n'));t.textContent='Copiado'}catch(x){t.textContent='No se pudo copiar'} setTimeout(()=>t.textContent='Copiar combo',1800)});
  card(g,'espalda','Otro estilo','','#f97316',3,()=>{ans=[];step()}).classList.add('again');
}
function tour(i){
  const nm=cur.parts[i]; now='tour';
  head(nm,`${role(i)} · ${i+1} de ${cur.parts.length}`);
  const d=add('pn',`<img class="card" style="margin:0" src="${item(nm).card}" alt="${nm}">`,COL[i%6]);
  (K[nm]||[]).forEach(([c,n,t],k)=>add('pn',`<div class="st"><span>${CAT[c][0]}</span>${n?`<em>${c==='def'?'−':'+'}${n}${CAT[c][1]}</em>`:''}</div><div class="ln">${t}</div>`,COL[i%6],k+1));
  const g=add('gr','');
  if(i>0) card(g,'espalda','Anterior','','#8b5cf6',0,()=>tour(i-1));
  card(g,i<cur.parts.length-1?'correr':'nada',i<cur.parts.length-1?'Siguiente':'Ver combo','','#10b981',1,()=>i<cur.parts.length-1?tour(i+1):show()).classList.add('next');
}
function swap(i){
  now='swap';
  const old=cur.parts[i], R=C[ans[1]];
  const rec=[...(R.a||[]),...(R.pick||[]).map(x=>x[0]),...R.p];
  const hayOtra=cur.parts.some((p,k)=>k!==i&&k<skills()&&item(p).t==='a');
  head(`Cambiar ${old}`,hayOtra?'Ya tienes 1 activa: elige una pasiva':'Elige una activa o una pasiva');
  [['a','Activas'],['p','Pasivas']].forEach(([t,title])=>{
    if(t==='a'&&hayOtra) return;
    add('note',title+' · ★ va con tu estilo');
    items.filter(x=>x.t===t&&!cur.parts.includes(x.name)).sort((a,b)=>rec.includes(b.name)-rec.includes(a.name)).forEach(x=>{
      row(x.name,(rec.includes(x.name)?'★ ':'')+(t==='a'?'Activa':'Pasiva'),t==='a'?'#10b981':'#3b82f6',0).firstChild.onclick=()=>{cur.parts[i]=x.name; cur.notes=[`Cambiaste ${old} por ${x.name}`]; show()};
    });
  });
}
document.addEventListener('click',e=>{ if(e.target.closest?.('#comboLockedBtn')) open_(); },true);

// ── Anuncio (una sola vez): espera a que la persona haya entrado y no haya otra ventana encima ──
const VISTO='sg_combos_anuncio';
const visible=id=>{const el=document.getElementById(id); if(!el) return false; const c=getComputedStyle(el); return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0.05&&c.pointerEvents!=='none';};
const ocupado=()=>['splashScreen','loginScreen','tutDim','tutTooltip','tutSkipModal'].some(visible)||!!document.querySelector('[id$="Modal"].show')||!!document.getElementById('cx');
function anuncio(){
  if(!document.getElementById('cxCss')){const t=document.createElement('style');t.id='cxCss';t.textContent=CSS;document.head.append(t);}
  const a=document.createElement('div'); a.id='cxAd'; a.setAttribute('translate','no');
  a.innerHTML=`<style>#cxAd{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:22px;background:#000b;font-family:'Segoe UI',system-ui,sans-serif;animation:cxIn .3s}
#cxAd .b{position:relative;width:100%;max-width:340px;padding:28px 22px 18px;text-align:center;color:#fff;border-radius:24px;border:1.5px solid #ffffff40;background:linear-gradient(145deg,#1d2433,#0d1015);box-shadow:0 20px 60px #000a,0 0 40px #3b82f644,inset 0 1px 1px #ffffff59;animation:cxUp .45s backwards}
#cxAd .i{font-size:52px;line-height:1}#cxAd h2{margin:12px 0 6px;font-size:1.25rem;letter-spacing:1px;text-transform:uppercase}#cxAd p{margin:0 0 18px;font-size:13.5px;line-height:1.5;color:#ffffffb3}
#cxAd button{display:block;width:100%;border:0;cursor:pointer;font:inherit;color:#fff}#cxAd .go{padding:15px;border-radius:16px;font-weight:800;letter-spacing:1px;text-transform:uppercase;background:linear-gradient(100deg,#ef4444,#f97316,#3b82f6)}#cxAd .no{margin-top:8px;padding:10px;background:none;color:#ffffff8c;font-size:13px}</style>
<div class="b" role="dialog" aria-modal="true"><div class="i">⚔️</div><h2>¡Ya están disponibles los combos!</h2><p>Arma tu combo de habilidades según cómo juegas, tus armas y lo que quieres mejorar.</p><button class="go">Generar mi combo</button><button class="no">Ahora no</button></div>`;
  const cerrar=()=>{try{localStorage.setItem(VISTO,'1')}catch(e){} a.remove();};
  a.querySelector('.no').onclick=cerrar;
  a.querySelector('.go').onclick=()=>{cerrar();open_();};
  document.body.appendChild(a);
}
let visto=false; try{visto=localStorage.getItem(VISTO)==='1'}catch(e){}
if(!visto){ let libre=0; const t=setInterval(()=>{ libre=ocupado()?0:libre+1; if(libre>=4){clearInterval(t);anuncio();} },700); }
})();
