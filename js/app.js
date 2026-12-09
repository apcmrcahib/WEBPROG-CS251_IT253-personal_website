const { createApp, ref, onMounted, onBeforeUnmount } = Vue;

createApp({
    setup() {
        const isLoading = ref(true);
        const blockOffset = ref(-36);
        const statusText = ref("Starting up...");
        const guestName = ref("");
        const guestMsg = ref("");

        let barTimer = null;
        let msgTimers = [];
        let hideTimer = null;

        const finishBoot = () => {
            statusText.value = "Ready.";
            clearInterval(barTimer);
            msgTimers.forEach(clearTimeout);
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                isLoading.value = false;
            }, 150);
        };

        onMounted(() => {
            // Discrete stepped motion like the classic XP loading blocks
            barTimer = setInterval(() => {
                blockOffset.value += 14;
                if (blockOffset.value > 170) {
                    blockOffset.value = -38;
                }
            }, 90);

            // Spread boot messages across the 3 seconds
            msgTimers.push(
                setTimeout(() => { statusText.value = "Loading wallpaper..."; }, 700),
                setTimeout(() => { statusText.value = "Loading windows..."; }, 1600),
                setTimeout(() => { statusText.value = "Applying theme..."; }, 2300),
                setTimeout(finishBoot, 3000) // 3000ms = 3 seconds
            );
        });

        onBeforeUnmount(() => {
            clearInterval(barTimer);
            msgTimers.forEach(clearTimeout);
            clearTimeout(hideTimer);
        });

        const postGuestbook = () => {
            guestName.value = "";
            guestMsg.value = "";
        };

        return {
            isLoading,
            blockOffset,
            statusText,
            guestName,
            guestMsg,
            finishBoot,
            postGuestbook
        };
    }
}).mount("#app");