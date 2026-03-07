import { car_list } from './data.js';
import { moto_list } from './data.js';
let a = document.querySelector('.about_us')
a.addEventListener('click', function(){
    window.location.reload()
})
let tutorial = document.querySelector(".tutorial");
let main_page = document.querySelector(".main_page");
let tutor_h1 = document.querySelector(".tutorial h1");
let tutor_1 = document.getElementById("tutor_1");
let tutor_2 = document.getElementById("tutor_2");
let tutor_3 = document.getElementById("tutor_3");
let tutor_4 = document.getElementById("tutor_4");
let tutor_list = [tutor_1, tutor_2, tutor_3, tutor_4];
let puncts = document.querySelectorAll(".puncts div");
let filter_themes = document.querySelectorAll(".filter div");
let moto_filter_themes = document.querySelectorAll('.moto_filter div')
let car_search = document.querySelector('.search')
let moto_search = document.querySelector('.moto_search')
let change_auto = document.querySelector('.change_auto')
let change_moto = document.querySelector('.change_moto')
let separator_catalog = document.querySelector('.separator_catalog_theme')
let separator_catalog2 = document.querySelector('.separator_catalog_theme2')
let auto_catalog = document.querySelector('.catalog_content')
let moto_catalog = document.querySelector('.catalog_moto_content')
let catalog_cards = document.querySelector('.catalog_cards')
let moto_cards = document.querySelector('.moto_cards')
let skip = document.querySelector(".skip");
let next = document.querySelector(".next");
let back = document.querySelector(".back");
let carusel_group = document.querySelector('.carusel_items_inside')
let tutor_h1_values = ["Drive <span>X</span> вітає!", "Каталог машин", "Інтерфейс", "Негаймо часу"];
let current_tutor = 0;
if(back){back.style.display = "none";} 
if(puncts[current_tutor]){puncts[current_tutor].style.background = "rgba(77, 0, 255, 1)";}
if(puncts[current_tutor]){puncts[current_tutor].style.boxShadow = "0px 0px 25px rgba(77, 0, 255, 0.5)";}
if(next){
    next.addEventListener("click", function() {
    if (current_tutor < tutor_list.length - 1) {
        if(tutor_list[current_tutor]){
            tutor_list[current_tutor].style.display = "none";
            puncts[current_tutor].style.background = "#D9D9D9";
        }
        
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
}
if(back){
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
}
if (skip){
    skip.addEventListener("click", function() {
    tutorial.style.display = "none";
    main_page.style.display = "flex";
}
)
}


if(change_auto){
    change_auto.addEventListener('click', function(){
    moto_catalog.style.display = 'none'
    auto_catalog.style.display = 'flex'
    separator_catalog.style.display = 'flex'
    separator_catalog2.style.display = 'none'
    change_moto.style.opacity = 0.5
    change_auto.style.opacity = 1
})
change_moto.addEventListener('click', function(){
    moto_catalog.style.display = 'flex'
    auto_catalog.style.display = 'none'
    separator_catalog.style.display = 'none'
    separator_catalog2.style.display = 'flex'
    change_auto.style.opacity = 0.5
    change_moto.style.opacity = 1
})
}
let product_type
let car_card_list = []
if(auto_catalog){
    car_list.forEach(car_card => {
    let car_card_div = document.createElement('div')
    car_card_div.className = "card"
    let car_card_div_h1 = document.createElement('h1')
    car_card_div.appendChild(car_card_div_h1)
    car_card_div_h1.innerHTML = car_card.marka
    car_card_div_h1.className = 'card_name'
    let card_image = document.createElement('div')
    card_image.className = 'card_image'
    car_card_div.appendChild(card_image)
    let card_image_img = document.createElement('img')
    card_image.appendChild(card_image_img)
    card_image_img.src = car_card.image[0]
    let card_buttons = document.createElement('div')
    card_buttons.className = 'catalog_card_buttons'
    card_image.appendChild(card_buttons)
    let card_button_buy = document.createElement('button')
    card_button_buy.innerHTML = `${car_card.price}$`
    let card_button_view = document.createElement('button')
    card_button_view.innerHTML = "Більше"
    card_buttons.appendChild(card_button_buy)
    card_buttons.appendChild(card_button_view)
    let card_info = document.createElement('div')
    card_info.className = "catalog_card_info"
    car_card_div.appendChild(card_info)
    let card_info_ul = document.createElement('ul')
    card_info.appendChild(card_info_ul)
    let info_ul_item1 = document.createElement('li')
    info_ul_item1.innerHTML = car_card.marka + car_card.model
    let info_ul_item2 = document.createElement('li')
    info_ul_item2.innerHTML = car_card.palivo
    let info_ul_item3 = document.createElement('li')
    info_ul_item3.innerHTML = `${car_card.year} рік`
    let info_ul_item4 = document.createElement('li')
    info_ul_item4.innerHTML = car_card.color
    card_info_ul.appendChild(info_ul_item1)
    card_info_ul.appendChild(info_ul_item2)
    card_info_ul.appendChild(info_ul_item3)
    card_info_ul.appendChild(info_ul_item4)
    car_card_div.dataset.id = car_card.id
    car_card_list.push(car_card_div)
    car_card_div.dataset.id = car_card.id
    catalog_cards.appendChild(car_card_div)
    card_button_view.addEventListener("click", function(){
        product_type = 'car'
        window.location.href = `product.html?type=${product_type}&id=${car_card.id}`
      
        
        
        
    })
    let basket_car_array = JSON.parse(localStorage.getItem('basket_cars')) || []
    let is_in_car_basket = false
    card_button_buy.addEventListener('click', function(){
        
        basket_car_array.forEach(basket_item => {
            if(basket_item === car_card.id){
                is_in_car_basket = true
            }
        })
        if(!is_in_car_basket){
            alert('Товар додано в корзину')
            basket_car_array.push(car_card.id)
            localStorage.setItem('basket_cars', JSON.stringify(basket_car_array))
            is_in_car_basket = true
        } else {
            alert('Товар вже в корзині')
        }
    })
});
}
let moto_card_list = []
if(moto_catalog){
    moto_list.forEach(moto_card => {
    let car_card_div = document.createElement('div')
    car_card_div.className = "card"
    let car_card_div_h1 = document.createElement('h1')
    car_card_div.appendChild(car_card_div_h1)
    car_card_div_h1.innerHTML = moto_card.marka
    car_card_div_h1.className = 'card_name'
    let card_image = document.createElement('div')
    card_image.className = 'card_image'
    car_card_div.appendChild(card_image)
    let card_image_img = document.createElement('img')
    card_image.appendChild(card_image_img)
    card_image_img.src = moto_card.image[0]
    let card_buttons = document.createElement('div')
    card_buttons.className = 'catalog_card_buttons'
    card_image.appendChild(card_buttons)
    let card_button_buy = document.createElement('button')
    card_button_buy.innerHTML = `${moto_card.price}$`
    let card_button_view = document.createElement('button')
    card_button_view.innerHTML = "Більше"
    card_buttons.appendChild(card_button_buy)
    card_buttons.appendChild(card_button_view)
    let card_info = document.createElement('div')
    card_info.className = "catalog_card_info"
    car_card_div.appendChild(card_info)
    let card_info_ul = document.createElement('ul')
    card_info.appendChild(card_info_ul)
    let info_ul_item1 = document.createElement('li')
    info_ul_item1.innerHTML = moto_card.marka + moto_card.model
    let info_ul_item2 = document.createElement('li')
    info_ul_item2.innerHTML = moto_card.type_moto
    let info_ul_item3 = document.createElement('li')
    info_ul_item3.innerHTML = `${moto_card.year} рік`
    let info_ul_item4 = document.createElement('li')
    info_ul_item4.innerHTML = `${moto_card.engine_volume} cm3`
    card_info_ul.appendChild(info_ul_item1)
    card_info_ul.appendChild(info_ul_item2)
    card_info_ul.appendChild(info_ul_item3)
    card_info_ul.appendChild(info_ul_item4)
    moto_card_list.push(car_card_div)
    car_card_div.dataset.id = moto_card.id
    moto_cards.appendChild(car_card_div)
    card_button_view.addEventListener("click", function(){
        product_type = 'moto'
        window.location.href = `product.html?type=${product_type}&id=${moto_card.id}`
      
        
        
        
    })
    let basket_moto_array = JSON.parse(localStorage.getItem('basket_motos')) || []
    let is_in_moto_basket = false
    card_button_buy.addEventListener('click', function(){
        
        basket_moto_array.forEach(basket_item => {
            if(basket_item === moto_card.id){
                is_in_moto_basket = true
            }
        })
        if(!is_in_moto_basket){
            alert('Товар додано в корзину')
            basket_moto_array.push(moto_card.id)
            localStorage.setItem('basket_motos', JSON.stringify(basket_moto_array))
            is_in_moto_basket = true
        } else {
            alert('Товар вже в корзині')
        }
    })

});
}

function carFilter(){
    console.log('начало')
    if(auto_catalog){
        car_card_list.forEach(filtered_car_card => {
            let filtered_car = true
            let searched_car = true
            let filtered_product = car_list.find(item => item.id == filtered_car_card.dataset.id)
             console.log(filtered_product);
            for(let j=0; j<filter_themes.length; j++){
                let inputs_theme = filter_themes[j].querySelectorAll('.filter_content input')
                let filtered_theme = false
                let cheked_list = []
                for(let y=0; y<inputs_theme.length; y++){
                    if(inputs_theme[y].checked === true){
                        cheked_list.push('1')
                    }
                }
                if(cheked_list.length === 0){
                    filtered_theme = true
                }
                if(filter_themes[j].dataset.type === 'checkbox'){
                    console.log(filtered_product);
                    console.log(filter_themes[j].dataset.theme);
                    for(let i=0; i<inputs_theme.length; i++){
                        if(inputs_theme[i].checked){
                        if(filtered_product[filter_themes[j].dataset.theme].toLowerCase() === inputs_theme[i].dataset.value.toLowerCase()){
                            filtered_theme = true
                            break
                        }
                        else{
                            filtered_theme = false
                        }
                    }
                    }
                if(filtered_theme === false){
                    filtered_car = false
                    break
                }
                }
                else if(filter_themes[j].dataset.type === 'range'){
                   
                    let fromValue = inputs_theme[0].value;
                    let toValue = inputs_theme[1].value;

                    let productValue = filtered_product[filter_themes[j].dataset.theme];

                    if(fromValue !== '' && productValue < Number(fromValue)){
                        filtered_car = false;
                        break;
                    }

                    if(toValue !== '' && productValue > Number(toValue)){
                        filtered_car = false;
                        break;
                    }
                }
            }
            let card_name = filtered_product.marka + '' + filtered_product.model
            if(card_name.toLowerCase().trim().includes(car_search.value.toLowerCase().trim())){
                searched_car = true
            }
            else{
                searched_car = false
            }
            if(searched_car && filtered_car){
                filtered_car_card.style.display = 'flex'
            }
            else{
                filtered_car_card.style.display = 'none'
            }
        })
    }
}


let filter_car_checkbox = document.querySelectorAll('.filter_content input')

filter_car_checkbox.forEach(input => {
    console.log('призначение')
    if(input.type === 'checkbox'){
        input.addEventListener('click', carFilter)
    }
    else{
        input.addEventListener('change', carFilter)
    }
})

car_search.addEventListener('input', carFilter)


function motoFilter(){
    console.log('начало')
    if(auto_catalog){
        moto_card_list.forEach(filtered_car_card => {
            let filtered_car = true
            let searched_car = true
            let filtered_product = moto_list.find(item => item.id == filtered_car_card.dataset.id)
            
            for(let j=0; j<moto_filter_themes.length; j++){
                let inputs_theme = moto_filter_themes[j].querySelectorAll('.moto_filter_content input')
                let filtered_theme = false
                let cheked_list = []
                for(let y=0; y<inputs_theme.length; y++){
                    if(inputs_theme[y].checked === true){
                        cheked_list.push('1')
                    }
                }
                if(cheked_list.length === 0){
                    filtered_theme = true
                }
                if(moto_filter_themes[j].dataset.type === 'checkbox'){
                    
                   
                    for(let i=0; i<inputs_theme.length; i++){
                        console.log(inputs_theme[i].type)
                        if(inputs_theme[i].checked){
                            console.log('gjrf xnj ,tp jib,jr')
                        if(filtered_product[moto_filter_themes[j].dataset.theme].toLowerCase() === inputs_theme[i].dataset.value.toLowerCase()){
                            filtered_theme = true
                            
                            break
                        }
                        else{
                            filtered_theme = false
                        }
                    }
                    }
                if(filtered_theme === false){
                    filtered_car = false
                    break
                }
                }
                else if(moto_filter_themes[j].dataset.type === 'range'){
                   
                    let fromValue = inputs_theme[0].value;
                    let toValue = inputs_theme[1].value;

                    let productValue = filtered_product[moto_filter_themes[j].dataset.theme];

                    if(fromValue !== '' && productValue < Number(fromValue)){
                        filtered_car = false;
                        break;
                    }

                    if(toValue !== '' && productValue > Number(toValue)){
                        filtered_car = false;
                        break;
                    }
                }
                else if(moto_filter_themes[j].dataset.type === 'number'){
                    for(let i=0; i<inputs_theme.length; i++){
                        if(inputs_theme[i].checked){
                        if(filtered_product[moto_filter_themes[j].dataset.theme] >= Number(inputs_theme[i].dataset.valueMin) && filtered_product[moto_filter_themes[j].dataset.theme] <= Number(inputs_theme[i].dataset.valueMax)){
                            filtered_theme = true
                            break
                        }
                        else{
                            filtered_theme = false
                        }
                    }
                    }
                    if(filtered_theme === false){
                        filtered_car = false
                        break
                        }
                    }
            }
            let card_name = filtered_product.marka + '' + filtered_product.model
            if(card_name.toLowerCase().trim().includes(moto_search.value.toLowerCase().trim())){
                searched_car = true
            }
            else{
                searched_car = false
            }
            if(searched_car && filtered_car){
                filtered_car_card.style.display = 'flex'
            }
            else{
                filtered_car_card.style.display = 'none'
            }
        })
    }
}

let filter_moto_checkbox = document.querySelectorAll('.moto_filter_content input')

filter_moto_checkbox.forEach(input => {
    console.log('призначениеfff')
    if(input.type === 'checkbox'){
        input.addEventListener('change', motoFilter)
    }
    else{
        input.addEventListener('change', motoFilter)
    }
})

moto_search.addEventListener('input', carFilter)

car_list.forEach(carusel_car => {
    if(carusel_car.year >= 2020){
        let carusel_item = document.createElement('div')
        carusel_item.className = 'carusel_item'
        let carusel_img = document.createElement('img')
        carusel_img.src = carusel_car.image[0]
        carusel_item.appendChild(carusel_img)
        let carusel_name = document.createElement('h3')
        carusel_name.innerHTML = carusel_car.marka + ' ' + carusel_car.model
        carusel_item.appendChild(carusel_name)
        carusel_group.appendChild(carusel_item)
        carusel_item.addEventListener('click', function(){
            window.location.href = `product.html?type=car&id=${carusel_car.id}`
        })
        carusel_item.addEventListener('mouseover', function(){
            carusel_name.style.display = 'block'
            carusel_img.style.transform = 'scale(0.8)'
        })
        carusel_item.addEventListener('mouseout', function(){
            carusel_name.style.display = 'none'
            carusel_img.style.transform = 'scale(1)'
        })
    }
    
})

