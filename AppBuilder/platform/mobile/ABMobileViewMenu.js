import ABMobileViewMenuCore from "../../core/mobile/ABMobileViewMenuCore";

export default class ABMobileViewMenu extends ABMobileViewMenuCore {
   warningsEval() {
      super.warningsEval();

      const buttons = this.buttons();
      if (buttons.length == 0) {
         this.warningsMessage("has no buttons.");
      }

      buttons.forEach((b) => {
         if (b.action != "page") return;
         if (!b.pageID) {
            this.warningsMessage(`button "${b.label}" has no page to open.`);
         } else if (!this.application.pageByID(b.pageID, true)) {
            this.warningsMessage(
               `button "${b.label}" references an unknown Page.`,
            );
         }
      });

      if (buttons.some((b) => b.useRule)) {
         if (!this.settings.dataviewID || !this.settings.ruleField) {
            this.warningsMessage(
               "has buttons that use the rule, but no rule data source or field.",
            );
         } else if (!this.ruleField()) {
            this.warningsMessage("rule field is not on the data source.");
         }
      }
   }
}
