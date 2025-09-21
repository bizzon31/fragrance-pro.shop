// 06.01.25 My js scripts 
// Скрипт собирает карточки товаров (card_item), и помещает в Поле вывода (fld_products)
// Данные товаров загружается из json-файла items_fragrancia.json

// Массив всех позиций
var arr_items = []

$(window).on("load", function() {
    arr_items = [] // Очистка массива после перезагрузки страницы
})
// Функция извличения файла и запись локалсторедж
function readJson(){
    $.getJSON("assets/js/items_fragrancia.json", 
        function(data) {
        var arr_items = []
        // - Запись в Localstorage
        
        $.each( data, function( key, val ) {
            localStorage.setItem(key, JSON.stringify(val))
        })
    })
}
// Функция добавление позиций 
function createItems() {
    
    // var arr_items = []
    let arr_brands = JSON.parse(localStorage.getItem('brand'))
    let arr_names = JSON.parse(localStorage.getItem('name'))
    let arr_imgs = JSON.parse(localStorage.getItem('img'))
    
    // Всего позиций    
    let len = arr_names.length
    console.log(len)
    
    // Сколько загружено ?
    count_load = $('.prd-card').length
    console.log(count_load)
    
    if (count_load == 0) {
    // Первые 54 позицый
        for(let i = 0; i < 54 ; i++) {
            item = new Item(arr_brands[i], arr_names[i], arr_imgs[i])
            item.addBlock()
        }
    } else {
        
        for(let i = count_load - 1; i < count_load + 53 ; i++) {
            item = new Item(arr_brands[i], arr_names[i], arr_imgs[i])
            item.addBlock()
        }
    }
}
// Функция показать все позиции
function createAllItems() {
    // Очистка поля вывода
    $('.fld-products')[0].innerHTML = ""
    
    let arr_brands = JSON.parse(localStorage.getItem('brand'))
    let arr_names = JSON.parse(localStorage.getItem('name'))
    let arr_imgs = JSON.parse(localStorage.getItem('img'))
    // Всего позиций    
    let len = arr_names.length
    
    for(let i = 0; i < len ; i++) {
        item = new Item(arr_brands[i], arr_names[i], arr_imgs[i])
        item.addBlock()
        arr_items.push(item)
        // Скрыть
        item.hide()
    }        
}

// Класс Позиции товара  
class Item {
    constructor(brand,name,img){
        this.brand = brand
        this.name = name
        this.img = img
        this.fld_products = $('.fld-products')
        this.guid = `guid_${$('.prd-card').length}`
    }
    // метод addBlock() добавляет позицию в поле товаров 
    addBlock() {
        let img = this.img
        img = img.split('/')
        img = img[img.length -1]
        let cut_str = img.slice(-4)
        if(cut_str == 'JPEG') {
            img = img.replace(cut_str, 'jpeg')
        }
        
        let insertData = `<div id="${this.guid}" class="col-12 col-md-6 col-lg-4 prd-card" brand="${this.brand}">`+
            `<div class="clean-product-item">`+
                '<div class="image">'+
                    '<a href="#">'+
                        `<img class="img-fluid d-block mx-auto" src="assets/img/img_fragrance/${img}">`+
                    '</a>'+
                '</div>'+
                '<div class="product-name">'+
                    '<p class="prd-brand">'+
                        `<a href="#">${this.brand}</a>`+
                    '</p>'+
                    '<p class="prd-name">'+
                        `<a href="#">${this.name}</a>`+
                    '</p>'+
                '</div>'+
            '</div>'+
            
            '</div>';
        this.fld_products.append(insertData)        
    }
    
    hide() {
        // console.log($(`#${this.guid}`))
        $(`#${this.guid}`)[0].style.display = "none"
    }
    
    show() {
        $(`#${this.guid}`)[0].style.display = ""
    }
}

// Действие на скролинг
$(window).scroll(function() {
    
    let element = document.getElementsByClassName('footer-copyright');
    let position = element[0].getBoundingClientRect();
    let x = position.left;
    let y = position.top;
    
    if( y <= 2000 ) { 
        
        console.log($('.prd-card').length)
        createItems()
    }
    // console.log(`x: ${x} - y: ${y - 601.75}`);
});

// Извличение файла и сборка сущностей товара
readJson()    // Функция извличения файла и запись локалсторедж
createItems() // Функция добавление позиций 
