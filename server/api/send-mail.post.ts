import nodemailer from "nodemailer";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();

  try {
    const body = await readBody(event);

    // Создаем транспорт для отправки почты
    const transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: Number(config.smtpPort),
      secure: true,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass,
      },
    });

    // Формируем содержимое письма
    const mailOptions = {
      from: config.smtpUser,
      to: config.mailTo,
      subject: "Новая заявка с сайта",
      html: `
        <h2>Новая заявка с сайта</h2>
        <p><strong>Имя:</strong> ${body.name}</p>
        <p><strong>Email:</strong> ${body.email}</p>
        <p><strong>Телефон:</strong> ${body.phone}</p>
        <p><strong>Сообщение:</strong> ${body.message}</p>
      `,
    };

    // Отправляем письмо
    await transporter.sendMail(mailOptions);

    return { success: true, message: "Письмо успешно отправлено" };
  } catch (error) {
    console.error("Ошибка при отправке письма:", error);
    return createError({
      statusCode: 500,
      message: "Ошибка при отправке письма",
    });
  }
});
