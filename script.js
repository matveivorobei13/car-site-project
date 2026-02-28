let tutorial = document.querySelector(".tutorial");
let main_page = document.querySelector(".main_page");
let tutor_h1 = document.querySelector(".tutorial h1");
let tutor_1 = document.getElementById("tutor_1");
let tutor_2 = document.getElementById("tutor_2");
let tutor_3 = document.getElementById("tutor_3");
let tutor_4 = document.getElementById("tutor_4");
let tutor_list = [tutor_1, tutor_2, tutor_3, tutor_4];
let puncts = document.querySelectorAll(".puncts div");
let view = document.querySelector(".view_page");
view.addEventListener("click", function() {
    window.location.href = "product.html";
})
let skip = document.querySelector(".skip");
let next = document.querySelector(".next");
let back = document.querySelector(".back");
let tutor_h1_values = ["Drive <span>X</span> вітає!", "Каталог машин", "Інтерфейс", "Негаймо часу"];
let current_tutor = 0;
back.style.display = "none";
puncts[current_tutor].style.background = "rgba(77, 0, 255, 1)";
puncts[current_tutor].style.boxShadow = "0px 0px 25px rgba(77, 0, 255, 0.5)";
next.addEventListener("click", function() {
    if (current_tutor < tutor_list.length - 1) {
        tutor_list[current_tutor].style.display = "none";
        puncts[current_tutor].style.background = "#D9D9D9";
        current_tutor++;
        tutor_h1.innerHTML = tutor_h1_values[current_tutor];
        puncts[current_tutor].style.background = "rgba(77, 0, 255, 1)";
        puncts[current_tutor].style.boxShadow = "0px 0px 25px rgba(77, 0, 255, 0.5)";
        tutor_list[current_tutor].style.display = "flex";
        if (current_tutor != 0) {
            back.style.display = "block";
        }
        else {
            back.style.display = "none";
        }
        if (current_tutor != tutor_list.length - 1) {
            next.style.display = "block";
        }
        else {
            next.style.display = "none";
        }
    }
})
back.addEventListener("click", function() {
    if (current_tutor > 0) {
        tutor_list[current_tutor].style.display = "none";
        puncts[current_tutor].style.background = "#D9D9D9";
        current_tutor--;
        tutor_h1.innerHTML = tutor_h1_values[current_tutor];
        puncts[current_tutor].style.background = "rgba(77, 0, 255, 1)";
        puncts[current_tutor].style.boxShadow = "0px 0px 25px rgba(77, 0, 255, 0.5)";
        tutor_list[current_tutor].style.display = "flex";
        if (current_tutor != 0) {
            back.style.display = "block";
        }
        else {
            back.style.display = "none";
        }
        if (current_tutor != tutor_list.length - 1) {
            next.style.display = "block";
        }
        else {
            next.style.display = "none";
        }
    }
})
skip.addEventListener("click", function() {
    tutorial.style.display = "none";
    main_page.style.display = "flex";
}
)
