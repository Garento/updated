const text = "Welcome to Ajardep Fitness Warehouse";
let i = 0;

function typeWritter() {
    if(i < text.length) {
        document.getElementById("title").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWritter, 50);
    }
}

typeWritter()