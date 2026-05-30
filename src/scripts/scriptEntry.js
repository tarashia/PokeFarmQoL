/*
    Requires: jQuery, api, persistent-config, lib-timersbar
*/

$(function () {
	"use strict";
    if (document.readyState === "complete" || document.readyState === "interactive") {
		init();
	} else {
		window.addEventListener("DOMContentLoaded", init);
	}

    function init() {
        // script entry point
        let settings;
        try {
            // add this first, so custom errors have a place to go
            document.getElementById('core').insertAdjacentHTML('afterend', Resources.QOL_ERROR_HUB);

            console.log('Loading QoL...');
            settings = UserDataHandle.getSettings();
            UserDataHandle.getDex(); //pre-load dex
            console.debug('Initializing QoL hub');
            new QoLHub();
        } catch(err) {
            ErrorHandler.fatalErrorHandler(err);
            return;
        }

        console.debug('Adding QoL CSS');
        Helpers.addGlobalStyle(Resources.CORE_CSS);
        try {
            Helpers.addGlobalStyle(settings.QoLSettings.customCss);
            Helpers.addGlowColourCSS(settings.QoLSettings.searchGlowColour);
        } catch(e) {
            ErrorHandler.error("Could not add user's custom QoL CSS",e);
        }

        try {
            console.debug('Initializing QoL page features');
            PagesManager.instantiatePage();
        } catch(e) {
            ErrorHandler.error("Could not init page-specific QoL features",e);
        }
        
        console.log('QoL Running');
    }
});