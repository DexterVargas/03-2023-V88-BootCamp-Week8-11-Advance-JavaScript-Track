const allConfig = {
	PORT: 8080,
	MYSQL: {
		port : 3306,
		host: 'localhost',
		user: 'root',
		password: '',
		database: 'mvc_user'
	},
	SESSION: {
		secret: 'jopay',
		resave: false,
		saveUninitialized: true,
		cookie: { maxAge: 60000 }
	}
}



module.exports = allConfig