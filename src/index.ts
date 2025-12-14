import { Bootable, boot } from 'untangled-web/boot';
import { shutdown } from 'untangled-web/core/ioc';
import { parseArgs } from 'util';
import modules from '@/modules';

const { values } = parseArgs({
  args: Bun.argv,
  options: {
    module: {
      default: 'main',
      type: 'string',
    },
  },
  strict: false,
  allowPositionals: true,
});

const App: Class<Bootable> = modules[values.module as string];

if (App) {
  console.log(`Module '${values.module}' selected.`);
  boot(App);
} else {
  console.warn('No module specified. Stopped.');
  shutdown();
}
