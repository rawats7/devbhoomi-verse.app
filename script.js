let songsData = [
  {
    id: 1,
    name: "Bedu Pako",
    artist: "Narendra Singh Negi",
    category: "Garhwali",
    image: "images/bedu.jpg",
    audio: "songs/bedu.mp3",
    featured: true,
    date: "2026-03-04"
  },
  {
    id: 2,
    name: "Chaita Ki Chait",
    artist: "Gajender Rana",
    category: "Kumaoni",
    image: "images/chaita.jpg",
    audio: "songs/chaita.mp3",
    featured: false,
    date: "2026-03-03"
  }
  // Add more songs here
];

let currentCategory = "All";
let currentIndex = 0;

const player = document.getElementById("audioPlayer");

// Display songs
function displaySongs(data){
  const container = document.getElementById("songsContainer");
  container.innerHTML = "";

  if(data.length === 0){
    document.getElementById("notFound").style.display = "block";
    return;
  } else document.getElementById("notFound").style.display = "none";

  data.forEach(song => {
    container.innerHTML += `
      <div class="song-box">
        <div class="song-info" onclick="playByIndex(${songsData.indexOf(song)})">
          <img src="${song.image}" alt="${song.name}">
          <div class="song-details">
            <h4>${song.name}</h4>
            <p>${song.artist}</p>
          </div>
        </div>
        <div class="options-menu">
          <button class="options-btn" onclick="toggleMenu(this)">⋮</button>
          <div class="menu-content">
            <a href="${song.audio}" download>📥 Download</a>
          </div>
        </div>
      </div>
    `;
  });
}

function toggleMenu(btn){
  const menu = btn.nextElementSibling;
  menu.style.display = menu.style.display==="flex"?"none":"flex";
}

// Play song by index
function playByIndex(index){
  currentIndex = index;
  player.src = songsData[index].audio;
  player.play();
}

// Next / Prev
function nextSong(){ currentIndex = (currentIndex+1)%songsData.length; playByIndex(currentIndex); }
function prevSong(){ currentIndex = (currentIndex-1+songsData.length)%songsData.length; playByIndex(currentIndex); }

// Autoplay next
player.addEventListener("ended", nextSong);

// Autoplay featured song on load
window.addEventListener("load", ()=>{
  let featured = songsData.find(s=>s.featured);
  if(featured) playByIndex(songsData.indexOf(featured));
});

// Search & Sort
document.getElementById("search").addEventListener("input", function(){
  let value = this.value.toLowerCase();
  let filtered = songsData.filter(s=> s.name.toLowerCase().includes(value) || s.artist.toLowerCase().includes(value));
  displaySongs(filtered);
});

document.getElementById("sort").addEventListener("change", function(){
  let sorted = [...songsData];
  if(this.value==="az") sorted.sort((a,b)=>a.name.localeCompare(b.name));
  if(this.value==="za") sorted.sort((a,b)=>b.name.localeCompare(a.name));
  if(this.value==="artist") sorted.sort((a,b)=>a.artist.localeCompare(b.artist));
  if(this.value==="new") sorted.sort((a,b)=>new Date(b.date)-new Date(a.date));
  if(this.value==="old") sorted.sort((a,b)=>new Date(a.date)-new Date(b.date));
  displaySongs(sorted);
});

// Filter Category
function filterCategory(cat){
  currentCategory=cat;
  displaySongs(cat==="All"?songsData:songsData.filter(s=>s.category===cat));
}

// Initial display
displaySongs(songsData);