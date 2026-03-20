import cron from 'node-cron';
import prisma from './prisma';
import { sendTaskReminderEmail } from './email';

// Ensure this only runs once per process
const globalForCron = globalThis as unknown as {
  __cronJobStarted: boolean | undefined;
};

export function startCron() {
  if (globalForCron.__cronJobStarted) return;
  globalForCron.__cronJobStarted = true;

  console.log('Task reminder cron job scheduled.');

  // Run every minute
  cron.schedule('* * * * *', async () => {
    try {
      const now = new Date();
      // Optimization limit to tasks due within next 35 minutes roughly
      const limitWindow = new Date(now.getTime() + 35 * 60000);

      const tasks = await prisma.task.findMany({
        where: {
          isCompleted: false,
          remindTime: {
            not: null,
            gte: now,
            lte: limitWindow,
          },
          OR: [
            { reminded30Mins: false },
            { reminded15Mins: false },
            { reminded5Mins: false },
          ],
        },
      });

      for (const task of tasks) {
        if (!task.remindTime) continue;

        const timeDiffMs = task.remindTime.getTime() - now.getTime();
        const minutesUntilDue = Math.ceil(timeDiffMs / 60000);

        // Send 30 min reminder
        if (!task.reminded30Mins && minutesUntilDue <= 30 && minutesUntilDue > 15) {
          await sendTaskReminderEmail(task.content, 30);
          await prisma.task.update({
            where: { id: task.id },
            data: { reminded30Mins: true },
          });
        }
        // Send 15 min reminder
        else if (!task.reminded15Mins && minutesUntilDue <= 15 && minutesUntilDue > 5) {
          await sendTaskReminderEmail(task.content, 15);
          await prisma.task.update({
            where: { id: task.id },
            data: { reminded15Mins: true, reminded30Mins: true }, // Mark 30 as true as well if we missed it
          });
        }
        // Send 5 min reminder
        else if (!task.reminded5Mins && minutesUntilDue <= 5 && minutesUntilDue >= 0) {
          await sendTaskReminderEmail(task.content, Math.max(0, minutesUntilDue));
          await prisma.task.update({
            where: { id: task.id },
            data: { reminded5Mins: true, reminded15Mins: true, reminded30Mins: true }, // Mark all previous as true
          });
        }
      }
    } catch (error) {
      console.error('Error running task reminder cron:', error);
    }
  });
}

// Automatically start when imported
startCron();