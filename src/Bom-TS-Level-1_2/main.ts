import './style.css';
// Ищем элементы
const percentDisplay = document.querySelector(".zeit") as HTMLDivElement;
const startBtn = document.getElementById("btn") as HTMLButtonElement;

let value = 100;          // текущее значение процента
let timerId: number | null = null; // id интервала

// Рендерим текст в .zeit
function render() {
  percentDisplay.textContent = `${value}%`;
}

// Запуск обратного отсчёта
function startCountdown() {
  // если уже бежит — сначала остановим
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }

  // сброс значения и UI
  value = 100;
  render();
  startBtn.disabled = true;

  // интервал: уменьшаем значение и отображаем
  timerId = window.setInterval(() => {
    value--;
    render();

    // достигли нуля — останавливаемся
    if (value <= 0) {
      clearInterval(timerId!);
      timerId = null;
      startBtn.disabled = false;
      startBtn.textContent = "Start";
    }
  }, 100); // шаг 100 мс (0.1 сек). Можно сделать 50/200 
}

// Вешаем обработчик клика
startBtn.addEventListener("click", startCountdown);

// Первичный рендер (на случай, если текст изменят в HTML)
render();
