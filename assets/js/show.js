// Отображение инфо о позиции
$('.prd-card').on('click',function() {
    let ev_th = $(this)
    val = {
        'img': ev_th[0].querySelector('img').src,
        'brand': ev_th[0].querySelector('.prd-brand a').textContent,
        'name': ev_th[0].querySelector('.prd-name a').textContent
    }
    
    console.log(val)
    // Сохранить данные выбора
    localStorage.setItem('selec', JSON.stringify(val))
    window.location.href = "product-page.html";
})