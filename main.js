const redStocking = document.getElementById("red");
const greenStocking = document.getElementById("green");
const blueStocking = document.getElementById("blue");
const msg = document.getElementById("msg");
const message = document.getElementById("message");
const close = document.querySelector("button");

redStocking.addEventListener('click', function() {
    msg.textContent = "This has been a very fun event, with many ups and downs, a lot of downs in fact. Actually it was really stressful and hard on my body, but that has been equaled out, if not, more than compensated by the ups along the way. This is the very last project for Advent, thank you Advent team, especially for the extension. \n -Cibus Amans";
    message.hidden = false;
});
greenStocking.addEventListener('click', function() {
    message.hidden = false;
    audio.play();
});
blueStocking.addEventListener('click', function() {
    message.hidden = false;
    document.querySelector("img").style.display = "block";
});
close.addEventListener('click', function() {
    message.hidden = true;
    document.querySelector("img").style.display = "none";
    msg.textContent = "";
    document.getElementById("canvas").style.display = "none";
});
