let amogusses = [
    {attribute: "minecraft:generic.max_health", objective: "Strawberry-Amogus-Eaten", stat_gain: 1, message: Text.darkRed("Deine Leben wurden erhöht!"), item_id: "kubejs:strawberry_amogus"},
    {attribute: "minecraft:generic.armor", objective: "Lemon-Amogus-Eaten", stat_gain: 1, message: Text.yellow("Deine Rüstung wurde erhöht!"), item_id: "kubejs:lemon_amogus"},
    {attribute: "minecraft:generic.armor_toughness", objective: "Orange-Amogus-Eaten", stat_gain: 0.25, message: Text.gold("Deine Rüstungshärte wurde erhöht!"), item_id: "kubejs:orange_amogus"},
    {attribute: "minecraft:generic.attack_damage", objective: "Blackberry-Amogus-Eaten", stat_gain: 0.5, message: Text.darkGray("Dein Angriffsschaden wurde erhöht!"), item_id: "kubejs:blackberry_amogus"}
]

// reapplying stat gains after death (see https://bugs.mojang.com/browse/MC-179940)
PlayerEvents.respawned(event => {
    
    amogusses.forEach(amogus => {
        let count_eaten = event.getServer().getScoreboard()
        .getOrCreatePlayerScore(event.getPlayer().getGameProfile().getName(), event.getServer().getScoreboard().getObjective(amogus.objective)).getScore()
        let base_value = event.getPlayer().getAttributeBaseValue(amogus.attribute)
        
        event.getPlayer().setAttributeBaseValue(amogus.attribute, amogus.stat_gain * count_eaten + base_value)
    })
})

PlayerEvents.advancement(event => {

    // TODO komme ich irgendwie an das fram attribut? brauche ich das überhaupt noch?
    // event.getAdvancement().advancement.deconstruct.frame

    if (event.advancement.getDisplayText().getString().charAt(0) == 91) {
        let scoreboard = event.getServer().getScoreboard().getOrCreatePlayerScore(event.getPlayer().getGameProfile().getName(), event.getServer().getScoreboard().getObjective("Advancements"))
        
        scoreboard.add(1)

        if (scoreboard.getScore() % 5 == 0 && scoreboard.getScore() > 15) {
            event.player.give("kubejs:base_amogus")
        }
    }
})

// effect when eating amogus
ItemEvents.foodEaten((event) => {

    amogusses.forEach(amogus => {
        if (event.getItem().getId() == amogus.item_id) {
            // increase attribute and scoreboard and tell player
            event.getPlayer().setAttributeBaseValue(amogus.attribute, amogus.stat_gain + event.getPlayer().getAttributeBaseValue(amogus.attribute))
            event.getServer().getScoreboard().getOrCreatePlayerScore(event.getPlayer().getGameProfile().getName(), event.getServer().getScoreboard().getObjective(amogus.objective)).add(1)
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
