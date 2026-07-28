const loader = document.getElementById("loader");
const website = document.getElementById("website");
const progress = document.querySelector(".loading-progress");

website.style.display = "none";

let width = 0;

const loading = setInterval(() => {

    width++;

    progress.style.width = width + "%";

    if(width >= 100){

        clearInterval(loading);

        setTimeout(()=>{

            loader.style.opacity="0";
            loader.style.transition=".8s";

            setTimeout(()=>{

                loader.style.display="none";
                website.style.display="block";

                document.body.style.overflow="auto";

            },800);

        },500);

    }

},20);