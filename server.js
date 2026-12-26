const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.urlencoded({extended:true}));
app.use(express.static(__dirname));

mongoose.connect('mongodb+srv://admin:student123@teerthtater.kxqghs1.mongodb.net/studentDB')

    .then(() => console.log('connected to MongoDB!'))
    .catch(err => console.error('MongoDB error',err));

const StudentSchema = new mongoose.Schema({
    name:String,
    course:String,
    email:String,
    age:Number
});
const Student = mongoose.model('Student',StudentSchema);

app.post('/add-student',async(req, res) =>{
    try{

        const newStudent = new Student({
            name: req.body.name,
            age: req.body.age,
            course: req.body.course,
            email: req.body.email
        });
        await newStudent.save();
        res.redirect('/');

    } catch (error){
        res.status(500).send('Error saving student.');
    }
});

app.get('/students', async (req,res)=>{
    const students = await Student.find();
    res.json(students);
});

app.delete('/delete-student/:id',async (req,res) =>{
    await Student.findByIdAndDelete(req.params.id);
    res.json({ success: true});
});

app.listen(3000,()=>{
    console.log('Server running at http://localhost:3000 ');
});