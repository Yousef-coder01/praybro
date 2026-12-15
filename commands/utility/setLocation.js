const pool = require('../../db');
const { SlashCommandBuilder } = require('discord.js');
const { t } = require('../../locales');

module.exports = {
	data: new SlashCommandBuilder().setName('setlocation').setDescription('Set your country and city for prayer times | تحديد دولتك ومدينتك لمواقيت الصلاة').addStringOption( option => 
        option.setName('country').setDescription('Country name in English | اسم الدولة بالإنجليزية').setRequired(true)
    ).addStringOption( option => 
        option.setName('city').setDescription('City name in English | اسم المدينة بالإنجليزية').setRequired(true)
    ),
	async execute(interaction) {
		  
   
            const userId = interaction.user.id;
            const city = interaction.options.getString('city');
            const country = interaction.options.getString('country');
            let language = 'en'; // new users start in English


        try{
    
            const userExist = await pool.query(`SELECT user_id, language FROM users WHERE user_id = $1`,[userId]);


           if(userExist.rows.length>0){
            language = userExist.rows[0].language;
            await pool.query(`UPDATE users SET city = $1  , country = $2 WHERE user_id = $3`,[city,country,userId]);
           }else{
            await pool.query(`INSERT INTO users (user_id, city, country)
            VALUES ($1, $2, $3)`,[userId,city,country]);
           }

           await interaction.reply(t(language, 'locationSaved', { city, country }));

        }catch(error){
            console.error(error);
            await interaction.reply(t(language, 'error'))
        }
      
}
}

