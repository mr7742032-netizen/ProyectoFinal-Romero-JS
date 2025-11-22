const monedas = [
  { simbolo: 'USD', nombre: 'Dólar estadounidense' },
  { simbolo: 'EUR', nombre: 'Euro' },
  { simbolo: 'BTC', nombre: 'Bitcoin' },
  // agregar más monedas
];

const monedaOrigenSelect = document.getElementById('monedaOrigen');
const monedaDestinoSelect = document.getElementById('monedaDestino');

monedas.forEach((moneda) => {
  const option = document.createElement('option');
  option.value = moneda.simbolo;
  option.text = moneda.nombre;
  monedaOrigenSelect.add(option);
  monedaDestinoSelect.add(option.cloneNode(true));
});