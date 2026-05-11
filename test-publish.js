import "dotenv/config";
import amqp from "amqplib";

const connection = await amqp.connect(process.env.RABBITMQ_SERVER);
const channel = await connection.createChannel();

await channel.assertQueue("export:notes", { durable: true });

channel.sendToQueue(
  "export:notes",
  Buffer.from(
    JSON.stringify({
      userId: "AHRcVB5tYskWLnKK",
      targetEmail: "viktor04074@gmail.com",
    }),
  ),
  { persistent: true },
);

console.log("Message sent to queue!");
setTimeout(() => connection.close(), 500);
