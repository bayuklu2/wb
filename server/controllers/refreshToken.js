import Users from "../models/userModel.js";
import jwt from "jsonwebtoken";

export const refreshToken = async(req, res) => {
    try {
     const {refreshToken} = req.cookies
     if(refreshToken == undefined) {
        return res.status(401).json({msg: "refreshToken not found!"})
     }

     const user = await Users.findOne({where: {refreshToken: refreshToken}})
     if(!user) {
        return res.status(403)
     }

     jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
        if(err){
            return res.status(403)
        }
        
        const userId = user.id
        const userUsername = user.username
        const userRole = user.role
        const accessToken = jwt.sign({userId, userUsername, userRole}, process.env.ACCESS_TOKEN_SECRET, {expiresIn: "20s"})

        res.json({accessToken})

     })
    } catch (error) {
        console.log(error);
        res.status(500).json({msg: 'Internal Server Error!'});
    }
}