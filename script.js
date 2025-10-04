
function askfirstColor () {
    const color = prompt('Введите любой цвет на английском языке:')
    document.body.style.backgroundColor = color;
    const text = document.getElementById("text");

    if (document.body.style.backgroundColor.toLowerCase().trim() === "") {
        console.log('"Ошибка! Введите корректный цвет на английском"');
        text.innerText = "Ошибка! Введите корректный цвет на английском";
    } else {
        text.innerText = "Фон изменён на " + color;
    }

    asksecondColor()
}



function asksecondColor () {
    const trafficColor = prompt ("Введите цвет светофора:красный,желтый и зеленый")

    const redColor = document.getElementById("red");

    const yellowColor = document.getElementById("yellow");

    const greenColor = document.getElementById("green")

    const textStart = document.getElementById("letsgo")




    if (trafficColor === "красный" ) {
        redColor.style.backgroundColor = "red";
        textStart.innerText = "STOP"
    }else if(trafficColor === "желтый" ) {
        yellowColor.style.backgroundColor = "yellow";
        textStart.innerText = "WAIT"
    }else if(trafficColor === "зеленый") {
        greenColor.style.backgroundColor = "green";
        textStart.innerText = "GO"
    }else {
        textStart.innerText = "Неверный цвет"
    }
}

console.dir(askfirstColor());

