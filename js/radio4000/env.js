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
		'api-key': 'AIzaSyA9B2FveOSmrW3Pf8ASPRLdSTd9X2Osz2Y',
		'auth-domain': 'radio4000-hugurp.firebaseapp.com',
		'database-url': 'https://radio4000-hugurp.firebaseio.com',
		'project-id': 'radio4000-hugurp',
		'storage-bucket': 'radio4000-hugurp.appspot.com',
		'messaging-sender-id': '999501188522',
		'app-id': '1:999501188522:web:bd2371419386e6590defd3',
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
	sitePathname,
	firebaseConfig
}
