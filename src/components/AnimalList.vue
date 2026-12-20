<template>
    <div class="wrapper">
        <Filters
            v-model="activeFilters"
            :animalCategories="animalCategories"
            :habitatTypes="habitatTypes"
        />
        <SearchBarGroup>
            <SearchBar v-model="searchInput" v-on:search="resetCurrentPage" />
            <PageControls
                v-model:currentPage="currentPage"
                v-model:animalCount="animalCount"
                v-model:pageSize="pageSize"
            />
        </SearchBarGroup>
        <MetadataContainer
            v-model:animalCount="animalCount"
            v-model:totalVotes="totalVotes"
            :totalPeople="totalPeople"
        />
        <ErrorMessage :message="errorMessage" />
        <div class="loading-container" v-if="isLoading">Loading...</div>
        <Transition name="fade">
            <div v-if="!isLoading">
                <ul class="animal-list" v-if="animalsWithVotes.length > 0">
                    <AnimalItem
                        v-for="animal in filteredAnimals"
                        :key="animal.name"
                        v-model:activeFilters="activeFilters"
                        :animal="animal"
                        :totalPeople="totalPeople"
                        :prevTotalPeople="prevTotalPeople"
                        :style="{
                            clipPath: `url(#${animal.name.replace(/[\s'-]/g, '')})`,
                        }"
                    />
                </ul>
                <Message
                    title="Voting is now open!"
                    text="You can submit your own wishlist in the PZ2 Metawishlist thread on the "
                    link="https://discord.com/channels/1233371459993469028/1559232288410042551"
                    linkText="Frontier Unlocked Discord server"
                    v-else
                />
            </div>
        </Transition>
        <PageControls
            v-model:currentPage="currentPage"
            v-model:animalCount="animalCount"
            v-model:pageSize="pageSize"
        />
    </div>
</template>
<script setup>
// imports
import { ref, computed, watch, onMounted } from "vue";
import Filters from "./Filters.vue";
import SearchBar from "./SearchBar.vue";
import PageControls from "./PageControls.vue";
import MetadataContainer from "./MetadataContainer.vue";
import AnimalItem from "./AnimalItem.vue";
import Message from "./Message.vue";
import ErrorMessage from "./ErrorMessage.vue";
import SearchBarGroup from "./SearchBarGroup.vue";
import {
    removeAnimalsWithNoVotes,
    calculateRelativeRank,
    filterAnimalsSearch,
    filterAnimalsReturning,
    filterHabitatTypes,
    filterAnimalCategories,
    sortAnimals,
} from "../lib/utils.js";
// variable definition
const totalPeople = 348;
const prevTotalPeople = 344;
const prevPrevTotalPeople = 315;
let animals = ref([]);
let prevanimals = ref([]);
let prevPrevAnimals = ref([]);
const searchInput = ref("");
const animalsWithVotes = ref(animals);
const currentPage = ref(1);
const errorMessage = ref("");
const totalVotes = ref(0);
const pageSize = ref(100);
const animalCategories = ref([]);
const animalCount = ref(0);
const totalAnimalCount = ref(0);
const habitatTypes = ref([]);
const isLoading = ref(true);
const activeFilters = ref({
    sortDropdown: "VOTES-DESC",
    animalPositionDropdown: "ABS",
    habitatTypeFilters: "",
    animalCategoryFilters: "",
    returningAnimalsFilter: "ALL",
    isPercentage: "NUM",
});
let worker;
onMounted(async () => {
    worker = new Worker(new URL("../lib/worker.js", import.meta.url), {
        type: "module",
        name: "data-worker",
    });
    worker.onmessage = (e) => {
        prevanimals.value = e.data.prevAnimals;
        animals.value = e.data.animals;
        prevPrevAnimals.value = e.data.prevPrevAnimals;
        animalsWithVotes.value = e.data.animalsWithVotes;
        animalCategories.value = e.data.animalCategories;
        habitatTypes.value = e.data.habitatTypes;
        totalAnimalCount.value = e.data.totalAnimalCount;
        totalVotes.value = e.data.totalVotes;
        isLoading.value = false;

    };
    worker.onerror = (e) => {
        isLoading.value = false;
        console.error("Error with worker: ");
        console.error(e);
    };
    worker.onmessageerror = (e) => {
        isLoading.value = false;
        console.error("Error with worker: " + e);
    };
    const dataUrls = {
        animals: "/data/animals.json",
        prevAnimals: "/data/prev-animals.json",
        prevPrevAnimals: "/data/prev-prev-animals.json",
    };
    worker.postMessage({
        urls: dataUrls,
        prevTotalPeople: prevTotalPeople,
        prevPrevTotalPeople: prevPrevTotalPeople,
        totalPeople: totalPeople,
    });
});

