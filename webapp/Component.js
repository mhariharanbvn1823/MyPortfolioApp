sap.ui.define( ["sap/ui/core/UIComponent"] , 
        function(UIComponent){
            return UIComponent.extend("schneider.mm.products.Component" ,{
                metadata : {
                    manifest : "json"
                },
                init : function(){

                    UIComponent.prototype.init.apply(this);

                    this.getRouter().initialize();

                },
               // createContent : function(){

                    // var oView = new sap.ui.view({
                    //     id : "idAppView",
                    //     viewName : "schneider.mm.products.view.App",
                    //     type : "XML"
                    // });

                    // var oView1 = new sap.ui.view({
                    //     id : "idView1",
                    //     viewName : "schneider.mm.products.view.View1",
                    //     type : "XML"
                    // });

                    // var oView2 = new sap.ui.view({
                    //     id : "idView2",
                    //     viewName : "schneider.mm.products.view.View2",
                    //     type : "XML"
                    // });

                    // var oEmpty = new sap.ui.view({
                    //     id : "idEmpty",
                    //     viewName : "schneider.mm.products.view.Empty",
                    //     type : "XML"
                    // });

                    // var oAppCon = oView.byId("idAppCon");

                    // oAppCon.addMasterPage(oView2);
                    // oAppCon.addDetailPage(oEmpty);
                    // oAppCon.addDetailPage(oView1);

                    // return oView;

              //  },
                destroy : function(){}
            });
        }
)