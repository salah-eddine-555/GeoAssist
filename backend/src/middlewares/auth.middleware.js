import jwt from 'jsonwebtoken';


export const verifyToken = (req, res, next) => {

    try {
     
        const token = req.cookies?.accessToken;
        // console.log(token); return ;
       
        if (!token) {
            consolel.log("1");
            return res.json("token not found");
        }

        const valideToekn = jwt.verify(token, process.env.JWT_SECRET);

        // console.log("Token verified successfully");
        req.user = valideToekn;
        next()

    } catch (err) {
            // console.log("JWT error name:", err.name);
            // console.log("JWT error message:", err.message);
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token expired'
            });
        }

        if (err.name === 'JsonWebTokenError') {
            return res.status(401).json({
                success: false,
                message: 'Invalid token'
            });
        }

        res.status(500).json({
            success: false,
            message: err
        })
    }
}

export const isClient = (req, res, next) => {
 
    try {
        const { role } = req.user;
       
        if (role === 'client') {
            next();
        } else {
            return res.status(403).json({
                sucess: false,
                message: 'not authorized '
            });
        }
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err
        })
    }
}


export const isTechnicien = async(req, res, next) => {
 
    try {
     
        const { role } = req.user
      
        if (role === 'technicien') {
            console.log('1');
            next();
        } else {
            console.log('3');
            return res.status(403).json({
                succes: false,
                message: 'not authorized user'
            })
        }
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err
        })
    }
}