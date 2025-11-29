//  alert('hello');
// console.log(3455);


// var a=2;
// console.log (a);

//  var a =3;
//  console.log (a);


//   let a=10;
//   console.log (a);
//   a=11;
//   console.log (a);


// let a=10;
// let b=3;
// console.log (a+b);
// console.log (a-b);
// console.log (a*b);
// console.log (a/b);
// console.log (a%b);


  //number->tiv;
 //string ->tox




//  let a1=2:
//  let a_a=3;
//  let $=10;
//  let myName=10;
//  let MyName=20;


// lert a=1+2+3;
// alert (a);

// let a=1;
// let b=2;
// let c=a+b;
// alert(c);

// let a=10;
// let b=2;
// alertc=a/b;
// alert (c);

// let a=8;
// let b=3;
// let c=a+b;
// let d=7;
// let result=c-d;
// alert(result);

// alert (2**2);
// alert(4**0.5);
// alert (2**10);

// let name='Aram';
// let surName='Avagyan';

// alert (name+'   '+surName)

// alert(name.length);
// alert(surName.length);


// let str='!!!';
// alert(str);



// let text='java';
// let text1='script';
// alert(text+text1);

// let a='Hello';
// let b='world';
// alert (a+' '+ b);

// console.log(b.length);
// console.log(a.length);


// let a=12;
// let b=12;

// console.log(a>b);
// console.log(true+1);
// console.log(false+1);

// console.log(A>a);
// console.log(a>z);

let divClick=document.getElementById('divClick');
  let count=0;

divClick.onclick=function(){ 
     count++;

if (count % 2 ){
  divClick.style.backgroundColor='blue';
  divClick.style.border='1px solid green';

}else if (count==2){
  divClick.style.backgroundColor='orange';
 divClick.style.border='none';

}else{
  divClick.style.opacity='0';
}
  
}

