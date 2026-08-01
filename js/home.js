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

// togol part start

// document.getElementById('add-button').addEventListener('click', function(){
//      const addMony=document.getElementById('add-money-parent')
//      addMony.style.display='block'
//      const cashOut= document.getElementById('cash-out-parent')
//      cashOut.style.display='none'
//      const transferMoney=document.getElementById('transfer-money-parent')
//      transferMoney.style.display='none'
// })
// document.getElementById('cash-out-button').addEventListener('click', function(){
//      const addMony=document.getElementById('add-money-parent')
//      addMony.style.display='none'
//      const cashOut= document.getElementById('cash-out-parent')
//      cashOut.style.display='block'
//      const transferMoney=document.getElementById('transfer-money-parent')
//      transferMoney.style.display='none'
// })

// document.getElementById('transfer-button').addEventListener('click', function(){
//      const addMony=document.getElementById('add-money-parent')
//      addMony.style.display='none'
//      const cashOut= document.getElementById('cash-out-parent')
//      cashOut.style.display='none'
//      const transferMoney=document.getElementById('transfer-money-parent')
//      transferMoney.style.display='block'
// })

     const addMoney=document.getElementById('add-money-parent')
     const cashOut= document.getElementById('cash-out-parent')
     const transferMoney=document.getElementById('transfer-money-parent')
     document.getElementById('add-button').addEventListener('click', function(){
          cashOut.style.display='none'
          transferMoney.style.display='none'
          addMoney.style.display='block'
     })
     document.getElementById('cash-out-button').addEventListener('click', function(){
          cashOut.style.display='block'
          transferMoney.style.display='none'
          addMoney.style.display='none'
     })
 document.getElementById('transfer-button').addEventListener('click', function(){
          cashOut.style.display='none'
          transferMoney.style.display='block'
          addMoney.style.display='none'
     })
