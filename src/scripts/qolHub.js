/*
 * This class handles creating, removing, and handling the DOM object actions
 * for the QoL Hub.
 */
class QoLHub {
    constructor() {
        Helpers.addGlobalStyle(Resources.HUB_CSS);
        this.addQoLIcon();
        this.hubModal = new Modal('Quality of Life Script Hub', Resources.QOL_HUB_HTML, null, ['qolHubModal']);
        this.hubModal.addOpenCallback(QoLHub.setupHandlers);
        this.hubModal.addOpenCallback(QoLHub.afterOpen);
    }

    addQoLIcon() {
        // https://git.pokefarm.com/PFQ/Userscripts/src/branch/main/scripts/example/timersbar-registry-sample.js
        // ensure we are on a page with the timers bar, and the library is registered
		if (typeof PFQTimersBar !== "object" || !PFQTimersBar.register) return;
		if (!document.querySelector("#announcements")) return;

		const timer = PFQTimersBar.register({
			id: 'qol',
			label: 'Quality of Life Script Hub',
			icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAAAA3NCSVQICAjb4U/gAAABy1BMVEX///9AQEArKytAQEA5OTkuLkY7OzswMEAuOjo1NTw0QUEzODg6Pz9LS0tSUj08QEBpaT04QDxRVE0zNjxsbjxRRjRYSi9ATj5YTDI9WkNXWVFHRjc6TT9zczxDVT8/Z0VdUTJiY090dDo+VkFKYkBcXlViZFl1dmVEOS49XkRsbVdwcWJbhEY9aEdbgUZHOCxVdkVHOCxGXUF4dzaOj3NHOS0+bEhzsk5QQi+JiDmpqYdGOi5xrU52dTI9gE5tpUuKZSKIhSo2k1Y6V0KPjCeblyS5tR4zNjo0oFw0q180u2Q0vGQ0vmU0wWY1pl03OTw3nVo7fE48PUA9ek1EbkdIckdOTjZRUDdRVFdSPSlVV1pZWDRZi0pcUkVgmEtiYTFlTClmZk5zQxZ0QxZ2TCF2dUx3VyV7WSJ8cSmAzFKNcSeP5laQaB+Q6VeR6VeR6leflCKodRmveRexgR+1gx61rR22sBq3fxfBvRLFwRDFwRHFw0nFw4LLwxjLxRHe1RDf1RPj2BHj3Qjm2xLn4Qfn4iPn5bDo3RHq3xHq5Abr5Qbr6bLw5gz07QP79AH99x3+9wD/+AD/+R7/+UL/+lv/+nT/+nX/+5H//MC4cZZXAAAAR3RSTlMABAYICQsNEBYiJzI5Ojs8P0BPVWFifH+AhY2PkZWZqa2xtLW2tr3U2NnZ293g4eLi4+To6ers7/Dz8/b29vf7/P3+/v7+/oG7ISUAAAGDSURBVCiRY2CAAh4pNXV1NSkeBlTArmrVNgMI2qxU2ZHFhbS7p0+dMnnylKnTu7WFEOK8JtMmTYSCSdNMeGHirFr9E5FAvxYrVEKxdSIKaFWEiDNZTkQDlkxgCX43ILsTJtgFxG78YAml+om9ie7xYOEJqe5hfRPrlcASsrU9FVH+7i0giaaIIPeqnlpZsASna0djeGz0BLCO6Njwxg5XTojttu0dDWV1ldU1NdWVdWUNHe22UOcKOHZ0lGaVFANBSVZpR4ejAMyHIi7NBeXpkUCQXl7Q7CKCCBM+44yihOSkpOSEogxjPpTgVShKSwGCtCIFFGEWNlGHwhwgKHQQZWOBCysb6emoSItJWFhIiEmr6OgZKUMl5ANjsnNt5Jj19ZnlbHKzYwLloRKCTn4hmfnm4vr64ub5mSF+ToJQCUZdL+/guDwDQ0ODvLhgby9dRpglHGY+vgGh9qam9qEBvj5mHAhXcWnaeXo4W1s7e3jaaXKhOJhbUkZYQ0NYRpIbKgAAWVaJegCEZTUAAAAASUVORK5CYII=",
			content: "QoL"
		});

        const self = this;
        timer.onclick = function() {
            console.debug('Opening QoL hub');
            self.hubModal.open();
        }
    }

    static setupHandlers() {
        // add menu items to reset dropdown
        for(let i=0; i<UserSettings.FEATURE_SPECIFIC_SETTINGS.length; i++) {
            let featureSettings = UserSettings.FEATURE_SPECIFIC_SETTINGS[i];
            $('#qolHubResetSettingsSelect').append('<option value="'+featureSettings.name+'">'+featureSettings.display+'</option>');
        }
        // reset settings handlers
        $('#resetPageSettings').on('click', (function (event) {
            UserDataHandle.getSettings().resetFeatureDefaults(event.target.value);
        }));
        $('#resetAllSettings').on('click', (function () {
            if(window.confirm('Are you sure? All settings, including your custom CSS, will be reset.')) {
                LocalStorageManager.clearAllQoLKeys();
                location.reload(); 
            }
        }));

        // clear cached dex
        $('#clearCachedDex').on('click', (function () {
            UserDataHandle.getDex().resetDex();
            $('#clearCachedDex').after('<p>Dex cleared!</p>');
            $('#qolDexDate').text('Never updated');
        }));

        // fetch errors from the hidden console, and show them in the hub
        $('#qolErrorConsole').on('click', (function() {
            let consoleContent = $('#qolConsoleHolder').html();
            if(consoleContent.trim() == '') {
                consoleContent = '[ No errors to display ]';
            }
            $('#qolConsoleContent').html(consoleContent);
        }));

        // storage/settings loggers
        // also logs the user settings object to the console
        $('#qolExportSettings').on('click', (function() {
            console.log('Stored settings:');
            let storedSettings = LocalStorageManager.getAllQoLSettings();
            console.log(storedSettings);
            console.log('User settings:');
            let userSettings = UserDataHandle.getSettings();
            console.log(userSettings);
            console.log('Dex data:');
            let dexData = UserDataHandle.getDex();
            console.log(dexData);
            // TODO: get relevant browser/screen size data, add to object?
            // convert to JSON, then base 64 encode
            let output = JSON.stringify(storedSettings);
            output = btoa(output);
            // output to hub to user can copy/paste it
            $('#qolStorageOutput').text(output);
            $('#qolStorageOutput').css('display','block');
        }));
    }

    // additional after open tasks that aren't handlers
    static afterOpen() {
        const settings = UserDataHandle.getSettings();
        settings.addSettingsListeners();
        // set dex updated date display
        let dexUpdateDate = UserDataHandle.getDex().DEX_UPDATE_DATE;
        if(!dexUpdateDate) {
            dexUpdateDate = 'Never updated';
        }
        $('#qolDexDate').text(dexUpdateDate);
        // glow colour changes
        $('#glowColourPreview').css('background-color',settings.QoLSettings.searchGlowColour);
        settings.registerChangeListener(function(changeDetails) {
            if(changeDetails.settingName=='searchGlowColour') {
                // prevent an empty value
                if(changeDetails.newValue.trim()=='') {
                    settings.changeSetting('QoLSettings', 'searchGlowColour', '#ffff77');
                }
                else {
                    $('#glowColourPreview').css('background-color',changeDetails.newValue);
                }
            }
        });
    }

} // QoLHub