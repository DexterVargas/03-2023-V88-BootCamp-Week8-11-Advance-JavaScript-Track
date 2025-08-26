/*
| -------------------------------------------------------------------
| PORT/DATABASE/SETTINGS CONNECTIVITY SETTINGS
| -------------------------------------------------------------------
| This file will contain the settings needed to access your database, host port and sessions.
*/
const allConfig = {
	PORT: 8080, // http://localhost:8080
	SESSION: {
		secret: 'secretTeknikols',
		resave: false,
		saveUninitialized: true,
		cookie: { maxAge: 60000 }
	},
	now: () => {
		const d = new Date();
		const date = d.toISOString().split('T')[0];
		const time = d.toTimeString().split(' ')[0];
		return `${date} ${time}`
	}
}

module.exports = allConfig