import express from 'express';
import cors from "cors";
import mongoose from 'mongoose';
import dotenv from "dotenv";
  
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000


app.use(cors(
     { origin: "http://localhost:3000" }
));
app.use(express.json());

//Define the model
const quoteSchema = new mongoose.Schema({
     quote: {
          type: String,
          required: true,
          trim: true,
          minlength: 1
     }
},{ timestamps: true });
//create a model in the mangoose the model name should be in a pascalcase(i,e starts with captital letter)
const Quote = mongoose.model("Quote",quoteSchema);
//test API
app.get("/", (req, res) => {
     res.send({qoute:"Welcome to Quotes API"})
})

//GET all quotes
app.get("/api/quotes", async (req, res) => {
     try {
          const quotes = await Quote.find().sort({createdAt:-1});
          res.json(quotes);
     }
     catch (error) {
          res.status(500).json({ error: "Failed to fetch the quotes" })
     }
});

//POST a new quotes
app.post("/api/quotes", async (req, res) => {
     try {
          const { quote } = req.body;
          if (!quote || !quote.trim()) {
               return res.status(400).json({ error: "Text is Required" });
          }
          const newQuote = await Quote.create({ quote: quote.trim() });
          res.status(201).json({ message: "Quote is created successfully", newQuote });

     }
     catch (error) {
          res.status(500).json({ error: "Failed to create a quote " })
     }
});

//PUT for update a existing quotes
app.put("/api/quotes/:id", async (req, res) => {
     try {
          console.log("request ID",req.params)
          const { id } = req.params;
          const { quote } = req.body;

          if (!mongoose.Types.ObjectId.isValid(id)) {
              return res.status(400).json({ error: "Invalid quote ID" });  
          }
          if (!quote || !quote  .trim()) {
               return res.status(400).json({ error: "Text is Required" });
          }
          const updated = await Quote.findByIdAndUpdate(id,
               {quote: quote.trim()},{new:true})
          if (!updated) {
               return res.status(404).json({error:"Quote not found"})
          }
          res.json(updated);
     }
     catch (error) {
          res.status(500).json({ error: "Failed to create a quote " })
     }
});

//DELETE  quotes based on id
app.delete("/api/quotes/:id", async (req, res) => {
     try {
          console.log("request ID",req.params)
          const { id } = req.params;

          if (!mongoose.Types.ObjectId.isValid(id)) {
              return res.status(400).json({ error: "Invalid quote ID" });  
          }
          
          const deleted = await Quote.findByIdAndDelete(id)
          if (!deleted) {
               return res.status(404).json({error:"Quote not found"})
          }
          res.status(204).json({message:"Quote Deleted Successfully"}).end();
     }
     catch (error) {
          res.status(500).json({ error: "Failed to create a quote " })
     }
});

//Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
     .then(() => console.log("MongoDB Connected Successfully"))
     .catch((err) => {
          console.error(`MongoDB Connection error: ${err.message}`);
          process.exit(1);
     });

      
app.listen(PORT, () => {
     console.log(`Server is running on http://localhost:${PORT}`)
});