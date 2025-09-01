import { Jugador } from "/assets/js/clase_jugador.js";
import { ListaJugadores } from "/assets/js/clase-listajugadores.js";



document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formjugadores");
  
  
  
  //#region cantidad de jugadores
  const numeroEquipo = document.getElementById("numeroEquipo");
  let  valor = numeroEquipo.dataset.valor ;
  //#endregion


  //#region boton repartir
  
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    
    //#region recibe jugadores y crea la lista
    const jugadores = [];
    for (let i = 0; i < valor; i++) {
      let nombre = document.getElementById(`nombreJugador${i}`).value || 'Sin Nombre';
      let nivel = document.getElementById(`nivelJugador${i}`).value;
      if (parseInt(nivel) == '0') {
        nivel = 1
      }
      
      jugadores.push(new Jugador(nombre, parseInt(nivel)));
    }
    //#endregion
    
    //#region reparte jugadore
    const equipo = new ListaJugadores(jugadores).retornarEquipos();
    //#endregion
  
    //#region devuelve valor

     for (let i = 0; i < equipo[0].length; i++) {
          document.getElementById(`nombreJugador${i}`).value = equipo[0][i].nombre;
          document.getElementById(`nivelJugador${i}`).value = equipo[0][i].nivel;
         };

    for (let i = 0; i < equipo[1].length; i++) {
        document.getElementById(`nombreJugador${i+equipo[0].length}`).value = equipo[1][i].nombre;
        document.getElementById(`nivelJugador${i+equipo[0].length}`).value = equipo[1][i].nivel;
      };
    
    //#endregion

      console.log(equipo);
    //#region reset
     formulario.addEventListener('reset',()=>{
          for (let j = 0; j < equipo[0].length; j++) {

              document.getElementById(`nombreJugador${j}`).value = '';
              document.getElementById(`nivelJugador${j}`).value = 0;
              document.getElementById(`nombreJugador${j+equipo[0].length}`).value = '';
              document.getElementById(`nivelJugador${j+equipo[0].length}`).value = 0;
          };

  
      })
    //#endregion 
    
  });
  //#endregion

});


