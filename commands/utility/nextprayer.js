const pool = require('../../db.js');
const { t } = require('../../locales');
const{nextPrayerHandler} = require('../../prayers.js');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('nextprayer').setDescription('Show the next prayer | عرض الصلاة القادمة'),
	async execute(interaction) {

		const userId = interaction.user.id;

		try{

	    const user = await pool.query(`SELECT user_id, city, country, language FROM users WHERE user_id = $1`,[userId]);
		if(user.rows.length>0){
			const {city , country, language} = user.rows[0];
			await interaction.reply({embeds: [await nextPrayerHandler(city,country,language)]});

		}
		else{
			await interaction.reply(t('en', 'userNotFound'));
		}
		
		}catch(error){
			console.error(error);
			await interaction.reply(t('en', 'error'));
		}
		
	}
};


