import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import db from "../models/index.js"
import sendmail from "../middlewares/sendmail.js"

const admin = {
    register: async (req, res) => {
        try {
            const { gmail, password, name } = req.body
            if (!gmail || !password || !name) {
                return res.json({ mes: 'Bạn Chưa Điền Đầy Đủ Thông Tin ', error: true })
            }
            const exitUser = await db.admin.findOne({
                where: { gmail: gmail }
            })
            if (exitUser) {
                return res.json({ mes: "Tên Đăng Nhập Đã Tồn Tại!", error: true })
            }
            const sagt = await bcrypt.genSalt(10)
            const hashpassword = await bcrypt.hash(password, sagt)
            const newUser = await db.admin.create({ name: name, gmail: gmail, password: hashpassword })
            return res.json({ mes: 'tạo tài khoảng thành công', data: newUser })
        } catch (error) {
            console.log(error);
            return res.status(404).json({ mes: "Lỗi ở register admin Controler Sever", err: true })
        }
    },
    generateAccessToken: (user) => {
        return jwt.sign(
            {
                id: user.id,
                role: user.role,
            },
            process.env.ACCSET_TOKEN,
            { expiresIn: "10s" }
        );
    },
    generateRefreshToken: (user) => {
        return jwt.sign(
            {
                id: user.id,
                role: user.role,
            },
            process.env.REFESTH_TOKEN,
            { expiresIn: "1h" }
        );
    },

    login: async (req, res) => {
        try {
            if (!req.body.gmail || !req.body.password) {
                return res.json({ mes: 'chưa điền đầy đủ thông tin' })
            }
            const exitUser = await db.admin.findOne({ where: { gmail: req.body.gmail } })
            if (!exitUser) {
                return res.json({ mes: "Tên đăng nhập hoặc gmail ko tồn tại!", error: true })
            }
            const isPassword = await bcrypt.compare(req.body.password, exitUser.password)
            if (!isPassword) {
                return res.json({ mes: 'Bạn đã nhập sai mật khẩu!', error: true })
            }
            const { password, ...data } = exitUser
            const accessToken = admin.generateAccessToken(exitUser);
            const refreshToken = admin.generateRefreshToken(exitUser);
            res.cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: true,
                sameSite: "lax",
                maxAge: 1000 * 60 * 60  //5h
            });
            res.json({
                data: data,
                mes: "Đăng nhập thành công.",
                token: accessToken
            })
        } catch (error) {
            console.log(error);
            return res.json({ mes: "Lỗi ở login admin Controler Sever", err: true })
        }
    },
    RefreshToken: async (req, res) => {
        const refreshToken = req.cookies.refreshToken
        if (refreshToken) {
            jwt.verify(req.cookies.refreshToken, process.env.REFESTH_TOKEN, (err, dataUser) => {
                if (err) {
                    console.log("error RefreshToken");
                    return res.status(403).json({ mes: "token refresh hết hạn log từ sever" })
                }
                if (dataUser.id) {
                    const newAccessToken = admin.generateAccessToken(dataUser);
                    return res.status(200).json(
                        newAccessToken
                    );
                }
            });
        } else {
            return res.status(401).json({ mes: " ko có token ở refresh", token: refreshToken });
        }

    },
    logOut: (req, res) => {
        res.clearCookie("refreshToken");
        res.status(200).json("Logged out successfully!");
    },
    chanePassword: async (req, res) => {
        try {
            const { gmail, password, newPassword } = req.body
            if (!gmail || !newPassword || !password) {
                return res.json({ mes: 'chưa điền đầy đủ thông tin', err: true })
            }
            const exitUser = await db.admin.findOne({ where: { gmail: gmail } })
            if (!exitUser) {
                return res.json({ mes: "Gmail Ko Tồn Tai", err: true })
            }
            const isPassword = await bcrypt.compare(password, exitUser.password)
            if (!isPassword) {
                return res.json({ mes: 'Sai Mật Khẩu', err: true })
            }
            const sagt = await bcrypt.genSalt(10)
            const hashpassword = await bcrypt.hash(newPassword, sagt)
            const newPass = await db.admin.update({ password: hashpassword }, {
                where: {
                    gmail: gmail,
                }, new: true
            })
            res.json({ mes: "Cập Nhật Mật Khẩu Thành Công", err: false })
        } catch (error) {
            console.log(error);
            return res.json({ mes: "Lỗi ở getOneNew Controler Sever", err: true })
        }
    },




}
export default admin