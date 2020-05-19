/* urls for the app */
const devServerUrl = 'http://localhost:5000'
const prodServerUrl = 'https://internet4000.gitlab.io'

const isDevelopment = () => {
	return window.location.origin.startsWith(devServerUrl)
}

const isProduction = () => {
	return !isDevelopment()
}

let siteUrl
if (isDevelopment()) {
	siteUrl = devServerUrl
} else {
	siteUrl = prodServerUrl
}

let sitePathname
if (isDevelopment()) {
	sitePathname = ''
} else {
	sitePathname = '/radio4000-cms'
}

/* firebase config */
let firebaseConfig
if (isDevelopment()) {
	firebaseConfig = {
		'api-key': 'AIzaSyBwygjwKXbSHscVhdKuJpgBdd1C2g8aK4g',
		'auth-domain': 'radio4000-staging.firebaseapp.com',
		'database-url': 'https://radio4000-staging.firebaseio.com',
		'project-id': 'radio4000-staging',
		'storage-bucket': 'radio4000-staging.appspot.com',
		'messaging-sender-id': '1033288568489',
		'app-id': '1:1033288568489:web:1ca81b0e79dc4f4cbbe3b8',
		'firebase-auth': true,
		'firebase-realtime': true
	}
} else {
	firebaseConfig = {
    'api-key': "AIzaSyA6SVd2hS197y4LmWJoTcv4FZJ9y47JWqs",
    'auth-domain': "radio4000.firebaseapp.com",
    'database-url': "https://radio4000.firebaseio.com",
    'project-id': "firebase-radio4000",
    'storage-bucket': "firebase-radio4000.appspot.com",
    'messaging-sender-id': "561286102640",
    'app-id': "1:561286102640:web:06b167c1231dc1729afeb5",
		'firebase-auth': true,
		'firebase-realtime': true
  }
}

export {
	isDevelopment,
	isProduction,
	siteUrl,
	sitePathname,
	firebaseConfig
}
