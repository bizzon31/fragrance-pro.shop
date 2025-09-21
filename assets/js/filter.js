// 08.01.25. Фильтр позиций по бренду

// Функция заполнение списком производителей
// ! Учесть заполнение с поиском!
function setFilters(){
    
    let blk_filter = $('.filter-item')
    
    // Очистка поля фильтр
    blk_filter[0].innerHTML = ""
    
    let heder = `<h3 style="font-family: Montserrat, sans-serif;font-weight: bold;color: var(--bs-white);">Бренд</h3>`
    blk_filter.append(heder)
    blk_filter.append(`<a class="all-brands" href="#" style="color: var(--bs-white);">Все бренды</a>`)
    
    let arr_brands = JSON.parse(localStorage.getItem('brand'))
    let arr_clr_brands = Array.from(new Set(arr_brands))

    // console.log(arr_clr_brands)
    
    let len = arr_clr_brands.length
    for( let i = 0; i < len ; i++ ) {
        var insertData = `<div class='form-check'>`+
                `<input class='form-check-input' type='checkbox' id='formCheck-${i + 1}'>`+
                `<label class='form-check-label' for='formCheck-${i + 1}'>${arr_clr_brands[i]}</label>`+
            `</div>`
        blk_filter.append(insertData)
    }
    // blk_filter.append(insertData)
}
setFilters() // Заполнение списком производителей

// Фильтр. Событие при изменении состояния чекбокса
var arr_checked_box = []// 
$(':checkbox').change(function() {
    
    createAllItems()
    
    chekced_label = $(this)[0].labels[0]
    checked = $(this).is(":checked")
    
    // Если выбран, добавить в массив, иначе удалить
    if( checked ) {
        arr_checked_box.push($(this)[0].labels[0].textContent) // Добавление из массива
        console.log(`chekced: ${checked}`)
        console.log($(this)[0].labels[0].textContent)
    } else {
        // !!! ERROR !!!
        console.log(`chekced: ${checked}`)
        console.log(`indexOf: ${arr_checked_box.indexOf($(this))}`)
        
        arr_checked_box.splice(arr_checked_box.indexOf($(this)[0].labels[0].textContent),1) // Удаление из массива 
    }
    
    arr_checked_box.forEach(function(box) {
        
        arr_items.forEach(function(item) {
            if(item.brand == box){
                item.show()
            }
        })
        // console.log(arr_checked_box)
    })
    window.location.href = "#";
    console.log(arr_checked_box)
});

// Все бренды, сброс фильтра
$('.all-brands').on('click', function() {
    // Очистка поля вывода
    $('.fld-products')[0].innerHTML = ""

    location.reload(true)
})