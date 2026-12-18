import type { SettingDefinitionItem } from 'obsidian';

import { PluginSettingsTabBase } from '@mnaoumov/obsidian-lib/plugin/plugin-settings-tab';

import type { PluginSettings } from './plugin-settings.ts';

/**
 * The settings tab is declarative: return one definition per row from `getSettingDefinitionItems()` and
 * Obsidian renders them. `bind` wires a component to a settings property in both directions, so there is
 * no read/write plumbing to maintain.
 */
export class PluginSettingsTab extends PluginSettingsTabBase<PluginSettings> {
  protected override getSettingDefinitionItems(): SettingDefinitionItem[] {
    return [
      this.settingEx({
        desc: 'Which table views fit their rows to their content. Obsidian saves Short as no row height at all, so the second choice also takes every view whose row height was never set; Medium, Tall and Extra tall keep fixed rows there. With the third, the row height of each view is the least height of its rows, and a row grows past it only when its content needs more.',
        name: 'Auto row height for',
        render: (setting) => {
          setting.addDropdown((dropdown) => {
            dropdown.addOptions({
              autoOnly: 'Views set to Auto',
              autoOrShort: 'Views set to Auto or Short',
              // eslint-disable-next-line perfectionist/sort-objects -- The dropdown lists the options in this order.
              allTables: 'Every table view, at least its row height'
            });
            this.bind({ propertyName: 'autoRowHeightScope', valueComponent: dropdown });
          });
        }
      }),
      this.settingEx({
        desc: 'The most rows a table may have and still fit its rows to their content. A table with more rows keeps fixed-height rows, because fitting renders every row at once.',
        name: 'Maximum rows',
        render: (setting) => {
          setting.addNumber(($number) => {
            $number.setMin(1);
            this.bind({ propertyName: 'maxRows', valueComponent: $number });
          });
        }
      })
    ];
  }
}
