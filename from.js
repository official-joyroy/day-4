document.getElementById('add-button-money').addEventListener('click', function(event){
    event.preventDefault();
    
      const addmani = getinputfildevaluebyid('input-add-money');
      const addpin = getinputfildevaluebyid('input-pin-number');
      
      if(addpin === 735446){
        const balenc1 = gettextfieldvaluebyid('acound-balenc');
       const newbalance = balenc1 + addmani;
       document.getElementById('acound-balenc').innerText = newbalance;
      }
      else{
        alert('this is rong pin number')
      }
})