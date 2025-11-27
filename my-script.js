let question = confirm("Бажаєте перевірити наші задачки?");
if (question) {
    // 1 task
    let side_square = prompt("Вітаю! Задача №1:  Вирахувати периметр квадрата за його довжиною. \nНапишіть довжину сторони квадрату:");
    let area = side_square * 4;
    console.log(area);
    alert("Периметр квадрата дорівнює:" + " " + area);
    let question_2 = confirm("Бажаєте перевірити другу задачу?");
    if (question_2) {
        // 2 task
        let side_square_2 = prompt("Задача №2: Вирахувати площу поверхні та об'єм куба за довжиною сторони куба. \nНапишіть довжину сторони квадрату:");
        let area_all_side = (side_square_2 ** 2) * 4;
        let volume_square = side_square_2 ** 3;
        console.log(area_all_side);
        console.log(volume_square);
        alert("Площа поверхні дорівнює:" + " " + area_all_side, "Об'єм куба дорівнює:" + " " + volume_square);
        let question_3 = confirm("Бажаєте перевірити третю задачу?");
        if (question_3) {
            // 3 task
            let radius = prompt("Задача №3: Вирахувати довжину та площу кола за його радіусом. \nНапишіть радіус кола:");
            let circuit = 2 * 3.14159 * radius;
            let circle_area = 3.14159 * (radius ** 2);
            console.log(circuit.toFixed(2));
            console.log(circle_area.toFixed(2));
            alert("Довжина кола дорівнює:" + " " + circuit.toFixed(2), "Площа кола дорівнює:" + " " + circle_area.toFixed(2));
            let question_4 = confirm("Бажаєте перевірити четверту задачу?");
            if (question_4) {
                // 4 task
                let mass = prompt("Задача №4: Вирахувати щільність рідини за її масою та об'ємом. \nНапишіть масу рідини:");
                let volume = prompt("Напишіть об'єм рідини:");
                let density = mass / volume;
                console.log(density.toFixed(2));
                alert("Щільність рідини дорівнює:" + " " + density.toFixed(2));
                let question_5 = confirm("Бажаєте перевірити п'яту задачу?");
                if (question_5) {
                    // 5 task
                    let residents = prompt("Задача №5: Вирахувати щільність начелення за його кількістю та площею території. \nНапишіть кількість населення:");
                    let territory_area = prompt("Напишіть площу території:");
                    let population_density = residents / territory_area;
                    console.log(population_density.toFixed(2));
                    alert("Щільність начелення дорівнює:" + " " + population_density.toFixed(2));
                    let question_6 = confirm("Бажаєте перевірити шосту задачу?");
                    if (question_6) {
                        // 6 task
                        let cathetus_1 = prompt("Задача №6: Вирахувати гіпотенузу в прямокутному трикутнику за його катетами. \nНапишіть довжину першого катету:");
                        let cathetus_2 = prompt("Напишіть довжину другого катету:");
                        let cathetus_1_length = cathetus_1 ** 2;
                        let cathetus_2_length = cathetus_2 ** 2;
                        let hypotenuse = Math.sqrt((cathetus_1_length + cathetus_2_length));
                        console.log(hypotenuse.toFixed(2));
                        alert("Гіпотенуза дорівнює:" + " " + hypotenuse.toFixed(2))
                        let question_7 = confirm("Бажаєте перевірити останню задачу?");
                        if (question_7) {
                            // 7 task
                            let a = prompt("Задача №7: Вирахувати значення Y  за формулою:\ny = (a² + 10) / √(a² + 1) \nНапишіть значення a:");
                            let step_1 = a ** 2 + 10;
                            let step_2 = Math.sqrt((a ** 2 + 1));
                            let y = step_1 / step_2;
                            console.log(y.toFixed(2));
                            alert("Y дорівнює:" + " " + y.toFixed(2) + "\nДякую за увагу та терпіння!")
                        }
                        else {
                            alert("Дуже шкода! Залишалась остання задача");
                        }
                    }
                    else {
                        alert("Дуже шкода!");
                    }
                }
                else {
                    alert("Дуже шкода!");
                }
            }
            else {
                alert("Дуже шкода!");
            }
        }
        else {
            alert("Дуже шкода!");
        }
    }
    else {
        alert("Дуже шкода!");
    }
}
else {
    alert("Дуже шкода!");
}

