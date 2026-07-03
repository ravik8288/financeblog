/**
 * GlamCall - Ad Footer
 * Displays banner and native ads (top and bottom)
 */

console.log("GlamCall Ads: adFooter.js script loaded");

googletag.cmd.push(() => {
    console.log("GlamCall Ads: Executing googletag.cmd.push in footer");
    
    // Display Banner Ad 1
    if (document.getElementById("banner-ad-1")) {
        console.log("GlamCall Ads: Calling googletag.display('banner-ad-1')");
        googletag.display("banner-ad-1");
    }

    // Display Banner Ad 2
    if (document.getElementById("banner-ad-2")) {
        console.log("GlamCall Ads: Calling googletag.display('banner-ad-2')");
        googletag.display("banner-ad-2");
    }

    // Display Banner Ad 3
    if (document.getElementById("banner-ad-3")) {
        console.log("GlamCall Ads: Calling googletag.display('banner-ad-3')");
        googletag.display("banner-ad-3");
    }

    // Display native ad top if container exists
    if (document.getElementById('native-ad-top')) {
        console.log("GlamCall Ads: Calling googletag.display('native-ad-top')");
        googletag.display("native-ad-top");
    }

    // Display native ad bottom if container exists
    if (document.getElementById('native-ad-bottom')) {
        console.log("GlamCall Ads: Calling googletag.display('native-ad-bottom')");
        googletag.display("native-ad-bottom");
    }
});
