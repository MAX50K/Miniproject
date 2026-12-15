const input = document.querySelector(".search-input");
const ul = document.querySelector(".gallery");
const BASE_URL = "https://pixabay.com/api/";
const API_KEY = "51148513-4352386e530d6df2d8cab2b13";
const element = document.getElementById(".my-element-selector");
const btn = document.querySelector(".btn_loadMore");
const backdrop = document.querySelector(".backdrop");
const closeBtn = document.querySelector(".close_btn");
const modelImg = document.querySelector(".model_img");

// element.scrollIntoView({

//   behavior: 'smooth',

//   block: 'end',

// });

let page = 1;

let search = "";

let originalSrc = null;

function closeModel() {
  backdrop.classList.add("close_model");
  originalSrc = null;
}

// створити кнопку в html
// отримати доступ до неї
// повісити слухача
// при кліку на кнопку збільшувати page на 1
// викликати функції запит на сервер. функція відображення картинок

btn.style.display = "none"

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModel()
  }
});

backdrop.addEventListener("click", (event) => {
  if (event.target === event.currentTarget) {
    closeModel()
  }
});

closeBtn.addEventListener("click", (event) => {
  closeModel()
});

ul.addEventListener("click", (event) => {
  if (event.target.nodeName !== "IMG") {
    return;
  }
  originalSrc = event.target.closest("li").dataset.src;
  backdrop.classList.remove("close_model");
  modelImg.src = originalSrc;
});

btn.addEventListener("click", (event) => {
  page = page + 1;
  getImages(page, search).then((res) => renderImages(res.hits));
});

input.addEventListener("input", (event) => {
  ul.innerHTML = "";
  page = 1;
  search = event.target.value;
  if (search === "") {
    btn.style.display = "none"
    return;
  }
  getImages(page, search).then((res) => {
    renderImages(res.hits)
    btn.style.display = "block"
  });
});

async function getImages(page, search) {
  const data = await fetch(
    `${BASE_URL}?image_type=photo&orientation=horizontal&q=${search}&page=${page}&per_page=12&key=${API_KEY}`,
  );
  return data.json();
}

function renderImages(array) {
  const images = array
    .map((item) => {
      return `<li data-src="${item.largeImageURL}" > <div class="photo-card">

  <img src="${item.webformatURL}" alt="${item.tags}" />
 


  <div class="stats">

    <p class="stats-item">

      <i class="material-icons">thumb_up</i>

      ${item.likes}

    </p>

    <p class="stats-item">

      <i class="material-icons">visibility</i>

      ${item.views}

    </p>

    <p class="stats-item">
      <i class="material-icons">comment</i>
      ${item.comments}
    </p>

    <p class="stats-item">

      <i class="material-icons">cloud_download</i>

      ${item.downloads}

    </p>

  </div>

</div>
</li>
`;
    })
    .join("");
  ul.insertAdjacentHTML("beforeend", images);
}
