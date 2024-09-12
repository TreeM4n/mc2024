let amogusses = [
    {item_id: "kubejs:strawberry_amogus", display_name: "Erdbeer Amogus", tooltip: "Erhöht permanent die maximalen Leben ein wenig"},
    {item_id: "kubejs:lemon_amogus", display_name: "Zitronen Amogus", tooltip: "Erhöht permanent die Rüstung ein wenig"},
    {item_id: "kubejs:orange_amogus", display_name: "Orangen Amogus", tooltip: "Erhöht permanent die Kritchance ein wenig"},
    {item_id: "kubejs:blackberry_amogus", display_name: "Brombeer Amogus", tooltip: "Erhöht permanent den Angriffsschaden ein wenig"},
    {item_id: "kubejs:woodruff_amogus", display_name: "Waldmeister Amogus", tooltip: "Erhöht permanent das Glück ein wenig"},
    {item_id: "kubejs:dragon_fruit_amogus", display_name: "Drachenfrucht Amogus", tooltip: "Erhöht permanent den Schaden mit dem Bogen ein wenig"},
    {item_id: "kubejs:kiwi_amogus", display_name: "Kiwi Amogus", tooltip: "Erhöht permanent den Erfahrungsgewinn ein wenig"},
    {item_id: "kubejs:smurf_amogus", display_name: "Schlumpf Amogus", tooltip: "Erhöht permanent die Zauberstärke ein wenig"},
    {item_id: "kubejs:blueberry_amogus", display_name: "Blaubeer Amogus", tooltip: "Erhöht permanent das Mana ein wenig"},
    {item_id: "kubejs:eggplant_amogus", display_name: "Auberginen Amogus", tooltip: "Erhöht permanent die Abbaugeschwindigkeit ein wenig"},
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
