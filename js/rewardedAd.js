/**
 * GlamCall - Rewarded Ad System
 * Handles rewarded ad overlay modal and redirection click interception
 */

console.log("GlamCall Ads: rewardedAd.js script loaded");

// Function called on image click to show rewarded ad overlay modal before redirecting
window.showRewardedAd = function(callback) {
    console.log("GlamCall Ads: showRewardedAd invoked (triggered from rewardedAd.js)");
    
    // Display the custom overlay modal container
    const overlay = document.getElementById("rewarded-ad-overlay");
    if (overlay) {
        overlay.style.display = "flex";
        console.log("GlamCall Ads: Displayed rewarded ad overlay modal container");
    }

    // Trigger display/rendering of the ad slot inside the modal div
    window.googletag = window.googletag || { cmd: [] };
    googletag.cmd.push(() => {
        googletag.display('div-gpt-ad-1782806472842-0');
        console.log("GlamCall Ads: Rewarded ad slot rendering called in googletag queue");
    });

    // Safety timeout: proceed to redirection after 2.5 seconds so the user sees the ad load
    setTimeout(() => {
        if (overlay) {
            overlay.style.display = "none";
            console.log("GlamCall Ads: Hidden rewarded ad overlay modal");
        }
        if (callback) {
            console.log("GlamCall Ads: Executing redirection callback");
            callback();
        }
    }, 2500);
};
