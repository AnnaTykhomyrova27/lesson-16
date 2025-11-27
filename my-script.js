// 1 task
let side_square = prompt("Вітаю! Задача №1: Напишіть довжину сторони квадрату");
let area = side_square * 4;

console.log (area);
document.write ("Площа квадрата дорівнює:" + " " + area);

// 2 task
let side_square_2 = prompt("Задача №2: Напишіть довжину сторони квадрату");
let area_all_side = (side_square_2 ** 2) * 4;
let volume_square = side_square_2 ** 3;

console.log (area_all_side);
console.log (volume_square);
document.write ("Площа поверхності дорівнює:" + " " + area_all_side, "Об'єм куба дорівнює:" + " " + volume_square);

// 3 task
let radius = prompt("Задача №3: Напишіть радіус кола");
let circuit = 2 * 3.14159 * radius;
let circle_area = 3.14159 * (radius ** 2);
console.log (circuit.toFixed(2));
console.log (circle_area.toFixed(2));
document.write ("Довжина кола дорівнює:" + " " + circuit.toFixed(2), "Площа кола дорівнює:" + " " + circle_area.toFixed(2));

// 4 task
let mass = prompt("Задача №4: Напишіть масу рідини");
let volume = prompt("Напишіть об'єм рідини");
let density = mass / volume;
console.log (density.toFixed(2));
document.write ("Щільність рідини дорівнює:" + " " + density.toFixed(2));

// 5 task
let residents = prompt("Задача №5: Напишіть кількість населення");
let territory_area = prompt("Напишіть площу території");
let population_density = residents / territory_area;
console.log (population_density.toFixed(2));
document.write ("Щільність начелення дорівнює:" + " " + population_density.toFixed(2)); 

// 6 task
let cathetus_1 = prompt("Задача №6: Напишіть довжину першого катету");
let cathetus_2 = prompt("Напишіть довжину другого катету");
let cathetus_1_length = cathetus_1 ** 2;
let cathetus_2_length = cathetus_2 ** 2;
let hypotenuse = Math.sqrt((cathetus_1_length + cathetus_2_length));
console.log (hypotenuse.toFixed(2));
document.write ("Гіпотенуза дорівнює:" + " " + hypotenuse.toFixed(2));

// 7 task
let a = prompt("Задача №7: Напишіть значення a");
let step_1 = a ** 2 + 10;
let step_2 = Math.sqrt((a ** 2 + 1));
let y = step_1 / step_2;
console.log (y.toFixed(2));
document.write ("Y дорівнює:" + " " + y.toFixed(2));