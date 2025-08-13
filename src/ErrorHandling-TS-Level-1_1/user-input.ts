// Функция, которая запрашивает имя и БРОСАЕТ ошибку, если его нет
function askUsername(): string {
  const input = window.prompt("Bitte gib deinen Namen ein:");
  if (input === null) {
    // Пользователь нажал "Отмена" или закрыл диалог
    throw new Error("Dialog abgebrochen – kein Name eingegeben.");
  }
  const name = input.trim();
  if (!name) {
    throw new Error("Kein Name eingegeben.");
  }
  return name;
}

// Основная функция 
export function greetUser(): string {
  try {
    const name = askUsername();
    const msg = `Hallo, ${name}! Schön dich zu sehen.`;
    alert(msg);
    console.log(msg);
    return msg;
  } catch (err) {
    const fallback = "Hallo! Schön, dass du da bist.";
    alert(fallback);
    console.warn("Fehler beim Abrufen des Namens:", (err as Error).message);
    return fallback;
  }
}

// Можно вызвать автоматически при загрузке:
greetUser();
