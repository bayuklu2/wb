import Users from "../models/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const createUser = async(req, res) => {
    const {username, password, confirmPassword, role} = req.body

    if(!username || !password || !confirmPassword || !role) {
        return res.status(400).json({msg: "All field must be required!"})
    }
    if(password != confirmPassword) {
        return res.status(400).json({msg: "Password must be match!"})
    }

    try {
        const checkDuplicaateUsers = await Users.findOne({
            where: {username: username}
        })
        if(checkDuplicaateUsers) {
            return res.status(409).json({msg: `Username with name ${username} is already taken!`})
        }
        
        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)
        
        await Users.create({
            username: username,
            password: hashPassword,
            role: role
        })

        res.status(200).json({msg: `Your ${role} account created successfully!`})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }
}

export const login = async(req, res) => {
    const {usernameReq, passwordReq} = req.body
    if(!usernameReq || !passwordReq) {
        return res.status(400).json({msg: "All field must be required!"})
    }

    try {
        const user = await Users.findOne({where: {username: usernameReq}})   
        if(!user) {
            return res.status(403).json({msg: "Username not found!"})
        }

        const result = await bcrypt.compare(passwordReq, user.password)
        if(!result) {
            return res.status(400).json({msg: "Wrong password!"})
        }

        const userId = user.id
        const userUsername = user.username
        const userRole = user.role

        const accessToken = jwt.sign({userId, userUsername, userRole}, process.env.ACCESS_TOKEN_SECRET, {expiresIn: "20s"})
        const refreshToken = jwt.sign({userId, userUsername, userRole}, process.env.REFRESH_TOKEN_SECRET, {expiresIn: "1d"})

        await Users.update({refreshToken: refreshToken}, {where: {id: userId}})
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            path: "/",
            maxAge: 24 * 60 * 60 * 1000,
        })

        res.json({accessToken, userRole})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }   
}

export const logout = async(req, res) => {
    const {refreshToken} = req.cookies
    if(!refreshToken) {
        return res.status(401).json({msg: "No Refresh Token Provided!", token: refreshToken})
    }

    try {
     const user = await Users.findOne({where: {refreshToken: refreshToken}})   
     if(!user) {
        return res.status(204)
     }

     const userId = user.id
     await Users.update({refreshToken: null}, {where: {id: userId}})

     res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: true,
        sameSite: 'none'
     }).status(200).json({msg: "Logout Successfuly!"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }
}