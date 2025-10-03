// Aquí está el CSV - Datos de superhéroes incrustados
const csvData = `id,nombre,slug,p_inteligencia,p_fuerza,p_velocidad,p_durabilidad,p_poder,p_combate,a_genero,a_raza,a_altura_cm,a_peso_kg,a_ojos,a_pelo,bio_nombre,bio_alias,bio_lugar_nacimiento,ed_primera_aparicion,anio_aparicion,ed_editorial,bio_inclinacion,trabajo,afiliaciones
7,Adam Monroe,7-adam-monroe,63,10,12,100,100,64,Male,-,-,-,Blue,Blond,-,"Takezo Kensei, Richard Sanders",-,Heroes S02E01 - Four Months Later... (2007),1/1/2007,NBC - Heroes,good,"former samurai swordsman, former British mercenary commander, former soldier in the Confederate Army",-
11,Agent Zero,11-agent-zero,75,28,38,80,72,95,Male,-,191,104,-,-,Christoph Nord,Maverick,Unrevealed location in former East Germany,-,,Marvel Comics,good,"Mercenary, former government operative, freedom fighter","Formerly Weapon X, Weapon Plus, Team X, Cell Six, former bodyguard of Psi-Borg, former agent of Major Barrington"
12,Air-Walker,12-air-walker,50,85,100,85,100,40,Male,-,188,108,Blue,White,Gabriel Lan,-,"Xandar, a planet in the Tranta system, Andromeda galaxy",Fantastic Four #120 (1972),1/1/1972,Marvel Comics,bad,"Former starship captain, Herald of Galactus","Former member of Nova Corps, Heralds of Galactus"
14,Alan Scott,14-alan-scott,63,80,23,90,100,32,Male,-,180,90,Blue,Blond,Alan Ladd Wellington Scott,"Green Lantern, White King, Sentinal",Gotham City,All-American Comics 16 (1940),1/1/1940,DC Comics,good,-,Justice Society of America; Formerly Checkmate; the Sentinels of Magic; Formerly All-Star Squadron
24,Angel,24-angel,63,13,46,64,28,42,Male,-,183,68,Blue,Blond,Warren Kenneth Worthington III,"Formerly Death, Dark Angel, Angel, Avenging Angel, Archangel","Centerport, Long Island, New York",X-Men #54-56 (1969),1/1/1969,Archangel,good,"Adventurer, chairman & principal stockholder of Worthington Industries, former terrorist","X-Men, Mutantes Sans Fronti?res, Hellfire Club; formerly Secret Defenders, X-Factor/X-Terminators, Horsemen of Apocalypse, Defenders, Death's champions, Champions of Los Angeles"
26,Angel Salvadore,26-angel-salvadore,38,10,28,28,56,60,Female,-,163,54,Brown,Black,Angel Salvadore Bohusk,Tempest,-,"New X-Men #118 (November, 2001)",11/1/2001,Tempest,good,-,Formerly New Warriors; Special Class
29,Annihilus,29-annihilus,75,80,47,56,59,64,Male,-,180,90,Green,No Hair,Annihilus,"The Living Death That Walks, Lord of the Negative Zone","Planet of Arthros, Sector 17A, Negative Zone",Fantastic Four Annual #6 (1968),1/1/1968,Marvel Comics,bad,"Conqueror, scavenger",Sometime ally of Blastaar
36,Aquababy,36-aquababy,10,16,12,14,37,14,Male,-,-,-,Blue,Blond,"Arthur Curry, Jr.",-,-,"Aquaman #23 (October, 1965)",10/1/1965,DC Comics,good,-,Aquaman Family
41,Arclight,41-arclight,38,63,23,42,52,70,Female,-,173,57,Violet,Purple,Philippa Sontag,-,Vietnam,"(In shadow) Uncanny X-Men #210 (1986), (fully) X-Factor #10 (1986)",1/1/1986,Marvel Comics,bad,Terrorist,"Marauders formerly, 198, Femizons"
52,Atom Girl,52-atom-girl,38,10,23,28,38,42,Female,-,168,54,Black,Black,Salu Digby,Shrinking Violet,-,Teen Titans/Legion Special #1 (2004),1/1/2004,DC Comics,good,-,Legion of Super-Heroes
78,Ben 10,78-ben-10,10,7,8,10,90,40,Male,-,-,-,-,-,Benjamin Kirby Tennyson,Ben Ten,-,Ben 10 S01E01 (2005),1/1/2005,DC Comics,good,-,-
82,Big Daddy,82-big-daddy,38,10,12,32,22,64,Male,-,-,-,-,-,Damon Macready,-,-,Kick-Ass #4 (2018),1/1/2018,Icon Comics,good,-,-
114,Bling!,114-bling!,69,14,12,90,52,28,Female,-,168,68,-,-,Roxanne Washington,-,-,X-Men #171 (2005),1/1/2005,Marvel Comics,good,-,-
137,Brainiac 5,137-brainiac-5,100,10,23,28,60,32,Male,-,170,61,Green,Blond,Querl Dox,-,-,Action Comics #276 (1961),1/1/1961,DC Comics,good,-,Legion of Super-Heroes
200,Daphne Powell,200-daphne-powell,38,10,8,10,56,10,Female,-,-,-,-,-,Daphne Powell,-,-,No Ordinary Family S01E01 (2010),1/1/2010,ABC Studios,good,Student,-
218,Destroyer,218-destroyer,50,95,58,98,85,70,Male,-,188,383,-,-,-,-,Created in Asgard,Journey into Mystery #118 (1965),1/1/1965,Marvel Comics,bad,-,-
235,Ego,235-ego,88,80,83,99,71,28,-,-,-,-,-,-,Ego,The Living Planet,The Black Galaxy,THOR #132 (1966),1/1/1966,Marvel Comics,bad,Inapplicable,-
239,Elle Bishop,239-elle-bishop,50,8,12,42,63,42,Female,-,-,-,Blue,Blond,-,Cindy,-,Heroes S02E05 - Fight or Flight (2007),1/1/2007,NBC - Heroes,bad,Agent of the Company,-
252,Fallen One II,252-fallen-one-ii,88,85,83,100,100,56,Male,-,-,-,Black,Blue,-,-,-,-,,Marvel Comics,bad,-,Heralds of Galactus
270,Franklin Storm,270-franklin-storm,38,10,1,1,0,10,-,-,188,92,Blue,Grey,Dr. Franklin Storm,Franklin Storm was erroneously believed to be the first Invincible Man,Place of birth unknown,FANTASTIC FOUR #31 (2025),1/1/2025,Marvel Comics,good,Surgeon,-
300,Green Goblin II,300-green-goblin-ii,75,55,37,50,44,26,Male,-,178,77,Blue,Auburn,Harold Osborn,-,New York City,Amazing Spide-Man #31 (1965),1/1/1965,Marvel Comics,bad,-,-
347,Iron Monger,347-iron-monger,88,63,25,90,57,56,Male,-,-,-,Blue,No Hair,Obadiah Stane,-,-,-,,Marvel Comics,bad,CEO Stane International,Stane International
364,Jim Powell,364-jim-powell,38,38,23,80,23,20,Male,-,-,-,-,-,Jim Powell,-,-,No Ordinary Family S01E01 (2010),1/1/2010,ABC Studios,good,Police Sketch Artist,-
365,JJ Powell,365-jj-powell,88,10,8,10,14,10,Male,-,-,-,-,-,JJ Powell,-,-,No Ordinary Family S01E01 (2010),1/1/2010,ABC Studios,good,Student,-
393,Kool-Aid Man,393-kool-aid-man,25,18,8,10,9,14,Male,-,-,-,Black,No Hair,-,Pitcher Man,-,As Pitcher-Man (1954),1/1/1954,,good,-,-
409,Living Brain,409-living-brain,75,53,35,56,31,28,-,-,198,360,Yellow,-,-,-,-,Amazing Spider-Man #8 (1964),1/1/1964,Marvel Comics,bad,Robot,-
425,Magus,425-magus,88,100,70,99,100,74,Male,-,183,0,Black,-,-,Warlock's Father,Kvch (Technarchy?s home planet),New Mutants #18 (1984),1/1/1984,Marvel Comics,bad,Ruler of the Technarchy,-`;

