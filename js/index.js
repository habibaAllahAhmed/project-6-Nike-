
let html= document.querySelector("html"),
 carouselNextBtn = document.querySelector(".sc-carousel .next"),
 carouselPrevBtn = document.querySelector(".sc-carousel .prev") ,
 navBarEle = document.querySelector("nav"),
  navLinks = document.querySelectorAll("nav .nav-link") ,
  heightOfNavbar = navBarEle.clientHeight,
  loadingPageEle = document.querySelector(".loadingpage"),
  correctImgs = document.querySelectorAll(".correctImg"),
  favIcon = document.querySelector("head link[rel='shortcut icon']"),
  popUpBoxes = document.querySelectorAll(".popup .box"),
  cartProducts =[],
    icon_count = 1,
  arrOfFavIcon = [ "nike_images/first-logo.png" , "nike_images/second-logo.png" , "nike_images/third-logo.png" ],
  cartAlert = document.querySelector(".popup[data-popup-name='shop'] .alert"),
  buyButton = document.querySelector(".popup[data-popup-name='shop'] .buy-btn");

  //set and update localstorage
  if(localStorage.getItem("cartProducts") != null){
    cartProducts = JSON.parse(localStorage.getItem("cartProducts"));
  }else{
    updateLocalStorage();
  }

   isCartsEmpty();

  // Actions when reload
 window.addEventListener("DOMContentLoaded" , function(){
        let currentSlide = document.querySelector(".sc-carousel .sc-carousel-item.active"),
         currentEle = this.document.querySelector("li a.active");
        currentSlide.classList.add("show");

        loadingPageEle.classList.add("hide");

        this.setTimeout(function(){
                    loadingPageEle.classList.add("d-none");
        },1000);
 });

 // get next carousel
 carouselNextBtn.addEventListener("click", function(){
    let currentSlide = document.querySelector(".sc-carousel .sc-carousel-item.active"),
    nextSlide = currentSlide.nextElementSibling ??  document.querySelector(".sc-carousel .sc-carousel-item:first-child") ,
    currentColorName = nextSlide.dataset.colorName;

    if (icon_count + 1 > arrOfFavIcon.length) {
        icon_count = 0;
    }
    favIcon.href = arrOfFavIcon[icon_count];
    icon_count++;
    console.log(icon_count);


    currentSlide.classList.remove("active" , "show");
    nextSlide.classList.add("active" , "show");

    changeMainColor(currentColorName);
});

 // get previous carousel
 carouselPrevBtn.addEventListener("click", function(){
    let currentSlide = document.querySelector(".sc-carousel .sc-carousel-item.active"),
    prevSlide = currentSlide.previousElementSibling ??  document.querySelector(".sc-carousel .sc-carousel-item:last-child") ,
         currentColorName = prevSlide.dataset.colorName ;

    currentSlide.classList.remove("active" , "show");
    prevSlide.classList.add("active" , "show");
    changeMainColor(currentColorName);
});

// give active to the current section navlink
navLinks.forEach(function (navLink) {
    navLink.addEventListener("click", function(e){
        e.preventDefault();
        let currentNavLink = document.querySelector("nav .nav-link.active") ,
        idOfCurrentSection = navLink.getAttribute("href"),
        currentSection = document.querySelector(`${idOfCurrentSection}`),
        currentSectionTop = currentSection.offsetTop - heightOfNavbar;

        window.scrollTo({
            top: currentSectionTop,
            left :0 
        });

    });
});

// give active to the current section
window.addEventListener("scroll" , function(){
    let topOfWindow = window.scrollY,
    sectionNames = [ "Home" , "Latest" , "Featured"];

for( let sectionName of sectionNames){
        let section = document.querySelector(`#${sectionName}`),
    sectionId = section.id,
    topOfSection = section.offsetTop,
    bottomOfSection = section.offsetTop + section.clientHeight;
    if(topOfWindow >= topOfSection && topOfWindow <= bottomOfSection){
        let newNavLink = document.querySelector(`nav .nav-link[href="#${sectionId}"]`) ,
        oldNavLink = document.querySelector(`nav .nav-link.active`);

    oldNavLink.classList.remove("active");
    newNavLink.classList.add("active");
    };
}

if(topOfWindow >=1){
    navBarEle.classList.add("scrolled")
}else{
        navBarEle.classList.remove("scrolled")
}
});

