document.getElementById('cash-out-button').addEventListener('click', function (event){
    event.preventDefault();
    
    const cashoutnumber = getinputfildevaluebyid('input-cash-out');
    const cashoutpinnumber = getinputfildevaluebyid('cash-out-pin-number');
    
    if(cashoutpinnumber === 735446){
       const mullbalenc = gettextfieldvaluebyid('acound-balenc');
       const balenc = cashoutnumber - mullbalenc;

       document.getElementById('acound-balenc').innerText = balenc;
    }
    else{
        alert('this is a rong pin number')
    }
})