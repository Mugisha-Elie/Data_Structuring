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
            console.log(`Hello ${name}, you can only deposit from $1 or above `)
        }else{
            this.balance = this.balance + money;
            console.log(`You have successfully deposited $${money} your new balance is $${this.balance}`)
        }

    }

  


    }




const user1 = new bankAccount("John Doe","KK 509 st","1200012367895435","+250788811341");
user1.checkBalance();
user1.depositCash(100000);
user1.withdrawCash(7823400);
