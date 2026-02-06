const exp = require("express");
const app = exp();

app.use(exp.json());

let arr=[
    {
        "id":1,
        "name":"Rocky Singh",
         age:20
    },
    {
        "id":2,
        "name":"Rohan Singh",
         age:23
    },
    {
        "id":3,
        "name":"Rohit Singh",
         age:25
    }
]

//// GET METHOD
app.get("/userData",(userRequest,userResponse)=>{
    userResponse.status(200).json(arr);
});

//// POST METHOD
app.post("/users",(userRequest,userResponse)=>{
    const newdata = userRequest.body;
    arr.push(newdata);
    userResponse.status(200).json({
        msg:"Data Added SuccessFully",
        data:newdata
    });
})

////PUT METHOD
app.put("/updatedata/:id",(userupdateRequest,userUpdateResponse)=>{
    const id = userupdateRequest.params.id;
    const {name,age} = userupdateRequest.body;
    const indexID = arr.findIndex(i=>i.id==id);
    if(indexID === -1){
        return userUpdateResponse.status(404).json({
            msg:"Data Update Not Successfully"
        });
    }
    arr[indexID].name=name;
    arr[indexID].age=age;
    userUpdateResponse.status(200).json({
        msg:"Data add Successfully",
        data:arr[indexID]
    });
})

////DELETE METHOD
app.delete("/deleteData/:id",(deleteRequest,deleteResponse)=>{
    const id = deleteRequest.params.id;
    const IndexId = arr.findIndex(i=>i.id==id);
    if(IndexId == -1){
        return deleteResponse.status(404).json({
            msg:"Data deleted not successfully"
        })
    }
    const deleteUser = arr.splice(IndexId,1);
    return deleteResponse.status(200).json({
        msg:"Data deleted Successfully",
        data:arr[deleteUser]
    })
})

app.listen(3000,()=>{
    console.log("Server is Running Successfully"); 
})