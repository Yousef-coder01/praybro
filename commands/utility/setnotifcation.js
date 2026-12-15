const pool = require('../../db');
const { SlashCommandBuilder } = require('discord.js');
const { t } = require('../../locales');
module.exports = {
	data: new SlashCommandBuilder().setName('setnotification').setDescription('Turn prayer notifications on or off | تشغيل أو إيقاف إشعارات الصلاة')
    .addStringOption(option =>
    option
        .setName('status')
        .setDescription('On or off | تشغيل أو إيقاف')
        .setRequired(true)
        .addChoices(
            { name: 'On | تشغيل', value: 'on' },
            { name: 'Off | إيقاف', value: 'off' }
        )
),
	async execute(interaction) {
        const status = interaction.options.getString('status');
        const on = status === 'on';
        let language = 'en';

        try{

        const serverExist = await pool.query(`SELECT server_id, language FROM servers WHERE server_id = $1 AND channel_id = $2 `,[interaction.guild.id,interaction.channel.id]);


           if(serverExist.rows.length>0){
            language = serverExist.rows[0].language;
            await pool.query(`UPDATE servers SET notifications = $1 WHERE server_id = $2 AND channel_id = $3`,[on, interaction.guild.id, interaction.channel.id]);
            await interaction.reply(t(language, on ? 'notificationsOn' : 'notificationsOff'));
           }else{
           await interaction.reply(t(language, 'serverLocationNotSet'))

        }

    }catch(error){
            console.error(error);
            await interaction.reply(t(language, 'error'));
        }

		
	
}
};
