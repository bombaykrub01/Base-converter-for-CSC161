
const convertBtn = document.getElementById("convertBtn");
const modal = document.getElementById("resultModal");
const resultText = document.getElementById("resultText");
const spanClose = document.getElementsByClassName("close")[0];

convertBtn.addEventListener("click", function(){
    const numStr = document.getElementById("number").value.trim().toUpperCase();
    const fromBase = parseInt(document.getElementById("fromBase").value);
    const toBase = parseInt(document.getElementById("toBase").value);

    if(numStr === ""){ resultText.textContent="⚠️ กรุณาใส่ตัวเลขก่อน"; showModal(); return; }

    const validChars = {2:/^[0-1]+$/,8:/^[0-7]+$/,10:/^[0-9]+$/,16:/^[0-9A-F]+$/};
    if(!validChars[fromBase].test(numStr)){ resultText.textContent="❌ ตัวเลขไม่ถูกต้องสำหรับฐาน " + fromBase; showModal(); return; }

    const decimal = parseInt(numStr, fromBase);
    const converted = decimal.toString(toBase).toUpperCase();
    resultText.textContent = `${numStr} (ฐาน ${fromBase}) → ${converted} (ฐาน ${toBase})`;
    showModal();
});

function showModal(){ modal.style.display="block"; }
spanClose.onclick = function(){ modal.style.display="none"; }
window.onclick = function(event){ if(event.target==modal){ modal.style.display="none"; } }
