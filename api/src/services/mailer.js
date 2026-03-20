import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.ALERT_EMAIL_FROM,
    pass: process.env.ALERT_EMAIL_PASSWORD, // Gmail app password
  },
});

export async function sendPriceAlert(product, result) {
  const subject = `Price Alert: ${product.name} is $${result.price}`;
  const body = `
    ${product.name} dropped to $${result.price} on ${result.source}.

    Your target: $${product.targetPrice}
    Current price: $${result.price}
    ${result.url ? `\nView deal: ${result.url}` : ''}
  `.trim();

  await transporter.sendMail({
    from: process.env.ALERT_EMAIL_FROM,
    to: process.env.ALERT_EMAIL_TO,
    subject,
    text: body,
  });

  console.log(`Alert sent for ${product.name}`);
}
