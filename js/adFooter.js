/**
 * GlamCall - Ad Footer Display Trigger
 * Configured for JBM_parivahanindia.com ad tags
 */

console.log("GlamCall Ads: adFooter.js script loaded");

window.googletag = window.googletag || { cmd: [] };

googletag.cmd.push(() => {
    console.log("GlamCall Ads: Executing googletag.cmd.push in footer");

    // Display Banner Ad 1 (Top)
    if (document.getElementById('div-gpt-ad-1782805288205-0')) {
        googletag.display('div-gpt-ad-1782805288205-0');
        console.log("GlamCall Ads: Banner Slot 1 display called");
    }

    // Display Banner Ad 2 (Middle)
    if (document.getElementById('div-gpt-ad-1782805720228-0')) {
        googletag.display('div-gpt-ad-1782805720228-0');
        console.log("GlamCall Ads: Banner Slot 2 display called");
    }

    // Display Banner Ad 3 (Bottom)
    if (document.getElementById('div-gpt-ad-1782806188858-0')) {
        googletag.display('div-gpt-ad-1782806188858-0');
        console.log("GlamCall Ads: Banner Slot 3 display called");
    }

    // Display Anchor Ad (Footer sticky container)
    if (document.getElementById('div-gpt-ad-1782806380863-0')) {
        googletag.display('div-gpt-ad-1782806380863-0');
        console.log("GlamCall Ads: Anchor Slot display called");
    }
});
