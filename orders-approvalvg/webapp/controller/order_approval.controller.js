sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("ibpaideployment.ordersapprovalvg.controller.order_approval", {
        
        onInit() {
            // You can initialize models here if needed
        },

        // Live search on table
        onSearch: function(oEvent) {
            var sQuery = oEvent.getParameter("newValue");
            var oTable = this.byId("deploymentOrderTable");
            var oBinding = oTable.getBinding("items");

            if (!oBinding) return;

            var aFilters = [];
            if (sQuery && sQuery.length > 0) {
                aFilters.push(new sap.ui.model.Filter({
                    filters: [
                        new sap.ui.model.Filter("orderNumber", sap.ui.model.FilterOperator.Contains, sQuery),
                        new sap.ui.model.Filter("mot", sap.ui.model.FilterOperator.Contains, sQuery),
                        new sap.ui.model.Filter("sourceLocation", sap.ui.model.FilterOperator.Contains, sQuery),
                        new sap.ui.model.Filter("destinationLocation", sap.ui.model.FilterOperator.Contains, sQuery)
                    ],
                    and: false
                }));
            }

            oBinding.filter(aFilters);
        },

        // Apply mass edit to selected rows
        onApplyMassEdit: function() {
            var oTable = this.byId("deploymentOrderTable");
            var aSelectedItems = oTable.getSelectedItems();

            if (aSelectedItems.length === 0) {
                MessageToast.show("Select at least one row to apply changes.");
                return;
            }

            var sApproveLoad = this.byId("massApproveSelect").getSelectedKey();
            var sReasonCode = this.byId("massReasonInput").getValue();

            aSelectedItems.forEach(function(oItem) {
                oItem.getCells()[8].setSelectedKey(sApproveLoad); // Approve Load column
                oItem.getCells()[9].setValue(sReasonCode);        // Reason Code column
            });

            MessageToast.show("Applied changes to selected rows.");
        },

        // Save all changes (for now, just show a message; integrate with OData later)
        onSave: function() {
            var oTable = this.byId("deploymentOrderTable");
            var aItems = oTable.getItems();

            var aDataToSave = aItems.map(function(oItem) {
                return {
                    orderNumber: oItem.getCells()[0].getText(),
                    mot: oItem.getCells()[1].getText(),
                    sourceLocation: oItem.getCells()[2].getText(),
                    destinationLocation: oItem.getCells()[3].getText(),
                    quantity: oItem.getCells()[4].getNumber(),
                    uom: oItem.getCells()[5].getText(),
                    startDate: oItem.getCells()[6].getText(),
                    endDate: oItem.getCells()[7].getText(),
                    approveLoad: oItem.getCells()[8].getSelectedKey(),
                    reasonCode: oItem.getCells()[9].getValue()
                };
            });

            console.log("Data to save:", aDataToSave);

            MessageToast.show("All changes saved successfully.");
        }
    });
});