watch(
    () => activeFilters.value.animalCategoryFilters,
    () => resetCurrentPage(),
);
watch(
    () => activeFilters.value.habitatTypeFilters,
    () => resetCurrentPage(),
);
watch(
    () => activeFilters.value.sortDropdown,
    () => resetCurrentPage(),
);
watch(
    () => activeFilters.value.returningAnimalsFilter,
    () => resetCurrentPage(),
);

const resetCurrentPage = () => {
    console.log("resetting current page");
    currentPage.value = 1;
};
const filteredAnimals = computed(() => {
    if (animals.value == []) {
        return [];
    }
    let animalsFiltered = removeAnimalsWithNoVotes(animals.value);
    let prevAnimalsFiltered = removeAnimalsWithNoVotes(prevanimals.value);

    ({ animalsFiltered, prevAnimalsFiltered } = filterAnimalsSearch(
        searchInput.value,
        animalsFiltered,
        prevAnimalsFiltered,
    ));
    ({ animalsFiltered, prevAnimalsFiltered } = filterAnimalsReturning(
        activeFilters.value.returningAnimalsFilter,
        animalsFiltered,
        prevAnimalsFiltered,
    ));
    ({ animalsFiltered, prevAnimalsFiltered } = filterHabitatTypes(
        activeFilters.value.habitatTypeFilters,
        animalsFiltered,
        prevAnimalsFiltered,
    ));
    ({ animalsFiltered, prevAnimalsFiltered } = filterAnimalCategories(
        activeFilters.value.animalCategoryFilters,
        animalsFiltered,
        prevAnimalsFiltered,
    ));
    const isPercentage =
        activeFilters.value.isPercentage == "PER" ? true : false;
    animalsFiltered = sortAnimals(
        activeFilters.value.sortDropdown,
        animalsFiltered,
        isPercentage,
    );
    prevAnimalsFiltered = sortAnimals(
        activeFilters.value.sortDropdown,
        prevAnimalsFiltered,
        isPercentage,
    );
    animalCount.value = animalsFiltered.length;
    animalsFiltered = calculateRelativeRank(
        animalsFiltered,
        prevAnimalsFiltered,
    );

    animalsFiltered = animalsFiltered.slice(
        (currentPage.value - 1) * pageSize.value,
        currentPage.value * pageSize.value,
    );
    console.log(animalsFiltered);

    return animalsFiltered;
});
</script>
<style>
.wrapper {
    min-height: 100vh;
}
.animal-list {
    padding: var(--spacing-05) 0;
    list-style: none;
    display: grid;
    gap: var(--spacing-04);
}
.loading-container{
    height:80vh;
    font-family: var(--font-eagle-bold);
    text-align: center;
    padding: var(--spacing-05);
    animation: fade 0.4s ease-in-out forwards;
    opacity: 0;
    animation-delay: 300ms;
    font-size: var(--type-07);
    line-height: var(--spacing-08);
}
@keyframes fade {
    from {
        opacity: 0;
    }
    to{
        opacity: 1;
    }
}
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
