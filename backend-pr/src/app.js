const express = require("express");
const noteModel = require("./models/note.model")

const app = express();
// middleware use nhi krenge to req.body m data nhi aaega
app.use(express.json())

// const notes=[]

// // title description
// app.post('/notes',(req,res)=>{
//     notes.push(req.body)

//     res.status(201).json({
//         message:"note created successfully"
//     })

// })
// // get
// app.get('/notes',(req,res)=>{
//     res.status(200).json({
//         message:"notes fetced successfully",
//         notes:notes
//     })
// })
// // delete /notes/5
// app.delete('/notes/:index',(req,res)=>{
//      const index=  req.params.index;
//      delete notes[index]
//      res.status(200).json({
//         message:"nodes delted successfully"
//      })
// })
// app.patch('/notes/:index',(req,res)=>{
//     const index = req.params.index
//     const description = req.body.description
     
//     notes[index].description= description

//     res.status(200).json({
//         message:"notes updated successfully"
//     })
// })

app.post('/notes',async (req,res)=>{
    const data = req.body
    await noteModel.create({
        title : data.title,
        description : data.description
    })

    res.status(201).json({
        message:"note created successfully"
    })

})
app.get('/notes',async(req,res)=>{
    const notes = await noteModel.find()
    res.status(200).json({
        message:"notes fetced successfully",
        notes:notes
        
    })
})

app.delete("/notes/:id",async(req,res)=>{
     const id =  req.params.id
     await noteModel.findOneAndDelete({
        _id: id
     })

     res.status(200).json({
        message:"nodes delted successfully"
     })
})
app.patch('/notes/:id',async(req,res)=>{
    const id = req.params.id
    const description = req.body.description
     
    await noteModel.findOneAndUpdate(
        {_id:id},
        {description:description}
    )

    res.status(200).json({
        message:"notes updated successfully"
    })
})

module.exports = app;
