
import jwt from 'jsonwebtoken';

/**
 * 
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} 
 */

export const authMiddleware = async(req,res,next) => {
    try{
    //    const tokenHeader = req.header["authorization"];
      const tokenHeader =  req.get('Authorization');
       if(!tokenHeader){
        return next()
       }
       if(!tokenHeader.startsWith('Bearer')){
        return res.status(400).json({error:'Authorization Header must begin with Bearer'})
       }

       const token = tokenHeader.split(' ')[1];
       if(!token){
        return res.status(401).json({error:'You are not authorized', })
       }

       const decoded = jwt.verify(token,process.env.JWT_SECRET);
       req.user = decoded;
       return next()

    }catch(err){
      next()
    }
}

//  ensure user is authenticated to access resource

export const ensureAuthenticated = async(req,res,next) => {
    if(!req.user){
        return res.status(401).json({error:'You must be authenticated to access this resource'})
    }
    next()
}
