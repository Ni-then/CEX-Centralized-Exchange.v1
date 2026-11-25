import {createClient} from "redis"
import dotenv from "dotenv"
dotenv.config()
const BALANCES = {

}
const ORDERBOOK = {

}
const client = await createClient({
    url:process.env.REDIS_URL
})
.on("error",(err)=>console.log("Redis client err",err))
.connect()

while(1){
    const response = await client.brPop("incoming-order",1);
    // rPop : right seh pop , mtlb if we dont use brPop so it will show use null infinte times , so in order to stop that we use brPop and we set the argument like 1 , 2 etc , like i set the argument 2 so aagr 2 second tk kuch nahi aaya tb he yeh null return krega aise nahi
    if(!response){
        continue;
    }
    console.log(response)
}