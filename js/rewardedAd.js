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
        
        // Reset the loading title back to default
        const titleEl = document.querySelector("#rewarded-ad-overlay .rewarded-title");
        if (titleEl) {
            titleEl.textContent = "Loading Ad...";
        }
    }

    // Trigger display/rendering of the ad slot inside the modal div
    window.googletag = window.googletag || { cmd: [] };
    googletag.cmd.push(() => {
        googletag.display('div-gpt-ad-1782806472842-0');
        console.log("GlamCall Ads: Rewarded ad slot rendering called in googletag queue");
    });
    // Ensure we have a close/continue button inside the overlay
    let closeBtn = document.getElementById("rewarded-ad-close-btn");
    if (!closeBtn && overlay) {
        closeBtn = document.createElement("button");
        closeBtn.id = "rewarded-ad-close-btn";
        closeBtn.style.marginTop = "20px";
        closeBtn.style.padding = "12px 24px";
        closeBtn.style.fontSize = "16px";
        closeBtn.style.fontWeight = "bold";
        closeBtn.style.color = "#ffffff";
        closeBtn.style.background = "#2563eb";
        closeBtn.style.border = "none";
        closeBtn.style.borderRadius = "8px";
        closeBtn.style.cursor = "pointer";
        closeBtn.style.transition = "background-color 0.2s ease";
        closeBtn.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
        
        closeBtn.addEventListener("mouseenter", () => {
            if (!closeBtn.disabled) {
                closeBtn.style.background = "#1d4ed8";
            }
        });
        closeBtn.addEventListener("mouseleave", () => {
            if (!closeBtn.disabled) {
                closeBtn.style.background = "#2563eb";
            }
        });
        
        overlay.appendChild(closeBtn);
    }

    // Set up countdown timer to make ad viewing interactive before allowing redirection
    let timeLeft = 3;
    if (closeBtn) {
        closeBtn.disabled = true;
        closeBtn.style.background = "#4b5563"; // Gray out when disabled
        closeBtn.style.cursor = "not-allowed";
        closeBtn.textContent = `Continue to destination in ${timeLeft}s...`;
    }

    const updateTimer = () => {
        timeLeft -= 1;
        if (closeBtn) {
            if (timeLeft > 0) {
                closeBtn.textContent = `Continue to destination in ${timeLeft}s...`;
            } else {
                clearInterval(timerInterval);
                closeBtn.disabled = false;
                closeBtn.style.background = "#2563eb";
                closeBtn.style.cursor = "pointer";
                closeBtn.textContent = "Continue to Destination";
            }
        } else {
            clearInterval(timerInterval);
        }
    };

    const timerInterval = setInterval(updateTimer, 1000);

    // Close button click handler to hide overlay and execute the callback
    if (closeBtn) {
        closeBtn.onclick = function() {
            clearInterval(timerInterval);
            if (overlay) {
                overlay.style.display = "none";
            }
            console.log("GlamCall Ads: User clicked close button on rewarded ad overlay");
            if (callback) {
                callback();
            }
        };
    }
};

// Global listener for GPT rewarded events (safeguard in case out-of-page settings are used)
googletag.cmd.push(() => {
    // Listener to update the modal title when the ad finishes loading/rendering
    googletag.pubads().addEventListener("slotRenderEnded", (event) => {
        if (event.slot.getSlotElementId() === "div-gpt-ad-1782806472842-0") {
            const titleEl = document.querySelector("#rewarded-ad-overlay .rewarded-title");
            if (titleEl) {
                if (event.isEmpty) {
                    titleEl.textContent = "No ad available at this moment.";
                    console.log("GlamCall Ads: Rewarded ad slot returned empty");
                    
                    // Enable the close button immediately if the ad slot did not fill
                    const closeBtn = document.getElementById("rewarded-ad-close-btn");
                    if (closeBtn) {
                        closeBtn.disabled = false;
                        closeBtn.style.background = "#2563eb";
                        closeBtn.style.cursor = "pointer";
                        closeBtn.textContent = "Continue to Destination";
                    }
                } else {
                    titleEl.textContent = "Ad Loaded Successfully!";
                    console.log("GlamCall Ads: Rewarded ad slot rendered successfully");
                }
            }
        }
    });

    googletag.pubads().addEventListener("rewardedSlotClosed", (event) => {
        console.log("GlamCall Ads: GPT Rewarded ad closed event fired");
        const overlay = document.getElementById("rewarded-ad-overlay");
        if (overlay) {
            overlay.style.display = "none";
        }
        const closeBtn = document.getElementById("rewarded-ad-close-btn");
        if (closeBtn && !closeBtn.disabled) {
            closeBtn.click();
        }
    });
});
