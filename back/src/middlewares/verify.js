import jwt from "jsonwebtoken"


export const verifyToken = (req, res, next) => {
    //ACCESS TOKEN FROM HEADER, REFRESH TOKEN FROM COOKIE
    const accessToken = req.headers.token;
    if (accessToken) {
        jwt.verify(accessToken, process.env.ACCSET_TOKEN, (err, user) => {
            if (err) {
                return res.status(403).json({ mes: "Token hết hạn", err: true });
            } if (user) {
                req.user = user
                next();
            }
        });
    } else {
        res.status(401).json("chua co token");
    }
};


// const verifyTokenAndUserAuthorization = (req, res, next) => {
//     verifyToken(req, res, () => {
//         if (req.user.id === req.params.id || req.user.isAdmin) {
//             next();
//         } else {
//             res.status(403).json("You're not allowed to do that!");
//         }
//     });
// };

// const verifyTokenAndAdmin = (req, res, next) => {
//     verifyToken(req, res, () => {
//         if (req.user.isAdmin) {
//             next();
//         } else {
//             res.status(403).json("You're not allowed to do that!");
//         }
//     });
// };

