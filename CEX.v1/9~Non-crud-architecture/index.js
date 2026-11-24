const users = fs.readFileSync("users.txt","utf-8")||[];
app.post("/signup", (req, res) => {
  const { username, password } = req.body;
  users.push({username,password});
})
// aagr ctrl +  c  krke server exist kro ge then to ho jayega , pr aagr machine ya server he crash kr geya then so dont really sure ki yeh hook call hoga
setInterval(()=>{
    fs.writeFileSync("users.txt",JSON.stringify(users))
},1*1000)
// pr yaha pr bhe maximum 1 second ka data loose ho skta hai , 
// what if machine get corrupted : run on other server also
process.beforeExist = () =>{
    fs.writeFileSync("users.txt",JSON.stringify)
}
