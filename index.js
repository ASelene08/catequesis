console.log("index.js se está ejecutando");

const { ServiceBroker } = require("moleculer");

const broker = new ServiceBroker({
  logger: console,
  logLevel: "info"
});

broker.loadServices("./services");

broker.start().then(() => {
  console.log("Broker iniciado");

  broker.call("alumnos.hello")
    .then(res => console.log("Respuesta:", res))
    .catch(err => console.error("Error en call:", err));
});
