// =========================
// CALCULATOR
// =========================

function addDisplay(value){

    const display = document.getElementById("display");

    display.value += value;

}

function clearDisplay(){

    document.getElementById("display").value = "";

}

function deleteLast(){

    const display = document.getElementById("display");

    display.value =
    display.value.slice(0, -1);

}

function calculate(){

    const display =
    document.getElementById("display");

    try{

        display.value =
        eval(display.value);

    }

    catch{

        display.value = "Error";

    }

}



// =========================
// TODO LIST
// =========================

function addTask(){

    const taskInput =
    document.getElementById("taskInput");

    const taskList =
    document.getElementById("taskList");

    if(taskInput.value.trim() === ""){

        alert("Masukkan tugas terlebih dahulu");

        return;

    }

    const li =
    document.createElement("li");

    li.className =
    "list-group-item d-flex justify-content-between align-items-center bg-dark text-white border-secondary mb-2";

    li.innerHTML = `
        ${taskInput.value}

        <button class="btn btn-danger btn-sm">
            Hapus
        </button>
    `;

    li.querySelector("button")
    .onclick = function(){

        li.remove();

    };

    taskList.appendChild(li);

    taskInput.value = "";

}



// =========================
// WEATHER APP
// =========================

function getWeather(){

    const city =
    document.getElementById("city").value;

    const result =
    document.getElementById("weatherResult");

    if(city.trim() === ""){

        result.innerHTML =
        "<p class='text-danger'>Masukkan nama kota</p>";

        return;

    }

    const suhu =
    Math.floor(Math.random() * 5) + 28;

    const kondisi = [
        "Cerah",
        "Berawan",
        "Mendung",
        "Hujan Ringan"
    ];

    const randomKondisi =
    kondisi[Math.floor(Math.random() * kondisi.length)];

    result.innerHTML = `
        <div class="mt-3">

            <i class="bi bi-cloud-sun-fill"
            style="font-size:60px;color:#38bdf8;"></i>

            <h3 class="mt-3">${city}</h3>

            <h1>${suhu}°C</h1>

            <p>${randomKondisi}</p>

        </div>
    `;

}