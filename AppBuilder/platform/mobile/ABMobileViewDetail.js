import ABMobileViewDetailCore from "../../core/mobile/ABMobileViewDetailCore";

export default class ABMobileViewDetail extends ABMobileViewDetailCore {
   warningsEval() {
      super.warningsEval();

      if (!this.settings.dataviewID) {
         this.warningsMessage("has no data source.");
         return;
      }

      const picked = (this.settings.fields || []).length;
      if (picked == 0) {
         this.warningsMessage("has no fields selected.");
      } else if (this.detailFields().length < picked) {
         this.warningsMessage("has fields that are not on the data source.");
      }
   }
}
