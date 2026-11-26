/**
 * dsh-almanac — shared constants & public type authority.
 */
export const PLUGIN = 'dsh-almanac'
export const VERSION = '0.0.1'

export interface HealthProbe {
  ok: true
  plugin: typeof PLUGIN
  version: string
}
