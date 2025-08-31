//api key- 79084ebb
let apikey="79084ebb";
function search(){
    let inputTag= document.getElementById("movieInputTag")
    let movieTitle=inputTag.value;
    let url ="https://www.omdbapi.com/?apikey="+apikey+"&t="+movieTitle;
    
    let httprequest= new XMLHttpRequest()
    httprequest.open("GET",url)
    httprequest.responseType="json"

    httprequest.onload = function(){
        let movie = httprequest.response; 
        console.log(movie);
        let titletag= document.getElementById("title")
        titletag.innerHTML=movie.Title
        let yeartag = document.getElementById("year")
        yeartag.innerHTML= movie.Year
        let plottag= document.getElementById("plot")
        plottag.innerHTML=movie.Plot
        let postertag = document.getElementById("poster")
        postertag.src=movie.Poster         
    }
    httprequest.send()
}