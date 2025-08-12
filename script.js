console.log("JavaScript is Running");

const btn = document.querySelector(".btn");
const imgEl = document.querySelector(".img");
const titleEl = document.querySelector(".title");

    
btn.addEventListener("click", () => {
    
    fetch("https://api.imgflip.com/get_memes")
        .then(res => res.json())
        .then(data => {

            // const meme = data.data.memes[Math.floor(Math.random() * data.data.memes.length)];
            const meme = data.data.memes[Math.floor(Math.random() * data.data.memes.length)];
            console.log(meme);

            titleEl.textContent = meme.name;
            imgEl.src = meme.url;
            imgEl.alt = meme.name;

        })
        .catch(err => console.error("Error fetching meme:", err));
});