// Función para parsear el CSV
function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',');
    const data = [];
    
    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',');
        const row = {};
        headers.forEach((header, index) => {
            row[header] = values[index] || '';
        });
        data.push(row);
    }
    
    return data;
}

// Función para crear el gráfico de dispersión
function createScatterPlot() {
    // Parsear los datos
    const data = parseCSV(csvData);
    
    // Filtrar datos válidos (que tengan valores numéricos para inteligencia y fuerza)
    const validData = data.filter(d => 
        d.p_inteligencia && d.p_fuerza && 
        !isNaN(parseInt(d.p_inteligencia)) && 
        !isNaN(parseInt(d.p_fuerza)) &&
        d.a_genero && d.a_genero !== '-'
    );
    
    console.log('Datos válidos:', validData.length);
    
    // Configuración del gráfico
    const margin = { top: 20, right: 30, bottom: 60, left: 60 };
    const width = 800 - margin.left - margin.right;
    const height = 500 - margin.top - margin.bottom;
    
    // Crear SVG
    const svg = d3.select("#scatterplot")
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom);
    
    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);
    
    // Escalas
    const xScale = d3.scaleLinear()
        .domain(d3.extent(validData, d => +d.p_inteligencia))
        .range([0, width]);
    
    const yScale = d3.scaleLinear()
        .domain(d3.extent(validData, d => +d.p_fuerza))
        .range([height, 0]);
    
    // Colores por género
    const colorScale = d3.scaleOrdinal()
        .domain(['Male', 'Female', '-'])
        .range(['#3498db', '#e74c3c', '#9b59b6']);
    
    // Ejes
    const xAxis = d3.axisBottom(xScale)
        .tickFormat(d => d);
    
    const yAxis = d3.axisLeft(yScale)
        .tickFormat(d => d);
    
    g.append("g")
        .attr("class", "axis")
        .attr("transform", `translate(0,${height})`)
        .call(xAxis);
    
    g.append("g")
        .attr("class", "axis")
        .call(yAxis);
    
    // Etiquetas de los ejes
    g.append("text")
        .attr("class", "axis-label")
        .attr("transform", "rotate(-90)")
        .attr("y", 0 - margin.left)
        .attr("x", 0 - (height / 2))
        .attr("dy", "1em")
        .style("text-anchor", "middle")
        .text("Fuerza");
    
    g.append("text")
        .attr("class", "axis-label")
        .attr("transform", `translate(${width / 2}, ${height + margin.bottom - 10})`)
        .style("text-anchor", "middle")
        .text("Inteligencia");
    
    // Crear tooltip
    const tooltip = d3.select("body").append("div")
        .attr("class", "tooltip")
        .style("opacity", 0);
    
    // Dibujar puntos
    g.selectAll(".dot")
        .data(validData)
        .enter().append("circle")
        .attr("class", "dot")
        .attr("cx", d => xScale(+d.p_inteligencia))
        .attr("cy", d => yScale(+d.p_fuerza))
        .attr("r", 6)
        .style("fill", d => colorScale(d.a_genero))
        .style("opacity", 0.7)
        .on("mouseover", function(event, d) {
            tooltip.transition()
                .duration(200)
                .style("opacity", .9);
            tooltip.html(`
                <strong>${d.nombre}</strong><br/>
                Inteligencia: ${d.p_inteligencia}<br/>
                Fuerza: ${d.p_fuerza}<br/>
                Género: ${d.a_genero}
            `)
                .style("left", (event.pageX + 10) + "px")
                .style("top", (event.pageY - 28) + "px");
        })
        .on("mouseout", function(d) {
            tooltip.transition()
                .duration(500)
                .style("opacity", 0);
        });
    
    // Estadísticas
    const stats = {
        total: validData.length,
        male: validData.filter(d => d.a_genero === 'Male').length,
        female: validData.filter(d => d.a_genero === 'Female').length,
        other: validData.filter(d => d.a_genero !== 'Male' && d.a_genero !== 'Female').length
    };
    
    console.log('Estadísticas:', stats);
}

// Inicializar el gráfico cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    createScatterPlot();
});
