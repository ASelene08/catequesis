"use strict";

module.exports = {
  name: "alumnos",

  actions: {
    hello() {
      return "Servicio de alumnos activo";
    }
  },

  started() {
    console.log("Servicio 'alumnos' iniciado");
  }
};
