/**
 * GlamCall - Ad Head Configuration
 * Includes: Banner, Native, Interstitial, and Anchor Ads
 */

console.log("GlamCall Ads: adHead.js script loaded");

window.googletag = window.googletag || { cmd: [] };

let bannerSlot1;
let bannerSlot2;
let bannerSlot3;
let interstitialSlot;
let anchorSlot;
let nativeSlotTop;
let nativeSlotBottom;

// Function to manually show interstitial ad
window.showInterstitialAd = function(callback) {
    console.log("GlamCall Ads: Manual interstitial requested");
    if (interstitialSlot) {
        googletag.cmd.push(function() {
            googletag.display(interstitialSlot);
        });
    }
    // Store callback for after ad closes
    if (callback) {
        window.interstitialCallback = callback;
    }
};

googletag.cmd.push(() => {
    console.log("GlamCall Ads: Inside googletag.cmd.push definition block");
    
    // Define Interstitial Ad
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
        console.log("GlamCall Ads: Interstitial slot defined");
    }

    // Define Anchor Ad (Bottom Sticky)
    anchorSlot = googletag.defineOutOfPageSlot(
        anchorAdSlot,
        googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR
    );

    if (anchorSlot) {
        anchorSlot.addService(googletag.pubads());
        console.log("GlamCall Ads: Anchor slot defined");
    }

    // Define Banner Ad 1
    if (document.getElementById('banner-ad-1')) {
        bannerSlot1 = googletag.defineSlot(adSlot1, adSize, 'banner-ad-1');
        if (bannerSlot1) {
            bannerSlot1.addService(googletag.pubads());
            console.log("GlamCall Ads: Banner Slot 1 defined");
        }
    }

    // Define Banner Ad 2
    if (document.getElementById('banner-ad-2')) {
        bannerSlot2 = googletag.defineSlot(adSlot2, adSize, 'banner-ad-2');
        if (bannerSlot2) {
            bannerSlot2.addService(googletag.pubads());
            console.log("GlamCall Ads: Banner Slot 2 defined");
        }
    }

    // Define Banner Ad 3
    if (document.getElementById('banner-ad-3')) {
        bannerSlot3 = googletag.defineSlot(adSlot3, adSize, 'banner-ad-3');
        if (bannerSlot3) {
            bannerSlot3.addService(googletag.pubads());
            console.log("GlamCall Ads: Banner Slot 3 defined");
        }
    }

    // Define Native Ad Top (if container exists)
    if (document.getElementById('native-ad-top')) {
        nativeSlotTop = googletag.defineSlot(nativeAdSlotTop, nativeAdSize, 'native-ad-top');
        if (nativeSlotTop) {
            nativeSlotTop.addService(googletag.pubads());
            console.log("GlamCall Ads: Native Top slot defined");
        }
    }

    // Define Native Ad Bottom (if container exists)
    if (document.getElementById('native-ad-bottom')) {
        nativeSlotBottom = googletag.defineSlot(nativeAdSlotBottom, nativeAdSize, 'native-ad-bottom');
        if (nativeSlotBottom) {
            nativeSlotBottom.addService(googletag.pubads());
            console.log("GlamCall Ads: Native Bottom slot defined");
        }
    }

    // Set page URL for mintogames.com
    googletag.pubads().set('page_url', 'https://mintogames.com/');

    // Enable SRA and services
    googletag.pubads().enableSingleRequest();
    googletag.enableServices();
    console.log("GlamCall Ads: Services enabled and Single Request active");
});
