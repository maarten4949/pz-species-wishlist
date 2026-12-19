<script setup></script>

<template>
    <div class="group">
        <slot></slot>
    </div>
</template>

<style>
.group {
    view-transition-name: searchbargroup;
    margin-top: var(--spacing-04);
    margin-bottom: var(--spacing-02);
    display: flex;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: var(--spacing-05);
    & .page-controls {
        width: fit-content;
    }
    & .big {
        font-size: var(--type-04);
        padding: var(--spacing-04) var(--spacing-05);
    }
}
@media (width < 350px)
{
    .group {
        & .big {
            font-size: var(--type-03);
            padding: var(--spacing-03) var(--spacing-04);
        }
    }
}
</style>
