console.log("Welcome to Spotify"); // Console me welcome message print karta hai (sirf debugging ke liye)

// ==== VARIABLES INITIALIZATION ====

// Abhi ka song index (kaunsa song chal raha hai) ko 0 set kiya
let songIndex = 0;

// Audio element create kiya jo song play karega
let audioElement = new Audio('songs/1.mp3');

// DOM elements ko get kiya using IDs
let masterPlay = document.getElementById('masterPlay'); // Main play/pause button
let myProgressBar = document.getElementById('myProgressBar'); // Seekbar / progress bar
let gif = document.getElementById('gif'); // Playing animation (GIF)
let masterSongName = document.getElementById('masterSongName'); // Bottom player me song name show karne ke liye
let songItems = Array.from(document.getElementsByClassName('songItem')); // Song list ke sab items (HTML elements) array me store kiye

// Songs array jisme song details hain (name, filepath, cover image)
let songs = [
    {songName: "Warriyo - Mortals [NCS Release]", filePath: "songs/1.mp3", coverPath: "covers/1.jpg"},
    {songName: "Cielo - Huma-Huma", filePath: "songs/2.mp3", coverPath: "covers/2.jpg"},
    {songName: "DEAF KEV - Invincible [NCS Release]-320k", filePath: "songs/3.mp3", coverPath: "covers/3.jpg"},
    {songName: "Different Heaven & EH!DE - My Heart [NCS Release]", filePath: "songs/4.mp3", coverPath: "covers/4.jpg"},
    {songName: "Janji-Heroes-Tonight-feat-Johnning-NCS-Release", filePath: "songs/5.mp3", coverPath: "covers/5.jpg"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/6.jpg"},
    {songName: "Sakhiyaan - Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/7.jpg"},
    {songName: "Bhula Dena - Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/8.jpg"},
    {songName: "Tumhari Kasam - Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/9.jpg"},
    {songName: "Na Jaana - Salam-e-Ishq", filePath: "songs/4.mp3", coverPath: "covers/10.jpg"},
]

// ==== UI UPDATE FOR SONGS LIST ====

// Har song item ke liye song name aur image UI me set kar rahe hain
songItems.forEach((element, i)=>{ 
    element.getElementsByTagName("img")[0].src = songs[i].coverPath; // Image set ki
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName; // Song name set kiya
})

// ==== MASTER PLAY BUTTON FUNCTIONALITY ====

// Jab master play button click hota hai
masterPlay.addEventListener('click', ()=>{
    // Agar audio paused hai ya start hi nahi hua
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play(); // Play the song
        masterPlay.classList.remove('fa-play-circle'); // Icon change
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1; // Playing gif dikhana
    }
    else{
        audioElement.pause(); // Pause the song
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle'); // Icon change
        gif.style.opacity = 0; // GIF hatana
    }
})

// ==== PROGRESS BAR FUNCTIONALITY ====

// Jab audio play ho raha ho, to har thodi der me ye event chalta hai
audioElement.addEventListener('timeupdate', ()=>{ 
    // Audio ke currentTime aur duration se percentage nikala
    progress = parseInt((audioElement.currentTime/audioElement.duration)* 100); 
    myProgressBar.value = progress; // Progress bar ko update kiya
})

// Jab user manually progress bar change kare (seek kare)
myProgressBar.addEventListener('change', ()=>{
    // Audio ka current time user ke selected position par set kiya
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})

// ==== FUNCTION TO RESET ALL SONG PLAY ICONS TO "PLAY" ====

// Sab play buttons ko reset karna (pause icon ko play icon me badal dena)
const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}

// ==== INDIVIDUAL SONG PLAY FUNCTIONALITY ====

// Har song ke play button par click event lagaya gaya hai
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{ 
        makeAllPlays(); // Sab play icon reset karo
        songIndex = parseInt(e.target.id); // Clicked song ka index nikalo
        e.target.classList.remove('fa-play-circle'); // Us icon ko pause icon me badal do
        e.target.classList.add('fa-pause-circle');

        // Naya audio source set karo aur play karo
        audioElement.src = `songs/${songIndex+1}.mp3`;
        masterSongName.innerText = songs[songIndex].songName; // Bottom me song name update
        audioElement.currentTime = 0; // Song start se chalu ho
        audioElement.play();
        gif.style.opacity = 1; // GIF chalu karo
        masterPlay.classList.remove('fa-play-circle'); // Master icon ko bhi pause me badal do
        masterPlay.classList.add('fa-pause-circle');
    })
})

// ==== NEXT BUTTON FUNCTIONALITY ====

// Jab next button click ho
document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex>=9){ // Agar last song hai to first par jao
        songIndex = 0
    }
    else{
        songIndex += 1; // Next song
    }

    // Naya song play karo
    audioElement.src = `songs/${songIndex+1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
})

// ==== PREVIOUS BUTTON FUNCTIONALITY ====

// Jab previous button click ho
document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){ // Agar pehla song hai to wahi repeat karo
        songIndex = 0
    }
    else{
        songIndex -= 1; // Previous song
    }

    // Naya song play karo
    audioElement.src = `songs/${songIndex+1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
})
