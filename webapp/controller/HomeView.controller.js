sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
	"sap/m/MessageToast",
    "sap/ui/model/type/Date",
    "sap/ui/core/format/DateFormat",
	"zui5demo/utils/MyModule"

],
function (Controller, MessageBox, MessageToast, Date1, DateFormat, MyModule) {
    "use strict";

    return Controller.extend("zui5demo.controller.HomeView", {
        onInit: function () {

			/*
			console.log("Test Me on 20Aug2025");
			var oModel = new sap.ui.model.json.JSONModel({				
				currentDate: new Date()
			});
			this.getView().setModel(oModel, "viewModel"); 
			*/
			// Access a value from the module
			console.log(MyModule.anotherValue); 

			// Call a function from the module
			var result = MyModule.myCustomFunction("Data to process");
			//MessageBox.show(result);

        },

		onpressTest : function(){

			debugger;
			console.log("Debug 1111 >>>  ");			
			var stringArray = ["apple", "banana", "cherry"];
    		stringArray.forEach((element) => {
        	console.log(element); // `element` directly represents each string
  			  });

		},


        onpressDemo : function(){
            debugger;
          
			var sInputDate = "Mar 08, 2025";
			// 1. Create a DateFormat instance to parse the input string
			var oInputDateFormat = sap.ui.core.format.DateFormat.getDateInstance({
				pattern: "MMM dd, yyyy" // Note: Use 'yyyy' for year, not 'YYYY'
			});			
			// Parse the input string into a JavaScript Date object
			var oDate = oInputDateFormat.parse(sInputDate);
			
			// 2. Create a DateFormat instance to format to the desired output
			var oOutputDateFormat = sap.ui.core.format.DateFormat.getDateInstance({
				pattern: "yyyyMMdd"
			});
			
			// Format the Date object to the target string format
			var sOutputDate = oOutputDateFormat.format(oDate);
			
			// sOutputDate will now contain "20250308"
			console.log(sOutputDate);

        },
		pressCheck : function ()
		{

			var oCheckBox = this.getView().byId("idChkEmail");
            var bIsChecked = oCheckBox.getSelected();

            if (bIsChecked) {
                MessageToast.show("The checkbox is currently checked.");
            } else {
                MessageToast.show("The checkbox is currently unchecked.");
            }

		},


		pressSetDate : function(){
			
			debugger;

			// Get the current date
			var oCurrentDate = new Date();			
			var oPreviousDate = new Date();

			// Subtract one month
			oPreviousDate.setMonth(oPreviousDate.getMonth() - 1);

			
			// Get a reference to your DatePicker control
			var oFromDatePicker = this.getView().byId("idFromDate"); // Replace "yourDatePickerId" with the actual ID
			var oToDatePicker = this.getView().byId("idToDate"); 
			// Set the dateValue property
			if (oFromDatePicker) {
				oFromDatePicker.setDateValue(oPreviousDate);
			}
			if (oToDatePicker) {
				oToDatePicker.setDateValue(oCurrentDate);
			}

			/*
			var oModel = new sap.ui.model.json.JSONModel({
					currentDate: new Date()
				});
			this.getView().setModel(oModel, "viewModel"); 

				*/





			


		},

        onSearchBtn : function(){

            debugger;
			var that =this;
			var objView = this.getView();
			var ProdCateg = objView.byId("idProdCatg").getSelectedKeys();
			var fromDate  = objView.byId("idFromDate").getValue();

			var oDateFormat = sap.ui.core.format.DateFormat.getDateInstance({
				pattern: "yyyyMMdd"
			});

			var formattedFDate = oDateFormat.format(fromDate);
			


			var toDate    = objView.byId("idToDate").getValue()
			var formattedTDate = oDateFormat.format(toDate);

			var rbgActive = objView.byId("idRBGActive").getSelectedIndex();
			var material  = objView.byId("idMatNumber").getValue();
			
			var totalMessage =  " Prod Category " + ProdCateg +
						"\n" + "Frome Date "  + formattedFDate +
						"\n" + "To Date "  +  formattedTDate +
						"\n" + "rbgActive "  + rbgActive +
						"\n" + "Material "  + 	material ;
				
			
			MessageBox.success ("Message : " + totalMessage  );	
			console.log("Input Parameters  : >> " + totalMessage);

			var inputDownloadParts = {
				"IvKey1": "Dummy1",
 				"IvKey2": "Dummy2",				
				ItSearchParamSet : []
			};

			inputDownloadParts.ItSearchParamSet.push({
				"Property":"PRODH",
				"Sign":"I",
				"Option":"EQ",
				"Low":"ZROH CEG*",
				"High":""			   
			});

			inputDownloadParts.ItSearchParamSet.push({
				"Property":"PRODH",
				"Sign":"I",
				"Option":"EQ",
				"Low":"ZROH CEG*",
				"High":""			   
			});

			inputDownloadParts.ItSearchParamSet.push({
				"Property":"ACTIVE",
				"Sign":"I",
				"Option":"EQ",
				"Low":"A",
				"High":""	   
			});
			inputDownloadParts.ItSearchParamSet.push({
				"Property":"MATNR",
				"Sign":"I",
				"Option":"EQ",
				"Low":"RMOT-A0*",
				"High":""
				  
			});

			inputDownloadParts.ItSearchParamSet.push({
				"Property":"FDATE",
				"Sign":"I",
				"Option":"EQ",
				"Low":"20180719",
				"High":""				  
			});
			
			inputDownloadParts.ItSearchParamSet.push({
				"Property":"TDATE",
				"Sign":"I",
				"Option":"EQ",
				"Low":"20190919",
				"High":""			  
			});
			//debugger;







        }

    });
});
