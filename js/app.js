// promises & call back hells:-

// let promise = new Promise((resolve,reject)=>{
//     console.log("i am a promise");
//     resolve("success");
// })

// function getData(dataId,getNextData){
//     return new Promise((resolve,reject)=>{
//       setTimeout(()=>{
//         console.log("data",dataId);
//         resolve("success");
//         if(getNextData){
//             getNextData();
//         }
//      },5000);
//     }); 
// }



// CALLBACK HELL:-

// getData(1,()=>{
//     console.log("getting data 1...");
//     getData(2,()=>{
//         console.log("getting data 2...");
//     })
// })


// .THEN .CATCH:-

// function asyncfunc1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("success");
//         },3000);
//     });
// }
// function asyncfunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data2");
//             resolve("success");
//         },3000);
//     });
// }

// console.log("fetching data 1..");
// let p1 =  asyncfunc1();
// p1.then((res)=>{
//     console.log(res);
//     console.log("fetching data 2..");
//     let p2 = asyncfunc2();
//     p2.then((res)=>{
//         console.log(res);
//     })
// });



// PROMISE CHAINING :-

// function getData(dataId){
//     return new Promise((resolve,reject)=>{
//       setTimeout(()=>{
//         console.log("data",dataId);
//         resolve("success");
       
//      },4000);
//     }); 
// }
// // getData(1).then((res)=>{
// //     console.log(res);
// //     getData(2).then((res)=>{
// //         console.log(res);
// //     });
// // });

// getData(1)
// .then((res)=>{
//     return getData(2);
// })
// .then((res)=>{
//     console.log("sucess");
// });


// ASYNC -AWAIT :-

function api(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("wheather data");
            resolve(200);
        },2000);
    })
}
async function getdata(){
    await api();
    await api();
}

function getData(dataId){
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        console.log("data",dataId);
        resolve("success");
       
     },4000);
    }); 
}
async function getalldata(){
    console.log("getting data 1...");
    await getData(1);
    console.log("getting data 2...");
    await getData(2);
    console.log("getting data 2...");
    await getData(3);
    console.log("success");
}