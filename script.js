function showPage(pageId) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
}
function searchTabs() {

    let input =
    document.getElementById("tabSearch")
    .value
    .toLowerCase();

    let cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {

        let text =
        card.innerText.toLowerCase();

        if(text.includes(input)){
            card.style.display = "block";
        }

        else{
            card.style.display = "none";
        }

    });

}
function updateSongCount(){

    let songs =
    document.querySelectorAll(".card");

    document.getElementById("songCount")
    .innerText = songs.length;

}

updateSongCount();
const videos = document.querySelectorAll("video");

videos.forEach(video => {

    video.addEventListener("play", () => {

        videos.forEach(otherVideo => {

            if(otherVideo !== video){

                otherVideo.pause();

            }

        });

    });

});