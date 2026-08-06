// ======================
// เปลี่ยนหน้าแบบมี Animation
// ======================

function goNext() {

    const hero = document.querySelector(".hero");

    hero.style.transition = "1s";
    hero.style.opacity = "0";
    hero.style.transform = "scale(1.05)";

    setTimeout(() => {

        window.location.href = "about.html";

    }, 900);

}

// ======================
// เอฟเฟกต์ตอนพิมพ์
// ======================

const input = document.getElementById("place");

if (input) {

    input.addEventListener("focus", () => {

        input.style.boxShadow = "0 0 20px rgba(76,175,80,.5)";

    });

    input.addEventListener("blur", () => {

        input.style.boxShadow = "none";

    });

}
// ==========================
// ตลาดบางน้ำผึ้ง
// ==========================

function marketGame(choice){

const result=document.getElementById("marketResult");

if(!result) return;

if(choice==="food"){

result.innerHTML=
"🍜 คุณเหมาะกับการเริ่มต้นทริปด้วยการชิมอาหารพื้นบ้านก่อนเลย!";

}

else if(choice==="photo"){

result.innerHTML=
"📸 คุณน่าจะชอบเดินถ่ายรูปตามมุมสวย ๆ ของตลาด";

}

else{

result.innerHTML=
"🛍️ คุณเป็นสายช้อปของฝากและสินค้าชุมชน";

}

}
function startTrip() {

    const car = document.getElementById("car");
    const boat = document.getElementById("boat");
    const money = document.getElementById("money");
    const status = document.getElementById("status");
    const startBtn = document.getElementById("startBtn");

    startBtn.disabled = true;

    status.innerHTML = "🚗 กำลังเดินทางจาก BTS บางนา...";
    car.style.left = "90%";

    setTimeout(function () {

        money.innerHTML = "💰 ค่าเดินทาง : 10 บาท";
        status.innerHTML = "⛵ ถึงท่าเรือตาเลื่อ กำลังข้ามเรือ...";

        car.style.display = "none";

        boat.style.display = "block";
        boat.style.left = "0";

        setTimeout(function () {
            boat.style.left = "90%";
        }, 300);

        setTimeout(function () {
            money.innerHTML = "💰 ค่าเดินทางทั้งหมด : 18 บาท";
            status.innerHTML = "🎉 เดินทางถึงตลาดบางน้ำผึ้งแล้ว";
        }, 3000);

    }, 3000);

}function gardenGame(choice){

const result=document.getElementById("gardenResult");

if(choice=="photo"){

result.innerHTML="📸 คุณเหมาะกับการมาเดินถ่ายรูปที่บ้านกลางสวน ⭐⭐⭐⭐⭐";

}

else if(choice=="food"){

result.innerHTML="🍛 คุณน่าจะชอบนั่งทานอาหารท่ามกลางธรรมชาติ 🌿";

}

else{

result.innerHTML="🌳 คุณเหมาะกับการมาพักผ่อน สูดอากาศบริสุทธิ์";

}

}
function milkGame(choice){

const result=document.getElementById("milkResult");

if(choice=="food"){

result.innerHTML="🥬 คุณเป็นสายชิม! เมี่ยงคำของที่นี่น่าลองมาก 😋";

}

else if(choice=="drink"){

result.innerHTML="🥤 คุณเหมาะกับการนั่งพัก จิบเครื่องดื่มชิล ๆ 🌿";

}

else{

result.innerHTML="📸 คุณน่าจะชอบบรรยากาศเรือนไทยและมุมถ่ายรูปสวย ๆ";

}

}
function musicGame(choice){

const result=document.getElementById("musicResult");

if(choice=="music"){

result.innerHTML="🎵 คุณเหมาะกับการนั่งฟังดนตรีสดและพักผ่อน ⭐⭐⭐⭐⭐";

}

else if(choice=="food"){

result.innerHTML="🍜 คุณน่าจะชอบนั่งทานอาหารพร้อมชมบรรยากาศ";

}

else{

result.innerHTML="📸 คุณชอบเก็บภาพบรรยากาศและมุมสวย ๆ";

}

}
function bbgunGame(choice){

const result=document.getElementById("bbgunResult");

if(choice=="accurate"){

result.innerHTML="🎯 คุณเป็นคนใจเย็นและมีสมาธิ เหมาะกับกิจกรรมยิงเป้า ⭐⭐⭐⭐⭐";

}

else if(choice=="fun"){

result.innerHTML="😆 คุณชอบความสนุกและการใช้เวลาร่วมกับเพื่อน ๆ";

}

else{

result.innerHTML="🔥 คุณชอบความท้าทายและกิจกรรมที่ต้องใช้ความสามารถ";

}

}