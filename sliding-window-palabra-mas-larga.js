function encontrarPalabraMasLarga(texto) {
  // 1) Dividir el texto en palabras usando exactamente split(' ')
  const palabras = texto.split(' ');

  // Caso borde: texto vacio
  if (palabras.length === 0 || (palabras.length === 1 && palabras[0] === '')) {
    return '';
  }

  // 2) Ventana deslizante de tamano 1: recorre cada palabra
  let longestWord = '';
  let left = 0;

  while (left < palabras.length) {
    const currentWord = palabras[left];

    // 3) Comparar longitudes y guardar la mas larga hasta el momento
    if (currentWord.length > longestWord.length) {
      longestWord = currentWord;
    }

    // Deslizar la ventana a la siguiente palabra
    left++;
  }

  // 4) Devolver la palabra mas larga encontrada
  return longestWord;
}

// Ejemplo de uso
const texto = 'La tecnica de Sliding Window es poderosa y eficiente';
console.log(encontrarPalabraMasLarga(texto)); // eficiente
