var express = require("express");
var router = express.Router();
const Contact = require("../Module/Contact");
const nodemailer = require('nodemailer');





const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // Use `true` for port 465, `false` for all other ports
  auth: {
    user: "agravatamit845@gmail.com",
    pass: "xjzn avqd nqcn jtlf",
  },
});

// async..await is not allowed in global scope, must use a wrapper
async function main() {
  // send mail with defined transport object
  const info = await transporter.sendMail({
    from: "amitagrvat9577@gmail.com",
    to: "amitagrvat9577@gmail.com", // list of receivers
    subject: "Hello grow developer ✔", // Subject line
    text: "Grow developer", // plain text body
    html: "<b>aman</b>", // html body
  });

  console.log("Message sent: %s", info.messageId);
  // Message sent: <d786aa62-4e0a-070a-47ed-0b0666549519@ethereal.email>
}





// CONATCT


exports.AddUser = async function (req, res, next) {
	try {
		let data = await Contact.create(req.body);
		main(req.body.email)
		console.log(data);
		res.status(201).json({
			status: "success",
			message: "contact added successfully",
			data: data,
		});
		
		// console.log(data);
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};