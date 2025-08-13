// Генерирует число 1..100. Если >49 — бросает ошибку, иначе возвращает число.
function generateLottoNumber(): number {
  const n = Math.floor(Math.random() * 100) + 1; // 1..100
  if (n > 49) {
    throw new Error(`Ungültige Zahl ${n} (> 49)`);
  }
  return n; // 1..49
}

// Основной сбор чисел: набираем 7 уникальных значений
const lottoResults: number[] = [];

while (lottoResults.length < 7) {
  try {
    const n = generateLottoNumber();

    if (lottoResults.includes(n)) {
      // дубликат — пропускаем и продолжаем цикл
      // console.log(`Duplikat: ${n}, ziehe erneut...`); // включить для отладки
      continue;
    }

    lottoResults.push(n);
  } catch (err) {
    // Число > 49 — просто игнорируем и пробуем снова
    // видеть отбраковку:
    console.warn((err as Error).message);
  }
}

// Итог
console.log("Lottozahlen:", lottoResults);
