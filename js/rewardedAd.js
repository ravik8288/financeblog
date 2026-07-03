/**
 * GlamCall - Rewarded Ad System
 * Shows rewarded ad on every page load using Google's default UI
 */

window.googletag = window.googletag || { cmd: [] };

let rewardedSlot;

// Load and show rewarded ad (Google's default UI)
function loadRewardedAd() {
    googletag.cmd.push(() => {
        rewardedSlot = googletag.defineOutOfPageSlot(
            rewardedAdSlot,
            googletag.enums.OutOfPageFormat.REWARDED
        );

        if (rewardedSlot) {
            rewardedSlot.addService(googletag.pubads());

            // Ad is ready to show
            googletag.pubads().addEventListener("rewardedSlotReady", (event) => {
                console.log("Rewarded ad ready");
                event.makeRewardedVisible();
            });

            // Ad was closed
            googletag.pubads().addEventListener("rewardedSlotClosed", () => {
                console.log("Rewarded ad closed");
                if (rewardedSlot) {
                    googletag.destroySlots([rewardedSlot]);
                    rewardedSlot = null;
                }
            });

            // Reward granted
            googletag.pubads().addEventListener("rewardedSlotGranted", (event) => {
                console.log(`Reward: ${event.payload.amount} ${event.payload.type}`);
            });

            googletag.enableServices();
            googletag.display(rewardedSlot);
        }
    });
}

// Start when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Show rewarded ad on every page load after small delay
    setTimeout(loadRewardedAd, 1000);
});
