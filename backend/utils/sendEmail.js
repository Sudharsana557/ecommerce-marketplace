const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  try {
    // Generate test SMTP service account from ethereal.email
    let testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: testAccount.user, // generated ethereal user
        pass: testAccount.pass  // generated ethereal password
      }
    });

    const message = {
      from: `${process.env.FROM_NAME || 'e-com Marketplace'} <${process.env.FROM_EMAIL || 'noreply@ecomm.test'}>`,
      to: options.email,
      subject: options.subject,
      html: options.html
    };

    const info = await transporter.sendMail(message);

    const previewUrl = nodemailer.getTestMessageUrl(info);
    
    // We intentionally DO NOT console.log the email link in CMD anymore
    // It will be sent to the frontend to integrate directly with the browser.
    
    return previewUrl;
  } catch (error) {
    console.error('Error sending email:', error);
    return null;
  }
};

module.exports = sendEmail;
