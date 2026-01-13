console.log("hello")
// console.log("helo everbody")
// let url = "http://127.0.0.1:5500/Spotify/songs/bhagti/"
// console.log(url)


// all variables

let url;
let a;
let songul = document.querySelector(".song-list").getElementsByTagName("ul")[0];
let play = document.querySelector(".play-btn");
let info = document.querySelector(".info2");
let info1 = document.querySelector(".info3");
let circle = document.querySelector(".circle");
let line = document.querySelector(".line");
let menu = document.querySelector(".menu");
let close = document.querySelector(".i");
let previous = document.querySelector(".previous-btn");
let next = document.querySelector(".next-btn");
let volume = document.querySelector(".volume");
let currentsong = new Audio();
let currfolder;
let songs;

// random number genetator for play random song

function getRandomIntInclusive(min, max) {

    min = Math.ceil(min);
    max = Math.floor(max);

    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let n = getRandomIntInclusive(1, 3)

// featch music use folder api

async function getSongs(folder) {

    currfolder = folder;
    url = `http://127.0.0.1:5500/Spotify/${folder}/`
    a = await fetch(url)
    // let a = await fetch(url)
    // console.log(a)
    let responce = await a.text();
    // console.log(responce)
    let div = document.createElement("div")
    div.innerHTML = responce;

    let as = div.getElementsByTagName("a")
    songs = []

    for (let index = 0; index < as.length; index++) {
        const element = as[index];

        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${folder}/`)[1])
            // console.log(songs.push(element.href.split(`/${folder}/`)[1]))
        }


    }


        // add event listener all cards
    // Array.from(document.getElementsByClassName("card")).forEach(e=> {
    //     console.log(e)
    //     e.addEventListener("click", async item=> {
    //         // playmusic(songs[2])
    //         await getSongs(`songs/${item.currentTarget.dataset.folder}`)
    //         // console.log(songs)


    //     })
    // })


    playmusic(songs[n], pause = true)
    play.innerHTML = `<i class="fa-regular fa-circle-play"></i>`

    // display all the songs

    songul.innerHTML = ""
    for (const song of songs) {

        // let name = `${song.replaceAll("%20", " ")}`
        let name = decodeURI(song)
        songul.innerHTML = songul.innerHTML + `  <li>
                        <div class="info">
                        <i class="fa-solid fa-music"></i>
                        <p>${name}</p>
                        </div>

                        <div class="play-now">
                            <p>Play now</p>
                            <i class="fa-regular fa-circle-play"></i>

                        </div>
                    </li>`

    }


        // attach an event event all song

    Array.from(document.querySelector(".song-list").getElementsByTagName("li")).forEach(element => {

        element.addEventListener("click", e => {
            // console.log(element.querySelector(".info").lastElementChild.innerHTML.trim())
            playmusic(element.querySelector(".info").lastElementChild.innerHTML.trim())

        })
    });




     // add event listener on next and previous
    // previous button

    previous.addEventListener("click", () => {
        currentsong.pause()
        // console.log("previous button clicked" , currentsong.src)

        let index = songs.indexOf((currentsong.src).split("/").slice(-1)[0])
        // console.log(index)
        if ((index) < (songs.length) && (index > 0)) {
            playmusic(songs[(index - 1)])
        }
        else {
            playmusic(songs[index])
        }

    })

// add eventlistener next button

    next.addEventListener("click", () => {
        currentsong.pause()

        // console.log("previous button clicked" , currentsong.src)

        let index = songs.indexOf((currentsong.src).split("/").slice(-1)[0])
        // console.log(index)
        if ((index + 1) < (songs.length)) {
            // console.log(index)
            playmusic(songs[(index + 1)])
        }

        else {
            playmusic(songs[index])
        }

    })

}

//  convert sec into min:sec formate

function sectomin(time) {

    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);

    // return`${min}:${sec < 10 ? "0": ""}:${sec}`
    return `${min}:${sec}`

}



// let currentsong = new Audio();

// play music

const playmusic = (track, pause = false) => {
    // let audio = new Audio("/Spotify/music/" + track)
    // currentsong.src = "/Spotify/music/" + track
    currentsong.src = `/Spotify/${currfolder}/` + track

    if (!pause) {
        currentsong.play()
        play.innerHTML = `<i class="fa-solid fa-pause"></i>`

    }
    info.innerHTML = decodeURI(track)

    let Time = ""
    let dura = ""

    currentsong.addEventListener("timeupdate", () => {
        // console.log(currentsong.currentTime)
        // console.log(currentsong.duration)
        Time = sectomin(currentsong.currentTime)
        dura = sectomin(currentsong.duration)

        info1.innerHTML = `${Time}/${dura}`
        circle.style.backgroundColor = "red"
        // circle.style.left = "10%"

        // move the seekbar acordind to music duration

        circle.style.left = `${(currentsong.currentTime / currentsong.duration) * 100}%`
        // console.log(circle.style.left = `${(currentsong.currentTime / currentsong.duration) * 100}%`)





    })


}





// create a function to display album


async function displayalbum() {
    let ul = `http://127.0.0.1:5500/Spotify/songs/`
    a = await fetch(ul)

    let responce = await a.text();
    // console.log(responce)
    let div = document.createElement("div")
    div.innerHTML = responce;
    let anchars = div.getElementsByTagName("a")
    let cardcontainer = document.querySelector(".cards")
    // cardcontainer.innerHTML = " "

    let array = Array.from(anchars)
  
        for (let index = 0; index < array.length; index++) {
            const e = array[index];

        if (e.href.includes("/songs")) {
            // console.log(e.href)
            // console.log(e.href.split("/"))

            if (e.href.split("/").length == 6) {
                let folder = e.href.split("/").slice(-1)[0]
                // console.log(folder)

                // get the meta data of the floder

                let a = await fetch(`http://127.0.0.1:5500/Spotify/songs/${folder}/info.json`)
                let responce = await a.json();
                // console.log(responce)
                // console.log(responce.title )
                // console.log(responce.description )

                cardcontainer.innerHTML = cardcontainer.innerHTML + ` <div  data-folder = "${folder}"class="card">
                     <div class="img"><img src="/spotify/songs/${folder}/cover.jpg" alt="">
                            <div class="play"><i class="fa-solid fa-play"></i></div>
                        </div>
                        <div class="info1">
                            <h3>${responce.title}</h3>
                            <p>${responce.description}</p>
                        </div>
                    </div>`
            }
        }
    }


// load songs from albums

            Array.from(document.getElementsByClassName("card")).forEach(e=> {
        console.log(e)
        e.addEventListener("click", async item=> {
            // playmusic(songs[2])
            await getSongs(`songs/${item.currentTarget.dataset.folder}`)
            // console.log(songs)
            playmusic(songs[n] , false)


        })
    })



}


// main function for handle all function

async function main() {
    let songs = await getSongs("songs/bhagti")
    console.log(songs)

    displayalbum()

    // var audio = new Audio(songs[8])
    // // audio.play();
    // console.log(audio)


    // var audio = new Audio(songs[1])
    // audio.play();
    // audio.addEventListener("loadeddata", ()=>{
    //     console.log(audio.duration, audio.currentSrc, audio.currentTime)
    // })




    // add event on play

    play.addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play()
            play.innerHTML = `<i class="fa-solid fa-pause"></i>`

        }

        else {
            currentsong.pause()
            play.innerHTML = `<i class="fa-regular fa-circle-play"></i>`

        }

    }

    )


    // add event on seeck bar

    line.addEventListener("click", e => {

        // console.log(e.offsetX, e.offsetY,e.target)
        // console.log(e.target.getBoundingClientRect().width)

        let point = (e.offsetX) / (e.target.getBoundingClientRect().width) * 100
        circle.style.left = point + "%"
        //   console.log(circle.style.left, point,(currentsong.duration*point)/100)

        currentsong.currentTime = (currentsong.duration * point) / 100



    })

    // add event listener menu button

    menu.addEventListener("click", () => {

        document.querySelector(".left").style.left = "0%"
    })

    //    add event listener close button

    close.addEventListener("click", () => {
        document.querySelector(".left").style.left = "-100%"
    })


    // add event listener on next and previous

    // previous button

    // previous.addEventListener("click", () => {
    //     // currentsong.pause()

    //     // console.log("previous button clicked" , currentsong.src)
    //     // console.log(songs)

    //     let index = songs.indexOf((currentsong.src).split("/").slice(-1)[0])
    //     // console.log(index)
    //     if ((index) < (songs.length) && (index > 0)) {
    //         playmusic(songs[(index - 1)])
    //         // console.log(songs[(index - 1)])
    //     }
    //     else {
    //         playmusic(songs[index])
    //         // console.log(index)
    //     }

    // })

    // // add eventlistener next button

    // next.addEventListener("click", () => {
    //     // currentsong.pause()

    //     // console.log("previous button clicked" , currentsong.src)
    //     // console.log(songs)

    //     let index = songs.indexOf((currentsong.src).split("/").slice(-1)[0])
    //     // console.log(index)
    //     if ((index + 1) < (songs.length)) {
    //         // console.log(index)
    //         playmusic(songs[(index + 1)])
    //     }

    //     else {
    //         playmusic(songs[index])
    //     }

    // })


    // // add eventlistener on volume

    volume.getElementsByTagName("input")[0].addEventListener("change", (e) => {

        // console.log(volume.getElementsByTagName("input")[0])
        // console.log(e, e.target, e.target.value)
        currentsong.volume = parseInt(e.target.value) / 100
    })

    //  add event listener on volume i cone

    let vicon = document.querySelector(".vicon")
    vicon.addEventListener("click", (e) => {

        if (vicon.innerHTML == `<i class="fa-solid fa-volume-xmark"></i>`) {
            volume.getElementsByTagName("input")[0].value = "20"
            vicon.innerHTML = `<i class="fa-solid fa-volume-high"></i>`
            currentsong.volume = 20 / 100
            console.log(e.target)
        }

        else {
            vicon.innerHTML = `<i class="fa-solid fa-volume-xmark"></i>`
            console.log(e.target)
            currentsong.volume = 0 / 100
            volume.getElementsByTagName("input")[0].value = "0"

        }

    })


    // play and pause music through keyboard
    document.addEventListener('keydown', (event) => {
        console.log(event.code)

        if (event.code == 'Space') {

            if (currentsong.paused) {
                currentsong.play()
                play.innerHTML = `<i class="fa-solid fa-pause"></i>`

            }

            else {
                currentsong.pause()
                play.innerHTML = `<i class="fa-regular fa-circle-play"></i>`

            }

        }


    })


}

main()


