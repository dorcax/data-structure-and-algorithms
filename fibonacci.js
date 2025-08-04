// write a fibonnaci code 
// given a number  n,find the first n element of the fibonacci sequence 
// fibonacci of 2=[0,1]
// fibonacci of 8=[0,1,1,2,3,5,8,13]

function fibonacci(n){
// define a const for the fibonnaci of 2
const fibo =[0,1]
// loop through the n length 
for(let i=2; i<n;i++){
    // if i =2 then fibo[2] =fibo[2-1] +  fibo[2-2]
    fibo[i] =fibo[i-1] +fibo[i-2]
console.log(fibo[i])
}
return fibo
}

console.log(fibonacci(10))


// example 2
// given an n ,find the factorial of that integer
function factorial(n){
    let result =1
    for(let i=2;i<=n;i++){
        result =result*i 
        console.log(result)
        // console.log("the sum",i*i)


    }
    return result
}

console.log(factorial(4))

// example 3 prime number
function primeNumber(n){
    let result = 1
    for(let i=1;i <=n;i++){
        console.log(i)
        if(i %2==0){
            console.log(i)
        }else{
            console.log(i)
        }
        
    }
}

console.log(primeNumber(5))

