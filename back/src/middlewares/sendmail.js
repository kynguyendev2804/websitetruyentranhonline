import nodemailer from "nodemailer"
import { Transporter } from "nodemailer"
const sendmail = async ({ to, url, text }) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.PASSWORD_GMAIL,
        },
        tls: { rejectUnauthorized: false }
    })
    const mailOption = {
        from: process.env.GMAIL_USER,
        to,
        subject: "DocManhwa - VN ✔",
        html: `<a href=${url}>verify</a>`

    }
    const result = await transporter.sendMail(mailOption)
    return result
}
export default sendmail
