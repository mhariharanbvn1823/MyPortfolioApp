sap.ui.define( ["sap/ui/core/mvc/Controller",
                "sap/m/MessageBox",
                "sap/m/MessageToast",
                "sap/ui/model/Filter",
                "sap/ui/model/FilterOperator",
                 "sap/ui/core/routing/History"] ,
    function(controller,MessageBox,MessageToast,Filter,FilterOperator,History){

        return controller.extend("schneider.mm.products.controller.Controller2" ,{

            onInit :function(){

                this.oRouter = this.getOwnerComponent().getRouter();
                this.oRouter.getRoute("initialPage").attachMatched(this.routerCall,this);
                this.oRouter.getRoute("detailSection").attachMatched(this.routerCall1,this);
            },
            onSendEmailPress:function(){
                debugger;
                sap.m.URLHelper.triggerEmail(
                  "mhariharanbvn@gmail.com",
                   "Send me the Resume",
                "Please draft the Body..",
                "mhariharanbvn@gmail.com"
                );
            },
            routerCall:function(oEvent){
                // var oList = this.getView().byId("idList");
                // var oItems = oList.getItems();
                // var oURLHistory = History.getInstance();
                // oURLHistory.getPreviousHash();
                // debugger;
            },
            routerCall1:function(oEvent){
                debugger;
                var sLayout = oEvent.getParameters().arguments.layout;
                var oParent = this.getView().getParent().getParent();
                var oMod = this.getView().getModel("page1");
                oMod.setProperty("/emptyView/showPDF" , false);
                oMod.setProperty("/emptyView/showMSG" , true);
                if(oEvent.getParameter("arguments").id == "RESUME"){
                    oMod.setProperty("/emptyView/showPDF" , true);
                    oMod.setProperty("/emptyView/showMSG" , false);
                };

                if(oEvent.getParameter("arguments").id == "SERVICE" ||
                  oEvent.getParameter("arguments").id == "BLOG" ||
                 oEvent.getParameter("arguments").id == "RESUME" ){
                    var oMidPages = oParent.getMidColumnPages();
                    for(let i=0;i<2;i++){
                        if(oMidPages[i].sId.includes("idView2")){
                            oParent.removeMidColumnPage(i);
                        }
                    }
                    
                }
                 oParent.setLayout(sLayout);
                // var sFruitId = oEvent.getParameter("arguments").fruitId;
                // // var sElementPath = "/fruits/" + sFruitId;
                // var oListItem = this.getView().byId("idList").getItems()[sFruitId];
                // oListItem.setSelected(true);
            },
            goBack : function(){

                var oAppView = this.getView().getParent();
                oAppView.to("idView1");
            },
            getFeedBack : function(){
                MessageBox.confirm("how is my demo app",{
                    title : "Feeback",
                    onClose : function(oAction){
                        if(oAction === "OK"){
                            MessageToast.show("Thank you for your Feedback");
                        }
                    }
                });
            },
            fileDownload : function(){

              //  sap.ui.require(["sap/ui/core/util/File"],
                //                function(File){
                        
                  //  File.save("hello","harifile","txt");
                //});
                window.open("./controller/Controller2.controller.js")

            },
            onUserType : function(oEvent){
                var sText = oEvent.getParameter("query");
                var oFilter = new Filter({
                    path:"name",
                    operator :FilterOperator.Contains,
                    value1 : sText
                });

                var oMyList = this.getView().byId("idList");
                oMyList.getBinding("items").filter(oFilter);
                
            },
            liveChange : function(oEvent){
                var sText = oEvent.getParameter("newValue");
                var oFilter = new Filter({
                    path:"name",
                    operator :FilterOperator.Contains,
                    value1 : sText
                });

                var oMyList = this.getView().byId("idList");
                oMyList.getBinding("items").filter(oFilter);
            },
            deleteAll:function(oEvent){
                var oList = this.getView().byId("idList");
                oList.removeAllItems();

            },

            itemClick : function(oEvent){
              //  debugger;
                var oItem = oEvent.getParameter("listItem");
                var sPath = oItem.getBindingContextPath();
                console.log(sPath);
                this.oRouter.navTo("detailSection",{
                    fruitId : sPath[sPath.length-1]
                });
            //     var sBindPath = oItem.getBindingContext().sPath;
            //     var oDetailPage = this.getView().getParent().getParent().getDetailPage("idView1");
            //    // var oPage1 = oParent.getPage("idView1");
            //     oDetailPage.bindElement(sBindPath);
            //     this.getView().getParent().getParent().toDetail("idView1");

                //oParent.to("idView1");  .getDetailPage("oView1")
            },

            letsPlay:function(oEvent){
                // MessageToast.show("Lets play some game - Just click + button in Master Page ")
                // console.log("super, Hari");
                // debugger;
            },
            openProjectApp:function(oEvent){
                debugger;
                let sLink = oEvent.getSource().getLinkHref();
                sap.m.URLHelper.redirect(sLink,true);
            },

            oF4helpConfirm : function(oEvent){
                    debugger;
                    var oListSelect = oEvent.getParameter("selectedItems");
                    oListSelect.forEach( (oItem) =>{
                       var sTokenText =  oItem.getLabel();
                        if(this.oMultiInput){
                            this.oMultiInput.addToken(  
                                new sap.m.Token({
                                         text : sTokenText
                                        })
                        );
                        }
            
                    })

            },
            oMultiInput : null,
            onShowSkill : function(oEvent){
                this.oMultiInput = oEvent.getSource();
                var oF4Help = new sap.m.SelectDialog({
                    contentHeight : "500px",
                    contentWidth : "500px",
                    multiSelect : true,
                    title   : "Relevant Skills",
                    confirm : this.oF4helpConfirm.bind(this)
                });
                // debugger;
                // var oModel = this.getView().getModel("page1");
                // this.getView().setModel(oModel);
                var oTemplate = new sap.m.DisplayListItem({
                                        label : "{page1>label}",
                                       value : "{page1>value}"
                                    });
                oF4Help.bindAggregation("items" , {
                    path : "page1>/skillF4Help",
                    template : oTemplate
                });
                this.getView().addDependent(oF4Help);

                // oF4Help.bindItems("page1>/skillF4Help",oTemplate);
            
                oF4Help.open();
            }

        });
    }
)