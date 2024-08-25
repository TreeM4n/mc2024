StartupEvents.registry('item', event => {
    event.create('base_amogus')
        .maxStackSize(64)
        .displayName("Geschmackloser Amogus")
        .rarity('rare')
        .tooltip("Kann zu vielen leckeren Geschmacksrichtungen weiterverarbeitet werden");

    event.create('strawberry_amogus')
        .maxStackSize(64)
        .displayName("Erdbeer Amogus")
        .rarity('rare')
        .tooltip("Erhöht permanent die maximalen Leben ein wenig")
        .food(foodBuilder => {
            foodBuilder.hunger(4)
                .saturation(0.2)
                .alwaysEdible();
        });

    event.create('lemon_amogus')
        .maxStackSize(64)
        .displayName("Zitronen Amogus")
        .rarity('rare')
        .tooltip("Erhöht permanent den Schaden ein wenig")
        .food(foodBuilder => {
            foodBuilder.hunger(4)
                .saturation(0.2)
                .alwaysEdible();
        });
});
