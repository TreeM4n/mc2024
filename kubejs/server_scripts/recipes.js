ServerEvents.recipes(event => {

    // amogusses
    event.shapeless("1x kubejs:strawberry_amogus", ["minecraft:red_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:lemon_amogus", ["minecraft:yellow_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:orange_amogus", ["minecraft:orange_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:blackberry_amogus", ["minecraft:black_dye", "kubejs:base_amogus"]);

    // dragonforge cores
    event.remove({ output: 'iceandfire:dragonforge_fire_core_disabled' });
    event.shaped(
        "1x iceandfire:dragonforge_fire_core_disabled",
        [   
            "ABA",
            "ACA",
            "AAA"
        ], {
            A: "iceandfire:dragonforge_fire_brick",
            B: "minecraft:dragon_head",
            C: "iceandfire:fire_dragon_heart"
        }
    );
    
    event.remove({ output: 'iceandfire:dragonforge_ice_core_disabled' });
    event.shaped(
        "1x iceandfire:dragonforge_ice_core_disabled",
        [   
            "ABA",
            "ACA",
            "AAA"
        ], {
            A: "iceandfire:dragonforge_ice_brick",
            B: "minecraft:dragon_head",
            C: "iceandfire:ice_dragon_heart"
        }
    );
    
    event.remove({ output: 'iceandfire:dragonforge_lightning_core_disabled' });
    event.shaped(
        "1x iceandfire:dragonforge_lightning_core_disabled",
        [   
            "ABA",
            "ACA",
            "AAA"
        ], {
            A: "iceandfire:dragonforge_lightning_brick",
            B: "minecraft:dragon_head",
            C: "iceandfire:lightning_dragon_heart"
        }
    );

});
