import { CronJob } from "cron";
import logger from "#/configs/logger.js";
import { filesService } from "./files.js";

const jobs = CronJob.from({
  cronTime: "0 0 0 * * *",
  onTick: async () => {
    try {
      const dateBefore = new Date();
      dateBefore.setDate(dateBefore.getDate() - 60);

      const result = await filesService.deleteOlder(dateBefore);

      logger.info({ result }, "Cron job result!");
    } catch (err) {
      logger.error({ err }, "Cron job failed!");
    }
  },
  timeZone: "Asia/Kolkata",
});

export default jobs;
