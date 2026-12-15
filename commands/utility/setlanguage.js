const pool = require('../../db');
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { t } = require('../../locales');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('setlanguage')
		.setDescription('Set the bot language | تغيير لغة البوت')
		.addStringOption(option =>
			option
				.setName('language')
				.setDescription('Language | اللغة')
				.setRequired(true)
				.addChoices(
					{ name: 'English', value: 'en' },
					{ name: 'العربية', value: 'ar' }
				)
		)
		.addStringOption(option =>
			option
				.setName('scope')
				.setDescription('For you or the whole server (notifications) | لك أو للسيرفر كله')
				.setRequired(false)
				.addChoices(
					{ name: 'Me | أنا', value: 'me' },
					{ name: 'Server | السيرفر', value: 'server' }
				)
		),
	async execute(interaction) {
		const language = interaction.options.getString('language');
		const scope = interaction.options.getString('scope') ?? 'me'; // default: personal

		// Replies use the newly chosen language, so the user sees it working right away
		try {
			if (scope === 'server') {
				if (interaction.guild == null) {
					await interaction.reply(t(language, 'notAServer'));
					return;
				}

				// Only members who can manage the server may change its language
				if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageGuild)) {
					await interaction.reply(t(language, 'noPermission'));
					return;
				}

				const result = await pool.query(`UPDATE servers SET language = $1 WHERE server_id = $2`, [language, interaction.guild.id]);

				// rowCount = number of rows changed; 0 means the server has no location saved yet
				if (result.rowCount === 0) {
					await interaction.reply(t(language, 'serverLocationNotSet'));
					return;
				}

				await interaction.reply(t(language, 'serverLanguageSet'));
			} else {
				const result = await pool.query(`UPDATE users SET language = $1 WHERE user_id = $2`, [language, interaction.user.id]);

				if (result.rowCount === 0) {
					await interaction.reply(t(language, 'userNotFound'));
					return;
				}

				await interaction.reply(t(language, 'languageSet'));
			}
		} catch (error) {
			console.error(error);
			await interaction.reply(t(language, 'error'));
		}
	},
};
