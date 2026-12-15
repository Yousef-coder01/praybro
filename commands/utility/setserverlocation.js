const pool = require('../../db');
const { SlashCommandBuilder } = require('discord.js');
const { t } = require('../../locales');

module.exports = {
	data: new SlashCommandBuilder().setName('setserverlocation').setDescription('Set the server country and city for notifications | تحديد دولة ومدينة السيرفر للإشعارات').addStringOption( option => 
        option.setName('country').setDescription('Country name in English | اسم الدولة بالإنجليزية').setRequired(true)
    ).addStringOption( option => 
        option.setName('city').setDescription('City name in English | اسم المدينة بالإنجليزية').setRequired(true)
    ),
	async execute(interaction) {
		// interaction.guild is the object representing the Guild in which the command was run    

        if(interaction.guild == null){
            await interaction.reply(t('en', 'notAServer'));
            return; // stop here: interaction.guild.id below would crash in a DM
        }

        let language = 'en'; // new servers start in English

        let server = {
            serverId: interaction.guild.id,
            channelId: interaction.channel.id,
            city: interaction.options.getString('city'),
            country: interaction.options.getString('country'),
            notifications: false
        };

      

        try{
      
           const serverExist = await pool.query(`SELECT server_id, language FROM servers WHERE server_id = $1 AND channel_id = $2 `,[interaction.guild.id,interaction.channel.id]);

           if(serverExist.rows.length>0){
            language = serverExist.rows[0].language;
            await pool.query(`UPDATE servers SET city = $1 , country = $2 WHERE server_id = $3 AND channel_id = $4`,[server.city,server.country,server.serverId, server.channelId]);
           }else{
           await pool.query(`INSERT INTO servers (server_id, city, country, channel_id, notifications)
            VALUES ($1, $2, $3, $4, $5)`,[server.serverId,server.city,server.country,server.channelId,server.notifications]);
           }
           await interaction.reply(t(language, 'locationSaved', { city: server.city, country: server.country }));

        }catch(error){
            console.error(error);
            await interaction.reply(t(language, 'error'))
        }
      
}
}

           