<script setup>
import FAQItem from './FAQ-item.vue';
</script>


<template>

<section class="FAQ">
     <FAQItem title="What is the Meta-wishlist?">
        The Planet Zoo 2 Meta-wishlist is a community project where we collect all the animal wishlists of people and aggregate the data in 1 easy list. This makes it easier to see what the community wants for both the community and Frontier.
    </FAQItem>
     <FAQItem title="How do I vote?">
        You can vote by sending your wishlist (min 10 animals, max 50 animals) in the discord thread "PZ2 Animal META-Wishlist" on the official Frontier Unlocked Discord server. You can find the thread in that server or click below to go to the thread:
        <div class="nav-group no-grow show-small">
            <a
                class="nav-button"
                href="https://discord.com/channels/1233371459993469028/1559232288410042551"
                target="_blank"
            >
                Vote here
            </a>
        </div>
    </FAQItem>
    <FAQItem title="When does the Meta-wishlist get updated?">
       We update the metawishlist every Saturday. We try our best to include all lists of that week in each Saturday's update.
   </FAQItem>
    <FAQItem title="Where can I follow what happened to my list?">
       You can follow your list in our public Trello board: <br />
       <div class="nav-group no-grow show-small">
           <a
               class="nav-button"
               href="https://trello.com/b/cg7CPJob"
               target="_blank"
           >
               Check out our Trello board
           </a>
       </div>
   </FAQItem>
    <FAQItem title="Is this an official project from the developers of Planet Zoo 2?">
       No, this is a completely unofficial, community project.
   </FAQItem>
    <FAQItem title="Will these animals get added to Planet Zoo 2?">
       We don't know which animals will get added, but a lot of the Planet Zoo 1 metawishlist animals did get added to the game, which makes sense as the top animals in the metawishlist give a good overview of what animals people want. And it makes sense for Frontier to add the most popular animals as they will make the most money for them.
   </FAQItem>
    <FAQItem title="Who is maintaining the metawishlist?">
        Website:
        <ul>
            <li>maarten494</li>
        </ul>
        Data & project management:
        <ul>
            <li>
               Creepy
            </li>
            <li>
                Mayki
            </li>
            <li>
                Maarten494
            </li>
            <li>
                MomsSpaghEddy
            </li>
            <li>
                Milan Verhulst
            </li>
            <li>
                Royalwolf 12356
            </li>
            <li>
                SourSquid
            </li>
            <li>
                Stygi
            </li>
            <li>
                SuzieSky
            </li>
        </ul>
   </FAQItem>
</section>
</template>

<style>
.FAQ {
    margin-top: var(--spacing-07);
}
.nav-button {
    margin-top: var(--spacing-03);
    padding: var(--spacing-04) var(--spacing-05);
    background-color: var(--green);
    border: 4px solid var(--dark-green);
    border-radius: var(--radii-m);
    color: var(--text-white);
    font-size: var(--type-05);
    align-self: center;
    line-height: var(--spacing-06);
    font-family: var(--font-eagle-bold);
    transition: background-color 200ms ease-in-out;
    &.disabled {
        opacity: 0.5;
        background-color: var(--bg-2);
        border-color: var(--text-soft);
        color: var(--text-soft);
    }
    &.disabled:hover {
        opacity: 0.5;
        background-color: var(--bg-2);
        border-color: var(--text-soft);
        color: var(--text-soft);
        cursor: default;
    }
    &:hover {
        background-color: var(--dark-green);
    }
    &:visited {
        color: var(--text-white);
    }
    text-decoration: none;
    &.right {
        justify-self: flex-end;
    }
}
.nav-group {
    list-style: none;
    margin: 0;
    padding: 0;
    justify-content: start;
    flex-basis: 20%;
    display: flex;
    flex-grow: 1;
    align-items: center;
    gap: var(--spacing-06);
    &.large {
        flex-basis: 60%;
    }
    &.right {
        justify-content: flex-end;
    }
    &.left {
        justify-content: flex-start;
    }
}
</style>
