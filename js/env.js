// Environment detection: Check if running locally or on test environments
const isLocalTest = window.location.hostname === "localhost" || 
                     window.location.hostname === "127.0.0.1" || 
                     window.location.hostname === "" ||
                     window.location.hostname.includes("github.io") ||
                     window.location.protocol === "file:";

// Declare ad unit path variables
let adSlot1;
let adSlot2;
let adSlot3;
let interstitialAdSlot;
let anchorAdSlot;
let rewardedAdSlot;

if (isLocalTest) {
    console.log("GlamCall Ads: Localhost environment detected. Overriding with independent Google test categories.");
    adSlot1 = "/6355419/Travel/Europe/France/Paris";  // Paris branch (supports 300x250)
    adSlot2 = "/6355419/Travel/Europe/France";        // France branch (supports 300x250)
    adSlot3 = "/6355419/Travel/Europe";               // Europe branch (supports 300x250)
    interstitialAdSlot = "/6355419/Travel/Europe/France/Paris";
    anchorAdSlot = "/6355419/Travel";
    rewardedAdSlot = "/22601054/gift-cards";
} else {
    console.log("GlamCall Ads: Production environment detected. Loading production ad units.");
    // Your production Ad Manager ad units (B3 re-uses Banner 2)
    adSlot1 = "/22846411849,23358456112/JBM_parivahanindia.com_Banner1_new";
    adSlot2 = "/22846411849,23358456112/JBM_parivahanindia.com_Banner2_new";
    adSlot3 = "/22846411849,23358456112/JBM_parivahanindia.com_Banner2_new"; // Re-uses Banner 2 for B3 in production
    interstitialAdSlot = "/22846411849,23358456112/JBM_parivahanindia.com_Inter_new";
    anchorAdSlot = "/22846411849,23358456112/JBM_parivahanindia.com_Anchor_new";
    rewardedAdSlot = "/22846411849,23358456112/JBM_parivahanindia.com_Rewarded_new";
}

// Initialize googletag
window.googletag = window.googletag || { cmd: [] };
