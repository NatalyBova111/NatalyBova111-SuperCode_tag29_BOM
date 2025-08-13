// Базовые типы
type Alcohol = {
  name: string;       // название алкогольной основы (пример: "Rum")
  percentage: number; // крепость, % алкоголя (пример: 40)
  type: string;       // тип алкоголя (пример: "Spirit", "Liqueur", "Wine")
};

type Mixer = {
  name: string;       // название миксера (пример: "Cola", "Soda")
  type: string;       // тип миксера или общий тип напитка (пример: "Soft Drink" / "Longdrink")
  carbonated: boolean;// газированный или нет
};

// Пересечение типов: объединяет поля Alcohol и Mixer
type Cocktail = Alcohol & Mixer;

// Пример объекта Cocktail
const mojito: Cocktail = {
  // Свойства от Alcohol
  name: "Mojito",     // для простоты используем одно поле name как итоговое имя коктейля
  percentage: 12,
  type: "Longdrink",

  // Свойство от Mixer
  carbonated: true
};

// Вывод в консоль (проверка)
console.log("Cocktail:");
console.log(`- Name: ${mojito.name}`);
console.log(`- Type: ${mojito.type}`);
console.log(`- Alcohol %: ${mojito.percentage}`);
console.log(`- Carbonated: ${mojito.carbonated ? "yes" : "no"}`);

export type { Alcohol, Mixer, Cocktail };
export { mojito };
