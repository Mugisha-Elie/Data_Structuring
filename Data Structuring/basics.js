class bankAccount{
    constructor(names,address,nationalId,phone){

        this.names = names;
        this.address = address;
        this.nationalId = nationalId;
        this.phone = phone;
        this.balance = 500;

    }

    checkBalance(){
        console.log(`Hello ${this.names}, Your bank account balance is ${this.balance}`);
    }

    withdrawCash(money){
        if(money > this.balance){
            console.log(`Hello ${this.names} the amount you entered surpases ypur balance`);
        }else if(money<=0){
            console.log(`Hello ${this.names} the amount you enterd is insufficient`)
        }else{
            this.balance = this.balance - money;
            console.log(`You have withdrawn ${money} successfully from your account your new balance is ${this.balance}`);
        }

    }

    depositCash(money){
        if(money <= 0){
            console.log(`Hello ${this.names}, you can only deposit from $1 or above `)
        }else{
            this.balance = this.balance + money;
            console.log(`You have successfully deposited $${money} your new balance is $${this.balance}`)
        }

    }

    loan(age,amount){
        if(age<18){
            console.log(`Hello ${this.names} you are not eligible for a loan`)
        }else if(amount > this.balance/2){
            console.log(`Hello ${this.names} you are not eligible for a loan please deposit more on your account`)

        }else if(amount <= 0 ){
            console.log(`Hello ${this.names} you entered an insufficient amount`)
        }else{
            this.balance += amount
            console.log(`Hello${this.names} we have loaned you ${amount} your new balance is ${this.balance}`)
        }
    }

  


    }




const user1 = new bankAccount("John Doe","KK 509 st","1200012367895435","+250788811341");
user1.checkBalance();
user1.depositCash(100000);
user1.withdrawCash(7823400);
user1.loan(17,15000);
user1.loan(18,20000);
