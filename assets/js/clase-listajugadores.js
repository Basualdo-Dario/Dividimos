
export class ListaJugadores {
  #listajugadores;
  #pro;
  #medium;
  #bad;

  constructor(listajugadores) {
    this.#listajugadores = listajugadores;
    this.#pro = [];
    this.#medium = [];
    this.#bad = [];
    this.equipos = [[], []];
  }

  
  #dividirPorNivel() {
    this.#listajugadores.forEach((jugador) => {
      if (jugador.nivel == 3) {
        this.#pro.push(jugador);
      } else if (jugador.nivel == 2) {
        this.#medium.push(jugador);
      } else {
        this.#bad.push(jugador);
      }
    });
  }

  //apoyo a otro metodo
  #sumaDeNivel(equipo, indice) {
    let totalNivel = 0;

    if (equipo.length == 0) {
      totalNivel = 0;
    } else {
      equipo[indice].forEach((equipo) => {
        totalNivel += equipo.nivel;
      });
    }

    return totalNivel;
  }

//apoyo a otro metodo
  #asignarEquipo(nivelEquipoA, nivelEquipoB){
    if (nivelEquipoA > nivelEquipoB) {
      return 1;
    } else if (nivelEquipoA < nivelEquipoB) {
      return 0;
    } else {
      return Math.floor(Math.random() * 2);
    }
  };

  #repartirjugadores(listajugadores){
      listajugadores.forEach((jugador) =>{
      let a = this.#sumaDeNivel(this.equipos, 0);
      let b = this.#sumaDeNivel(this.equipos, 1);

      let num = this.#asignarEquipo(a, b);

      this.equipos[num].push(jugador);
    });
  };

  #igualar(){
    let a = this.equipos[0].length;
    let b = this.equipos[1].length;

    if (a > b) {
      let c = (a - b)/2;

      for (let i = 0; i < c; i++) {
        this.equipos[1].push(this.equipos[0][this.equipos[0].length - 1]);
        this.equipos[0].pop();
      }
    } else if (b > a) {
      let c = (b - a)/2;
      
      for (let i = 0; i < c; i++) {
        this.equipos[0].push(this.equipos[1][this.equipos[1].length - 1]);
        this.equipos[1].pop();
      }
    }
  };

  retornarEquipos(){
     this.#dividirPorNivel();
     this.#repartirjugadores(this.#pro);
     this.#repartirjugadores(this.#medium);
     this.#repartirjugadores(this.#bad);
     this.#igualar();
     
     return this.equipos;

  }


}