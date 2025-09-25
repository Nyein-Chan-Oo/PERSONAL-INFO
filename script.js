let userName=prompt("Enter your name");
let age=prompt("Enter your age");
let hobby=prompt("Enter your hobby");
let color=prompt("Enter your color");
let info='<p> <i class="fa-solid fa-user text-success"></i> My name is <strong>'+userName+'</strong>.</p><p> <i class="fa-solid fa-cake-candles text-danger"></i> My age is <strong>'+age+'</strong> .</p><p> <i class="fa-solid fa-heart text-warning"></i> My hobby is <strong>'+hobby+'</strong> .</p><p> <i class="fa-solid fa-palette text-info"></i> My favorite color is <strong>'+color+'</strong>.</p>'; 

document.getElementById("info").innerHTML=info;