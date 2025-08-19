const btn=document.getElementById("genPass");
const newPass=document.getElementById("newPass");
const slider=document.getElementById("range");
const rangeVal=document.getElementById("rangeVal");

const upperCase=document.getElementById("capLet");
const lowerCase=document.getElementById('samLet');
const number=document.getElementById('number');
const symbol=document.getElementById('symbol');
const copyBtn= document.getElementById("copyBtn");


slider.addEventListener('input',(e)=>{
rangeVal.innerText=e.target.value
})

btn.addEventListener('click',()=>{
      let capitalLetterStr='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let smallLetterStr='abcdefghijklmnopqrstuvwxyz';
    let numberStr='0123456789';
    let symbolStr='@!#$%&*(){}';

     let finalStr='';
    //   if(finalStr === ''){
    //     alert("select one fireld");
    // }
      
   
  
    if(upperCase.checked){
      finalStr+=capitalLetterStr;
    }
  
    if(lowerCase.checked){
        finalStr+=smallLetterStr;
    }
    if(number.checked){
        finalStr+=numberStr;
    }
    if(symbol.checked){
        finalStr+=symbolStr;
    }

     let latestStr='';
    for(let i=0; i<slider.value; i++){
        let ran= Math.floor(Math.random()*finalStr.length)
         latestStr+=finalStr.charAt(ran);
    }



     newPass.innerText= `${latestStr}`;
})

copyBtn.addEventListener('click', ()=>{
 window.navigator.clipboard.writeText( newPass.innerText);
})