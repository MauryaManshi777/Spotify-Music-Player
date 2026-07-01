console.log('Welcome to Spotify Clone');

// Variables
let songIndex = 0;
// Using the real iTunes preview URL for the first song to match
let audioElement = new Audio('https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c0/3f/36/c03f367a-b66b-fd0a-a54c-30f8250c4410/mzaf_12768434238801682952.plus.aac.p.m4a');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let next = document.getElementById('next');
let previous = document.getElementById('previous');
let songItemContainer = document.querySelector('.songItemContainer');

// Song data - Includes the 5 requested songs + the original 7
let songs = [
    {songName: "🔥 Believer – Imagine Dragons", filePath: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c0/3f/36/c03f367a-b66b-fd0a-a54c-30f8250c4410/mzaf_12768434238801682952.plus.aac.p.m4a", coverPath: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/11/7a/b8/117ab805-6811-8929-18b9-0fad7baf0c25/17UMGIM98210.rgb.jpg/100x100bb.jpg"},
    {songName: "🚗 The Nights – Avicii", filePath: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/20/32/b6/2032b6a6-11e6-b49d-d24d-f5ac0e436f93/mzaf_3388554548944023785.plus.aac.p.m4a", coverPath: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/35/4d/a0/354da058-972b-dcf9-feec-609895ba8cb2/14UMGIM56567.rgb.jpg/100x100bb.jpg"},
    {songName: "😌 Until I Found You – Stephen Sanchez", filePath: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/53/82/c1/5382c1d4-ddba-aa2b-90df-57268895fac9/mzaf_8926201202931541051.plus.aac.p.m4a", coverPath: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/64/d2/c5/64d2c511-67f4-ae09-5153-d39c3da413a3/21UMGIM75467.rgb.jpg/100x100bb.jpg"},
    {songName: "🎉 Levitating – Dua Lipa", filePath: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/59/dc/4d/59dc4dda-93ff-8f1c-c536-f005f6ea6af5/mzaf_3066686759813252385.plus.aac.p.m4a", coverPath: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6c/11/d6/6c11d681-aa3a-d59e-4c2e-f77e181026ab/190295092665.jpg/100x100bb.jpg"},
    {songName: "❤️ Someone You Loved – Lewis Capaldi", filePath: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e5/c8/17/e5c817e2-7830-091f-8686-d6276d5beaeb/mzaf_5586826958480073790.plus.aac.p.m4a", coverPath: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/92/d7/8f/92d78fb1-df3d-049e-c81d-7022808b151f/19UMGIM02973.rgb.jpg/100x100bb.jpg"},
    {songName: "Kaal Uska Kya Bigade", filePath: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/d9/e9/5f/d9e95fa7-55e1-47dc-4ad2-f3086842903c/mzaf_984718439305720081.plus.aac.p.m4a", coverPath: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/80/d4/84/80d4844b-8271-aeeb-a6d0-43fe6e8e2bcb/8905992319524.jpg/100x100bb.jpg"},
];

// Initialize bottom player with the first song
masterSongName.innerText = songs[0].songName;

// Dynamically generate the HTML for the song list
let songListHTML = '';
songs.forEach((song, i) => {
    songListHTML += `
        <div class="songItem">
            <img src="${song.coverPath}" alt="Song Art">
            <span class="songName">${song.songName}</span>
            <span class="songlistplay">
                <span class="timestamp">00:30 <i class="fa-solid songItemPlay fa-play" id="${i}"></i></span>
            </span>
        </div>
    `;
});
songItemContainer.innerHTML = songListHTML;

// Now that the elements are generated, we can grab them
let songItems = Array.from(document.getElementsByClassName('songItem'));
let songItemPlays = Array.from(document.getElementsByClassName('songItemPlay'));

// Handle master play/pause click
masterPlay.addEventListener('click', () => {
    if(audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
        document.getElementById(songIndex).classList.remove('fa-play');
        document.getElementById(songIndex).classList.add('fa-pause');
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0;
        makeAllPlays(); // Reset all list icons
    }
});

// Reset all small play icons to 'play'
const makeAllPlays = () => {
    songItemPlays.forEach((element) => {
        element.classList.remove('fa-pause');
        element.classList.add('fa-play');
    });
};

// Play a specific song when clicking on its list icon
songItemPlays.forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play');
        e.target.classList.add('fa-pause');
        
        audioElement.src = songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    });
});

// Next Button
next.addEventListener('click', () => {
    if(songIndex >= songs.length - 1) {
        songIndex = 0;
    } else {
        songIndex += 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    
    makeAllPlays();
    document.getElementById(songIndex).classList.remove('fa-play');
    document.getElementById(songIndex).classList.add('fa-pause');
    
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
    gif.style.opacity = 1;
});

// Previous Button
previous.addEventListener('click', () => {
    if(songIndex <= 0) {
        songIndex = 0;
    } else {
        songIndex -= 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    
    makeAllPlays();
    document.getElementById(songIndex).classList.remove('fa-play');
    document.getElementById(songIndex).classList.add('fa-pause');
    
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
    gif.style.opacity = 1;
});

// Listen to Audio Events for progress bar updates
audioElement.addEventListener('timeupdate', () => {
    // Calculate progress percentage
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    // If it's NaN (e.g. before duration is loaded), default to 0
    myProgressBar.value = progress || 0;
});

// Seek audio when user interacts with the progress bar
myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});