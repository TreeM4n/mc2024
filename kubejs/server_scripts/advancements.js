PlayerEvents.advancement(event => {

    if (event.advancement.getDisplayText().getString().charAt(0) == 91) {
        let scoreboard = event.server.scoreboard.getOrCreatePlayerScore(event.player.getGameProfile().getName(), event.server.scoreboard.getObjective("Advancements"))
        
        scoreboard.add(1);

        if (scoreboard.getScore() % 5 == 0 && scoreboard.getScore() > 15) {
            event.player.give("kubejs:base_amogus");
        }
    }
});

// ItemEvents.foodEaten((event) => {

//     if (event.item.id == "kubejs:base_amogus") {
//         event.player.tell(Text.gold("Hi!"));
//     }
//     else if (event.item.id == "kubejs:strawberry_amogus") {
//         event.player.tell(Text.gold("Hdfsafdsafdsa!"));
        
//         event.player.tell("========================")

//         // Object.keys(event.player).forEach(key => console.log(key))

//         // event.player.tell(Object.keys(event.player.attribute).join(", "))
        
//         event.player.tell("========================")
        
//         // event.player.tell(event.getPlayer().ipAddress)

//         // event.player.tell(event.player.))

//         event.getPlayer().setAttributeBaseValue("minecraft:generic.armor", 20)

//         event.player.tell("========================")
//     }
//     else if (event.item.id == "kubejs:lemon_amogus") {
//         event.player.tell(Text.gold("a!"));
//     }
// });

ServerEvents.commandRegistry(event => {
    const { commands: Commands, arguments: Arguments } = event
    
    event.register(
        Commands.literal('initAdvancementScores')
            .requires(s => s.hasPermission(2))
            .executes(c => {
                Utils.server.runCommand("/scoreboard objectives remove Advancements");
                Utils.server.runCommand("/scoreboard objectives add Advancements dummy");
                Utils.server.runCommand("/scoreboard objectives setdisplay sidebar Advancements"); //TODO zu Tab Liste ändern
            })
    );
})
