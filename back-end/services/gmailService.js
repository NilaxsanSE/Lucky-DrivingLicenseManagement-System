import nodemailer from "nodemailer";

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
    service: 'gmail', // or use SMTP settings
    auth: {
        user: process.env.GMAIL_ID,
        pass: process.env.GMAIL_APP_PASSWORD // Use App Password or OAuth2, not your Gmail password
    }
});


export const  sendGmail = async (to, subject, text) => {

    try{

        console.log(`Sending email To : ${to} ---- Subject : ${subject}`);

        const mailOptions = {
            from: process.env.GMAIL_ID,
            to,
            subject,
            text
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('Error sending email:', error);
            } else {
                console.log(`Email sent successfully! To : ${to}  ----  Subject : ${subject}`, info.response);
            }
        });

    }catch(err){
        console.error('Error sending email:', err);
    }

}

