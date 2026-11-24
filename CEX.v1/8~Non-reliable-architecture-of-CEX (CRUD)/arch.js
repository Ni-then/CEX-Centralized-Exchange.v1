app.post("/order/:market",(req,res)=>{
    const userId = req.userId;
    const {price,qty,asset,side} = req.body;
    const market = req.params.market;

    const USDBalance = await db.USDBalance.find({userId})

    if(USDBalance>=price*qty){
        // matching enigine
        const orderBook = await db.orderBook.find({asset,market})
        filledQty,new_orderbook;
        // either its all process , or either its all fail, no partial success
        $transaction([
            db.USDBalance.decrease()
            db.stockBalance.update({})//ek user ka balance increase ho jayega
            db.stockBalance.update({})//dusre user ka balance decrease ho jayega
            db.orderBook.update({})
        ])
    }else{
        res.status(400).json({message:"Insufficient USD balance"})
    }
})

// problems with this archiecture
// its too slow , transactions , 


// Locking : for ex ek he user neh  2 req ek sath aa send kr di ki 1 sol at 100 meh buy krna hai toh , sbse phle balance check hoga r1 ka then it move to the next line
// then wo buy krega ( all logic )
// then balance reduce hoga , pr balance reduce hone seh phle hi , r2 bhe reach kr jayegi jismeh hmara exchange breach ho skta hai easily 
// Solution : locking