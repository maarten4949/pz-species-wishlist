<script setup>

const props = defineProps({
    title: String,
});
</script>


<template>
<details class="faq-item-container">
    <summary class="faq-item-container-button">
        {{ title }}
        <span class="icon"
            ><svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-chevron-down preview-icon"
            >
                <path d="m6 9 6 6 6-6" /></svg
        ></span>
    </summary>
    <div class="header">
        <slot></slot>
    </div>
</details>
</template>

<style>
select {
    padding: var(--spacing-03) var(--spacing-04);
    border-radius: var(--radii-m);
    background-color: var(--bg-2);
    border: none;
    outline: solid transparent 2px;
    transition: 0.2s outline ease-in-out;
    font-size: var(--type-03);
    flex-grow: 1;
    line-height: 15px;
}
.faq-item-container {
    user-select: none;
    margin-top: var(--spacing-03);
    background-color: var(--text-soft);
    border-radius: var(--radii-m);
    color: var(--text-white);
}
.faq-item-container > .faq-item-container-button span.icon {
    width: 24px;
    height: 24px;
    transition: all 0.2s ease-in-out;
    margin-left: auto;
}
.faq-item-container[open] .faq-item-container-button span.icon {
    transform: rotate(180deg);
}

.faq-item-container-button {
    display: flex;
    align-items: center;
    cursor: pointer;
    padding: var(--spacing-04) var(--spacing-05);
    font-family: var(--font-eagle);
    vertical-align: middle;
}

.faq-item-container-button::-webkit-details-marker {
    display: none;
}
.faq-item-container-button {
    background-color: var(--text-soft);
    border-radius: var(--radii-m);
    color: var(--text-white);
}
.header {
    display: flex;
    flex-direction: column;
    padding: var(--spacing-04) var(--spacing-05);
    gap: var(--spacing-04);
    align-items: stretch;
    flex-wrap: wrap;
}
</style>
