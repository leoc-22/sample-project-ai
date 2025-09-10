import { createApp } from 'src/app';
import { env } from 'src/config/env';
import { logger } from 'src/logger';

const app = createApp();

app.listen(env.PORT, () => {
  logger.info(`Server listening on http://localhost:${env.PORT}`);
});

