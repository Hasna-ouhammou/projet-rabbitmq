const EmpruntModel = require('../models/Emprunt');

exports.getAllEmprunts=(req,res)=>{
    EmpruntModel.find({},(err,emprunts)=>{
        if(err){
            res.status(500).send({message:err.message});
        }
        res.status(200).send(emprunts);
    });
}

exports.getEmpruntByCin=(req,res)=>{
    const cin=req.params.cin;
    EmpruntModel.find({Cin:cin},(err,emprunts)=>{
        if(err){
            res.status(500).send({message:err.message});
        }
        res.status(200).send(emprunts);
    });
}


exports.getEmpruntByCode=(req,res)=>{
    const code=req.params.code;
    EmpruntModel.find({NumLivre:code},(err,emprunts)=>{
        if(err){
            res.status(500).send({message:err.message});
        }
        res.status(200).send(emprunts);
    });
}
exports.getEmpruntByNum=(req,res)=>{
    const num=req.params.num;
    EmpruntModel.find({NumEmprunt:num},(err,emprunts)=>{
        if(err){
            res.status(500).send({message:err.message});
        }
        res.status(200).send(emprunts);
    });
}

// create, update, delete

exports.createEmprunt=(req,res)=>{
    const emprunt=new EmpruntModel({
        NumEmprunt:req.body.NumEmprunt,
        Cin:req.body.Cin,   
        NumLivre:req.body.NumLivre,
        Date:req.body.Date
    });
    emprunt.save((err,emprunt)=>{
        if(err){
            res.status(500).send({message:err.message});
        }
        res.status(200).send(emprunt);
    });
}

exports.updateEmprunt=(req,res)=>{
    const num=req.params.num;
    EmpruntModel.findOneAndUpdate({
        NumEmprunt:num
    },req.body,{new:true},(err,emprunt)=>{
        if(err){
            res.status(500).send({message:err.message});
        }
        res.status(200).send(emprunt);
    });
}

exports.deleteEmprunt=(req,res)=>{
    const num=req.params.num;
    EmpruntModel.findOneAndDelete({
        NumEmprunt:num
    },(err,emprunt)=>{
        if(err){
            res.status(500).send({message:err.message});
        }
        res.status(200).send(emprunt);
    });
}
