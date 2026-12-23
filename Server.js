const express =require ('express')
const cors=require ('cors')
const mongoose=require('mongoose')
const dotenv=require ('dotenv')
dotenv.config()
const dns=require('dns')
dns.setServers(['8.8.8.8','1.1.1.1'])
const app=express()
app.use(cors())
app.use(express.json())
app.listen(process.env.PORT,'0.0.0.0')
mongoose.connect(process.env.MONGO_URI)
.then(()=>{console.log("connected sucessfully")})
.catch(err=>console.log(err))

const addproSchema={
    productname:String,
    category:String,
    price:String,
    discountprice:String,
    offerpercentage:String,
    rating:Number,
    ratinggusers:Number,
    image:String,
    description:String,
    stock:String
}
const pro=mongoose.model('pro',addproSchema)
app.post("/handsubmit",(req,res)=>{
const prod=pro.create(req.body)
res.json({success:true})
})
app.get("/handsubmit",async (req,res)=>{
    const prod= await pro.find()
    res.send(prod)
})
app.get("/products/:category",async (req,res)=>{
    const prod= await pro.find({
        $or: [
            { category: { $regex: req.params.category, $options: "i" } },
            { productname: { $regex: req.params.category, $options: "i" } }
        ]
    })
    res.send(prod)
})

const orderSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    address: String,
    pincode: String,
    productname: String,
    price: String,
    image: String,
}, { timestamps: true })

const Order = mongoose.model('order', orderSchema)

app.post("/order", async (req, res) => {
    try {
        const newOrder = await Order.create(req.body)
        res.json({ success: true, data: newOrder })
    } catch (err) {
        res.status(500).json({ success: false, error: err.message })
    }
})