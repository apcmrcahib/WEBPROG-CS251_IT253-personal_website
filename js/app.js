const { createApp, ref, onMounted, onBeforeUnmount } = Vue;

createApp({
    // Initializes the boot-screen state and starts the loading sequence.
    setup() {
        const isLoading = ref(true);
        const blockOffset = ref(-36);
        const statusText = ref("Starting up...");
        const isStartMenuOpen = ref(false);

        let barTimer = null;
        let msgTimers = [];
        let hideTimer = null;

        // Toggles the Start menu open or closed.
        const toggleStartMenu = () => {
            isStartMenuOpen.value = !isStartMenuOpen.value;
        };

        // Closes the Start menu.
        const closeStartMenu = () => {
            isStartMenuOpen.value = false;
        };

        // Closes the Start menu when a click occurs outside it.
        const handleDocumentClick = (event) => {
            if (event.target instanceof Element && !event.target.closest(".taskbar-start, .start-menu")) {
                closeStartMenu();
            }
        };

        // Closes the Start menu and restores focus with the Escape key.
        const handleDocumentKeydown = (event) => {
            if (event.key === "Escape" && isStartMenuOpen.value) {
                closeStartMenu();
                document.querySelector(".taskbar-start")?.focus();
            }
        };

        // Stops the boot timers and hides the boot screen after loading finishes.
        const finishBoot = () => {
            statusText.value = "Ready.";
            clearInterval(barTimer);
            msgTimers.forEach(clearTimeout);
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                isLoading.value = false;
            }, 150);
        };

        // Registers document events and starts boot-screen animations after mounting.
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

        // Removes document listeners and timers before the app unmounts.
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