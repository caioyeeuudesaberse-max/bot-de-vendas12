const {
  Client,
  GatewayIntentBits,
  ChannelType,
  PermissionsBitField,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
  console.log(`Online como ${client.user.tag}`);
});

// BOTÃO DE TICKET
client.on('interactionCreate', async interaction => {
  if (!interaction.isButton()) return;

  if (interaction.customId === "criar_ticket") {
    const canal = await interaction.guild.channels.create({
      name: `ticket-${interaction.user.username}`,
      type: ChannelType.GuildText,
      permissionOverwrites: [
        {
          id: interaction.guild.id,
          deny: [PermissionsBitField.Flags.ViewChannel]
        },
        {
          id: interaction.user.id,
          allow: [PermissionsBitField.Flags.ViewChannel]
        }
      ]
    });

    canal.send(`Olá ${interaction.user}, aguarde atendimento da staff.`);
    
    await interaction.reply({
      content: `Ticket criado: ${canal}`,
      ephemeral: true
    });
  }
});

client.login("MTQ5NDAxNDk3OTU3NjQzNDc4OQ.GvYPle.KUUidbebm2xURIGAsGsJTgs0nHKL7OnU3wwbTQ");