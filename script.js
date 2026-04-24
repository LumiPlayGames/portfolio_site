var Today = new Date();
var ThisDay = Today.getDate();
var ThisMonth = Today.getMonth() + 1;
var ThisYear = Today.getFullYear();

document.getElementById("date").innerHTML = "Today's date " + ThisMonth + "/" + ThisDay + "/" + ThisYear;