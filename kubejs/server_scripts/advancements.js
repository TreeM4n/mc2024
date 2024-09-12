let amogusses = [
    {attribute: "minecraft:generic.max_health", objective: "Strawberry-Amogus-Eaten", total_stat_gain: 20, message: Text.darkRed("Deine Leben wurden erhöht!"), modifier_name: "Erdbeer Amogus Bonus", item_id: "kubejs:strawberry_amogus"},
    {attribute: "minecraft:generic.armor", objective: "Lemon-Amogus-Eaten", total_stat_gain: 10, message: Text.yellow("Deine Rüstung wurde erhöht!"), modifier_name: "Zitronen Amogus Bonus", item_id: "kubejs:lemon_amogus"},
    {attribute: "attributeslib:crit_chance", objective: "Orange-Amogus-Eaten", total_stat_gain: 0.2, message: Text.gold("Deine Kritchance wurde erhöht!"), modifier_name: "Orangen Amogus Bonus", item_id: "kubejs:orange_amogus"},
    {attribute: "minecraft:generic.attack_damage", objective: "Blackberry-Amogus-Eaten", total_stat_gain: 5, message: Text.darkGray("Dein Angriffsschaden wurde erhöht!"), modifier_name: "Brommbeer Amogus Bonus", item_id: "kubejs:blackberry_amogus"},
    {attribute: "minecraft:generic.luck", objective: "Woodruff-Amogus-Eaten", total_stat_gain: 5, message: Text.darkGreen("Dein Glück wurde erhöht!"), modifier_name: "Waldmeister Amogus Bonus", item_id: "kubejs:woodruff_amogus"},
    {attribute: "attributeslib:arrow_damage", objective: "Dragon-Fruit-Amogus-Eaten", total_stat_gain: 0.5, message: Text.lightPurple("Dein Schaden mit dem Bogen wurde erhöht!"), modifier_name: "Drachenfrucht Amogus Bonus", item_id: "kubejs:dragon_fruit_amogus"},
    {attribute: "attributeslib:experience_gained", objective: "Kiwi-Amogus-Eaten", total_stat_gain: 0.5, message: Text.green("Dein Erfahrungsgewinn wurde erhöht!"), modifier_name: "Kiwi Amogus Bonus", item_id: "kubejs:kiwi_amogus"},
    {attribute: "irons_spellbooks:spell_power", objective: "Smurf-Amogus-Eaten", total_stat_gain: 0.5, message: Text.blue("Deine Zauberstärke wurde erhöht!"), modifier_name: "Schlumpf Amogus Bonus", item_id: "kubejs:smurf_amogus"},
    {attribute: "irons_spellbooks:max_mana", objective: "Blueberry-Amogus-Eaten", total_stat_gain: 100, message: Text.darkBlue("Dein Mana wurde erhöht!"), modifier_name: "Blaubeer Amogus Bonus", item_id: "kubejs:blueberry_amogus"},
    {attribute: "attributeslib:mining_speed", objective: "Eggplant-Amogus-Eaten", total_stat_gain: 0.5, message: Text.darkPurple("Deine Abbaugeschwindigkeit wurde erhöht!"), modifier_name: "Aubergine Amogus Bonus", item_id: "kubejs:eggplant_amogus"},
]

let AMOGUS_MAX_COUNT = 20

// reapplying stat gains after death (see https://bugs.mojang.com/browse/MC-179940)
PlayerEvents.respawned(event => {
    
    amogusses.forEach(amogus => {
        let count_eaten = event.getServer().getScoreboard()
            .getOrCreatePlayerScore(event.getPlayer().getGameProfile().getName(), event.getServer().getScoreboard().getObjective(amogus.objective)).getScore()
        
        event.getPlayer().modifyAttribute(amogus.attribute, amogus.modifier_name, (amogus.total_stat_gain / AMOGUS_MAX_COUNT) * count_eaten, "addition")
    })
})

PlayerEvents.advancement(event => {

    // 91 is '[' und ist nur bei den advancements, die gezählt werden sollen
    if (event.advancement.getDisplayText().getString().charAt(0) == 91) {
        let scoreboard = event.getServer().getScoreboard().getOrCreatePlayerScore(event.getPlayer().getGameProfile().getName(), event.getServer().getScoreboard().getObjective("Advancements"))
        
        scoreboard.add(1)

        if (scoreboard.getScore() % 5 == 0 && scoreboard.getScore() > 15) {
            event.getPlayer().give("kubejs:base_amogus")
        }
    }
})

// effect when eating amogus
ItemEvents.foodEaten((event) => {

    amogusses.forEach(amogus => {
        if (event.getItem().getId() == amogus.item_id) {

            if (AMOGUS_MAX_COUNT <= event.getServer().getScoreboard().getOrCreatePlayerScore(event.getPlayer().getGameProfile().getName(), event.getServer().getScoreboard().getObjective(amogus.objective)).score) {
                event.getPlayer().give("kubejs:base_amogus", )
                return
            }

            // increase attribute and scoreboard and tell player
            let scoreboard = event.getServer().getScoreboard()
                .getOrCreatePlayerScore(event.getPlayer().getGameProfile().getName(), event.getServer().getScoreboard().getObjective(amogus.objective))
            scoreboard.add(1)
        
            event.getPlayer().modifyAttribute(amogus.attribute, amogus.modifier_name, (amogus.total_stat_gain / AMOGUS_MAX_COUNT) * scoreboard.getScore(), "addition")
            event.getPlayer().tell(amogus.message)
        }
    })
})

// TODO das muss silent sein
// initializing scoreboards (if necessary)
if (!Utils.getServer().getScoreboard().hasObjective("Advancements")) {
    Utils.getServer().runCommand("/scoreboard objectives add Advancements dummy")
}
Utils.getServer().runCommand("/scoreboard objectives setdisplay sidebar Advancements") // TODO später entfernen und einmal in Tab liste einstellen

amogusses.forEach(amogus => {
    if (!Utils.getServer().getScoreboard().hasObjective(amogus.objective)) {
        Utils.getServer().runCommand(`/scoreboard objectives add ${amogus.objective} dummy`)
    }
})
