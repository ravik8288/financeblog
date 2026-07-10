/**
 * GlamCall - Ad Head Configuration
 * Configured for JBM_parivahanindia.com ad tags (Standard Display Slots)
 */

console.log("GlamCall Ads: adHead.js script loaded");

window.googletag = window.googletag || { cmd: [] };

let bannerSlot1;
let bannerSlot2;
let bannerSlot3;
let interstitialSlot;
let anchorSlot;
let rewardedSlot;

// Function to manually show interstitial ad
window.showInterstitialAd = function(callback) {
    console.log("GlamCall Ads: showInterstitialAd invoked");
    if (interstitialSlot) {
        googletag.cmd.push(function() {
            googletag.display(interstitialSlot);
        });
    }
    if (callback) {
        window.interstitialCallback = callback;
    }
};

googletag.cmd.push(() => {
    console.log("GlamCall Ads: Inside googletag.cmd.push definition block");
    
    // Define Interstitial Ad (Out of Page format)
    interstitialSlot = googletag.defineOutOfPageSlot(
        interstitialAdSlot,
        googletag.enums.OutOfPageFormat.INTERSTITIAL
    );

    if (interstitialSlot) {
        interstitialSlot.addService(googletag.pubads()).setConfig({
            interstitial: {
                triggers: {
                    navBar: true,
                    unhideWindow: true
                },
            },
        });
        console.log("GlamCall Ads: Interstitial Out-Of-Page slot defined");
    }

    // Define Banner Ad 1 (Top)
    bannerSlot1 = googletag.defineSlot(adSlot1, [[300, 250], 'fluid', [336, 280]], 'div-gpt-ad-1782805288205-0');
    if (bannerSlot1) {
        bannerSlot1.addService(googletag.pubads());
        console.log("GlamCall Ads: Banner Slot 1 defined");
    }

    // Define Banner Ad 2 (Middle)
    bannerSlot2 = googletag.defineSlot(adSlot2, [[300, 250], 'fluid', [336, 280]], 'div-gpt-ad-1782805720228-0');
    if (bannerSlot2) {
        bannerSlot2.addService(googletag.pubads());
        console.log("GlamCall Ads: Banner Slot 2 defined");
    }

    // Define Banner Ad 3 (Bottom)
    bannerSlot3 = googletag.defineSlot(adSlot3, [[300, 250], 'fluid', [336, 280]], 'div-gpt-ad-1782806188858-0');
    if (bannerSlot3) {
        bannerSlot3.addService(googletag.pubads());
        console.log("GlamCall Ads: Banner Slot 3 defined");
    }

    // Define Anchor Ad
    anchorSlot = googletag.defineSlot(anchorAdSlot, [1, 1], 'div-gpt-ad-1782806380863-0');
    if (anchorSlot) {
        anchorSlot.addService(googletag.pubads());
        console.log("GlamCall Ads: Anchor slot defined");
    }

    // Define Rewarded Ad
    rewardedSlot = googletag.defineSlot(rewardedAdSlot, [[480, 320], [300, 100], [300, 75], [300, 50], [320, 480]], 'div-gpt-ad-1782806472842-0');
    if (rewardedSlot) {
        rewardedSlot.addService(googletag.pubads());
        console.log("GlamCall Ads: Rewarded slot defined");
    }

    // Set page URL for parivahanindia.com
    googletag.pubads().set('page_url', 'https://parivahanindia.com/');

    // Enable SRA and services
    googletag.pubads().enableSingleRequest();
    googletag.enableServices();
    console.log("GlamCall Ads: Services enabled and Single Request active");
});
