const express = require("express");
const cors = require("cors");
const mongoClient = require("mongodb").MongoClient;

const connectionString = "mongodb://127.0.0.1:27017";

const app = express();
app.use(cors());

// required for POST, PUT, DELETE
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.get('/', (req, res)=>{
    res.send("API - CRUD");
    res.end();
})

app.get('/products', (req, res)=>{
    mongoClient.connect(connectionString).then(clientObj=>{
         var database = clientObj.db('api-data');
         database.collection('products').find({}).toArray().then(documents=>{
              res.send(documents);
              res.end();
         })
    })
});

app.get('/product/:id', (req, res)=>{
   
      mongoClient.connect(connectionString).then(clientObj =>{

            var database = clientObj.db('api-data');
            database.collection('products').findOne({id:parseInt(req.params.id)}).then(document=>{
                 res.send(document);
                 res.end();
            });
      });
});

app.post('/add-product', (req, res)=>{
     var product = {
          id: parseInt(req.body.id),
          title: req.body.title,
          price: parseInt(req.body.price),
          stock: (req.body.stock==="true")?true:false
     }
     mongoClient.connect(connectionString).then(clientObj=>{
          var database = clientObj.db("api-data");
          database.collection('products').insertOne(product).then(()=>{
              res.redirect('/products');
          })
     })
});

app.put('/update-product/:id', (req, res)=>{
    var product = {
          id: parseInt(req.body.id),
          title: req.body.title,
          price: parseInt(req.body.price),
          stock: (req.body.stock==="true")?true:false
     }
     mongoClient.connect(connectionString).then(clientObj=>{
          var database = clientObj.db("api-data");
          database.collection('products').updateOne({id:parseInt(req.params.id)},{$set:product}).then(()=>{
             res.redirect('/products');
          })
     })
});

app.delete('/delete-product/:id', (req, res)=>{
    mongoClient.connect(connectionString).then(clientObj =>{

            var database = clientObj.db('api-data');
            database.collection('products').deleteOne({id:parseInt(req.params.id)})
            .then(()=>{
                 res.redirect('/products');
            });
      });
});

app.use((req, res)=>{
    res.status(404).write("Not Found");
    res.end();
});

app.listen(8080);
console.log(`Server Started : http://127.0.0.1:8080`);
