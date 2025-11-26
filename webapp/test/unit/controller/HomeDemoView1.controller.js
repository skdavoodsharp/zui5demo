/*global QUnit*/

sap.ui.define([
	"zui5demo/controller/HomeDemoView1.controller"
], function (Controller) {
	"use strict";

	QUnit.module("HomeDemoView1 Controller");

	QUnit.test("I should test the HomeDemoView1 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
