let amogusses = [
    {item_id: "kubejs:strawberry_amogus", display_name: "Erdbeer Amogus", tooltip: "Erhöht permanent die maximalen Leben ein wenig"},
    {item_id: "kubejs:lemon_amogus", display_name: "Zitronen Amogus", tooltip: "Erhöht permanent die Rüstung ein wenig"},
    {item_id: "kubejs:orange_amogus", display_name: "Orangen Amogus", tooltip: "Erhöht permanent die Rüstungshärte ein wenig"},
    {item_id: "kubejs:blackberry_amogus", display_name: "Brombeer Amogus", tooltip: "Erhöht permanent den Angriffsschaden ein wenig"}
]

StartupEvents.registry('item', event => {
    event.create('base_amogus')
        .maxStackSize(64)
        .displayName("Geschmackloser Amogus")
        .rarity('rare')
        .tooltip("Kann zu vielen leckeren Geschmacksrichtungen weiterverarbeitet werden");

    amogusses.forEach(amogus => {
        event.create(amogus.item_id)
            .maxStackSize(64)
            .displayName(amogus.display_name)
            .rarity('rare')
            .tooltip(amogus.tooltip)
            .food(foodBuilder => {
                foodBuilder.hunger(4)
                    .saturation(0.2)
                    .alwaysEdible();
            });
    })
});
