const isDevelopment = window.location.origin.includes('localhost')
const onGitlabPages = window.location.origin.includes('gitlab')
const sitePathname =  onGitlabPages ? '/radio4000-cms' : ''

let firebaseConfig
if (isDevelopment) {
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
	sitePathname,
	firebaseConfig
}