// stopPropagation for popupBoxes => prevent closing popup when click on the box
popUpBoxes.forEach(function(popUpBoxes){
    popUpBoxes.addEventListener("click" , function(e){
        e.stopPropagation();
    })
});

// create products in latest
latest.forEach( function(product){

    let isProductInCart = cartProducts.filter((item)=>{return  item.id == product.id;})[0];

    document.querySelector("#Latest .products").innerHTML +=`
        <div class="product mb-3" data-product-id="${product.id}"
         data-selected-size="${(isProductInCart == undefined)? product.sizes[0] : isProductInCart.size}"
        data-selected-color="${(isProductInCart == undefined)? product.colors[0] : isProductInCart.color}">
                    <div class="row">
                        <div class="part1 col-lg-6">
                            <div class="item">
                                <div class="row">
                                    <div class="part col-lg-3 col-xl-2 col-md-2">
                                        <div class="list">
                                            <ul type="none" class="listImages p-0 m-0">
                                                ${ prepareImages(product.images)}
                                            </ul>
                                        </div>
                                    </div>
                                    <div class="part col-lg-9 col-xl-10 col-md-10">
                                        <div class="selected-img">
                                            <img src="nike_images/products/${product.images[0]}"
                                                class="img-fluid">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="part2 col-lg-6">
                            <div class="item">
                                <h3>${product.name}</h3>
                                <p>${product.description}</p>
                                <div class="special-row mb-2">
                                    <strong class="me-3">Price :</strong>
                                        ${preparePrice(product.price , product.discount)}
                                            </div>
                                <div class="special-row sizes">
                                    <strong class="me-3">Size :</strong>
                                    <ul type="none" class="d-inline-flex p-0">
                                    ${prepareSizes(product.sizes, isProductInCart)}
                                    </ul>
                                </div>
                                ${
                                    (isProductInCart == undefined)? ` <button class="btn"
                                        onclick="addToCart(this , ${product.id})">Add To Cart</button>`:
                                        `<button class="btn remove"
                                        onclick="removeFromCart(this , ${product.id})">Remove From Cart</button>`
                                }
                            </div>
                        </div>
                    </div>
                </div>
                `;
});

// create products in var features
features.forEach( function(product){
    let elements = ``;

    for( i= 0 ; i < product.images.length ; i++){
        elements+= `
            <li
            onclick="changeActive(this); changeSelectedImg(this);" 
            src="nike_images/products/${product.images[i]}" class="rounded-circle ${(i == 0)? 'active':''} 
            ${( i != product.images.length-1) ? 'me-2':''}"></li>
        `;
    }

    document.querySelector("#Featured .row").innerHTML +=`
                    <div class="col-sm-6 col-lg-3">
                        <div class="item product text-center bg-light rounded-3 mb-3 py-2 px-4">
                            <p class=" ${( product.discount == 0)? 'd-none' : ''}">${product.discount *100}%</p>
                            <div class="selected-img">
                                <img src="nike_images/products/${product.images[0]}" alt="product1" class="img-fluid">
                            </div>
                            <i class="fa-solid fa-magnifying-glass" onclick="showProductIntoPopup(${product.id}) ; openPopup('product');"></i>
                            <ul type="none" class="d-flex justify-content-center p-0">
                            ${elements}
                            </ul>
                            <h6>${product.name}</h6>
                            <div class="special-row mb-2">
                            ${preparePrice(product.price , product.discount)}
                            </div>
                        </div>
                    </div>
                `;

});


