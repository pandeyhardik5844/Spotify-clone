let currentSong = new Audio();
let songs;

function formatTime(seconds) {
    seconds = Math.floor(seconds);

    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;

    mins = mins.toString().padStart(2, "0");
    secs = secs.toString().padStart(2, "0");

    return `${mins}:${secs}`;
}
async function getsongs(folder) {
    let a = await fetch("/songs/")
    let response = await a.text();     //http://127.0.0.1:3000/songs/ //
    console.log(response)
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    let songs = [
        "Bottle - Deep Money.mp3",
        "Dope Shope - Yo Yo Honey Singh.mp3",
        "Lutt Le Gaya Dhurandhar 128 Kbps.mp3",
        "Naal Nachna Dhurandhar 128 Kbps.mp3",
        "Ramba Ho Dhurandhar 128 Kbps.mp3",
        "Shararat Dhurandhar 128 Kbps.mp3",
        "Title Track Dhurandhar 128 Kbps.mp3"

    ]
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.includes(".mp3")) {
            let song = element.href.split("\songs")[1]
            songs.push(song);
        }

    }
    return songs
}
const playMusic = (track, pause = false) => {
    if (!track) return;
    // let audio = new Audio("/songs/" + track)
    currentSong.src = `/songs/` + encodeURIComponent(track)
    if (!pause) {
        currentSong.play()
        play.src = "pause.svg"
    }
    document.querySelector(".songinfo2").innerHTML = decodeURIComponent(track)
    document.querySelector(".songtime").innerHTML = "00:00/00:00"
}

async function main() {

    songs = await getsongs()
    console.log(songs)
    playMusic(songs[0], true)

    let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0]
    songUL.innerHTML = "";
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `<li> <img class="invert" src="music.svg" alt="">
                      <div class="songinfo">
                        <div>${decodeURIComponent(song)}</div>
                        <div>Hardik</div>
                      </div>
                      <img class="invert" src="play.svg" alt="">

       </li>`;
    }
    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".songinfo").firstElementChild.innerHTML)
            playMusic(e.querySelector(".songinfo").firstElementChild.innerHTML.trim())
        })
    })

    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play()
            play.src = "pause.svg"
        }
        else {
            currentSong.pause()
            play.src = "play.svg"
        }

    })

    currentSong.addEventListener("timeupdate", () => {
        console.log(currentSong.currentTime, currentSong.duration);
        document.querySelector(".songtime").innerHTML = `${formatTime(currentSong.currentTime)}/${formatTime(currentSong.duration)}`
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    })

    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = ((currentSong.duration) * percent) / 100
    })

    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0"
    })

    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-100%"
    })

    previous.addEventListener("click", () => {
        let current = decodeURIComponent(currentSong.src.split("/").pop())
        let index = songs.indexOf(current)

        if (index > 0) {
            playMusic(songs[index - 1])
        }
    })  

    next.addEventListener("click", () => {
        

        let current = decodeURIComponent(currentSong.src.split("/").pop())
        let index = songs.indexOf(current)

        if (index < songs.length - 1) {
            playMusic(songs[index + 1])
        }
    })

    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
        console.log("setting volume to", e.target.value, "/100")
        currentSong.volume = parseInt(e.target.value) / 100
    })
}

main()

