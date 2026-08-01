 const pin=1234
document.getElementById('add-money-btn').addEventListener("click", function(e){
    e.preventDefault();
   const bankInput=document.getElementById('bank').value;
   console.log(bankInput);
   const accountNumberInput=document.getElementById('account-number').value;
   console.log(accountNumberInput);
   const amountInput=parseInt(document.getElementById('add-amount').value);
   const pinInput=document.getElementById('add-pin').value;

   if(accountNumberInput.length===11 && amountInput>0 && pinInput==pin && bankInput!==""){
    let balance= parseInt(document.getElementById('available-balance').innerText);
   const totalBalence=amountInput+balance;
   document.getElementById('available-balance').innerText=totalBalence;
   }else{
        console.log('ostad hoga mara sara');
   }
 

   
});