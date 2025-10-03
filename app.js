
const Name=document.getElementById("name");
const Deposite=document.getElementById("deposite");
const createBtn=document.getElementById("create-btn");
const depositeBtn=document.getElementById("deposite-btn");
const withdraw=document.getElementById("withdraw");
const withdrawBtn=document.getElementById("withdraw-btn");
const Result=document.getElementById("Result");

let balance=0;

createBtn.addEventListener("click",function CreateAccount(){
    const username=Name.value;
    if(username===""){
        Result.textContent='please Enter Your name!'
        Result.style.color='red';
        return;
    } else{
        Result.textContent=`Hello Welcome ${username} to New Account`
        Result.style.color='green'
    }
}
)
depositeBtn.addEventListener("click", function DepositeMoney(){
    const deposite=Deposite.value.trim();
    if(deposite<=0){
        Result.textContent=`please enter a valid value`
        Result.style.color='red';
        return;
    } else{
        balance=+deposite;
        Result.textContent=`Your deposite is ${balance} $`
        Result.style.color='green'
    }
})

withdrawBtn.addEventListener("click",function WithdrawMoney(){
    const withdrawmoney= withdraw.value.trim();
    
    if(withdrawmoney<=0){
        Result.textContent=`sorry Your balance is 0`;
        Result.style.color='red'
        return;
    } else{
        const NewAmount=balance-=withdrawmoney;
        Result.textContent=`your withdraw is ${withdrawmoney} balance is ${NewAmount}`
        Result.style.color='green'
    }
})
