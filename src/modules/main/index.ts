import { Boot, Bootable } from 'untangled-web/boot';
import { DevController } from 'untangled-web/boot/_dev';
import bootLoaders from 'untangled-web/boot/loaders';
import { Application, Module } from 'untangled-web/core/http';
import { Log, Logger } from 'untangled-web/core/logging';
import { EXTERNAL_CONFIG_FILES, overrideConfigs } from '@/configs';

@Auto
@Boot(
  bootLoaders.config({
    externalConfigFiles: EXTERNAL_CONFIG_FILES,
    overrideConfigs,
  }),
  bootLoaders.bean({
    cache: true,
    database: {
      // mongo: true, // Uncomment it if you're using MongoDB
    },
    safeExit: true,
  })
)
@Log
@Module({
  controllers: [DevController],
})
export class App extends Application implements Bootable {
  private readonly logger: Logger;

  async main() {
    this.cors('*')
      .on('started', ({ app }: { app: { host: string; port: number } }) =>
        this.logger.info('Started', app)
      )
      .on('stopped', () => this.logger.info('Stopped'))
      .request('*', async () => new Response('Hello!'))
      .start({
        host: Configs.app.host,
        port: Configs.app.port,
      });
  }
}
