"use strict";
// 1行目に記載している "use strict" は削除しないでください

// const Btn1 = document.getElementById('return');
const Btn2 = document.getElementById('keep');
Btn2.addEventListener('click', setLocalstorege );
function setLocalstorege(){
   const nanniti = document.getElementById("start").value;
   const odai = document.getElementById("daimei").value;
   const kaitouran = document.getElementById("nyuryoku").value;
    // const test =  document.getElementById("start","daimei","nyuryoku");

    if (nanniti.trim() === '' || odai.trim() === '' || kaitouran.trim() ==='') {
        alert('すべてを入力してください。');
        return;
    }

    const obj = {
        nanniti: nanniti,
        odai: odai,
        kaitouran: kaitouran,
    }
    const ls = JSON.parse(localStorage.getItem("contents")) ||  [];
    ls.push(obj)
    localStorage.setItem("contents",JSON.stringify(ls));
}





