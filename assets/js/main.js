var productNumeInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("category");
var productDescriptionInput = document.getElementById("description");
var productImageInput = document.getElementById("productImage");
var productSerchInput = document.getElementById("serchAboutPrice");

var addProductInput = document.getElementById("addProduct");
var updateProductInput = document.getElementById("updataProduct");

var allProducts = [];
var updataIndex;
if (localStorage.getItem("productList")) {
  allProducts = JSON.parse(localStorage.getItem("productList"));
  displeyProducts(allProducts);
}

var addProduct = function () {
  if (
    validation(productNumeInput, "alerName") &&
    validation(productPriceInput, "alerPrice") &&
    validation(productDescriptionInput, "alerDescr") &&
    validation(productImageInput, "alerImage")
  ) {
    var product = {
      name: productNumeInput.value,
      price: productPriceInput.value,
      description: productDescriptionInput.value,
      category: productCategoryInput.value,
      image:
        productImageInput.files.length > 0
          ? // ? ==> this is main it is the (productImageInput.files[0]) can take form user or not if it not the consle return error but when but ? the consol dont return any error
            productImageInput.files[0]?.name
          : "3.jpg",
    };
    allProducts.push(product);
    localStorage.setItem("productList", JSON.stringify(allProducts));
    displeyProducts(allProducts);
    restForm();
  }
};

var restForm = function () {
  productNumeInput.value = "";
  productPriceInput.value = "";
  productDescriptionInput.value = "";
  productCategoryInput.value = "";
  productImageInput.value = "";
  productImageInput.classList.remove("is-valid");
  productCategoryInput.classList.remove("is-valid");
  productDescriptionInput.classList.remove("is-valid");
  productNumeInput.classList.remove("is-valid");
  productPriceInput.classList.remove("is-valid");
};

function displeyProducts(targetArray) {
  var cartona = "";
  for (var i = 0; i < targetArray.length; i++) {
    cartona += `
          <div class="col-lg-4 col-xl-3 col-md-6">
            <div class="card h-100 ">
              <img
                class="card-img-top"
                src="./assets/images/${targetArray[i].image}"
                alt="Priduct Image "
              />
              <div class="card-body">
                <h3 class="card-title h4">
                  <span class="fw-bold">Product Name :</span> ${
                    targetArray[i].name
                  }
                </h3>
                <div class="card-text">
                  <p>
                    ${targetArray[i].description}
                  </p>
                  <h4 class="h6 productCategory">
                    <span class="fw-bold">Category : </span>${
                      targetArray[i].category
                    }
                  </h4>
                  <h5 class="h6 productPrice">
                    <span class="fw-bold">Price :</span>${targetArray[i].price}
                  </h5>
                </div>
              </div>
                <div class="card-footer">
                  <button class="btn btn-warning me-3" onclick="updataProduct(${
                    targetArray.length < allProducts.length
                      ? targetArray[i].oldIndex
                      : i
                  })" id="upDate">
                    Update
                  </button>
                  <button class="btn btn-danger" onclick=" delateProduct (${
                    targetArray.length < allProducts.length
                      ? targetArray[i].oldIndex
                      : i
                  })"id="delate">Delate</button>
                </div>              
            </div>
          </div>
    
    `;
  }
  document.getElementById("rowData").innerHTML = cartona;
}

function delateProduct(index) {
  allProducts.splice(index, 1);
  localStorage.setItem("productList", JSON.stringify(allProducts));
  displeyProducts(allProducts);
}

function serchProduct(inputSerch) {
  var search = inputSerch.value;

  var filtereProductList = [];

  for (var i = 0; i < allProducts.length; i++) {
    if (allProducts[i].name.toLowerCase().includes(search.toLowerCase())) {
      allProducts[i].oldIndex = i;

      filtereProductList.push(allProducts[i]);
    }
    displeyProducts(filtereProductList);
  }
  document.getElementById("rowData").innerHTML = cartona;
}
// UPData Section
//     Sat Data In All Input
function updataProduct(index) {
  updataIndex = index;
  productNumeInput.value = allProducts[index].name;
  productPriceInput.value = allProducts[index].price;
  productDescriptionInput.value = allProducts[index].description;
  productCategoryInput.value = allProducts[index].category;
  // Add Updata Button and Delat Add Button
  addProductInput.classList.add("d-none");
  updateProductInput.classList.remove("d-none");
}

