class Alumno {
  constructor(nombre, edad, carrera, universidad) {
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
    this.universidad = universidad;
  }

  mostrarInfo() {
    console.log("--- Información del Alumno ---");
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Edad: ${this.edad} años`);
    console.log(`Carrera: ${this.carrera}`);
    console.log(`Institución: ${this.universidad}`);
  }
}


const alumno1 = new Alumno("Eva Palominos", 55, "Administrador Gastrómico y Hoteler", "Universidad de Valparíso");
alumno1.mostrarInfo();

class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre;
    this.genero = genero;
    this.integrantes = integrantes; 
    this.discos = discos;           
  }

  mostrarInfo() {
    console.log(`Banda: ${this.nombre}`);
    console.log(`Género: ${this.genero}`);
    console.log(`Integrantes:  ${this.integrantes.join(", ")}`);
  }

  listarDiscos() {
    console.log(`Discos publicados, Toto, Falling in Between, TotoIV, The Seven One, Farenheit, Tambu, etc... ${this.nombre}:`);
    this.discos.forEach((disco, index) => {
      console.log(`${index + 1}. ${disco}`);
    });
  }
}


const miBanda = new BandaMusical(
  "Toto", 
  "Rock/Pop", 
  ["Joseph Stanley Williams (voz principal),Steven Lee Lukather(Voz y Guitarra), David Frank Paich (Teclado)"]
);

miBanda.mostrarInfo();
miBanda.listarDiscos();

class Perro {
  constructor(nombre, raza, edad, fraseFamosa) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
    this.fraseFamosa = fraseFamosa;
  }

  mostrarInfo() {
    console.log(`--- Ficha Canina ---`);
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Raza: ${this.raza}`);
    console.log(`Edad: ${this.edad} años`);
    if(this.fraseFamosa) console.log(`Frase: "${this.fraseFamosa}"`);
  }

  ladrar() {
    console.log(`${this.nombre} dice: ¡Guau guau! ¡Te amo Amo!`);
  }
}

// Instancia del perro Lipigas (Spike)
const perroFamoso = new Perro("Spike", "Quiltro (Mestizo)", 14, "¡Te amo Amo!");

perroFamoso.mostrarInfo();
perroFamoso.ladrar();
