document.getElementById('add-button-money').addEventListener('click', function (event){
    event.preventDefault();

    const addmoney = document.getElementById('input-add-money').value;
    const addmoninumber = parseFloat(addmoney)
    const pinnumber = document.getElementById('input-pin-number').value;
    
    if(pinnumber === '526462'){
        const balenc = document.getElementById('acound-balenc').innerText;
        const balencnumber = parseFloat(balenc);
      
       const newbalenc = addmoninumber + balencnumber;
       document.getElementById('acound-balenc').innerText = newbalenc;
    }
    else{
       alert('not mach pin number')
    }
})