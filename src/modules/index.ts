import { Bootable } from 'untangled-web/boot';
import * as main from './main';

/**
 * Available modules.
 */
export default {
  main: main.App,
} as Record<string, Class<Bootable>>;
