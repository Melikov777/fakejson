const loadBtn = document.getElementById("loadBtn");
const spinner = document.getElementById("spinner");
const btnText = document.getElementById("btnText");
const postsContainer = document.getElementById("posts");

const overlay = document.getElementById("detailOverlay");
const detailContent = document.getElementById("detailContent");
const closeBtn = document.getElementById("closeBtn");

loadBtn.addEventListener("click", getAll);
closeBtn.addEventListener("click", closeDetail);

function getAll() {
    loadBtn.disabled = true;
    spinner.style.display = "inline-block";
    btnText.textContent = "Yüklənir...";

    axios.get("https://jsonplaceholder.typicode.com/posts")
        .then(res => {
            postsContainer.innerHTML = "";

            res.data.forEach(post => {
                const card = document.createElement("div");
                card.className = "card";

                card.addEventListener("click", () => openDetail(post.id));

                card.innerHTML = `
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                    <small>User ${post.userId} • Post ${post.id}</small>
                `;

                postsContainer.appendChild(card);
            });
        })
        .finally(() => {
            loadBtn.disabled = false;
            spinner.style.display = "none";
            btnText.textContent = "Get All Posts";
        });
}

function openDetail(postId) {
    overlay.style.display = "flex";
    detailContent.innerHTML = "Yüklənir...";

    axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        .then(res => {
            const post = res.data;
            detailContent.innerHTML = `
                <h1>${post.title}</h1>
                <p>${post.body}</p>
                <div class="meta">
                    <span>User ID: ${post.userId}</span> |
                    <span>Post ID: ${post.id}</span>
                </div>
            `;
        })
        .catch(() => {
            detailContent.innerText = "Xəta baş verdi!";
        });
}

function closeDetail() {
    overlay.style.display = "none";
}
