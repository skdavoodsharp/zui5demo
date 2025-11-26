sap.ui.define([], function() {
        "use strict";
        return {
            myCustomFunction: function(message) {
                console.log("Message from MyModule: -> ", message);
                return "Processed: " + message;
            },
            anotherValue: "Hello from module!"
        };
    });