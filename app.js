let inp=document.querySelector("input");
let ul=document.querySelector("ul");
let btn=document.querySelector("button");
let h1=document.querySelector("h1");
let del=document.querySelectorAll(".del");
btn.addEventListener("click",function(){
    let item=document.createElement("li");
    let db=document.createElement("button");
    db.innerText="delete";
    db.classList.add("del");
    item.innerText=inp.value;
    // db.addEventListener("click",function(e){
    //     let par=this.parentElement;
    //     console.log(par);//can be seem on the console
    //     par.remove();
    // });
    item.appendChild(db);
    ul.appendChild(item);
    item.style.backgroundColor=`rgb(${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)})`;
    inp.value="";
    h1.style.backgroundColor=`rgb(${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)})`;
});
ul.addEventListener("click",function(e){
    if ( e.target.nodeName=="BUTTON"){
        let listitem=e.target.parentElement;
        console.log(listitem);//can be seem on the console
        listitem.remove();
    }
});