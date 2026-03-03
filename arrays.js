const base = [1, 2, 3, 4, 5];
const contenedor = document.getElementById("resultados");

function mostrar(nombre, resultado) {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `<h3>${nombre}</h3><p>${JSON.stringify(resultado)}</p>`;
  contenedor.appendChild(div);
}

// Propiedad
mostrar("length", base.length);

// Métodos
mostrar("at()", base.at(2));
mostrar("concat()", base.concat([6]));
mostrar("copyWithin()", [...base].copyWithin(0,3));
mostrar("every()", base.every(n => n > 0));
mostrar("fill()", [...base].fill(0,1,3));
mostrar("filter()", base.filter(n => n > 2));
mostrar("find()", base.find(n => n === 3));
mostrar("findIndex()", base.findIndex(n => n === 3));
mostrar("findLast()", base.findLast(n => n > 2));
mostrar("findLastIndex()", base.findLastIndex(n => n > 2));
mostrar("flat()", [1,[2,3]].flat());
mostrar("flatMap()", base.flatMap(n => [n,n*2]));
mostrar("includes()", base.includes(3));
mostrar("indexOf()", base.indexOf(3));
mostrar("join()", base.join("-"));
mostrar("lastIndexOf()", base.lastIndexOf(3));
mostrar("map()", base.map(n => n*2));
mostrar("pop()", [...base].slice(0,-1));
mostrar("push()", [...base,6]);
mostrar("reduce()", base.reduce((a,b)=>a+b,0));
mostrar("reduceRight()", base.reduceRight((a,b)=>a+b,0));
mostrar("reverse()", [...base].reverse());
mostrar("shift()", base.slice(1));
mostrar("slice()", base.slice(1,3));
mostrar("some()", base.some(n => n > 4));
mostrar("sort()", [3,1,4,2].sort((a,b)=>a-b));
mostrar("splice()", (()=>{let x=[...base]; x.splice(2,1); return x;})());
mostrar("toLocaleString()", base.toLocaleString());
mostrar("toString()", base.toString());
mostrar("unshift()", [0,...base]);

// Iteradores
mostrar("entries()", [...base.entries()]);
mostrar("keys()", [...base.keys()]);
mostrar("values()", [...base.values()]);