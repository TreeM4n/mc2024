ServerEvents.recipes(event => {

    // amogusses
    event.shapeless("1x kubejs:strawberry_amogus", ["minecraft:red_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:lemon_amogus", ["minecraft:yellow_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:orange_amogus", ["minecraft:orange_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:blackberry_amogus", ["minecraft:black_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:woodruff_amogus", ["minecraft:green_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:dragon_fruit_amogus", ["minecraft:pink_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:kiwi_amogus", ["minecraft:lime_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:smurf_amogus", ["minecraft:light_blue_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:blueberry_amogus", ["minecraft:blue_dye", "kubejs:base_amogus"]);
    event.shapeless("1x kubejs:eggplant_amogus", ["minecraft:purple_dye", "kubejs:base_amogus"]);

    // amnesia scroll
    event.shapeless("1x skilltree:amnesia_scroll", ["minecraft:enchanted_golden_apple"])

    // enchanted heart
    event.shaped(
        "1x scalinghealth:enchanted_heart",
        [   
            "AAA",
            "ABA",
            "AAA"
        ], {
            A: "minecraft:emerald_block",
            B: "minecraft:diamond_block"
        }
    );
    
    // stamina vessel
    event.shaped(
        "1x paraglider:stamina_vessel",
        [   
            "AAA",
            "AAA",
            "AAA"
        ], {
            A: "minecraft:emerald_block"
        }
    );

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
