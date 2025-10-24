
// function that changes the main color of the page
function changeMainColor(colorName){
     let valueOfCurrentColor = getComputedStyle(html).getPropertyValue(colorName);
     changeImg(colorName , Logo , "logo");

     correctImgs.forEach(function (correctImg){
          changeImg(colorName , correctImg , "correct");
     });

     html.style.setProperty("--main-color", valueOfCurrentColor);
}

// function that take parameters to change the img src
function changeImg(colorName , imgEle , commonName){
     currentName = colorName.split("-")[2],
     currentSrcArr = imgEle.src.split("/");

     currentSrcArr[currentSrcArr.length -1] = `${currentName}-${commonName}.png`;

     let newImgSrc = currentSrcArr.join("/");

     imgEle.src = newImgSrc;
}

// function that opens the popup
function openPopup(popupName){
     let currentPopup = document.querySelector(`.popup[data-popup-name="${popupName}"]`);

     currentPopup.classList.add("active");

     setTimeout( function(){
          currentPopup.classList.add("show");
          currentPopup.querySelector(".box").classList.add("show");
     }, 1);

     if(popupName == "shop"){
          let rowOfCurrentPopup = currentPopup.querySelector(".row");

          rowOfCurrentPopup.innerHTML = ``

          cartProducts.forEach(function(cartProduct){
               let product = getProduct(cartProduct.id);

               rowOfCurrentPopup.innerHTML +=`
                                   <div class="col-md-4">
                         <div class="item bg-light rounded-3 mb-3 text-start py-4 px-3">
                         <img src="nike_images/products/${product.images[0]}" alt="" class="img-fluid">
                         <h5>${product.name.slice(0,15)}...</h5>
                         <div class="special-row mb-2">
                         <strong class="me-3">Price :</strong>
                         ${preparePrice(product.price , product.discount)}
                         </div>
                         <div class="special-row sizes">
                         <strong class="me-3">Size :</strong>
                         <ul type="none" class="d-inline-flex p-0">
                                        <li class="active me-3">${cartProduct.size}</li>
                         </ul>
                         </div>
                         <div class="special-row colors pb-2">
                         <strong class="me-3">colors :</strong>
                         <ul type="none" class="d-inline-flex p-0">
                         <li class="active me-2 rounded-circle " style="background-color: ${cartProduct.color};"></li>
                         </ul>
                         <button class="btn btn-danger d-block w-100 text-light" onclick = "removeFromShop(this,'${cartProduct.id}')">Remove</button>
                         </div>
                         </div>
                    </div>
               `
          });
     }
}

// function that closes the popup
function closePopup(popupName){
     let currentPopup = document.querySelector(`.popup[data-popup-name="${popupName}"]`);

     currentPopup.querySelector(".box").classList.remove("show");
     
     setTimeout( function(){
          currentPopup.classList.remove("show");
          setTimeout(function(){
               currentPopup.classList.remove("active");
          }, 1000)
     }, 500)

}

// get the parent of needed element
function parents(element , parentSelector = null){
     let result = element;

     while(true){
          result = result.parentElement;
          if(result.classList.contains("product")){
               break;
          }
     }

     if(parentSelector == null){
          return result;
     }else{
          return result.querySelector(parentSelector);
     }

}

// change the Selected image in latest
function changeSelectedImg(that){
     let selectedImgEle = parents(that, ".selected-img img");
     selectedImgEle.src = that.getAttribute("src");
}

// function that changes active
function changeActive(that){
     let currentEleActive = that.parentElement.querySelector(".active");

     currentEleActive.classList.remove("active");
     that.classList.add("active");
} 

// function that set prices of products
function preparePrice(price , discount){
     return `
          <span class="old-price text-decoration-line-through ${(discount == 0)? "d-none":""}" >${price.toFixed(2)} <sup>$</sup></span>
          <span class="new-price">${(price * (1- discount)).toFixed(2)} <sup>$</sup></span>               
     `
}

// function that get product by id
function getProduct(productId){
     return products.filter((product) =>{return product.id == productId;})[0];
}

// function that show product in products popup
function showProductIntoPopup(productId){
     let  product = getProduct(productId),
     isProductInCart = cartProducts.filter((item)=>{return  item.id == product.id;})[0],
     boxOfProductPopup = document.querySelector(".popup[data-popup-name='product'] .box");

     boxOfProductPopup.innerHTML =`
                    <div class="row product" data-product-id="${product.id}" 
                    data-selected-size="${(isProductInCart == undefined)? product.sizes[0] : isProductInCart.size}"
                    data-selected-color="${(isProductInCart == undefined)? product.colors[0] : isProductInCart.color}"> 
                    <div class="col-md-6">
                    <div class="item">
                         <div class="selected-img p-3">
                              <img src="nike_images/products/${product.images[0]}" alt="" class="img-fluid">
                         </div>
                         <div class="listImages">
                              <ul type="none" class="d-flex ">
                              ${prepareImages(product.images)}
                              </ul>
                         </div>
                    </div>
                    </div>
                    <div class="col-md-6">
                         <div class="item text-start">
                                   <h3>${product.name}</h3>
                                   ${preparePrice(product.price , product.discount)}
                                   <hr>
                                   <p>${product.description}</p>
                                   <div class="special-row sizes">
                                   <strong class="me-3">Size :</strong>
                                   <ul type="none" class="d-inline-flex p-0">
                                   ${prepareSizes(product.sizes, isProductInCart)}
                                   </ul>
                                   </div>
                                   <div class="special-row colors pb-2">
                                   <strong class="me-3">colors :</strong>
                                   <ul type="none" class="d-inline-flex p-0">
                                   ${prepareColors(product.colors, isProductInCart)}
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
     `
}

