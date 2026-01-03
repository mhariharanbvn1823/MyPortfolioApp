sap.ui.define( ["sap/ui/core/mvc/Controller",
                "sap/ui/core/routing/History",
                "sap/ui/core/Fragment"
] ,
    function(controller,History,Fragment){

        return controller.extend("schneider.mm.products.controller.Controller1" ,{
            onInit : function(){
                this.router = this.getOwnerComponent().getRouter();
                // this.router.getRoute("detailSection").attachMatched(this.routerCall,this);

            },
            routerCall : function(oEvent){

                var sFruitId = oEvent.getParameter("arguments").fruitId;
                var sElementPath = "/fruits/" + sFruitId;
                this.getView().bindElement(sElementPath);
              //  debugger;
                // var vbb = oEvent.getParameter("views");
                // var oRouter = this.getView().byId("idAppCon").getPreviousPage();
                // var oView = oRouter.getViews();
                // var aItems = oView.byId("idList").getItems();
                // debugger;
                // if(aItems.length > sFruitId + 1){
                //     aItems[sFruitId].setSelected(true);
                // }
            },

            prevPage : function(){
                
                // var oAppView = this.getView().getParent();

                // oAppView.to("idView2");
                const oHistory = History.getInstance();
			    const sPreviousHash = oHistory.getPreviousHash();

                    if (sPreviousHash !== undefined) {
                        window.history.go(-1);
                    } else {
                        const oRouter = this.getOwnerComponent().getRouter();
                        oRouter.navTo("initialPage");
                    }
                    },
            changeColor :function(){

                var oView1 = this.getView().byId("idPage1");
                oView1.setBackgroundDesign("List");
            },
            that :this,
            sNewBtnname : null,
            onConfirm:function(oEvent){
                debugger;
                var sVal = oEvent.getParameter("value");
                this.sNewBtnName = sVal;
            },
            oBtnHlp : null,
            oContactMe : null,
            onSendMail:function(oEvent){
               debugger;
                var oDialogCont = oEvent.getSource().getParent().getParent().getContent(); // get content of SimpleForm 
                let sName = null , 
                    sMail = null,
                    sMessage = null,
                    oSform = null;
                oDialogCont.forEach((oContent) => {
                    if (oContent.sId.includes("idSform")){
                        oSform = oContent.getContent();
                    }
                });
                oSform.forEach((oContent) => {

                    if(oContent.sId.includes("idSname") ){
                        sName = oContent.getValue();
                    }
                    else if(oContent.sId.includes("idSmail")){
                        sMail = oContent.getValue();
                    }
                    else if(oContent.sId.includes("idSmsg")){
                        sMessage = oContent.getValue();
                    }
                    
                });
                console.log(sName + sMail + sMessage);
                sap.m.URLHelper.triggerEmail("mhariharanbvn12@gmail.com","Subject-Send Your Resume",sMessage);
                debugger;
                this.oContactMe.close();
            },
            closeContact:function(){
                this.oContactMe.close();
            },
            callDevelper:function(){
                debugger;
                sap.m.URLHelper.triggerTel("8825918648");
            },
            onPress:function(oEvent){
                debugger;
            //    var 
                var oClkBtn = oEvent.getSource();
                var sBtnText = oClkBtn.getText() ;
                if(sBtnText  === "Wanna Play with Me ⛹️ ?"){
                    debugger;
                    if(!this.oBtnHlp){
                        Fragment.load({
                        id:"idBtnHel",
                        type : "XML",
                     //   name : "schneider.mm.products.view.BtnHelp",
                        name : "schneider.mm.products.view.tic_tac_toc",
                        controller: this
                    }).then(
                        function(oFragment){
                           debugger;
                            this.oBtnHlp = oFragment;
                            // this.oBtnHlp.addContent(new sap.m.Input({
                            //           //  value : "{suggest}",
                            //             submit : this.onConfirm.bind(this)
                            //         }));
                            this.getView().addDependent(this.oBtnHlp);
                            this.oBtnHlp.open();
                        }.bind(this)
                    )
                        }else{
                              this.oBtnHlp.open();
                        }
                }else if(sBtnText  === "CONTACT"){
                    if(!this.oContactMe){
                    Fragment.load({
                        id : "idContact",
                        name : "schneider.mm.products.view.contactMe",
                        type : "XML",
                        controller : this
                    }).then(
                        function(oFragment){

                            this.oContactMe = oFragment;
                            this.oContactMe.open();

                        }.bind(this)
                    );
                }else{
                    this.oContactMe.open();
                }
                }else if( sBtnText  === "HOME" ){
                 var oRouter = this.getOwnerComponent().getRouter();
                 oRouter.navTo("detailSection",{
                    id: sBtnText,
                    layout:sap.f.LayoutType.OneColumn});
                }
                // else if( sBtnText  === "BLOG" ){
                //     sap.m.URLHelper.redirect("https://myfioridemoapps.netlify.app/", true);
                // }
                else{
                // var oParent = this.getView().getParent().getParent();
                // oParent.setLayout("TwoColumnsMidExpanded");
                 var oRouter = this.getOwnerComponent().getRouter();
                 oRouter.navTo("detailSection",{
                    id: sBtnText,
                    layout:sap.f.LayoutType.TwoColumnsMidExpanded});
                };
               

            },

            onEnd:function(oEvent){
                debugger;
                // var oMyList = this.getView().byId("idMyList");
                // oMyList.addItem(

                //     new sap.m.CustomListItem({
                //         content: new sap.m.Button({
                //                 text : this.sNewBtnName,
                //                 icon:"{page1>icon}" ,
                //                 width: "100%"
                //             })
                //     })  
                // );
                this.oBtnHlp.close();
                debugger;
            },
            getIndexs:function(oImgArr){
                // debugger;
                var aImgIdx = [];
                var i = 0.
                oImgArr.forEach( (oImg,i)=>{
                    if(oImg.getSrc() == "./utils/black_solid.png"){
                        aImgIdx.push(i);
                        i = i + 1;
                    }
                });
                var sArrLen = aImgIdx.length;
                var iInter = Math.random();
                let sVal = Math.floor( iInter*sArrLen);
                if(!aImgIdx[sVal]){
                    console.log(aImgIdx,sVal)
                }
                return aImgIdx[sVal];
            },
            // count : 1,
            userScore : 0,
            imagePress:function(oEvent){
                //debugger;
                var oDisImg =  "./utils/cross_imgage.png"
                var oImg = oEvent.getSource();
                var sPath = oImg.getBindingContext("page1").sPath;
                var oModel = this.getView().getModel("page1");
                var oPar = oImg.getParent();
                // if( this.count % 2 == 0 ){
                //     oDisImg = "./utils/white circle.jpg";
                // }
                oModel.setProperty(sPath+"/currimage" , oDisImg)
                                
                    
                if (this.validateGame(oPar)){
                    var sPath = "/ticTac/user";
                    //  if( this.count % 2 == 0 ){
                    //         sPath =  "/ticTac/computer";
                    //     }
                    var iVal = oModel.getProperty(sPath);
                    oModel.setProperty(sPath , parseInt(iVal)+1 )
                    this.doReset(oPar);
                    sap.m.MessageToast.show("Congrats , You Won the Game");
                    return;
                }
                // this.count+=1;
                //oImg.setSrc()
                // debugger;
                /*
                Now let the computer take random index , play his turn 
                */
                var oAllImgs = oPar.getItems();
                var sComputerIndex = this.getIndexs(oAllImgs);
                // var  = Math.random()*(aIndex.length);   // always bound :)
                // console.log(sComputerIndex);
                oAllImgs[sComputerIndex].setSrc("./utils/white circle.jpg");
                oModel.setProperty(sPath+"/currimage" , oDisImg)
                if (this.validateGame(oPar)){
                    var sPath = "/ticTac/user";
                    //  if( this.count % 2 == 0 ){
                    //         sPath =  "/ticTac/computer";
                    //     }
                    debugger;
                    iVal = oModel.getProperty("/ticTac/computer");
                    oModel.setProperty("/ticTac/computer", parseInt(iVal)+1 )
                    this.doReset(oPar);
                    sap.m.MessageToast.show("I Won , Better Luck Next Time");
                    return;
                }
            },
            cellEqual : function(oCells,x,y,z){

                let a = oCells[x-1].getSrc();
                let b = oCells[y-1].getSrc();
                let c = oCells[z-1].getSrc();

                return (a == b && b == c) && a!="./utils/black_solid.png";
            },
            validateGame : function(oPar){
                var oCells = oPar.getItems();
                /*
                row wise same - then current player win  -- 
                column wise same - then current player win -- 
                cross wise same (1,5,9) or (3,5,7) indexes , then current player same 
                    [1 2 3 
                     4 5 6
                     7 8 9]
                */
                let result =   this.cellEqual(oCells,1,2,3) || this.cellEqual(oCells,4,5,6) ||
                            this.cellEqual(oCells,7,8,9) ||
                            this.cellEqual(oCells,1,4,7) ||
                            this.cellEqual(oCells,2,5,8) ||
                            this.cellEqual(oCells,3,6,9) ||
                            this.cellEqual(oCells,1,5,9) ||
                            this.cellEqual(oCells,3,5,7);
              
                return result;
            },
            getIndex:function(oList,sSearchString){
                var oReturn = null;
                oList.forEach((oClass) => {
                    if(oClass.sId.includes(sSearchString)){
                        oReturn = oClass;
                    }
                })
                return oReturn;
            },
            onReset:function(oEvent){
                var oDContent = oEvent.getSource().getParent().getParent().getContent();
                var oGrid = this.getIndex(oDContent, "idGrid");
                if(oGrid){
                    oGrid.getItems().forEach( (oImgs) => {
                        oImgs.setSrc("./utils/black_solid.png");
                    })
                }
                debugger;
            },

            doReset:function(oImg){
                debugger;
                var oDContent = oImg.getParent().getContent();
                var oGrid = this.getIndex(oDContent, "idGrid");
                if(oGrid){
                    oGrid.getItems().forEach( (oImgs) => {
                        oImgs.setSrc("./utils/black_solid.png");
                    })
                }
                debugger;
            }

        });
    }
)