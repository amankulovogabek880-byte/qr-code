const inputLink = document.querySelector(".inputLink")
const son = document.querySelector(".son")
const qrimage = document.querySelector("#qrimage")

son.addEventListener("click", () => {
    let link = inputLink.value.trim();

    qrimage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" +
        encodeURIComponent(link);
    inputLink.value = "";
})