async function getProducts(){
    const request = await fetch('https://fakestoreapi.com/products')
    const data= await request.json()

    var product=document.getElementById('ro')
    product.innerHTML=""
    for(i=0; i<data.length; i++){
        product.innerHTML+=`
         <div class="card col-sm-12 col-md-6 col-lg-3 mt-3 mb-3 p-3">
            <a href="#" class="card-link text-decoration-none">
                <div class="image-container">
                    <img src="${data[i].image}" class="card-img-top rounded-4" alt="${data[i].title}" class="img-fluid">
                </div>
                <div class="card-body">
                    <p class="card-text">${data[i].title}</p> 
                    <p class="card-price fs-5 fw-semibold">${data[i].price}$</p>
                 </div>
            </a>
        </div> 
         `
    }
}
getProducts()


var deliver = document.getElementById('deliver')
deliver.addEventListener('click', ()=>{
    window.prompt('Choose your delivery location')
})



// var request = new XMLHttpRequest() 
// request.open('GET', 'https://fakestoreapi.com/products')
// request.send()

// var product = document.getElementById('ro')

// request.addEventListener('load', ()=>{
//     var data = JSON.parse(request.response)
//     console.log(data)
//     product.innerHTML=''
//     for(i=0; i<data.length; i++){
//         product.innerHTML+=`
//         <div class="card col-sm-12 col-md-6 col-lg-3 mt-3 mb-3 p-3">
//             <a href="#" class="card-link text-decoration-none">
//                 <div class="image-container">
//                     <img src="${data[i].image}" class="card-img-top rounded-4" alt="${data[i].title}" class="img-fluid">
//                 </div>
//                 <div class="card-body">
//                     <p class="card-text">${data[i].title}</p> 
//                     <p class="card-price fs-5 fw-semibold">${data[i].price}$</p>
//                  </div>
//             </a>
//         </div> 
//     `
//    }
// })






