const pool = require('../../db.js');
const { SlashCommandBuilder } = require('discord.js');
const { t } = require('../../locales');
const { getIslamicEvents } = require('../../hijri.js');
const { buildNextRamadanEmbed } = require('../../islamicEvents.js');

module.exports = {
	data: new SlashCommandBuilder().setName('nextramadan').setDescription('Countdown to Ramadan | العد التنازلي لرمضان'),
	async execute(interaction) {
		let language = 'en';

		// Discord expects a reply within 3 seconds. The first call of the day fetches
		// several dates from Aladhan, so tell Discord "working on it" first.
		await interaction.deferReply();

		try {
			// Works without a saved location; uses the saved language if there is one
			const user = await pool.query(`SELECT language FROM users WHERE user_id = $1`, [interaction.user.id]);
			if (user.rows.length > 0) language = user.rows[0].language;

			const today = new Date().toISOString().slice(0, 10); // UTC date
			const events = await getIslamicEvents();

			await interaction.editReply({ embeds: [buildNextRamadanEmbed(events, today, language)] });
		} catch (error) {
			console.error(error);
			await interaction.editReply(t(language, 'error'));
		}
	},
};
