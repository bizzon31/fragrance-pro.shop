var selec
$(window).on("load", function() {

	//
    selec = JSON.parse(localStorage.getItem('selec'))
    
    $('.sidebar img').src = selec.img
    $('.zoomed-image')[0].style.backgroundImage  = `url("${selec.img}")`
    $('.info h3')[0].textContent = selec.brand
    $('.info h2')[0].textContent = selec.name
    console.log(selec)

});