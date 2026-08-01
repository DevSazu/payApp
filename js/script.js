 document.getElementById('log_in').addEventListener('click', function(e)
 {
    
    e.preventDefault();
    const mobileNumber=01303317179
    const digit=1234
    const numberInput= document.getElementById('number').value;
    const convertNumber=parseInt(numberInput);
    console.log(convertNumber);
    const digitInput=document.getElementById('four_degit').value;
    const convertDigit=parseInt(digitInput)
    console.log(convertDigit);
    if(mobileNumber===convertNumber && digit===convertDigit){
       window.location.href="./home.html";
    }else{
        console.log('kam kham');
    }

});