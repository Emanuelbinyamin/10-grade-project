
/*ברגע שנכנסים מבקש שם ושם משפחה ואז רושם ברכת ברכה עם אזור זמן-*/
function getName() {
    var write;
    var hour = new Date().getHours();
    var p = document.getElementById("commentfortime");

    if (hour < 6) {
        write = "Good Night  😁";
        p.classList.add("night");
    }
    else if (hour < 12) {
        write = "Good Morning  😁";
        p.classList.add("morning");
    }
    else if (hour < 18) {
        write = "Good Afternoon  😁";
        p.classList.add("afternoon");
    }
    else {
        write = "Good Evening  😁";
        p.classList.add("evening");
    }
    // classList.add: it allows you to add one or more class names to an element's list of classes(to the id"commentfortime").
    p.innerHTML = write;
}


function ff() {

    document.getElementById("NOPClicked").classList.add("NOPClicked");//adds the class "NOPClickeAboutme" to the element with the ID "NOPClickeAboutme".
    document.getElementById("NOPClickeAboutme").classList.add("NOPClickeAboutme");
    alert("Sorry For That!")
    
}

/*returns a random color on a botton click*/
function fun3() {
    var letters16 = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters16[Math.floor(Math.random() * 16)];
    }
    
    var elements = document.getElementsByTagName("p");
    for (var i = 0; i < elements.length; i++) {
        elements[i].style.color = color;
    }
    var elements = document.getElementsByTagName("pre");
    for (var i = 0; i < elements.length; i++) {
        elements[i].style.color = color;
    }
}
/*time with seconds*/
function displayTime() {
    var date = new Date();
    var time = date.toLocaleTimeString();
    document.getElementById("time").innerHTML = time;
}
setInterval(displayTime, 1000);//משמשת לביצוע חוזר של פונקציה במרווח מוגדר: 1  שניות


/*date*/
function date() {
    var today = new Date();
    var date = today.getDate() + '/' + (today.getMonth() + 1) + '/' + today.getFullYear();
    document.getElementById("date").innerHTML = date;
}


/*משנה צבע של אלמט לפי דפוס שרשום פה*/
function changecolor() {
    var myDiv = document.getElementById("changecolor");
    var colors = ["red", "purple", "black"];
    var i = 0;
    setInterval(function () {
        myDiv.style.color = colors[i];
        i = (i + 1) % colors.length;//כדי שלא יחזור על עצמו אותו צבע אבל כן יחזור כשיהיה אחרון
    }, 4000);//תדירות של 4 שניות
}



function changeFontSize() {
    document.getElementById("myText").style.fontSize = "30px";
}

function changeFontSizeBack() {
    document.getElementById("myText").style.fontSize = "26px";

}

function MyAlertToTheImageClick() {
    alert("this picture could be changed to other picture. ");
}
function alertmypic() {
    alert("This is the creature of this amazing site, adore him!!")
}
function AlertMyPicChannel() {
    alert("Don't forgget to Subscribe!!!")
}



function setActiveElement(itemId) {
    //add active class only to itemId
    //remove the active class from all elements
    if (document.querySelector('.active') !== null) {
        document.querySelector('.active').classList.remove('active');
    }
    //add active class to the itemId
    document.getElementById(itemId).className += " active";
}