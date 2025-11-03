function getinputfildevaluebyid (id){
    const inputvalue = document.getElementById(id).value;
    const inputnumber = parseFloat(inputvalue);
    return inputnumber;
}

function gettextfieldvaluebyid(id){
    const taxtvalue = document.getElementById(id).innerText;
    const textnumber = parseFloat(taxtvalue);
    return textnumber;
}

function showsectionbyid(id){
    document.getElementById('add-mone-form').classList.add('hidden')
    document.getElementById('cash-out-form').classList.add('hidden')
    document.getElementById('trans-section').classList.add('hidden')

    document.getElementById(id).classList.remove('hidden')
}