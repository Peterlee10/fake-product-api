const cart = []


async function fetchProducts() {

  try {
    await fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
    const container = document.querySelector("#container");

    const productContainer = document.createElement("div");
    productContainer.classList.add("productContainer");
    container.appendChild(productContainer)




    (data.forEach((item) => {
    

    const productCard = document.createElement("div")
    productCard.classList.add("productCard")

    const imageDiv = document.createElement("div")
    imageDiv.classList.add("imageDiv")
  
    const productImage = document.createElement("img")
    productImage.classList.add("productImg")
    productImage.src = item.image
    productImage.alt = item.title

    const productTitle = document.createElement("h2")
    productTitle.classList.add("title")
    productTitle.textContent = item.title

    const productDescription = document.createElement("p")
    productDescription.classList.add("description")
    productDescription.textContent = item.description


    const productRating = document.createElement("p")
    productRating.classList.add("rating")
    productRating.textContent = `Ratings : ${item.rating.rate}`

    const productDiv = document.createElement("div")
    productDiv.classList.add("productDiv")

    const productPrice = document.createElement("i")
    productPrice.classList.add("price")
    productPrice.textContent = `₦ ${item.price} `

    const productQuantity = document.createElement("span")
    productQuantity.classList.add("quanity")
    const quanity = 20;
    productQuantity.textContent = `${quanity} items left in stock`


    const btn = document.createElement("button")
    btn.classList.add("btn")
    btn.textContent = "Add to cart"
    btn.addEventListener("click",  ()=>{
cart.push(item)

// window.location.href = "cart.html"
console.log(cart)
window.location.href = "cart.html"
alert(`${item.title} had been added to cart`)



})

    imageDiv.append(productImage)
    productDiv.append(productPrice, productQuantity)
    productCard.appendChild(imageDiv)
    productCard.appendChild(productDiv)
    productContainer.appendChild(productCard)
    productCard.append(imageDiv, productTitle, productDescription,productDiv, productRating, btn)
    
      }))
    })
    
    .catch((err) => console.log(err.message));
    }

      catch(err){
        console.log("error fetching api")
      }
    
}

fetchProducts();