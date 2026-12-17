'''
prob2:
create a function bank_transaction()
which accepts:
1.account holder(string)
2.balance
3.transaction_type(depodite/withdraw)
4.amount

use: default aruments,global variables'''


balance=1000
def bank_transaction():
    global balance
    balance=1000
 
   
deposit=int(input())
withdraw=int(input())

if deposit:
        balance+=deposit

elif withdraw:
        balance-=withdraw

        print("available balance is:",balance)

else:
        print("transaction failed")
