const triggers = document.querySelectorAll(".preview");
const box = document.getElementById("preview-box");

const preview = {
    twilight: `
        <h3 class="font-bold text-lg text-[#800000]">Twilight of the Old West</h3>
        <p>A short story set in the west of a world named Dialetheia with a protagonist named Dustin.</p>
    `,
    sakura: `
        <h3 class="font-bold text-lg text-[#FFB7C5]">Bunga Sakura</h3>
        <p>An Indonesian poem about cherry blossoms as a metaphor for life.</p>
    `,
    command: `
        <img src="CommandBlockStaff.webp" alt="A picture of the staff with a Command Block inside." class="h-24">
        <h3 class="font-bold text-lg text-[#A75470]">Command Block Staff (Animation vs. Minecraft)</h3>
        <p>A staff is a type of Minecraft-based weapon/tool in Animation vs. Minecraft. This one used to belong to King Orange, a major antagonist in the series.</p>
    `,
    dante: `
        <img src="Dante.jpg" alt="A picture of Dante as used by Limbus Company's Twitter/X account." class="h-24">
        <h3 class="font-bold text-lg text-[#B01C37]">Dante (Limbus Company)</h3>
        <p>The point-of-view character of Limbus Company who manages the titular company's LCB Department.</p>
    `,
    dipper: `
        <img src="Dipper.webp" alt="A screenshot from the seventh episode of Gravity Falls' Season 2, 'Society of the Blind Eye'." class="h-24">
        <h3 class="font-bold text-lg text-[#01796F]">Dipper Pines</h3>
        <p>One of the twin protagonists of Gravity Falls who visits the titular town in Oregon, United States.</p>
    `,
};

triggers.forEach((trigger) => {
    trigger.addEventListener("mouseenter", (event) => {
        const previewKey = trigger.dataset.preview;
        box.innerHTML = preview[previewKey];
        box.classList.remove("hidden");
        box.style.left = `${event.pageX}px`;
        box.style.top = `${event.pageY + 10}px`;
    });

    trigger.addEventListener("mouseleave", () => {
        box.classList.add("hidden");
    });
});