function updataData() {
  //Updata the vaule of input
  allProducts[updataIndex].name = productNumeInput.value;
  allProducts[updataIndex].price = productPriceInput.value;
  allProducts[updataIndex].category = productCategoryInput.value;
  allProducts[updataIndex].description = productDescriptionInput.value;

  if (productImageInput.files.length > 0) {
    allProducts[updataIndex].image = productImageInput.files[0]?.name;
  }

  // Remove Updata Button and Display Add Button
  addProductInput.classList.remove("d-none");
  updateProductInput.classList.add("d-none");

  localStorage.setItem("productList", JSON.stringify(allProducts));
  displeyProducts(allProducts);
  restForm();
}

//* Hander Regex From A to Z

function validation(element, alintId) {
  var msg = document.getElementById(alintId);
  var regex = {
    productName: /^[A-Za-z]{3,10} [A-Z0-9 ][a-z0-9 ]{3,25}$/,
    productPrice: /^[0-9]{1,10}\.?[0-9]{1,4}$/,
    description: /^.{4,}$/m,
    productImage: /^.{1,}\.(jpg|png|avif|jpeg|svg)$/,
  };
  if (regex[element.id].test(element.value)) {
    msg.classList.add("d-none");
    element.classList.remove("is-invalid");
    element.classList.add("is-valid");
    return true;
  } else {
    msg.classList.remove("d-none");
    element.classList.add("is-invalid");
    document.getElementById("alerName");
    return false;
  }
}

/////////////////////////////////////////////////////////////////////

// function validationNameOfProduct() {
//   var regexNameOfProduct = /^[A-Z][a-z]{3,10} [A-Z0-9][a-z0-9]{3,10}$/;
//   if (regexNameOfProduct.test(productNumeInput.value)) {
//     console.log("yes");
//     alerName.classList.add("d-none");
//     productNumeInput.classList.add("is-valid");
//     productNumeInput.classList.remove("is-invalid");
//     return true;
//   } else {
//     console.log("No");
//     alerName.classList.remove("d-none");
//     productNumeInput.classList.add("is-invalid");
//     return false;
//   }
// }
// function validationPriceOfProduct() {
//   var regexOfProduct = /^[0-9]{1,10}\.?[0-9]{1,4}$/;
//   var mege = "Pleas Enter the validation Product Price e.g {200.50}";
//   if (regexOfProduct.test(productPriceInput.value)) {
//     console.log("yes");
//     alerPrice.classList.add("d-none");
//     productPriceInput.classList.add("is-valid");
//     productPriceInput.classList.remove("is-invalid");
//     return true;
//   } else {
//     console.log("No");
//     alerPrice.classList.remove("d-none");
//     productPriceInput.classList.add("is-invalid");
//     document.getElementById("alerPrice").innerHTML = mege;
//     return false;
//   }
// }
// function validationDiscrOfProduct() {
//   var regexOfDescr = /^[a-zA-Z0-9 -_#]{4,100}$/;
//   var mege = "Pleas Enter the validation Product Descr e.g {lorem .........}";
//   if (regexOfDescr.test(productDescriptionInput.value)) {
//     console.log("yes");
//     alerDescr.classList.add("d-none");
//     productDescriptionInput.classList.add("is-valid");
//     productDescriptionInput.classList.remove("is-invalid");
//     return true;
//   } else {
//     console.log("No");
//     alerDescr.classList.remove("d-none");
//     productDescriptionInput.classList.add("is-invalid");
//     document.getElementById("alerDescr").innerHTML = mege;
//     return false;
//   }
// }

// function validation() {
//   var regex = {
//     nameRegex: /[a-zA-Z0-9 ]{5-20}/,
//     priceRegex: /^[0-7][0-9]|80/,
//   };

//   var masage = {
//     nameMaseg: "Pleste enter the validation Product Name",
//     priceMaseg: "Pleste enter the validation Product Price",
//   };

// }
