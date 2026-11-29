export function today(){
    return new Date().getFullYear()+'-'+(new Date().getMonth()+1)+'-'+new Date().getDate().toString().padStart(2, '0');
}

export function minDate(numberOfDays){
    let date = new Date();
    date.setDate(date.getDate() - numberOfDays);
    let fullDate = date.getFullYear()+'-'+(date.getMonth()+1)+'-'+date.getDate().toString().padStart(2, '0');
    console.log('fullDate '+fullDate)
    return fullDate;
}


export function maxDate(numberOfDays){
    let date = new Date();
    date.setDate(date.getDate() + parseInt(numberOfDays));
    return date.getFullYear()+'-'+(date.getMonth()+1)+'-'+date.getDate().toString().padStart(2, '0');
}