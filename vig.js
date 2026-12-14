let p=[450,20,45,30,65];
let f=p.map(each=>{
return each+150;
});
console.log(f);
let fil=f.filter(each=>{
    return each>=50 && each<=450
});
console.log(fil);
let red=fil.reduce((x,acc)=>{
    return x+acc; 
})
console.log(red);