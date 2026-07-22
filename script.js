// شاشة التحميل
window.onload = function () {
    setTimeout(() => {
        document.getElementById("loading").style.display = "none";
        document.getElementById("login").style.display = "flex";
    }, 3000);
};

// كلمة المرور
const correctPassword = "20/7/2026";

function checkPassword() {
    const pass = document.getElementById("password").value.trim();

    if (pass === correctPassword) {
        document.getElementById("login").style.display = "none";
        document.getElementById("main").style.display = "block";

        const music=document.getElementById("music");
        if(music){music.currentTime=0; music.play().catch(()=>{});}
        startTyping();
    } else {
        document.getElementById("error").innerHTML =
        "❌ كلمة المرور غير صحيحة";
    }
}

// كتابة الرسالة
const message =
`ملك...

أنا آسف من كل قلبي.

يمكن أخطأت...
لكن والله ما كان قصدي أزعلك.

إنتِ أجمل إنسانة في حياتي،
ووجودك بالدنيا نعمة.

أتمنى تسامحيني،
وأوعدك أكون أفضل من قبل.

❤️🌹`;

let i = 0;

function startTyping() {

    const target = document.getElementById("typing");

    const timer = setInterval(() => {

        target.innerHTML += message.charAt(i);

        i++;

        if (i >= message.length) {

            clearInterval(timer);

        }

    }, 60);

}

// صندوق الهدية
function openGift() {

    document.getElementById("hiddenMessage").style.display = "block";

}

// العداد
const startDate = new Date("2026-07-20T00:00:00");

function updateTimer() {

    const now = new Date();

    const diff = now - startDate;

    if (diff < 0) {

        document.getElementById("timer").innerHTML =
        "العداد سيبدأ يوم 20/7/2026 ❤️";

        return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);

    document.getElementById("timer").innerHTML =
    `⏳ ${days} يوم - ${hours} ساعة - ${mins} دقيقة`;

}

setInterval(updateTimer,1000);

updateTimer();

// القلوب المتساقطة
function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML=Math.random()>0.5?"❤️":"🌹";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=(4+Math.random()*5)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,250);

// زر سامحيني
function love(){

    alert("❤️ ملك... أحبك جدًا، وأتمنى أن تسامحيني 🌹");

}