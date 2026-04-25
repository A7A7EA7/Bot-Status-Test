import { startBot } from "./bot";
import { logger } from "./lib/logger";

startBot().catch((err) => {
  logger.error({ err }, "Bot failed to start");
  process.exit(1);
});
