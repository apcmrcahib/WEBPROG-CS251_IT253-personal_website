const { createApp, ref, onMounted, onBeforeUnmount } = Vue;

createApp({
    setup() {
        const isLoading = ref(true);
        const blockOffset = ref(-36);
        const statusText = ref("Starting up...");
        const isStartMenuOpen = ref(false);

        let barTimer = null;
        let msgTimers = [];
        let hideTimer = null;

        const toggleStartMenu = () => {
            isStartMenuOpen.value = !isStartMenuOpen.value;
        };

        const closeStartMenu = () => {
            isStartMenuOpen.value = false;
        };

        const handleDocumentClick = (event) => {
            if (event.target instanceof Element && !event.target.closest(".taskbar-start, .start-menu")) {
                closeStartMenu();
            }
        };

        const handleDocumentKeydown = (event) => {
            if (event.key === "Escape" && isStartMenuOpen.value) {
                closeStartMenu();
                document.querySelector(".taskbar-start")?.focus();
            }
        };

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
            document.addEventListener("click", handleDocumentClick);
            document.addEventListener("keydown", handleDocumentKeydown);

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
                setTimeout(finishBoot, 3000)
            );
        });

        onBeforeUnmount(() => {
            document.removeEventListener("click", handleDocumentClick);
            document.removeEventListener("keydown", handleDocumentKeydown);
            clearInterval(barTimer);
            msgTimers.forEach(clearTimeout);
            clearTimeout(hideTimer);
        });

        return {
            isLoading,
            blockOffset,
            statusText,
            isStartMenuOpen,
            toggleStartMenu,
            closeStartMenu
        };
    }
}).mount("#app");