// function that set images of products
function prepareImages(images){
     let imagesHTML = ``;

     for(let i = 0 ; i < images.length ; i++){
          imagesHTML += `
                    <li class="mb-2">
                    <img src="nike_images/products/${images[i]}"
                    class="img-fluid active" onclick="changeSelectedImg(this)">
                    </li>`;
     }

     return imagesHTML;
}

// function that set sizes of products
function prepareSizes(sizes , isProductInCart){
     let sizesHTML = ``;

     for(let i = 0 ; i < sizes.length ; i++){
                    if(isProductInCart == undefined){
                    sizesHTML += `
          <li class="${( i == 0)? 'active' : ''} ${( i != sizes.length -1)? 'me-3' : ''}"
          onclick="changeActive(this); updateSize( this ,'${sizes[i]}');">${sizes[i]}</li>
          `;
     }else{
                    sizesHTML += `
          <li class="${( sizes[i] == isProductInCart.size)? "active" : ""} ${( i != sizes.length -1)? "me-3" : ""}"
          onclick="changeActive(this); updateSize(this ,'${sizes[i]}');">${sizes[i]}</li>
          `;
     }
     }

     return sizesHTML;
}

// function that set colors of products
function prepareColors(colors , isProductInCart){
     
     let colorsHTML = ``;

     for(let i = 0 ; i < colors.length ; i++){
          if(isProductInCart == undefined){
          colorsHTML += `
          <li class="${( i == 0)? 'active' : ''} ${( i != colors.length -1)? 'me-2' : ''} rounded-circle "
          onclick="changeActive(this); updateColor( this , '${colors[i]}')"
          style="background-color:${colors[i]};"></li>
          `;
          }else{
          colorsHTML += ` 
          <li class="${(colors[i] == isProductInCart.color)? 'active' : ''} ${( i != colors.length -1)? 'me-2' : ''} rounded-circle "
          onclick="changeActive(this); updateColor(this, '${colors[i]}')"
          style="background-color:${colors[i]};"></li>
`;
          }
     }

     return colorsHTML;
}

// function that updateSize of products
function updateSize(that , size){
     let parentEle = parents(that);

     parentEle.setAttribute("data-selected-size", size);
     }

// function that updateColor of products
function updateColor(that ,color){
     let parentEle = parents(that);

     parentEle.setAttribute("data-selected-color", color);
}

// function that add product from cart
function addToCart( that ,productId){
     let product = getProduct(productId),
     productEle = document.querySelector(`.product[data-product-id="${product.id}"]`),
     selectedSize = productEle.getAttribute("data-selected-size"),
     selectedColor = productEle.getAttribute("data-selected-color"),
     cartProduct ={
          id: product.id,
          size: selectedSize,
          color: selectedColor
     };

     cartProducts.push(cartProduct);
     toggleCartButton(that , "remove");
     that.setAttribute("onclick",`removeFromCart(this,${productId} )`);
     updateLocalStorage();
     isCartsEmpty();
}

// function that remove product from cart
function removeFromCart( that ,productId){
     cartProducts = cartProducts.filter((item)=>{return item.id != productId ;});
     
     let productEle = document.querySelector(`.product[data-product-id= "${productId}"]`),
     firstLiEle = productEle.querySelector(".sizes li:first-child");

     toggleCartButton(that , "add");
     that.setAttribute("onclick",`addToCart(this,${productId} )`);
     updateLocalStorage();
     changeActive(firstLiEle);
     updateSize(firstLiEle , firstLiEle.textContent.trim());
     isCartsEmpty();
}

// function that changes the add to / remove from cart button
function toggleCartButton(btn , status){
     if(status == "add"){
          btn.textContent = "Add To Cart";
          btn.classList.remove("remove");
     }else if(status == "remove"){
          btn.textContent = "Remove From Cart";
          btn.classList.add("remove");
     }

}

// function that updates local storage
function updateLocalStorage(){
     localStorage.setItem("cartProducts" , JSON.stringify(cartProducts));
}

// function that checks if the cart is empty
function isCartsEmpty() {
  if (cartProducts.length > 0) {
    cartAlert.classList.add("d-none");
    buyButton.classList.remove("d-none");
} else {
     cartAlert.classList.remove("d-none");
     buyButton.classList.add("d-none");
  }
}

// function that remove product from shop
function removeFromShop(that , productId ){
          cartProducts = cartProducts.filter((item)=>{return item.id != productId ;});

          updateLocalStorage();
          isCartsEmpty();
          that.parentElement.parentElement.parentElement.remove();
}
