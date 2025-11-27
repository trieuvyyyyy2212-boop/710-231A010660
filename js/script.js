/* script.js - JS chung cho các bài tập */

// ===================
// Bài tập 01: Carousel
// ===================
function initCarousel() {
    const images = [
        "images/1.jpg",
        "images/2.jpg",
        "images/3.jpg",
        "images/4.jpg",
        "images/5.jpg",
        "images/avatar.jpg"
    ];
    let index = 0;
    const imgEl = document.getElementById("slide");

    function showSlide(i) {
        index = (i + images.length) % images.length;
        imgEl.src = images[index];
    }

    let autoSlide = setInterval(() => showSlide(index + 1), 3000);

    imgEl.addEventListener("mouseenter", () => clearInterval(autoSlide));
    imgEl.addEventListener("mouseleave", () => autoSlide = setInterval(() => showSlide(index + 1), 3000));

    document.getElementById("next").onclick = () => showSlide(index + 1);
    document.getElementById("prev").onclick = () => showSlide(index - 1);
}

// ===================
// Bài tập 02: Todo List
// ===================
function initTodo() {
    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

    function render() {
        const list = document.getElementById("taskList");
        list.innerHTML = "";
        tasks.forEach((t, i) => {
            const li = document.createElement("li");
            li.textContent = t;
            const del = document.createElement("button");
            del.textContent = "X";
            del.onclick = () => { tasks.splice(i, 1); saveRender(); }
            li.appendChild(del);
            list.appendChild(li);
        });
    }

    function saveRender() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        render();
    }

    document.getElementById("addBtn").onclick = () => {
        const val = document.getElementById("taskInput").value;
        if (val) { tasks.push(val); saveRender(); document.getElementById("taskInput").value = ""; }
    }

    render();
}

// ===================
// Bài tập 03: Game đoán số
// ===================
function initGuessNumber() {
    const secret = Math.floor(Math.random() * 100) + 1;
    let tries = 0;
    document.getElementById("check").onclick = () => {
        const val = Number(document.getElementById("guess").value);
        tries++;
        const msg = document.getElementById("msg");
        if (val === secret) {
            msg.textContent = `Chính xác! Số lần thử: ${tries}`;
            document.getElementById("confetti").textContent = "🎉🎉🎉";
        } else if (val > secret) msg.textContent = "Quá cao";
        else msg.textContent = "Quá thấp";
    }
}
