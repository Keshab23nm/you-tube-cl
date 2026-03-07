const videoCards = [
    {
        category: "Music",
        thumbnail: "https://i.ytimg.com/vi/nvSOtuHu7_Y/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB9-JJS8t-9LPPoEF2YYBGohewqFA",
        channelLogo: "https://cdn-images.dzcdn.net/images/cover/9e1379a2b043a8a0c3206b781ea9a3f4/0x1900-000000-80-0-0.jpg",
        title: "Andaaz e Karam (Lyric Video) Madhur Sharma, Moin, ER, Roheb | Nusrat Fateh Ali..",
        channelName: "Madhur Sharma",
        views: "1.2M views",
        uploaded: "2 days ago"
    },
    {
        category: "JavaScript",
        thumbnail: "https://i.ytimg.com/vi/a-wVHL0lpb0/maxresdefault.jpg",
        channelLogo: "https://media.licdn.com/dms/image/v2/D4D0BAQGrIE0x5nOW7A/company-logo_200_200/B4DZcb5hz4GgAU-/0/1748519756625/the_sheryians_coding_school_logo?e=2147483647&v=beta&t=p6R8eq-bz2pkHOc4TdyuYd5WI_lJ88uQlmgIeMjhtyo",
        title: "JavaScript Full Course | JavaScript - Learn Everything | Sheryians Coding School",
        channelName: "Sheryians Coding School",
        views: "800K views",
        uploaded: "1 week ago"
    },
    {
        category: "Live",
        thumbnail: "https://i.ytimg.com/vi/3LRZRSIh_KE/sddefault.jpg",
        channelLogo: "https://media.licdn.com/dms/image/v2/D4D0BAQGrIE0x5nOW7A/company-logo_200_200/B4DZcb5hz4GgAU-/0/1748519756625/the_sheryians_coding_school_logo?e=2147483647&v=beta&t=p6R8eq-bz2pkHOc4TdyuYd5WI_lJ88uQlmgIeMjhtyo",
        title: "Live ReactJS Full Course | ReactJS - Learn Everything | Sheryians Coding School",
        channelName: "Sheryians Coding School",
        views: "120K views",
        uploaded: "Streaming now"
    },
    {
        category: "Podcasts",
        thumbnail: "https://i.ytimg.com/vi/mgWOMu2yo_U/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAm6boFlfyNq8E65XInbL2xLwH27g",
        channelLogo: "https://play-lh.googleusercontent.com/MoaYYQjGtmGLhG9HbjCDKyj44kwHj1HfbCI2Am70elRm35vJ-u4y4X5uEJjP97MAAsU=w240-h480-rw",
        title: "To code is to struggle! I interview Tech with Tim Podcast ",
        channelName: "Developer Talks",
        views: "45K views",
        uploaded: "3 days ago"
    },
    {
        category: "Machine Learning",
        thumbnail: "https://i.ytimg.com/vi/Q1F4rExDtDc/sddefault.jpg",
        channelLogo: "https://i.pravatar.cc/40?img=5",
        title: "Machine Learning Architectures & Techniques 2026",
        channelName: "Krish Naik",
        views: "450K views",
        uploaded: "5 days ago"
    },
    {
        category: "JavaScript",
        thumbnail: "https://lh3.googleusercontent.com/MFjCpeWLqDb56d_CcI1_winn94t0BearA0Uo8z6EdOKkTHROAQOgReBRU3pq9UsST7gh8Ttk-FFqgDDPIGg7pIW0oDWs1cU2GPDn9AsybxHGWpyclCzKmDs5SmMKeBGjdi6Zrm8xVbj0W89NBiunTCU",
        channelLogo: "https://i.pravatar.cc/40?img=6",
        title: "Everything You Need To Know About The Browser JavaScript Fetch API",
        channelName: "Akshay Saini",
        views: "210K views",
        uploaded: "4 days ago"
    }

];


const videosContainer = document.querySelector(".videos");

videoCards.forEach((video) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
    <img class="thumb" src="${video.thumbnail}" />

    <div class="card-info">
      <img class="channel-logo" src="${video.channelLogo}" />

      <div class="text">
        <h4>${video.title}</h4>
        <p>${video.channelName}</p>
        <span>${video.views} · ${video.uploaded}</span>
      </div>
    </div>
  `;

    videosContainer.appendChild(card);
});




function renderCards(cards) {
    videosContainer.innerHTML = ""; // clear previous cards

    cards.forEach((video) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
      <img class="thumb" src="${video.thumbnail}" />

      <div class="card-info">
        <img class="channel-logo" src="${video.channelLogo}" />

        <div class="text">
          <h4>${video.title}</h4>
          <p>${video.channelName}</p>
          <span>${video.views} · ${video.uploaded}</span>
        </div>
      </div>
    `;

        videosContainer.appendChild(card);
    });
}

const categoryBtns = document.querySelectorAll(".categories span");

categoryBtns.forEach((btn) => {
    console.log(btn);
    btn.addEventListener("click", () => {
        const selectedCategory = btn.dataset.category;

        if (selectedCategory === "All") {
            renderCards(videoCards);
        } else {
            const filteredCards = videoCards.filter(
                (video) => video.category === selectedCategory
            );
            renderCards(filteredCards);
        }
    });
});




const searchInput = document.querySelector("input");

searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    console.log(searchTerm)

    const Cards = videoCards.filter((video) =>
        video.title.toLowerCase().includes(searchTerm)
    );

    renderCards(Cards);
});




//voice
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

const micBtn = document.querySelector(".mic");
micBtn.addEventListener("click", () => {
    recognition.start();
});

console.log(recognition);
recognition.onresult = (event) => {
    console.log(event);
    const voiceInput = event.results[0][0].transcript.toLowerCase();
    console.log("Voice input:", voiceInput);
    searchInput.value = voiceInput

    const Cards = videoCards.filter((video) =>
        video.title.toLowerCase().includes(voiceInput) 
    );

    renderCards(Cards);
};



recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
};
//helloworld