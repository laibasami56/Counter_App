let count = document.getElementById('counter');
let counter = 0 ;
let decrement = document.getElementById('decrement');
let increment = document.getElementById('increment');
let reset = document.getElementById('reset');


decrement.addEventListener('click' , ()=>{
    counter --;
    count.innerHTML = counter ;
});

increment.addEventListener('click' , ()=>{
    counter ++;
    count.innerHTML = counter ;
});

reset.addEventListener('click' , ()=>{
counter = 0 ;
count.innerHTML = counter ;
}) ;



