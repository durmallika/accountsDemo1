import { Component, OnInit } from '@angular/core';
import { AccountsDemo1 } from './model/accounts-demo1.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title = 'accountsDemo1';

acNo:number=0;
  actype:string="";
  balance:number=0;
  description:string="";
  //Creating ArrayList =new ArrayList<>()
  public accounts:AccountsDemo1[]=[];  

  public constructor(){

  }

  ngOnInit(): void {
     let ac1:AccountsDemo1=new AccountsDemo1(939393939,"Current",234324,"This new account");
     let ac2:AccountsDemo1=new AccountsDemo1(324324324,"Saving",1000,"This new account1");
     let ac3:AccountsDemo1=new AccountsDemo1(543544,"Checking",29292,"This new account2");
     let ac4:AccountsDemo1=new AccountsDemo1(9879789,"Family",2000,"This new account3");
     let ac5:AccountsDemo1=new AccountsDemo1(10000,"Not Okay",3000,"This old account3");
     this.accounts.push(ac1); //[0]
     this.accounts.push(ac2); //[1]
     this.accounts.push(ac3); //[2]
     this.accounts.push(ac4); //[3]
     this.accounts.push(ac5);
     
  }

  public createAccount():void {
    console.log("Ahahahah");
    let ac:AccountsDemo1=new AccountsDemo1(this.acNo,this.actype,this.balance,this.description);
    this.accounts.push(ac);
    this.acNo=0;
    this.actype="";
    this.balance=0;
    this.description="";
  }

  public cdelete(account:AccountsDemo1):void {
    console.log(account); 
    this.accounts=this.accounts.filter(ac=>ac.acNo!=account.acNo);
  }

}
