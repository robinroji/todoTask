
const express = require('express')
const User = require('../Model/userModel')

const Register = async (req,res)=>{
        console.log('the ',req.body)

         const newUser = await new User ({
            name:req.body.data.name,
            email:req.body.data.email,
            password:req.body.data.password
         })

         await newUser.save()
}

const Login = async (req, res) => {
        try {

            const findUser = await User.findOne({email:req.body.data.email})
            if(findUser){
                if(findUser.password==req.body.data.password){
                    console.log('res is working')
                   res.status(200).json({
                    success:true,
                    message:'User Found'
                   })
                }else{
                    console.log('res is not working')
                    res.status(401).json({
                        success:false,
                        message:'Authentication Error'
                    })
                }
            }else{
                res.status(500).json({
                    success:false,
                    message:'Internal Error'
                }) 
            }
            
        } catch (error) {
            console.log('The error is ',error)
        }
};





module.exports ={
    Register,
    Login
}