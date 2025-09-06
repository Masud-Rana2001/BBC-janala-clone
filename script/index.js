const categoriesContainer = document.getElementById("categories-container");
const newsContainer = document.getElementById("newsContainer");
const bookmarksContainer = document.getElementById("bookmarksContainer");
const bookmarkCount = document.getElementById("bookmarkCount");
const detailsModal = document.getElementById("detailsModal");
const modalBox = document.getElementById("modalBox");

let bookmarksArr = [];

const showLoading = () => {
  newsContainer.innerHTML = `
  <div class="flex mx-auto col-span-2 sm:col-span-3 md:col-span-4 h-96 justify-center items-center content-center ">
  <span class="loading w-20 h-20 loading-spinner text-secondary"></span>
  </div>
  `
};
const showLoadingForModal = () => {
  modalBox.innerHTML = `
  <div class="flex mx-auto  justify-center items-center content-center ">
  <span class="loading w-20 h-20 loading-spinner text-secondary"></span>
  </div>
  `
};

const showErrorMessage = () => {
   newsContainer.innerHTML = `
  <div class="flex mx-auto col-span-2 sm:col-span-3 md:col-span-4 h-96 justify-center items-center content-center ">
  <h2 class="text-4xl"> 😵‍💫 Some Went Wrong !</h2>
  </div>
  `
};
const showEmptyMessage = () => {
   newsContainer.innerHTML = `
  <div class="flex mx-auto col-span-2 sm:col-span-3 md:col-span-4 h-96 justify-center items-center content-center ">
  <h2 class="text-4xl">😔 No News Found For This Categofy !</h2>
  </div>
  `
};

const loadCetagory =  async() => {
  try {
   const res = await fetch("https://news-api-fs.vercel.app/api/categories");
   const data = await res.json();
  displayCategory(data.categories);
 } catch (error) {
  console.log(error);
 }
}


const displayCategory = (categories) => {
  categories.forEach(category => {
    const li = document.createElement("li");
    li.innerHTML = `<li id='${category.id}' class="category-li pb-2 pt-3 px-1 text-[17px] cursor-pointer hover:border-b-4 hover:border-red-600">${category.title}</li>`
    categoriesContainer.appendChild(li)
  });
  
  const firstCategoryLi = document.querySelectorAll(".category-li");
  if (firstCategoryLi[0]) {
    firstCategoryLi[0].classList.add("border-b-4", "border-red-600")
  }
  
  
  
  categoriesContainer.addEventListener("click", (e) => {
    const allCetagoryLi = document.querySelectorAll(".category-li");

    allCetagoryLi.forEach(li => {
      if (li.className.includes("border-b-4")) {
        li.classList.remove("border-b-4", "border-red-600");
      }
    })
    if (e.target.className.includes("category-li")) {
      e.target.classList.add("border-b-4", "border-red-600")
      loadNewsByCategory(e.target.id);
    }
})
  
};


const loadNewsByCategory = async(id) => {
  try {
     showLoading()
   const res = await fetch(`https://news-api-fs.vercel.app/api/categories/${id}`);
   const data = await res.json();
  displayNewsByCategory(data.articles);
  } catch (error) {
   
  showErrorMessage()
 }
};

const addBookmarks = (article) => {
  const now = new Date();
  const date = now.toLocaleString("bn-BD", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute:"2-digit"
  })
  const bookmarkObj = {
    id:article.id,
    title: article.title,
    link:article.link,
    createdAt : date
  }
  bookmarksArr.push(bookmarkObj);
  displayBookmarks(bookmarksArr)
  bookmarkCount.innerText = bookmarksArr.length
  
};

const deleteBookmark = (id) => {
  const fitedBookmarks = bookmarksArr.filter(arr => arr.id !== id);
  bookmarksArr = fitedBookmarks;
  displayBookmarks(bookmarksArr)
  bookmarkCount.innerText = bookmarksArr.length
  const bookmarkBtn = document.getElementById(id);

  if (bookmarkBtn) {
    const icon = bookmarkBtn.querySelector("i");
    if (icon) {
      icon.classList.remove("fa-solid")
      icon.classList.add("fa-regular")
    }
  }
  
};

const displayBookmarks = (bookmarksArr) => {
  bookmarksContainer.innerHTML =''
  bookmarksArr.forEach(bookmark => {
    const div = document.createElement("div");
    div.className = `bg-gray-200 m-2 p-2 rounded`

    div.innerHTML = `
    <a href="${bookmark.link}"  class="p-1 hover:underline" >${bookmark.title}</a>

    
    <div class="flex justify-between items-center  mt-1">
    <span class="text-xs">${bookmark.createdAt}</span>

     
    
    <button id="delete-bookmark-btn" title="Delete bookmark" >
      <i class="text-red-600 fa-solid fa-trash"></i>
    </button>
    </div>
    ` 
    div.querySelector("#delete-bookmark-btn").addEventListener("click", () => {
      deleteBookmark(bookmark.id)
      
    })
    bookmarksContainer.append(div)

  })
};


const loadDetails = async(id) => {
  try {
      showLoadingForModal()
   const res = await fetch(`https://news-api-fs.vercel.app/api/news/${id}`);
   const data = await res.json();
   displayModalWithDetails(data.article);
 } catch (error) {
  console.log(error);
 }
};


const displayModalWithDetails = (details) => {
  
  modalBox.innerHTML = `
  <h2 class="text-2xl font-semibold my-3">${details.title}</h2>
  <img src="${details.images[0].url}" alt="" />
  <p class=" my-3">${details.content.join(" ")}</p>
  <span class="bg-gray-200 my-2 p-2">${details.timestamp}</span>
  `
};



const displayNewsByCategory = (articles) => {
  if (articles.length === 0) {
    showEmptyMessage();
    return
  }
  newsContainer.innerHTML = '';
  articles.forEach((article,index) => {
    

    const div = document.createElement("div");
    div.className = `p-2 border border-gray-200 ${index === 0 ? "col-span-2 row-span-2" : ""} `

    div.innerHTML += `
    <a href="${article.link}">
    <img class="min-h-20 ${index === 0 ? "w-full" : ""}"      src="${article.image.srcset[8].url}" alt="${article.image.alt}">
    <h3 class=" text-[#14141495] font-semibold hover:underline my-2 ${index === 0 ? "text-3xl" : ""}">${article.title}</h3>
    <p>${index === 0 && article.description ? article.description : ""}</p>
    </a>
    <p class="my-2">${article.time}</p>
    <div class="flex justify-between items-center px-2">

    <button  class="view-details-btn w-6 h-6 rounded-full border-gray-700 border-2 text-[16px] font-bold" title="View Details"> 
      i
    </button>

    <button id="${article.id}" class="bookmark-btn" title="Add the news to the bookmarks">
    <i class="fa-regular text-red-600 text-2xl  fa-bookmark p-3 "></i>
    </button>
    </div>
    `
    div.querySelector(".bookmark-btn").addEventListener("click", () => {
      addBookmarks(article)
      div.querySelector(".bookmark-btn").classList.remove("fa-regular");
      
      div.querySelector(".bookmark-btn").children[0].classList.add("fa-solid");
    })
    
    newsContainer.appendChild(div)


    div.querySelector(".view-details-btn").addEventListener("click", () => {
      loadDetails(article.id)
      detailsModal.showModal()
    })

  })

  
};

  

loadCetagory();
loadNewsByCategory("main");
