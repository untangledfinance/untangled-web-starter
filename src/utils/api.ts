import { Untangled } from 'untangled-web/connectors/untangled';
import { asBean, beanOf } from 'untangled-web/core/ioc';

/**
 * Retrieves an {@link Untangled} bean, creates one if not exists.
 */
export function useBackend() {
  let instance = beanOf(Untangled, true);
  if (!instance) {
    instance = new (asBean<Untangled>(Untangled, Untangled.name))();
  }
  return instance;
}
