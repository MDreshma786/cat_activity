let btn=document.getElementById("btn")
let body=document.body
// btn.onclick=()=>{
//     if(btn.innerText=='dark'){
//     body.style.backgroundColor="black"
//     btn.textContent='light'
//     }
//     else{
//         body.style.backgroundColor="white"
//         btn.textContent="dark"
//     }
// }
btn.onmouseenter=()=>{
    body.style.backgroundColor="red"
}
